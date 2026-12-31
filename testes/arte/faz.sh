#!/bin/bash
# Desenha todas as ilustrações e escreve icones/arte-base.bin, icones/arte-unicos.bin e js/artek.js.
# A forja calcula a forma, a luz e o material de cada ponto; pixel.py transforma isso em pixel art de 56x56.
# Precisa de gcc com OpenMP, Python com numpy, OpenCV e Pillow. Demora cerca de 20 minutos.
# Só uma parte:  bash faz.sh '^espada'   (desenha as peças com esse nome e volta a juntar tudo)
cd "$(dirname "$0")"; mkdir -p cru simb
gcc -O3 -march=native -ffast-math -fopenmp -w forja2.c -o forja2 -lm; gcc -O3 -march=native -ffast-math -fopenmp -w pecas.c -o forja -lm
R="${1:-.}"
[ "$R" = . ] && ./forja 448 mheroi mbau mportal mgemas marvore mroda mtrofeu mvila mtemplo mbancada mexer muniq mvolta mouro livro f0 f1 f2 f4 pedra
R="$R" python3 - <<'P'
import importlib,oficina,os,re
r=re.compile(os.environ['R'])
for m in('pecas','materiais','unicos','figuras'):
    L=list(importlib.import_module(m).L);oficina.forja([x for x in L if r.search(x.split('|')[0])],448);open(m+'.lista','w').write('\n'.join(x.split('|')[0] for x in L))
P
python3 pacote.py ../..
python3 pacote_i.py ../..   # o conjunto ilustrado
python3 cores.py ../..      # cores do equipamento no herói
python3 habil_i.py pacote ../..   # habilidades, auras e suportes ilustrados (precisa do playwright e do Chrome)
python3 arvore_i.py ../..        # árvore de passivas
