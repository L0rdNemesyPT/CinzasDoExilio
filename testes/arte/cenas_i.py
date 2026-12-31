"""Imagens das dungeons: cenários e chefes tirados do próprio jogo por cenas.py (precisa do Playwright) e guardados em /tmp/cen.
K_<chefe>.png é o chefe recortado da cena com a luz e a sombra (transparente à volta) e K_<chefe>.json = [x dos pés, y dos pés, largura, altura].
python3 cenas_i.py ../.. [/tmp/cen]   escreve icones/ilus-dung.bin e js/ildk.js. d_<sítio> = cenário 640x333; b_<chefe> = chefe recortado; ILDP = onde ficam os pés no recorte."""
import sys,os,re,io,json,glob;from PIL import Image
RZ=os.path.abspath(sys.argv[1]);O=sys.argv[2] if len(sys.argv)>2 else '/tmp/cen';P={};A={}
def w(i,q):b=io.BytesIO();i.save(b,'WEBP',quality=q,method=6,alpha_quality=85);return b.getvalue()
for f in sorted(glob.glob(O+'/*_[0-9].png')):P['d_'+re.sub('_[0-9]$','',os.path.basename(f)[:-4])]=w(Image.open(f).convert('RGB').crop((0,4,640,337)),74)
for f in sorted(glob.glob(O+'/K_*.png')):n=os.path.basename(f)[2:-4];P['b_'+n]=w(Image.open(f),82);A[n]=json.load(open(f[:-3]+'json'))[:2]
open(RZ+'/icones/ilus-dung.bin','wb').write(b''.join(P.values()))
open(RZ+'/js/ildk.js','w').write("'use strict';\n/* gerado por testes/arte/cenas_i.py: cenários e chefes das dungeons, pela ordem em que estão em icones/ilus-dung.bin, e o sítio dos pés de cada chefe */\nconst ILDK=\""+' '.join(f'{k} {len(b)}' for k,b in P.items())+'",ILDP='+json.dumps(A,separators=(',',':'))+';\n');print(len(P),sum(map(len,P.values()))//1024,'KB')
