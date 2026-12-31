import sys;PT=sys.argv[1];BS=sys.argv[2].split(',') if len(sys.argv)>2 else None
exec(open('/tmp/shotE.py').read().replace('8124',PT))
import os;os.makedirs('/tmp/cen',exist_ok=True)
PK=dict(bosque=2,catedral=1,cidadela=1,coracao=0,costaM=2,cripta=2,dunas=1,esgoto=3,forja=3,fortaleza=1,gelo=0,jardim=0,minas=1,muralha=1,ossario=1,pantano=0,porto=0,praia=0,selva=1,solar=1,templo=1,trono=1,tumulo=2,vazio=1,vidro=1)
def f(pg):
    e=pg.evaluate;e("j=>{A=fixSave(JSON.parse(j));canSave=false;A.cfg.sg=0;GR.au=0;Object.assign(GR,GRP[2]);window.R0=Math.random}",open('/tmp/her/guerreiro_3.json').read())
    e("()=>{A=newAcc();A.heroes=[newHero('N','guerreiro')];A.cur=0;canSave=false;A.cfg.sg=0;hpBar=()=>{};ring=()=>{};GR.vx=0;window.NADA=g=>{g.box(0,0,0,.02,.02,.02,M.black)}}")
    print(e("()=>[tnLim,GR.ru,GR.lz]"))
    pg.add_style_tag(content='body *{visibility:hidden!important}#cv,#cvT{visibility:visible!important}')
    for b in BS or e("()=>Object.keys(BIO)"):
        e("b=>{goHome();closeS();let s=99;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647};const d=DUNG.find(d=>d.b===b)||DUNG[3];run({...d,b,id:null},null)}",b);pg.wait_for_function("mode==='play'&&!starting",timeout=120000);pg.wait_for_timeout(600)
        n=e("""()=>{window.DG0=window.DG0||drawGame;window.RAF=window.RAF||requestAnimationFrame;requestAnimationFrame=()=>0;G.mobs.length=0;G.dr&&(G.dr.length=0);const N=G.map.N,t=G.map.t,L=[];const fl=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&t[y*N+x]===FL;
          for(let y=3;y<N-3;y++)for(let x=3;x<N-3;x++){let ok=1;for(let a=-1;a<4;a++)for(let c=-1;c<4;c++)if(!fl(x+a,y+c))ok=0;if(!ok)continue;let w=0;for(let k=-3;k<6;k++){if(!fl(x-4,y+k)||!fl(x-3,y+k))w++;if(!fl(x+k,y-4)||!fl(x+k,y-3))w++}const dc=(G.map.deco||[]).filter(d=>Math.hypot(d.x-x,d.y-y)<6&&Math.hypot(d.x-x,d.y-y)>1.4&&d.x+d.y<x+y+3).length,pr=(G.map.deco||[]).some(d=>Math.hypot(d.x-x-.6,d.y-y-.6)<1.3)?-9:0;L.push([w*1+Math.min(dc,7)*1.6+pr,x+.5,y+.5])}
          L.sort((a,b)=>b[0]-a[0]);const R=[];for(const q of L)if(R.length<4&&!R.some(r=>Math.hypot(r[1]-q[1],r[2]-q[2])<5))R.push(q);window.Q_CE=R;return R.length}""")
        for i in ([PK[b]] if b in PK else range(n)):
            e("""i=>{const q=Q_CE[i];G.mobs.length=0;G.fx&&(G.fx.length=0);G.h.x=q[1];G.h.y=q[2];G.hk='nada';G.hfn=NADA;G.S.es=0;G.h.es=0;G.gd.length=0;G.pr.length=0;G.zn.length=0;for(const r of G.map.rooms)r.vis=true;setZoom(2);cam.z=2;const T=performance.now();for(let k=0;k<14;k++){G.mobs.length=0;cam.x=isoX(q[1],q[2]);cam.y=isoY(q[1],q[2])-34;DG0(T+k*33,.033)}}""",i)
            pg.screenshot(path=f'/tmp/cen/{b}_{i}.png')
        if len(sys.argv)>3 and n:# chefes, na mesma sala
            import base64,json
            for bs in e("()=>Object.keys(BOSS)"):
                r=e('''([bs,i])=>{if(!BMOD[bs])return null;const q=Q_CE[i];G.h.x=q[1];G.h.y=q[2];G.hk='B'+bs;G.hfn=BMOD[bs];G.h.dir=1;G.h.atk=0;G.h.mt=0;SPR.delete('u|B'+bs+'|1|i');const s=unitSpr('B'+bs,BMOD[bs],1,'i');const T=1e5;for(let k=0;k<4;k++){G.mobs.length=0;cam.x=isoX(q[1],q[2]);cam.y=isoY(q[1],q[2])-34;DG0(T+k*33,.033)}return[s.w,s.h,s.ax,s.ay,Math.round(isoX(q[1],q[2]))+OX,Math.round(isoY(q[1],q[2]))+OY,s.c.toDataURL()]}''',[bs,int(sys.argv[3])])
                if not r:print('sem',bs);continue
                pg.screenshot(path=f'/tmp/cen/B_{bs}.png');open(f'/tmp/cen/B_{bs}.json','w').write(json.dumps(r))
        e("()=>{requestAnimationFrame=RAF;Math.random=R0;G.done=1}");print(b,n,flush=True)
go(f,w=640,h=340,d=1)
