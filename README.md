# Cinzas do Exílio

RPG de ação em português, inspirado no Path of Exile 2, em que o herói luta sozinho. Tu tratas do equipamento, das gemas, da árvore de passivas e escolhes as dungeons, tudo a partir do Esconderijo.

Joga-se no browser, em https://l0rdnemesypt.github.io/CinzasDoExilio/, ou instalado no telemóvel: **Definições → Instalar o jogo**. Instalado, também abre sem internet.

## O que tem

- 10 classes e 26 Ascendências (3 em seis delas, 2 nas outras): Guerreiro, Arqueira, Feiticeira, Mercenário, Monge, Bruxa, Caçadora, Druida, Duelista e Sombra
- História em 6 vilas, uma por ato, com 19 personagens e 18 missões que dão bónus para sempre
- Templo Soterrado: constróis as salas num tabuleiro e depois entras nele; no fim está a Rainha Rubra
- 24 dungeons em 6 atos, Mapas de nível 1 a 16 e 9 chefes de topo (4 são os Finais, com fases e Únicos próprios)
- 3 Mestres do Atlas com 12 opções cada, zonas corrompidas com Nexos e Chefes Poderosos
- Fortaleza do Atlas com 14 divisões, 4 Reatores e Ório, o Arquiteto; Tábuas com 10 usos e vidas por mapa
- Exército com 6 tipos de tropas e cercos a 10 castelos
- 4 Provações com portas à escolha: cada uma traz uma bênção, uma maldição e um prémio
- Segundo conjunto de armas, companheiros animais e gatilhos que lançam feitiços sozinhos
- Mecânicas dentro das dungeons: Fenda, Ritual, Delírio, Abismo, Essências, Emboscadas, Exilados Rivais e Expedições
- 242 Únicos (23 habilidades próprias, conversões de elemento e desvantagens), árvore de passivas com 850 nós, encaixes de Joias e pontos por conjunto de armas, árvore do Atlas com 75 nós e 6 árvores de liga, 19 objetivos e 77 Desafios
- 14 tipos de evento nas dungeons, 12 santuários, 14 cofres e 77 modificadores de monstros
- 126 habilidades com requisitos e ficha, 31 auras, 149 suportes com 5 níveis (32 de Linhagem, só de chefes), também para auras e lacaios, espaços abertos com Orbes do Joalheiro, cargas, combos, qualidade das gemas e lacaios
- Bancada com orbes, essências, presságios, runas, unção de amuletos e reforja
- Reforja com materiais dos castelos: troca um atributo à escolha por outro, que fica preso para sempre

## Ficheiros

| Ficheiro | Para que serve |
|---|---|
| `index.html` | Página, estilos e estrutura dos menus |
| `js/render.js` | Motor que transforma modelos 3D em píxel isométrico |
| `js/models.js`, `js/look.js`, `js/look3.js` | Modelos de heróis, monstros, chefes, cenário, itens e ícones |
| `js/data.js`, `js/uniques.js`, `js/extra.js`, `js/leva3.js` | Conteúdo: habilidades, itens, dungeons, Únicos, classes, mecânicas |
| `js/itens.js`, `js/atlas.js`, `icones/itens.png` | Desenho dos ícones de itens e a imagem com todos já pintados |
| `js/heroi.js` | O herói: corpo, classes e cada peça de equipamento vestida; retrato dos menus |
| `js/monstros.js` | Desenho dos monstros, aliados, formas e chefes |
| `js/cenario.js` | Cenários: chão, paredes, objetos e miudezas de cada sítio |
| `js/graficos.js` | Qualidade dos gráficos de cada aparelho: Baixo, Médio e Alto |
| `js/suave.js` | Bevel e smooth shading das figuras, das paredes e do chão (só desenho) |
| `js/animar.js` | Posições intermédias das figuras e movimento contínuo entre passos (só desenho) |
| `js/reflexos.js` | Ondas e reflexos na água, lava viva e sombras das tochas e feitiços (só desenho) |
| `js/oclusao.js` | Ambient occlusion das figuras, do chão e de quem se mexe |
| `js/relevo.js` | Luz com relevo: normal map, roughness map e a passagem de WebGL |
| `js/particulas.js` | Partículas do ambiente, dos golpes, dos passos e do loot (só desenho) |
| `js/rasto.js` | Motion blur de figuras, projéteis e câmara (só desenho) |
| `js/procedural.js` | Plantas, raízes, fendas e cenas geradas a partir do mapa (só desenho) |
| `js/habfx.js` | O gesto de cada habilidade, por cima dos efeitos de base (só desenho) |
| `js/habfxc.js` | Combinações, cargas, Infusões e estados à vista (só desenho) |
| `js/cadeia.js` | Combinações: projéteis na Muralha de Chamas, Flecha Para-Raios, chão gelado e em choque |
| `js/cadeiad.js` | O desenho dessas combinações |
| `js/perchao.js` | Chão perigoso dos monstros, Orbe que responde a raios, Projétil Glacial e Estalo Elemental |
| `js/perchaod.js` | O desenho destas |
| `js/vfx.js`, `js/vfxh.js`, `js/vfxa.js` | Efeitos pintados na placa gráfica: os shaders, o que cada habilidade, zona, projétil e golpe mostra, e auras, estados e bosses. Só desenho; com `GR.vx` a 0 ficam os de `efeitos.js` e `habfx.js` |
| `js/ruido.js` | Ruído procedural: chão, paredes, névoa, líquidos e o escuro à volta do mapa |
| `js/chefes.js` | Golpes próprios dos chefes, avisos no chão e poças |
| `js/historia.js`, `js/vila.js` | História: falas, missões e bónus; cenário das vilas e conversas |
| `js/templo.js`, `js/temploui.js` | Templo Soterrado: tabuleiro, salas, Rainha, corrupção dupla; menus e modelos |
| `js/oficina.js`, `js/desenhador.js` | Entrada rápida nas dungeons: filas de pedidos, Workers que desenham em paralelo e guardam no aparelho, e sons calculados à parte. Um ficheiro novo que desenhe figuras, paredes ou chão tem de entrar na lista `DZL` de `desenhador.js` |
| `js/arte.js`, `js/artek.js`, `icones/arte-base.bin`, `icones/arte-unicos.bin` | Ilustrações de itens, orbes, runas, materiais, menus e molduras, raridades à vista e efeitos de equipar e recolher. O cabeçalho de `arte.js` explica como juntar uma peça nova |
| `js/ilusk.js`, `icones/ilus-base.bin`, `icones/ilus-unicos.bin` | O conjunto de ícones ilustrados, com os mesmos nomes do pixel art. Só o recebe quem o usa (`FE` em `sw.js`). Faz-se com `testes/arte/ilustra.py` (pintura) e `testes/arte/pacote_i.py` |
| `js/cores.js` | Cores que o herói usa ao vestir cada peça, tiradas dos ícones por `testes/arte/cores.py` |
| `js/habil.js`, `icones/habil.webp` | Ícones das habilidades, auras, suportes e salas do Templo, em pixel art |
| `js/arvoreui.js`, `js/ilutk.js`, `icones/ilus-arvore.bin` | A árvore de passivas ilustrada (só o aspeto; contas e toques em `passui.js`). A arte faz-se com `testes/arte/arvore_i.py`; os medalhões estão em `testes/pintor-arvore.js` |
| `js/atlasui.js`, `js/ilatk.js`, `icones/ilus-atlas.bin` | O Atlas ilustrado e as molduras da árvore de Bónus (só o aspeto; o mapa está em `mundo.js` e `mundoui.js`). A arte faz-se com `testes/arte/atlas_i.py`; os medalhões estão em `testes/pintor-atlas.js` |
| `js/dungui.js`, `js/ildk.js`, `icones/ilus-dung.bin` | As imagens das dungeons: cenário e chefe tirados do próprio jogo com `testes/arte/cenas.py` e empacotados com `testes/arte/cenas_i.py` |
| `js/partilha.js` | Gemas lapidadas partilhadas por todos os heróis (`A.gm`) e o que cada um pode usar |
| `js/hudui.js`, `js/ilgk.js`, `icones/ilus-hud.bin` | A barra de combate ilustrada, o minimapa em pergaminho e os símbolos no cenário (só o aspeto; os valores vêm de `js/barras.js`). Liga-se com `GR.hu`. A arte faz-se com `testes/arte/hud_i.py` (molduras em `figuras.h`) |
| `js/retratos.js`, `js/ilpk.js`, `icones/ilus-gente.bin` | O sistema central de retratos: heróis (id = classe) e toda a gente das vilas (id de `GEN`), molduras por tipo, expressão de cada fala e a janela de conversa. Só aspeto. Para juntar alguém: uma linha em `testes/arte/gente.py`, `retratos2.py final <id>`, `gente_i.py` e uma linha em `RETI`. Os rostos são esculpidos por `busto2.c` |
| `js/ecras.js`, `js/ilek.js`, `icones/ilus-ecras.bin` | As tropas ilustradas do Exército, os cenários do Exército, da Bancada e dos Desafios e o medalhão de cada desafio (`CHI`: id do desafio → ícone). Só aspeto: os ecrãs continuam escritos pelas funções de sempre. As imagens fazem-se com `testes/arte/ecras_i.py`. |
| `js/golpes.js` | Poses de ataque por arma (balanço, impacto, fim), variantes do golpe, modo de levar a arma a andar, andar de cada tipo de monstro e queda. Usado por `heroi.js` e `monstros.js`, também nos Workers. |
| `js/golpesd.js` | No jogo: escolhe a variante conforme a habilidade, acerta o ritmo e desenha as mortes por elemento. Só desenho. |
| `js/mapasui.js` | Mapas do Templo e da Fortaleza no estilo do Atlas. Só aspeto. |
| `js/equilibrio.js` | Afinações de equilíbrio num só sítio: força das habilidades, Vida dos chefes, dano por segundo mostrado e contas da mana. Mede-se com `node testes/equilibrio.js 60 3 saida.json` e joga-se a campanha sozinha com `node testes/simular.js <classe> <corridas>` |
| `js/ilushk.js`, `icones/ilus-habil.bin` | Os mesmos ícones, ilustrados. Faz-se com `python3 testes/arte/habil_i.py pacote`, depois de a forja desenhar as figuras (`figuras.py`, `figuras.h`). `testes/pintor-cam.js` anota a composição de `pintor-lista.js` e `testes/pintor-ilus.js` tem os que levam desenho próprio |
| `js/mundo.js` | Atlas: mundo sem fim, sítios, caminhos, Torres, Tábuas, Pedras-Guia, Sítios Únicos, missões de cada região e Esconderijos por descobrir |
| `js/mundoui.js` | Atlas: desenho do mapa, nevoeiro, missões e menus |
| `js/efeitos.js` | Efeitos das habilidades: explosões, raios, cortes, projéteis e zonas |
| `js/som.js` | Volumes, sons curtos e escolha da música |
| `js/compositor.js` | Os 9 temas e os instrumentos; corre num Worker |
| `letras/` | Tipos de letra do jogo (licença em `LICENCA.txt`) |
| `js/mecanica.js` | Fúria, Glória, Exposição, Infusões, Decomposição, Guarda e gritos |
| `js/afixos.js` | Atributos que saem nos itens: peças, escalões, níveis e valores do Path of Exile 2 |
| `js/mercado.js` | Mercado dos Exilados: oferta, vendas, encomendas, câmbio e avaliação de peças |
| `js/joias.js` | Troca direta de Joias: Baú, Herói e árvore |
| `js/coop.js` | Co-op: até 4 heróis na mesma dungeon, com a luta a correr igual em cada telemóvel |
| `js/coopui.js` | Co-op: grupo, convites, companheiros na dungeon e resumo. A base de dados está em `nuvem/grupos.sql` |
| `js/somloot.js` | Sons do loot, calculados por regras (corre também num Worker) |
| `js/ouveloot.js` | Que som toca cada coisa que cai, prioridades e volume |
| `js/cofre.js` | Cofre dos Únicos, limite do Baú, Recuperar e limpeza por todos os heróis |
| `js/terreno.js` | Terreno natural: relevo, materiais, caminhos e o mundo à volta das salas, pintados pela placa gráfica ao entrar |
| `js/terreno2.js` | Rochas e árvores naturais no lugar das paredes de sempre, e raios de luz |
| `js/objetos.js` | Edifícios, baús, bancas, eventos e decoração: modelos, materiais gastos e muralhas de blocos |
| `js/objvivo.js` | Chamas, fumo, portal e estandartes animados, baús que se abrem, brilho ao apanhar e a base dos objetos no terreno |
| `js/corpos.js` | Materiais gastos das figuras e a forma como cada uma cai |
| `js/poses.js` | Respiração, balanço dos golpes, reação ao dano, esquiva, caídos e entrada dos bosses |
| `js/orbes.js` | Orbe da Sorte e Orbe de Extração: regras, Estilhaços da Sorte, confirmação na Bancada e filtro |
| `js/encaixes.js` | Encaixes como no PoE2: limites, Estilhaços, peças Excecionais e fila na ficha |
| `js/novoatlas.js` | Novo Atlas: recomeça só o mapa e guarda tudo o resto |
| `js/perigo.js` | Dificuldade do Atlas: curva das Pedras-Guia, níveis de Perigo, prémios e Únicos do Perigo |
| `js/atlarv.js`, `js/atlarvui.js` | Árvore do Atlas, árvores de liga e objetivos: dados, pontos, efeitos e ecrã |
| `js/mestres.js`, `js/mestresui.js` | Mestres do Atlas, zonas corrompidas, Nexos e Chefes Poderosos |
| `js/fortes.js`, `js/fortaleza.js`, `js/fortalezaui.js` | Fortaleza, Tábuas nos mapas, Pedras-Guia corrompidas e vidas |
| `js/menus.js` | Desenho dos menus: Herói, Baú, Gemas, Bancada, Dungeons, Ascendência e Definições por separadores |
| `js/habpoe.js`, `js/habpoeg.js`, `js/habpoed.js`, `js/habfich.js` | Habilidades à maneira do Path of Exile 2: requisitos, crescimento, Combo, gás, canalizadas, maldições e auras; motor, desenho e fichas |
| `js/finais.js` | Os Finais: selos, chefes, Únicos e Desafios |
| `js/ascend.js`, `js/ascendg.js`, `js/ascendd.js` | Seis Ascendências novas: dados, efeitos na dungeon e desenho |
| `js/reforja.js` | Materiais de cerco, atributos presos e atributos Forjados em Sangue |
| `js/pares.js` | Comparação de anéis e elixires com os dois que estão equipados |
| `js/finaisg.js` | Golpes dos Finais e mudanças de fase |
| `js/fasesc.js` | Chefes da campanha: fases, falas, golpes novos e apresentação |
| `js/arenasc.js` | Arenas que mudam: partes do chão, ritmo, dano e como o herói foge |
| `js/arenascd.js` | Arenas que mudam: desenho do chão, faíscas e luz |
| `js/segredos.js`, `js/segredosg.js` | Chefes secretos: pistas, condições, Únicos, golpes, fases e prémios |
| `js/orbesm.js`, `js/orbesmui.js` | Orbes Maiores e Perfeitos, Fratura e Visão: regras e Bancada |
| `js/craft2.js`, `js/craft2ui.js` | Catalisadores, níveis das Essências, escolha dos Ossos Antigos e receitas |
| `js/filtro.js` | Filtro de loot por atributos: etiquetas, escalão e classe |
| `js/unicos2.js` | Revisão dos Únicos e subida dos que já estão nos saves |
| `js/suppoe.js`, `js/suppoeg.js`, `js/supfich.js` | Suportes à maneira do Path of Exile 2: dados e regras, motor e menus |
| `js/unpoe.js`, `js/unpoeg.js` | Únicos à maneira do Path of Exile 2: efeitos, habilidades próprias, peças novas e motor |
| `js/runas.js`, `js/runaui.js` | 98 runas (4 escalões, Antigas, Nobres, Núcleos e Ídolos): dados, origem e Bancada |
| `js/gemas.js` | Cargas, combos, qualidade, suportes, Linhagem, habilidades e lacaios |
| `js/arvore.js` | Anéis de fora da árvore, fundamentais, Joia do Tempo e repor passivas |
| `js/ia.js` | Como lutam os monstros: o papel de cada criatura, grupos, rondas, emboscadas e manhas |
| `js/defesa.js` | Guarda do escudo, aparar, atordoar em dois níveis e dificuldade Normal e Difícil |
| `js/modmob.js` | Modificadores dos monstros e estados no herói |
| `js/eventos.js`, `js/eventosd.js` | Eventos das dungeons (santuários, cofres, espíritos, círculos…), desenho deles e Guia |
| `js/efeitos2.js` | Totens, feixes, chuvas, marcas nos inimigos e modelos dos lacaios |
| `js/calc.js` | Contas: atributos, dano, artesanato, árvore |
| `js/sim.js` | A dungeon: mapa, combate, decisões do herói, loot |
| `js/draw.js` | Câmara e desenho |
| `js/barras.js` | Barras e informação durante a dungeon |
| `js/ui.js`, `js/ui3.js` | Menus e ciclo do jogo |
| `js/save.js` | Gravação automática no aparelho e código de save |
| `js/nuvem.js` | Menu inicial, conta (nome e password) e gravação na nuvem |
| `nuvem/base.sql` | Base de dados na Supabase: tabelas, funções e regras |
| `js/bau.js` | Baú: separadores, procura, ordem, escolher várias, limpar, recomprar, materiais e menu rápido |
| `js/gemui.js` | Painel de habilidades: os 9 espaços, lapidar, coleção, suportes recomendados e arma por habilidade |
| `js/heroui.js` | Menu do Herói: equipamento, atributos e a origem de cada valor |
| `js/passui.js` | Árvore de passivas: procura, sugestões, plano, desfazer e resumo |
| `js/mercui.js` | Mercado dos Exilados: comprar, vender e encomendas |
| `js/paineis.js` | Menu por grupos, Desafios e Registo, coleção de Únicos e resumo do fim da dungeon |
| `js/versao.js` | Número da versão, data e novidades (sobe a cada envio) |
| `js/instalar.js`, `sw.js`, `manifest.webmanifest`, `icones/` | Instalar no telemóvel, jogar sem internet e atualizar |
| `testes/icones.js` | Volta a pintar os ícones; corre depois de juntar ou mudar itens, antes do `versao.js` |
| `testes/arte/` | A oficina das ilustrações: `pecas.py` (itens), `materiais.py` (orbes, runas, gemas, materiais) e `unicos.py` dizem o que é cada peça, os `.h` têm as formas e `faz.sh` desenha tudo ou só uma parte |
| `testes/habil.py` | Volta a pintar os ícones das habilidades (`pintor.js` é o motor, `pintor-px.js` transforma-o em pixel art, `pintor-lista.js` tem os desenhos); corre depois de juntar habilidades, auras, suportes ou salas |
| `testes/versao.js` | Atualiza a lista de ficheiros em `sw.js` |
| `testes/simular.js` | Joga a campanha sozinho para testar bugs e equilíbrio |
| `testes/combos.js` | Conjuntos ao acaso de habilidades, suportes e auras, à procura de erros |
| `testes/atributos.js` | Gera peças, usa todas as moedas e confirma prefixos e sufixos |
| `testes/unicos.js`, `testes/arena2.js` | Testa todos os Únicos e cada efeito especial em combate |
| `testes/monstros.js`, `testes/chefes.js` | Testa os modificadores dos monstros e os golpes especiais dos chefes |
| `testes/comparar.js` | Equipa peças que o jogo diz serem melhores e mede em combate se o são |
| `testes/atlas.js` | Confirma as Pedras-Guia, as passivas do Atlas, os Mestres, os Sítios Únicos e as Tábuas |
| `testes/passivas.js`, `testes/auras.js` | Testa as passivas, as Ascendências, as auras e as suportes delas |
| `testes/ia.js` | Põe cada papel dos monstros em combate e confirma o que faz |
| `testes/defesa.js` | Confirma a guarda, o aparar, o atordoar e a dificuldade |
| `testes/fases.js` | Confirma as fases, as falas e a Vida dos chefes da campanha |
| `testes/arenas.js` | Confirma que há sempre chão livre perto e que o herói sai a tempo |
| `testes/segredos.js` | Confirma quando os chefes secretos aparecem, as fases e os prémios |
| `testes/orbes.js` | Confirma os escalões, a Fratura, a Visão e as quedas dos orbes novos |
| `testes/receitas.js` | Confirma os Catalisadores, as Essências, os Ossos e as receitas |
| `testes/saves.js` | Estraga cada campo de um progresso e confirma que o jogo abre sempre |
| `testes/mapas.js` | Gera quase 2000 mapas e confirma que se chega a tudo |
| `testes/arena.js` | A arena de testes usada por `combos.js` |

Os afixos dos itens são guardados pela posição na lista. **Junta sempre os novos no fim**, senão os itens dos saves antigos mudam. O mesmo vale para os nós da árvore.

## Testar

```
node testes/simular.js guerreiro 60
```

Classes: `guerreiro`, `arqueira`, `feiticeira`, `mercenario`, `monge`, `bruxa`, `cacadora`, `druida`, `duelista`, `sombra`. O número é a quantidade de dungeons.

## Antes de enviar uma versão nova

```
node testes/versao.js
```

Sem isto, quem tem o jogo instalado continua na versão antiga.

## Contas e nuvem

Cada jogador cria uma conta com nome e password, sem email. O jogo grava no aparelho e, logo a seguir, na nuvem (Supabase, projeto "Cinzas do Exilio"). A gravação da nuvem prevalece; a do aparelho só segue para lá se for a continuação direta dela, por exemplo depois de jogar sem internet.

- As passwords não ficam guardadas, só o resumo bcrypt delas. As tabelas estão num esquema privado e o jogo só lá chega pelas funções `cinzas_*`.
- A chave em `js/nuvem.js` é a pública (`sb_publishable_`). Nunca pôr aqui a chave secreta.
- Se um jogador se esquecer da password, o dono pode dar-lhe outra no editor de SQL da Supabase: `select privado.mudar_password('Nome','password nova');`
- `privado.copias` guarda as últimas 4 cópias antigas de cada jogo, com pelo menos 12 horas entre elas.
