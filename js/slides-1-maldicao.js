/* Missão 1: a maldição do console (páginas 4 a 19 do PDF de 28/11; 4 a 25 do de 29/11). */
(function () {
  'use strict';
  var K = 'Missão 1 · ';

  cartela(4, 'm1', {
    m: 1, num: '01', kicker: 'Missão 1', titulo: 'A maldição<br>do <em>console</em>',
    sub: 'Dar instruções ao computador · Conhecer o Java · Escrever o primeiro programa',
    img: 'm1', trilha: 1,
    alt: 'Sala de controle congelada, à noite: um computador antigo e enorme coberto de gelo e pingentes, com a tela apagada, rolos de fita e um cordão de lâmpadas de Natal apagadas. O Duke ilumina a máquina com uma lanterna.'
  });

  /* 5 ---------------------------------------------------------------- */
  ficha(5, 'instrucoes', {
    m: 1, kicker: K + 'Dando instruções', titulo: 'Como o Duke encontra um <em>presente?</em>',
    arranjo: 'lado', classe: 'q--instrucoes',
    corpo:
      '<div class="col c7">' +
      tx('O Duke pede', '“Agente, busque a bicicleta da Ana no depósito!” Mas o computador só faz o que mandamos, na ordem em que mandamos.') +
      lista([
        'Vá em direção às prateleiras de presentes.',
        'Procure o presente com o nome correto.',
        'Confira a etiqueta: é mesmo da Ana?',
        'Leve o presente até a bancada.'
      ], { passo: 1, classe: 'ordem' }) +
      pil('E se o passo 4 viesse antes do 1?', '', 5) +
      '</div>' +
      '<div class="planta" aria-hidden="true">' +
      '<p class="planta__rot">Depósito · percurso</p>' +
      '<svg class="planta__mapa" viewBox="0 0 520 560">' +
      '<path class="planta__trilho" d="M80 500 L80 390 L260 390 L260 210 L440 210 L440 80" />' +
      '<path class="planta__rota" d="M80 500 L80 390 L260 390 L260 210 L440 210 L440 80" />' +
      '<path class="planta__atalho" d="M80 500 C 240 470 400 300 440 80" />' +
      '<g class="planta__no planta__no--1"><circle cx="80" cy="390" r="28"/><text x="80" y="402">1</text></g>' +
      '<g class="planta__no planta__no--2"><circle cx="260" cy="390" r="28"/><text x="260" y="402">2</text></g>' +
      '<g class="planta__no planta__no--3"><circle cx="260" cy="210" r="28"/><text x="260" y="222">3</text></g>' +
      '<g class="planta__no planta__no--4"><circle cx="440" cy="80" r="28"/><text x="440" y="92">4</text></g>' +
      /* o nome de cada lugar entra na etapa do passo dele: na etapa 0 a planta não entrega a ordem */
      '<text class="planta__leg" data-passo="1" x="96" y="342">prateleiras</text><text class="planta__leg" data-passo="2" x="260" y="448">presente</text>' +
      '<text class="planta__leg" data-passo="3" x="260" y="162">etiqueta</text><text class="planta__leg" data-passo="4" x="340" y="52">bancada</text>' +
      '<text class="planta__leg" x="150" y="530">entrada</text>' +
      '</svg>' +
      '<img class="planta__agente" src="img/duke.webp" width="420" height="548" alt="">' +
      '<p class="planta__erro">Chegou à bancada de mãos vazias.</p>' +
      '</div>',
    notas: 'Os quatro lugares começam em branco: antes de cada etapa, peça para a turma ditar o próximo passo. Depois mostre a ordem certa.'
  });

  /* 6 ---------------------------------------------------------------- */
  function ico(d, larg) { return '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + (larg || 3.4) + '" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  ficha(6, 'ponte', {
    m: 1, kicker: K + 'Dando instruções', titulo: 'Computadores obedecem, mas <em>não adivinham</em>',
    classe: 'q--ponte',
    corpo:
      '<p class="lead">Para dar ordens a um computador usamos uma <b>linguagem de programação</b>: um jeito de escrever comandos que ele consegue entender e executar.</p>' +
      '<div class="ponte">' +
      card('Sua ideia', '“Mostre uma mensagem de Natal”', { classe: 'ponte__no', icone: ico('M24 5a13 13 0 0 0-7 24v5h14v-5a13 13 0 0 0-7-24zM18 39h12M20 44h8') }) +
      '<i class="ponte__seta" style="--n:0"></i>' +
      card('A ponte', 'A linguagem de programação', { classe: 'ponte__no ponte__no--meio card--cor', icone: ico('M17 12L6 24l11 12M31 12l11 12-11 12M27 8l-6 32') }) +
      '<i class="ponte__seta" style="--n:1"></i>' +
      card('O computador', 'Executa exatamente o que foi escrito', { classe: 'ponte__no', icone: ico('M8 26l11 11L41 12', 5) }) +
      '</div>'
  });

  /* 7 ---------------------------------------------------------------- */
  cartela(7, 'prazer-java', {
    m: 1, kicker: 'Que linguagem é essa?', titulo: 'Prazer,<br><em>Java!</em>',
    sub: 'A linguagem que vamos usar hoje, e a casa do Duke.',
    img: 'java',
    alt: 'Mesa de espião à noite: uma xícara de café fumegante, um mapa dobrado de uma ilha tropical, grãos de café, um envelope lacrado e uma lupa. O Duke faz sinal de positivo.'
  });

  /* 8 ---------------------------------------------------------------- */
  ficha(8, 'o-que-e-java', {
    m: 1, kicker: K + 'Conhecendo o Java', titulo: 'O que é <em>Java?</em>',
    arranjo: 'lado', classe: 'q--java',
    corpo:
      '<div class="col c6">' +
      '<article class="card card--texto"><p>Uma linguagem de programação usada para criar aplicativos, sistemas e programas de todo tipo.</p>' +
      '<p>Com Java transformamos ideias em programas: organizamos informações, automatizamos tarefas e resolvemos problemas do dia a dia.</p></article>' +
      '</div>' +
      '<div class="col c4">' +
      perg('Por que se chama <b>Java</b>?', 'Java é uma ilha da Indonésia famosa pelo café. Por isso o símbolo da linguagem é uma xícara fumegante.', 1, { tom: 'ok', classe: 'perg--pilha' }) +
      '<div class="xicara" aria-hidden="true"><i class="xicara__f" style="--n:0"></i><i class="xicara__f" style="--n:1"></i><i class="xicara__f" style="--n:2"></i><img src="img/fig-xicara.webp" alt=""></div>' +
      '</div>'
  });

  /* 10 --------------------------------------------------------------- */
  ficha(10, 'historia-java', {
    m: 1, kicker: K + 'Conhecendo o Java', titulo: 'A história do Java: de <em>Oak</em> a Java!',
    classe: 'q--linha-tempo',
    corpo:
      '<div class="tempo">' +
      cena('historia', 'Quatro vinhetas em linha: um sol nascendo atrás de um laboratório, um carvalho, uma xícara de café fumegante e um computador de 1995.', 'tempo__img') +
      '<i class="tempo__capa tempo__capa--1" aria-hidden="true"></i><i class="tempo__capa tempo__capa--2" aria-hidden="true"></i><i class="tempo__capa tempo__capa--3" aria-hidden="true"></i>' +
      '<ol class="tempo__marcos">' +
      '<li><b>1991</b><span>Sun Microsystems</span></li>' +
      '<li data-passo="1"><b>Oak</b><span>o primeiro nome</span></li>' +
      '<li data-passo="2"><b>Java</b><span>o nome que ficou</span></li>' +
      '<li data-passo="3"><b>1995</b><span>Apresentação pública</span></li>' +
      '</ol>' +
      '</div>' +
      '<p class="lead lead--p">Em 1991, na Sun Microsystems, <b>James Gosling</b> e sua equipe queriam uma tecnologia para aparelhos eletrônicos. A linguagem nasceu como <b>Oak</b>, virou <b>Java</b> e foi apresentada ao público em 1995.</p>'
  });

  /* 9 (no PDF de 29/11 vem depois da história do Java) -------------- */
  ficha(9, 'onde-java', {
    m: 1, kicker: K + 'Conhecendo o Java', titulo: 'Onde encontramos <em>Java?</em>',
    classe: 'q--onde',
    corpo: '<div class="g2 alvos">' +
      card('Bancos', 'Sistemas e aplicativos de bancos, como Caixa e Itaú', { icone: ico('M12 22h24v18H12zM17 22v-6a7 7 0 0 1 14 0v6M24 29v5') }) +
      card('Jogos', 'O Minecraft: Java Edition, o Minecraft original de computador', { icone: ico('M16 10l22 14-22 14z') }) +
      card('Celulares Android', 'Muitos aplicativos Android foram escritos em Java', { icone: ico('M15 6h18a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM21 36h6') }) +
      card('Empresas', 'Sistemas de lojas, hospitais e órgãos do governo', { icone: ico('M10 14c0-3 6-5 14-5s14 2 14 5-6 5-14 5-14-2-14-5zM10 14v20c0 3 6 5 14 5s14-2 14-5V14M10 24c0 3 6 5 14 5s14-2 14-5') }) +
      '</div>'
  });

  /* 11 --------------------------------------------------------------- */
  ficha(11, 'onde-programar', {
    m: 1, kicker: 'Nosso primeiro contato com o Java', titulo: 'Onde vamos programar? Não precisa <em>instalar nada!</em>',
    classe: 'q--onde-programar',
    corpo:
      '<div class="navegador">' +
      '<p class="navegador__rot">Abra no navegador</p>' +
      '<p class="navegador__url"><span class="navegador__txt">onecompiler.com/java</span></p>' +
      '<div class="navegador__qr" data-qr="https://onecompiler.com/java" aria-label="QR code de onecompiler.com/java"></div>' +
      '</div>' +
      lista(['Abra o link no navegador', 'Ele já abre pronto para Java', 'Para rodar o código, clique em <b>RUN</b>'], { classe: 'lst--linha' })
  });

  /* 12 --------------------------------------------------------------- */
  ficha(12, 'editor', {
    m: 1, kicker: 'Nosso primeiro contato com o Java', titulo: 'Editor, execução e <em>resultado</em>',
    arranjo: 'lado', classe: 'q--editor',
    corpo:
      '<figure class="tela-oc c7">' +
      '<img src="img/onecompiler.webp" width="1280" height="720" alt="Tela do OneCompiler: à esquerda o editor com um programa Java, no topo o botão Run, à direita o console." decoding="async">' +
      '<i class="alvo alvo--editor" data-passo="1"><b>Editor</b></i>' +
      '<i class="alvo alvo--run" data-passo="2"><b>Run</b></i>' +
      '<i class="alvo alvo--console" data-passo="3"><b>Console</b></i>' +
      '</figure>' +
      '<div class="col c3 partes">' +
      card('Editor', 'À esquerda: onde escrevemos o programa.', { passo: 1 }) +
      card('Run', 'O botão no topo: executa o código.', { passo: 2 }) +
      card('Console', 'À direita: mostra o resultado.', { passo: 3 }) +
      '</div>'
  });

  /* 13 --------------------------------------------------------------- */
  ficha(13, 'maldicao', {
    m: 1, luz: 'apagada', kicker: K + 'A maldição', titulo: 'A maldição do <em>Hello, World!</em>',
    classe: 'q--maldicao',
    corpo:
      tx('O Duke avisa', '“A maldição apagou o código do NatalTech e o console ficou mudo! Diz a lenda que ela só se quebra quando cada agente escreve o primeiro programa <b>com as próprias mãos</b>.”') +
      '<div class="fila">' +
      card('Por que “maldição”?', 'Quase todo programador começa mostrando <b>Hello, World!</b> (Olá, Mundo!) na tela. É tradição: dizem que quem pula esse passo fica amaldiçoado.', { classe: 'card--escuro c6' }) +
      '<div class="mudo c4" aria-hidden="true"><p class="mudo__rot">Console do NatalTech</p><p class="mudo__tela"><i></i></p><p class="mudo__est">sem sinal</p></div>' +
      '</div>' +
      pil('Passo 0: no OneCompiler, apague TODO o código do editor (Ctrl+A e Delete)', 'alerta') +
      procurado()
  });

  /* 14 --------------------------------------------------------------- */
  ficha(14, 'classe', {
    m: 1, luz: 'apagada', kicker: 'Quebrando a maldição · Passo 1 de 3', titulo: 'A casa do programa: a <em>classe</em>',
    arranjo: 'lado', classe: 'q--classe',
    corpo:
      '<div class="col c5 casa">' +
      cod('classe', { classe: 'cod--g', digita: [1, 3], realce: [{ re: /\{/, cl: 'mk-abre' }, { re: /\}/, cl: 'mk-fecha' }, { re: /Main/, cl: 'mk-nome' }] }) +
      '<i class="casa__parede" aria-hidden="true"></i>' +
      '<p class="casa__leg casa__leg--abre" data-passo="2">abre a casa</p><p class="casa__leg casa__leg--fecha" data-passo="2">fecha a casa</p>' +
      '</div>' +
      '<div class="col c4">' +
      perg('Todo programa Java mora dentro de uma classe. Que nome o OneCompiler espera?', '<b>Main</b>, com M maiúsculo', 1, { tom: 'ok', classe: 'perg--pilha' }) +
      '<p class="lead lead--p" data-passo="2">A chave <b class="chave">{</b> abre a casa e a <b class="chave">}</b> fecha. Tudo do programa fica entre as duas.</p>' +
      '</div>'
  });

  /* 15 --------------------------------------------------------------- */
  ficha(15, 'main', {
    m: 1, luz: 'apagada', kicker: 'Quebrando a maldição · Passo 2 de 3', titulo: 'A porta de entrada: o <em>main</em>',
    classe: 'q--main',
    corpo:
      '<div class="porta">' +
      cod('main-vazio', { classe: 'cod--m', digita: [2, 4], marca: [2, 4], foco: { 1: [3] } }) +
      '<p class="porta__aqui" data-passo="1" aria-hidden="true">a mensagem entra aqui</p>' +
      '<p class="porta__leg" aria-hidden="true"><svg viewBox="0 0 40 56"><path d="M5 54V5h30v49M5 54h30" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="28" cy="31" r="3" fill="currentColor"/></svg>o Java começa a ler por aqui</p>' +
      '</div>' +
      '<div class="g3">' +
      card('O que é?', 'O ponto de partida: o Java sempre começa a ler por aqui. Por enquanto, é copiar essa linha igualzinho.') +
      card('Pergunte à turma', 'E a mensagem de Natal, vai onde?', { classe: 'card--rosa' }) +
      card('Resposta', 'Dentro das chaves do main, na linha em branco.', { classe: 'card--verde', passo: 1 }) +
      '</div>'
  });

  /* 16 --------------------------------------------------------------- */
  /* Pedido da professora (29/11): a turma escreve a linha que quebra a maldição. A linha começa em
     branco no código; as quatro peças são a dica, uma por etapa; na etapa 5 a linha é digitada no
     código para conferir e as quatro peças acendem juntas (por isso todas são também peca--5). */
  ficha(16, 'println', {
    m: 1, luz: 'apagada', kicker: 'Quebrando a maldição · Passo 3 de 3', titulo: 'O feitiço: ' + jv('System.out.println'),
    nome: 'O feitiço: System.out.println',
    etapas: 5, classe: 'q--println',
    corpo:
      cod('hello', {
        classe: 'cod--m', digita: [3], marca: [3], passos: { 3: 5 },
        realce: [{ re: /System\.out/, cl: 'mk-1' }, { re: /println/, cl: 'mk-2' }, { re: /"Hello, World!"/, cl: 'mk-3' }, { re: /\)(;)/, cl: 'mk-4' }]
      }) +
      pil('Escrevam vocês no OneCompiler: a linha vai no lugar em branco, dentro do main.', 'calma') +
      '<div class="g4 pecas">' +
      card('System.out', 'A saída: o console', { classe: 'card--mono peca peca--1 peca--5' }) +
      card('println', '“Imprima uma linha”', { classe: 'card--mono peca peca--2 peca--5' }) +
      card('"Hello, World!"', 'O texto, entre aspas, dentro de <b>( )</b>', { classe: 'card--mono peca peca--3 peca--5' }) +
      card(';', 'Fim da instrução', { classe: 'card--mono peca peca--4 peca--5' }) +
      '</div>',
    notas: 'Não mostre a linha pronta: a turma escreve no OneCompiler, dentro do main, juntando as quatro peças na ordem em que estão. Um ponto liga System.out a println (está no título); o texto, entre aspas, vai dentro dos parênteses, logo depois de println. Cada etapa acende uma peça: antes de avançar, pergunte qual vem em seguida. Na última, a linha aparece no código, para conferir. Depois, Run no próximo slide.'
  });

  /* 17 --------------------------------------------------------------- */
  ficha(17, 'quebrada', {
    m: 1, luz: 'apagada', luzAcende: 1, kicker: 'Clique em Run', titulo: 'A maldição foi <em>quebrada!</em>',
    etapas: 2, classe: 'q--quebrada',
    corpo:
      '<div class="fila" style="align-items:center">' +
      '<p class="run" aria-hidden="true"><span>Run</span><svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z" fill="currentColor"/></svg></p>' +
      con({ id: 'hello' }, { classe: 'con--g c7', passos: [1] }) +
      '</div>' +
      '<p class="lead" data-passo="2">Deu erro? Confira estas 4 coisas:</p>' +
      '<div class="pils" data-passo="2">' + pil('Aspas <b>" "</b>') + pil('Parênteses <b>( )</b>') + pil('<b>;</b> no fim') + pil('<b>S</b> de System maiúsculo') + '</div>'
  });

  /* 18 --------------------------------------------------------------- Atividade 1 */
  campo(18, 'at1', {
    m: 1, at: 1, kicker: K + 'Desafio · 4 minutos', titulo: 'O cartão de Natal do <em>Duke</em>', min: 4,
    pedido: '“Agora que o console voltou a falar, mande um cartão de Natal para a turma. Repare: há uma linha em branco antes da assinatura!”',
    corpo:
      '<div class="fila">' +
      con(['*** NatalTech ***', 'Ho Ho Ho! Bem-vindos ao FlashClip!', '', 'Assinado: (seu nome)'], { rotulo: 'O console tem que mostrar', classe: 'c6', imprime: false }) +
      '<div class="col c4 meio">' +
      perg('Antes de escrever: quantos <b>println</b> esse cartão precisa?', '', 0, { rotulo: 'Pense antes de rodar' }) +
      '</div></div>',
    dicas: [
      'Cada linha do console é um <b>println</b>.',
      'Copie a linha do Hello, World! e troque só o texto. Aspas e <b>;</b> em todas.',
      'Pular linha no editor não muda o console. A linha vazia do cartão também é um <b>println</b>, com as aspas vazias: <b>""</b>'
    ],
    notas: 'São 4 println: a linha em branco precisa do seu. Quem deixar só uma linha vazia no editor vai ver o cartão sem o espaço.'
  });

  /* 19 --------------------------------------------------------------- */
  /* c7 + c3: com o código a 31 px (29/11) a linha 3 pede 1152 px, e a c7 ao lado de uma c4 dava 1065 */
  correcao(19, 'c1', {
    m: 1, at: 1, kicker: 'Correção · Missão 1', titulo: 'O cartão de Natal do <em>Duke</em>',
    arranjo: 'lado', classe: 'q--c1',
    corpo:
      '<div class="col c7">' +
      cod('a1', { classe: 'cod--p sincro', marca: [4] }) +
      con({ id: 'a1' }, { classe: 'sincro con--p' }) +
      '</div>' +
      '<div class="col c3 meio">' +
      '<div class="pils pils--col">' + pil('4 linhas no console = 4 println', 'ok') + pil('A linha em branco é um println com <b>""</b>') + '</div>' +
      '<p class="lead lead--p">A classe e o main continuam iguais: só mudou o que está dentro.</p>' +
      '</div>'
  });
})();
