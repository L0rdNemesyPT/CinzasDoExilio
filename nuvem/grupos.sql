-- Cinzas do Exílio: grupos do co-op. Corre depois de base.sql e não mexe em nada do que lá está.
-- Só guarda quem está no grupo, os heróis que levam e a semente da dungeon: a luta corre em cada telemóvel.
create table privado.grupos(
  id uuid primary key default gen_random_uuid(),
  lider uuid not null references privado.contas on delete cascade,
  estado text not null default 'espera' check(estado in('espera','joga')),
  partida integer not null default 0,
  sem integer not null default 0,
  t0 timestamptz,
  def text,                             -- a dungeon escolhida por quem lidera
  pacs jsonb,                           -- os heróis com que a partida começou, por ordem
  mexeu timestamptz not null default now());
create table privado.grupo_m(
  conta uuid primary key references privado.contas on delete cascade,   -- uma conta só está num grupo
  grupo uuid not null references privado.grupos on delete cascade,
  ordem bigint generated always as identity,
  pronto boolean not null default false,
  pac text, info jsonb not null default '{}',
  visto timestamptz not null default now());
create index on privado.grupo_m(grupo);
create index on privado.grupos(lider);
create table privado.convites(
  grupo uuid not null references privado.grupos on delete cascade,
  para uuid not null references privado.contas on delete cascade,
  de uuid not null references privado.contas on delete cascade,
  quando timestamptz not null default now(),
  primary key(grupo,para));
create index on privado.convites(para);
create index on privado.convites(de);
alter table privado.grupos enable row level security;
alter table privado.grupo_m enable row level security;
alter table privado.convites enable row level security;

create function privado.gr_info(p jsonb) returns jsonb language sql immutable set search_path='' as
$$ select case when p is null or jsonb_typeof(p)<>'object' or length(p::text)>900 then '{}'::jsonb else p end $$;
create function privado.gr_ms(t timestamptz) returns bigint language sql immutable set search_path='' as
$$ select (extract(epoch from t)*1000)::bigint $$;
-- tira quem desapareceu, passa a liderança a quem entrou a seguir e fecha grupos vazios
create function privado.gr_limpa(p_grupo uuid) returns void language plpgsql set search_path='' as $$
declare g privado.grupos; l uuid; begin
  select * into g from privado.grupos where id=p_grupo for update; if g.id is null then return; end if;
  if g.estado='joga' and g.t0<now()-interval '20 minutes' then
    update privado.grupos set estado='espera',pacs=null where id=g.id; g.estado:='espera'; end if;
  delete from privado.grupo_m where grupo=g.id and visto<now()-case when g.estado='joga' then interval '10 minutes' else interval '5 minutes' end;
  select conta into l from privado.grupo_m where grupo=g.id order by (conta=g.lider and visto>now()-interval '90 seconds') desc,(visto>now()-interval '30 seconds') desc,ordem limit 1;
  if l is null then delete from privado.grupos where id=g.id;
  elsif l<>g.lider then update privado.grupos set lider=l where id=g.id; end if; end $$;
-- o que cada um vê: o seu grupo e os convites que tem
create function privado.gr_ve(p_conta uuid) returns jsonb language plpgsql set search_path='' as $$
declare g privado.grupos; r jsonb:=jsonb_build_object('ok',true,'agora',privado.gr_ms(clock_timestamp())); begin
  select q.* into g from privado.grupos q join privado.grupo_m m on m.grupo=q.id where m.conta=p_conta;
  if g.id is not null then r:=r||jsonb_build_object('g',jsonb_build_object('id',g.id,'estado',g.estado,'partida',g.partida,'t0',privado.gr_ms(g.t0),
    'm',(select jsonb_agg(jsonb_build_object('n',c.nome,'i',m.info,'p',m.pronto,'l',c.id=g.lider,'eu',c.id=p_conta,'on',m.visto>now()-interval '25 seconds') order by (c.id=g.lider) desc,m.ordem)
         from privado.grupo_m m join privado.contas c on c.id=m.conta where m.grupo=g.id),
    'c',(select coalesce(jsonb_agg(c.nome order by v.quando),'[]') from privado.convites v join privado.contas c on c.id=v.para where v.grupo=g.id and v.quando>now()-interval '10 minutes'))); end if;
  return r||jsonb_build_object('c',(select coalesce(jsonb_agg(jsonb_build_object('g',v.grupo,'n',c.nome) order by v.quando desc),'[]') from privado.convites v join privado.contas c on c.id=v.de
    where v.para=p_conta and v.quando>now()-interval '10 minutes' and v.grupo is distinct from g.id)); end $$;
create function privado.gr_sai(p_conta uuid) returns void language plpgsql set search_path='' as $$
declare g uuid; begin delete from privado.grupo_m where conta=p_conta returning grupo into g; if g is not null then perform privado.gr_limpa(g); end if; end $$;

create function public.cinzas_gr_ver(p_token text) returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); g uuid; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  update privado.grupo_m set visto=now() where conta=c returning grupo into g;
  if g is not null then perform privado.gr_limpa(g); end if;
  return privado.gr_ve(c); end $$;

create function public.cinzas_gr_criar(p_token text,p_info jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); g uuid; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  if privado.muitas('grupo',c::text,30,interval '1 hour') then return jsonb_build_object('erro','espera'); end if;
  insert into privado.tentativas(tipo,chave) values('grupo',c::text);
  delete from privado.grupos where mexeu<now()-interval '1 day' and not exists(select 1 from privado.grupo_m m where m.grupo=grupos.id and m.visto>now()-interval '1 day');
  delete from privado.convites where quando<now()-interval '1 day';
  perform privado.gr_sai(c);
  insert into privado.grupos(lider) values(c) returning id into g;
  insert into privado.grupo_m(conta,grupo,info) values(c,g,privado.gr_info(p_info));
  return privado.gr_ve(c); end $$;

create function public.cinzas_gr_convida(p_token text,p_nome text) returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); g uuid; o uuid; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  if privado.muitas('convite',c::text,20,interval '10 minutes') then return jsonb_build_object('erro','espera'); end if;
  insert into privado.tentativas(tipo,chave) values('convite',c::text);
  select grupo into g from privado.grupo_m where conta=c; if g is null then return jsonb_build_object('erro','sem_grupo'); end if;
  select id into o from privado.contas where nome_k=lower(btrim(regexp_replace(coalesce(p_nome,''),'\s+',' ','g')));
  if o is null then return jsonb_build_object('erro','sem_conta'); end if;
  if o=c then return jsonb_build_object('erro','eu'); end if;
  if exists(select 1 from privado.grupo_m where conta=o and grupo=g) then return jsonb_build_object('erro','ja'); end if;
  if (select count(*) from privado.grupo_m where grupo=g)>=4 then return jsonb_build_object('erro','cheio'); end if;
  insert into privado.convites(grupo,para,de) values(g,o,c) on conflict(grupo,para) do update set quando=now(),de=excluded.de;
  return privado.gr_ve(c); end $$;

create function public.cinzas_gr_responde(p_token text,p_grupo uuid,p_sim boolean,p_info jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); g privado.grupos; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  delete from privado.convites where grupo=p_grupo and para=c and quando>now()-interval '10 minutes';
  if not found then return privado.gr_ve(c)||jsonb_build_object('aviso','passou'); end if;
  if not p_sim then return privado.gr_ve(c); end if;
  perform privado.gr_limpa(p_grupo);
  select * into g from privado.grupos where id=p_grupo for update;
  if g.id is null then return privado.gr_ve(c)||jsonb_build_object('aviso','passou'); end if;
  if (select count(*) from privado.grupo_m where grupo=g.id)>=4 then return privado.gr_ve(c)||jsonb_build_object('aviso','cheio'); end if;
  if not exists(select 1 from privado.grupo_m where conta=c and grupo=g.id) then perform privado.gr_sai(c);
    insert into privado.grupo_m(conta,grupo,info) values(c,g.id,privado.gr_info(p_info)); end if;
  return privado.gr_ve(c); end $$;

-- sair, ou (só quem lidera) tirar alguém
create function public.cinzas_gr_sair(p_token text,p_fora text default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); o uuid; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  if p_fora is null then perform privado.gr_sai(c);
  else select m.conta into o from privado.grupo_m m join privado.contas k on k.id=m.conta join privado.grupos g on g.id=m.grupo where g.lider=c and k.nome=p_fora and m.conta<>c;
    if o is not null then perform privado.gr_sai(o); end if; end if;
  return privado.gr_ve(c); end $$;

-- p_pac é o herói tal como vai entrar; nulo deixa de estar pronto
create function public.cinzas_gr_pronto(p_token text,p_pac text,p_info jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  if p_pac is not null and not(length(p_pac) between 20 and 400000 and p_pac~'^CINZAS[01][.][A-Za-z0-9+/]+=*$') then return jsonb_build_object('erro','pac'); end if;
  update privado.grupo_m set pronto=p_pac is not null,pac=p_pac,info=privado.gr_info(p_info),visto=now() where conta=c;
  if not found then return privado.gr_ve(c)||jsonb_build_object('aviso','sem_grupo'); end if;
  return privado.gr_ve(c); end $$;

create function public.cinzas_gr_comeca(p_token text,p_def text) returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); g privado.grupos; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  if p_def is null or length(p_def) not between 2 and 20000 then return jsonb_build_object('erro','def'); end if;
  select * into g from privado.grupos where lider=c and exists(select 1 from privado.grupo_m m where m.conta=c and m.grupo=grupos.id) for update;
  if g.id is null then return jsonb_build_object('erro','lider'); end if;
  if g.estado='joga' and g.t0>now()-interval '3 seconds' then return jsonb_build_object('erro','a_comecar'); end if;
  if exists(select 1 from privado.grupo_m where grupo=g.id and (not pronto or pac is null or visto<now()-interval '40 seconds')) then return privado.gr_ve(c)||jsonb_build_object('erro','falta'); end if;
  update privado.grupos set estado='joga',partida=partida+1,sem=floor(random()*2000000000)::integer,t0=clock_timestamp()+interval '8 seconds',def=p_def,mexeu=now(),
    pacs=(select jsonb_agg(jsonb_build_object('n',k.nome,'p',m.pac) order by (m.conta=c) desc,m.ordem) from privado.grupo_m m join privado.contas k on k.id=m.conta where m.grupo=g.id) where id=g.id;
  return privado.gr_ve(c); end $$;

-- tudo o que é preciso para entrar na partida que começou
create function public.cinzas_gr_partida(p_token text) returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); g privado.grupos; n text; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  select q.* into g from privado.grupos q join privado.grupo_m m on m.grupo=q.id where m.conta=c;
  select nome into n from privado.contas where id=c;
  if g.id is null or g.estado<>'joga' or not g.pacs@>jsonb_build_array(jsonb_build_object('n',n)) then return jsonb_build_object('erro','passou'); end if;
  return jsonb_build_object('ok',true,'agora',privado.gr_ms(clock_timestamp()),'eu',n,'partida',g.partida,'sem',g.sem,'t0',privado.gr_ms(g.t0),'def',g.def,'pacs',g.pacs); end $$;

-- cheguei ao fim: preciso de voltar a dizer que estou pronto; o grupo volta à espera quando ninguém está lá dentro
create function public.cinzas_gr_fim(p_token text,p_partida integer) returns jsonb language plpgsql security definer set search_path='' as $$
declare c uuid:=privado.da_sessao(p_token); g uuid; begin
  if c is null then return jsonb_build_object('erro','sessao'); end if;
  select grupo into g from privado.grupo_m where conta=c;
  update privado.grupos set estado='espera',pacs=null where id=g and partida=p_partida and estado='joga'
    and (lider=c or not exists(select 1 from privado.grupo_m m where m.conta=lider and m.visto>now()-interval '45 seconds'));
  return privado.gr_ve(c); end $$;

revoke all on privado.grupos,privado.grupo_m,privado.convites from public,anon,authenticated;
revoke execute on all functions in schema privado from public,anon,authenticated;
do $$ declare f text; begin
  foreach f in array array['cinzas_gr_ver(text)','cinzas_gr_criar(text,jsonb)','cinzas_gr_convida(text,text)','cinzas_gr_responde(text,uuid,boolean,jsonb)','cinzas_gr_sair(text,text)','cinzas_gr_pronto(text,text,jsonb)','cinzas_gr_comeca(text,text)','cinzas_gr_partida(text)','cinzas_gr_fim(text,integer)'] loop
    execute 'revoke execute on function public.'||f||' from public,authenticated'; execute 'grant execute on function public.'||f||' to anon'; end loop; end $$;
