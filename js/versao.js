'use strict';
/* aviso único a quem tinha mais de 9 coisas ligadas quando os espaços mudaram */
const _ghV=goHome;goHome=function(){_ghV.apply(this,arguments);const H=Hc();if(H&&H.nvs)setTimeout(()=>{const H=Hc();if(mode!=='home'||popK||sheet||!H||!H.nvs)return;const n=H.nvs;delete H.nvs;save();pop('nvs',`<h3 style="margin-top:0">9 espaços de gema</h3><p>Como no Path of Exile 2, as habilidades e as auras partilham agora 9 espaços.</p><p>${H.n} tinha mais do que isso: ${n===1?'a última habilidade saiu':'as últimas '+n+' habilidades saíram'} da barra. ${n===1?'Continua aprendida':'Continuam aprendidas'} e podes trocar nas Gemas quando quiseres.</p><button class="btn gold wide" data-a="closeP">Percebi</button>`)},900)};
/* Versão que o jogador vê nas Definições. Em cada envio: sobe `n`, muda a data e escreve as novidades em cima. */
const VER={n:'1.53',d:'27 de dezembro de 2026',nv:[
 ['1.53',['Partículas: faíscas, estilhaços, fumo, neve, folhas, areia e pó nos passos','Motion Blur em projéteis, saltos e investidas','Cenário gerado por regras: ervas que abanam, raízes, fendas, cristais e pequenas cenas nas salas','Tudo se liga e desliga nas Definições, em Ecrã']],
 ['1.52',['Emissive Bloom: feitiços, chamas, lava, runas e janelas brilham à volta','Subsurface Scattering: a luz atravessa asas, pele, folhas, neve e gelo','Os dois ligam-se nos gráficos Altos e podes desligá-los à mão']],
 ['1.51',['Ambient Occlusion: cantos, juntas e debaixo das coisas ficam mais escuros','Heróis, monstros, baús e loot assentam no chão','Liga e desliga em Sombras de contacto, nas Definições']],
 ['1.50',['Luz com relevo: normal map em figuras, paredes e chão','Roughness map: aço, ouro, gelo, vidro e pedra molhada brilham, pano e terra não','Tochas, feitiços e o herói iluminam cada coisa conforme a sua forma','Gráficos Baixo, Médio ou Alto nas Definições, em Ecrã, para cada aparelho']],
 ['1.49',['Chão com manchas, desgaste, musgo, areia e neve feitos por ruído procedural','Névoa que se mexe, à maneira de cada sítio, e o escuro à volta deixou de ser liso','Paredes gastas, água e lava com ondas, tochas que tremem','Detalhe do cenário nas Definições, em Ecrã','O botão Dispensar do Exército voltou a funcionar']],
 ['1.48',['Fim da dungeon com tempo, dano por habilidade e o que te derrotou','Desafios: receber tudo de uma vez e um Registo do que já fizeste','Únicos com procura e filtro do que falta','Menu por grupos, avisos só para o que podes fazer e várias correções']],
 ['1.47',['Encomendas novas: até 4 atributos com exigência, ou um Único pelo nome','Três propostas por encomenda, e três encomendas ao mesmo tempo','Mercado com procura, pechinchas e peças guardadas','Mudar o preço do que tens à venda e ver quanto deve demorar']],
 ['1.46',['Árvore de passivas com procura que acende os nós','Sugestões com o dano e a defesa que ganhas em cada notável','Plano: marcas o que queres e segues o caminho','Desfazer, retirar um ramo inteiro e resumo do que a árvore te dá']],
 ['1.45',['Herói com o equipamento e os atributos no mesmo ecrã','Toca num valor para veres de onde vem cada parte','Vê quanto dano e defesa perdes sem cada peça']],
 ['1.44',['Painel de habilidades como no Path of Exile 2: os 9 espaços numa só lista, com os suportes ao lado','Suportes recomendados num toque, e lapidar um suporte novo já no espaço','Lapidar por tipo de arma e Coleção com tudo o que aprendeste','Escolher a arma que cada habilidade usa']],
 ['1.43',['Botão para fundir as Pedras-Guia todas de uma vez']],
 ['1.42',['Botão para fundir as runas todas de uma vez']],
 ['1.41',['Vender ou desmanchar uma peça volta ao Baú, sem abrir outra']],
 ['1.40',['Baú arrumado: peças, orbes, runas e mapas, cada coisa no seu lugar','Separadores teus, com nome, cor e regra','Procura, ordem e escolha de várias peças de uma vez','Recomprar o que vendeste e menu rápido em todos os ecrãs']],
 ['1.39',['9 espaços de gema, partilhados por habilidades e auras','Espírito e custos das auras como no Path of Exile 2','Versão, novidades e procura de atualizações nas Definições']],
 ['1.38',['98 runas: 4 escalões, Antigas, Nobres, Núcleos e Ídolos','Chefes e mapas altos mais difíceis']],
 ['1.37',['242 Únicos, com efeitos próprios e habilidades lançadas sozinhas','Bordões Únicos para o Monge']],
 ['1.36',['149 suportes com 5 níveis','Orbes do Joalheiro para abrir espaços de suporte','Suportes em auras e lacaios']]]};
