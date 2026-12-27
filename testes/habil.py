"""Pinta em pixel art os ícones das habilidades, auras e suportes e grava icones/habil.webp + js/habil.js.
Corre depois de juntar uma habilidade: python3 testes/habil.py   (precisa do playwright e do Chrome)"""
import os,json,base64,sys
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(D)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox']);g=b.new_page()
    er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.set_content('<canvas></canvas>');g.add_script_tag(content=open(D+'/pintor.js').read()+'\n'+open(D+'/pintor-px.js').read()+'\n'+open(D+'/pintor-lista.js').read()+'\nwindow.I=I;window.pinta=pinta;');print(er)
    ks=g.evaluate("Object.keys(I)");C=12;N=56
    u=g.evaluate("""([ks,C,N])=>{const c=document.createElement('canvas');c.width=C*N;c.height=Math.ceil(ks.length/C)*N;const x=c.getContext('2d');x.imageSmoothingEnabled=false;ks.forEach((k,i)=>{try{x.drawImage(pinta(k),i%C*N,(i/C|0)*N,N,N)}catch(e){throw Error(k+' '+e.stack)}});return c.toDataURL('image/png')}""",[ks,C,N]);b.close()
import io;from PIL import Image
f=io.BytesIO();Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').save(f,'WEBP',lossless=True,quality=100,method=6);d=f.getvalue();open(R+'/icones/habil.webp','wb').write(d)
open(R+'/js/habil.js','w').write("'use strict';\n/* gerado por testes/habil.py */\nconst HABK="+json.dumps(ks,separators=(',',':'))+";\n");print(len(ks),'ícones',len(d)//1024,'KB')
