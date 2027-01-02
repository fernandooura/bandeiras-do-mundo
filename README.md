# Bandeiras do Mundo

Jogo de adivinhar bandeiras de países, em português, feito para o iPad.

Abra o link do GitHub Pages no Safari do iPad, toque em Compartilhar e depois em "Adicionar à Tela de Início". Depois da primeira abertura com internet, o jogo funciona offline.

Bandeiras: [flag-icons](https://github.com/lipis/flag-icons) (MIT). Mapa: [@svg-maps/world](https://github.com/VictorCazanave/svg-maps) (CC BY 4.0).

## Vrum Vrum! (jogo de dirigir)

Na pasta `carrinho/`, no ar em https://fernandooura.github.io/bandeiras-do-mundo/carrinho/ . A criança segura o iPad como um volante e gira para desviar dos obstáculos e pegar estrelas. Sem "game over": cada viagem termina chegando num lugar novo, e as estrelas desbloqueiam carros. Instale igual: Safari, Compartilhar, "Adicionar à Tela de Início". Dica: ative o Bloqueio de Rotação na Central de Controle antes de jogar.

## Detetives do Tempo (episódios sobre dinossauros)

Na pasta `dinossauros/`, no ar em https://fernandooura.github.io/bandeiras-do-mundo/dinossauros/ . Episódios animados e narrados, em 4 capítulos curtos, com pausas para a criança participar. Episódio 1: "O osso misterioso". Episódio 2: "Os primeiros moravam aqui". Episódio 3: "O gigante de Uberaba". Instale igual: Safari, Compartilhar, "Adicionar à Tela de Início". Ao mudar qualquer arquivo, suba a versão do cache em `dinossauros/sw.js`.

Todo toque responde exatamente onde o dedo toca: `tocado()`, em `dinossauros/ep1.js`, acerta pelo desenho do objeto, com folga de um dedo pequeno.

Narração: voz `pt_BR-faber-medium` do [Piper](https://github.com/OHF-Voice/piper1-gpl) (dados CC0). O dinossauro é o *Maxakalisaurus topai*, o "Dinoprata", achado em Prata (MG) em 1998. O do episódio 2 é o *Buriolestes schultzi*, de São João do Polêsine (RS), com cerca de 233 milhões de anos ([Pesquisa FAPESP](https://revistapesquisa.fapesp.br/en/the-first-land-of-the-dinosaurs/)). As pegadas de três dedos existem na mesma região, mas não se sabe de qual espécie são ([Ameghiniana](https://ameghiniana.org.ar/index.php/ameghiniana/article/view/729)), e o episódio diz isso. O episódio também o compara com o *Velociraptor*, da Mongólia e da China ([Museu de História Natural de Londres](https://www.nhm.ac.uk/discover/velociraptor-facts.html)). Regra para todos os episódios: um dinossauro pouco conhecido sempre aparece comparado com um famoso.

O do episódio 3 é o *Uberabatitan ribeiroi*, de Uberaba (MG), que podia chegar a uns 26 metros ([Wikipédia](https://en.wikipedia.org/wiki/Uberabatitan)). O ninho com dez ovos, de uns 12 cm, existe em Uberaba e é de titanossauro, de espécie desconhecida ([Scientific Reports](https://link.springer.com/article/10.1038/s41598-022-09125-9)); o episódio diz isso. Comparações: *Brachiosaurus* ([Museu de História Natural de Londres](https://nhm.ac.uk/discover/dino-directory/brachiosaurus.html)) e *Tyrannosaurus*, com uns 12 metros ([Australian Museum](https://australian.museum/learn/dinosaurs/fact-sheets/tyrannosaurus-rex/)).

Cada episódio tem um arquivo de cenas (`ep1.js`, `ep2.js`, `ep3.js`) e uma pasta de áudio (`ep1/`, `ep2/`, `ep3/`); `EPS`, em `app.js`, liga os dois. A partir do episódio 2 a narração é mais lenta, com pausas maiores.

## Cadê? (animais do fundo do mar)

Na pasta `mar/`, em https://fernandooura.github.io/bandeiras-do-mundo/mar/ . Para crianças de 2 anos, com um adulto ao lado: a voz pergunta "Cadê a tartaruga?" e a criança toca no animal certo. São 6 perguntas e o jogo termina. Começa com 3 animais na tela e vai até 5, conforme os acertos da vez anterior. Instale igual: Safari, Compartilhar, "Adicionar à Tela de Início". Ao mudar qualquer arquivo, suba a versão do cache em `mar/sw.js`.

O toque acerta pelo desenho do animal, com folga de 22 px: `tocado()`, em `mar/jogo.js`. Voz: [Supertonic 3](https://github.com/supertone-inc/supertonic) (MIT).
