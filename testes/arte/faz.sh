#!/bin/bash
# Desenha todas as ilustrações e escreve icones/arte-base.bin, icones/arte-unicos.bin e js/artek.js.
# Precisa de gcc com OpenMP, Python com numpy, OpenCV e Pillow. Demora cerca de meia hora.
# Só uma parte:  bash faz.sh '^espada'   (desenha as peças com esse nome e volta a juntar tudo)
cd "$(dirname "$0")"; mkdir -p cru simb
gcc -O3 -march=native -ffast-math -fopenmp -w forja2.c -o forja2 -lm; gcc -O3 -march=native -ffast-math -fopenmp -w pecas.c -o forja -lm
R="${1:-.}"
[ "$R" = . ] && ./forja 640 mheroi mbau mportal mgemas marvore mroda mtrofeu mvila mtemplo mbancada mexer muniq mvolta mouro livro f0 f1 f2 f3 f4 f5 pedra
R="$R" python3 - <<'P'
import importlib,oficina,os,re
r=re.compile(os.environ['R'])
for m in('pecas','materiais','unicos'):
    L=list(importlib.import_module(m).L);oficina.forja([x for x in L if r.search(x.split('|')[0])],480);open(m+'.lista','w').write('\n'.join(x.split('|')[0] for x in L))
P
python3 pacote.py ../..
