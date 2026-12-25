-- Cinzas do Exílio: contas (nome e password) e gravações na nuvem.
-- As tabelas ficam num esquema privado: o jogo só chega lá pelas funções cinzas_*.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists privado;
revoke all on schema privado from public;

create table privado.contas(
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  nome_k text not null unique,          -- nome em minúsculas, para não haver dois iguais
  hash text not null,                   -- bcrypt; a password nunca é guardada
  criada timestamptz not null default now(),
  vista timestamptz not null default now());
create table privado.sessoes(
  token_h text primary key,             -- só o resumo do código da sessão
  conta uuid not null references privado.contas on delete cascade,
  criada timestamptz not null default now(),
  usada timestamptz not null default now());
create index on privado.sessoes(conta);
create table privado.saves(
  conta uuid primary key references privado.contas on delete cascade,
  rev integer not null default 1,
  ts bigint not null,
  pag text,                             -- página que gravou por último
  dados text not null,
  info jsonb not null default '{}',
  quando timestamptz not null default now());
create table privado.copias(            -- cópias antigas, para emergências
  id bigint generated always as identity primary key,
  conta uuid not null references privado.contas on delete cascade,
  rev integer not null, ts bigint not null, dados text not null, info jsonb,
  quando timestamptz not null default now());
create index on privado.copias(conta,quando desc);
create table privado.tentativas(
  id bigint generated always as identity primary key,
  tipo text not null, chave text not null, quando timestamptz not null default now());
create index on privado.tentativas(tipo,chave,quando);
alter table privado.contas enable row level security;
alter table privado.sessoes enable row level security;
alter table privado.saves enable row level security;
alter table privado.copias enable row level security;
alter table privado.tentativas enable row level security;

create function privado.sha(t text) returns text language sql immutable set search_path='' as
$$ select encode(extensions.digest(t,'sha256'),'hex') $$;
-- resumo do endereço de quem liga; o endereço em si não fica guardado
create function privado.quem() returns text language plpgsql stable set search_path='' as $$
declare h jsonb; begin
  h:=coalesce(nullif(current_setting('request.headers',true),''),'{}')::jsonb;
  return left(privado.sha('cinzas:'||coalesce(h->>'cf-connecting-ip',split_part(h->>'x-forwarded-for',',',1),'?')),24);
end $$;
create function privado.muitas(p_tipo text,p_chave text,p_max int,p_tempo interval) returns boolean language sql stable set search_path='' as
$$ select count(*)>=p_max from privado.tentativas where tipo=p_tipo and chave=p_chave and quando>now()-p_tempo $$;
create function privado.nova_sessao(p_conta uuid) returns text language plpgsql set search_path='' as $$
declare t text:=encode(extensions.gen_random_bytes(32),'hex'); begin
  insert into privado.sessoes(token_h,conta) values(privado.sha(t),p_conta);
  delete from privado.sessoes where conta=p_conta and token_h not in(select token_h from privado.sessoes where conta=p_conta order by usada desc,criada desc limit 12);
  return t; end $$;
create function privado.da_sessao(p_token text) returns uuid language plpgsql set search_path='' as $$
declare c uuid; begin
  if p_token is null or length(p_token)<>64 then return null; end if;
  update privado.sessoes set usada=now() where token_h=privado.sha(p_token) and usada>now()-interval '1 year' returning conta into c;
  return c; end $$;
create function privado.save_ok(p text) returns boolean language sql immutable set search_path='' as
$$ select p is not null and length(p) between 20 and 4000000 and left(p,8) in('CINZAS0.','CINZAS1.') and substr(p,9)~'^[A-Za-z0-9+/]+=*$' $$;
create function privado.info_ok(p jsonb) returns jsonb language sql immutable set search_path='' as
$$ select case when p is null or jsonb_typeof(p)<>'object' or length(p::text)>2000 then '{}'::jsonb else p end $$;

create function public.cinzas_ping() returns jsonb language sql stable set search_path='' as
$$ select jsonb_build_object('ok',true) $$;

create function public.cinzas_criar(p_nome text,p_pass text,p_save text default null,p_ts bigint default 0,p_info jsonb default '{}',p_pag text default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare n text:=btrim(regexp_replace(coalesce(p_nome,''),'\s+',' ','g')); ip text:=privado.quem(); c uuid; begin
  if n!~'^[[:alnum:]_ .-]{3,16}$' then return jsonb_build_object('erro','nome'); end if;
  if length(coalesce(p_pass,'')) not between 6 and 72 then return jsonb_build_object('erro','pass'); end if;
  if p_save is not null and not privado.save_ok(p_save) then return jsonb_build_object('erro','save'); end if;
  if privado.muitas('criar',ip,15,interval '1 hour') then return jsonb_build_object('erro','espera'); end if;
  if exists(select 1 from privado.contas where nome_k=lower(n)) then return jsonb_build_object('erro','nome_usado'); end if;
  begin
    insert into privado.contas(nome,nome_k,hash) values(n,lower(n),extensions.crypt(privado.sha(p_pass),extensions.gen_salt('bf',10))) returning id into c;
  exception when unique_violation then return jsonb_build_object('erro','nome_usado'); end;
  insert into privado.tentativas(tipo,chave) values('criar',ip);
  if p_save is not null then insert into privado.saves(conta,ts,pag,dados,info) values(c,coalesce(p_ts,0),left(p_pag,40),p_save,privado.info_ok(p_info)); end if;
  return jsonb_build_object('ok',true,'nome',n,'token',privado.nova_sessao(c),'rev',case when p_save is null then 0 else 1 end);
end $$;

create function public.cinzas_entrar(p_nome text,p_pass text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare k text:=lower(btrim(regexp_replace(coalesce(p_nome,''),'\s+',' ','g'))); ip text:=privado.quem(); a privado.contas; s privado.saves; begin
  if length(k)>40 or length(coalesce(p_pass,''))>72 then return jsonb_build_object('erro','errado'); end if;
  if privado.muitas('falha',ip||k,8,interval '10 minutes') or privado.muitas('falha_ip',ip,60,interval '1 hour') or privado.muitas('falha_conta',k,100,interval '1 hour')
    then return jsonb_build_object('erro','espera'); end if;
  select * into a from privado.contas where nome_k=k;
  if a.id is null or a.hash<>extensions.crypt(privado.sha(coalesce(p_pass,'')),a.hash) then
    insert into privado.tentativas(tipo,chave) values('falha',ip||k),('falha_ip',ip),('falha_conta',k);
    return jsonb_build_object('erro','errado'); end if;
  delete from privado.tentativas where quando<now()-interval '1 day' or tipo='falha' and chave=ip||k;
  update privado.contas set vista=now() where id=a.id;
  select * into s from privado.saves where conta=a.id;
  return jsonb_build_object('ok',true,'nome',a.nome,'token',privado.nova_sessao(a.id),'rev',coalesce(s.rev,0),'ts',s.ts,'save',s.dados,'info',s.info);
end $$;

create function public.cinzas_ler(p_token text,p_rev integer default -1)
returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); s privado.saves; n text; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  update privado.contas set vista=now() where id=c returning nome into n;
  select * into s from privado.saves where conta=c;
  return jsonb_build_object('ok',true,'nome',n,'rev',coalesce(s.rev,0),'ts',s.ts,'save',case when s.rev is distinct from p_rev then s.dados end);
end $$;

-- p_rev é a revisão em que o aparelho se baseou. Se outra página já gravou por cima, a da nuvem prevalece e é devolvida.
create function public.cinzas_guardar(p_token text,p_rev integer,p_save text,p_ts bigint,p_info jsonb default '{}',p_pag text default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); s privado.saves; r integer; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  if not privado.save_ok(p_save) then return jsonb_build_object('erro','save'); end if;
  perform 1 from privado.contas where id=c for update;
  select * into s from privado.saves where conta=c;
  if s.conta is null then
    insert into privado.saves(conta,ts,pag,dados,info) values(c,p_ts,left(p_pag,40),p_save,privado.info_ok(p_info));
    return jsonb_build_object('ok',true,'rev',1); end if;
  if s.rev is distinct from p_rev and (p_pag is null or s.pag is distinct from left(p_pag,40)) then
    return jsonb_build_object('erro','conflito','rev',s.rev,'ts',s.ts,'save',s.dados); end if;
  if not exists(select 1 from privado.copias where conta=c and quando>now()-interval '12 hours') then
    insert into privado.copias(conta,rev,ts,dados,info) values(c,s.rev,s.ts,s.dados,s.info);
    delete from privado.copias where conta=c and id not in(select id from privado.copias where conta=c order by id desc limit 4); end if;
  update privado.saves set rev=rev+1,ts=p_ts,pag=left(p_pag,40),dados=p_save,info=privado.info_ok(p_info),quando=now() where conta=c returning rev into r;
  return jsonb_build_object('ok',true,'rev',r);
end $$;

create function public.cinzas_sair(p_token text) returns jsonb language plpgsql security definer set search_path='' as $$
begin delete from privado.sessoes where token_h=privado.sha(coalesce(p_token,'')); return jsonb_build_object('ok',true); end $$;

create function public.cinzas_password(p_token text,p_antiga text,p_nova text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); h text; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  if length(coalesce(p_nova,'')) not between 6 and 72 then return jsonb_build_object('erro','pass'); end if;
  if privado.muitas('troca',c::text,8,interval '10 minutes') then return jsonb_build_object('erro','espera'); end if;
  select hash into h from privado.contas where id=c;
  if h<>extensions.crypt(privado.sha(coalesce(p_antiga,'')),h) then
    insert into privado.tentativas(tipo,chave) values('troca',c::text); return jsonb_build_object('erro','errado'); end if;
  update privado.contas set hash=extensions.crypt(privado.sha(p_nova),extensions.gen_salt('bf',10)) where id=c;
  delete from privado.sessoes where conta=c and token_h<>privado.sha(p_token);
  return jsonb_build_object('ok',true);
end $$;

-- só para o dono, no editor de SQL da Supabase: select privado.mudar_password('Nome','password nova');
create function privado.mudar_password(p_nome text,p_nova text) returns text language plpgsql set search_path='' as $$
declare c uuid; begin
  if length(coalesce(p_nova,'')) not between 6 and 72 then return 'a password tem de ter 6 a 72 letras'; end if;
  update privado.contas set hash=extensions.crypt(privado.sha(p_nova),extensions.gen_salt('bf',10)) where nome_k=lower(btrim(p_nome)) returning id into c;
  if c is null then return 'não há conta com esse nome'; end if;
  delete from privado.sessoes where conta=c; return 'feito'; end $$;

revoke all on all tables in schema privado from public,anon,authenticated;
revoke execute on all functions in schema privado from public,anon,authenticated;
revoke execute on function public.cinzas_ping(),public.cinzas_criar(text,text,text,bigint,jsonb,text),public.cinzas_entrar(text,text),public.cinzas_ler(text,integer),public.cinzas_guardar(text,integer,text,bigint,jsonb,text),public.cinzas_sair(text),public.cinzas_password(text,text,text) from public,authenticated;
grant execute on function public.cinzas_ping(),public.cinzas_criar(text,text,text,bigint,jsonb,text),public.cinzas_entrar(text,text),public.cinzas_ler(text,integer),public.cinzas_guardar(text,integer,text,bigint,jsonb,text),public.cinzas_sair(text),public.cinzas_password(text,text,text) to anon;
