# Cinzas do Exílio

RPG de ação em português, inspirado no Path of Exile 2, em que o herói luta sozinho. Tu tratas do equipamento, das gemas, da árvore de passivas e escolhes as dungeons, tudo a partir do Esconderijo.

Joga-se no browser, em https://l0rdnemesypt.github.io/CinzasDoExilio/, ou instalado no telemóvel: **Definições → Instalar o jogo**. Instalado, também abre sem internet.

## O que tem

- 6 classes com 2 Ascendências cada: Guerreiro, Arqueira, Feiticeira, Mercenário, Monge e Bruxa
- 16 dungeons em 4 atos, 4 Provações, Mapas de nível 1 a 15 e 5 chefes de topo
- Mecânicas dentro das dungeons: Fenda, Ritual, Delírio, Abismo, Essências, Emboscadas e Exilados Rivais
- 129 Únicos, árvore de passivas com encaixes de Joias, árvore do Atlas e 29 Desafios
- Bancada com orbes, essências, presságios, runas, unção de amuletos e reforja

## Ficheiros

| Ficheiro | Para que serve |
|---|---|
| `index.html` | Página, estilos e estrutura dos menus |
| `js/render.js` | Motor que transforma modelos 3D em píxel isométrico |
| `js/models.js`, `js/look.js` | Modelos de heróis, monstros, chefes, cenário, itens e ícones |
| `js/data.js`, `js/uniques.js`, `js/extra.js` | Conteúdo: habilidades, itens, dungeons, Únicos, classes, mecânicas |
| `js/calc.js` | Contas: atributos, dano, artesanato, árvore |
| `js/sim.js` | A dungeon: mapa, combate, decisões do herói, loot |
| `js/draw.js` | Câmara e desenho |
| `js/ui.js` | Menus e ciclo do jogo |
| `js/save.js` | Gravação automática no aparelho e código de save |
| `js/instalar.js`, `sw.js`, `manifest.webmanifest`, `icones/` | Instalar no telemóvel, jogar sem internet e atualizar |
| `testes/versao.js` | Atualiza a lista de ficheiros em `sw.js` |
| `testes/simular.js` | Joga a campanha sozinho para testar bugs e equilíbrio |

Os afixos dos itens são guardados pela posição na lista. **Junta sempre os novos no fim**, senão os itens dos saves antigos mudam. O mesmo vale para os nós da árvore.

## Testar

```
node testes/simular.js guerreiro 60
```

Classes: `guerreiro`, `arqueira`, `feiticeira`, `mercenario`, `monge`, `bruxa`. O número é a quantidade de dungeons.

## Antes de enviar uma versão nova

```
node testes/versao.js
```

Sem isto, quem tem o jogo instalado continua na versão antiga.
