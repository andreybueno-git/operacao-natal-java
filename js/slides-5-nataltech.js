/* Missão final e Plano B (páginas 68 a 80 do PDF). */
(function () {
  'use strict';
  var C = window.CODIGOS || {};
  function saida(id, v) { var c = C[id] || {}; return v == null ? (c.s || '') : ((c.v || {})[v] || ''); }
  function etapas3(atual) {
    var nomes = ['Guardar os dados', 'Classificar o estoque', 'Repetir a preparação'];
    return '<ol class="etapas3" aria-label="As três etapas da montagem">' + nomes.map(function (n, i) {
      return '<li class="' + (i + 1 < atual ? 'feita' : i + 1 === atual ? 'atual' : '') + '"><b>' + (i + 1) + '</b><span>' + n + '</span></li>';
    }).join('') + '</ol>';
  }

  cartela(68, 'final', {
    m: 5, num: '05', kicker: 'Missão final', titulo: 'Construindo<br>o <em>NatalTech</em>',
    sub: 'É noite de Natal! Hora de juntar todas as ferramentas num programa só e colocar o NatalTech para funcionar.',
    topicos: 'Variáveis + condições + laços',
    img: 'final', trilha: 5,
    alt: 'Pista de decolagem na neve, à noite, com uma fileira de luzes douradas e aurora no céu. O trenó vermelho, puxado por renas, cruza a lua cheia deixando um rastro dourado. O Duke acena, com a maleta ao lado.'
  });

  /* 69 --------------------------------------------------------------- */
  function vem(m) { return '<span class="vem vem--' + m + '">Missão ' + m + '</span>'; }
  ficha(69, 'pecas-do-sistema', {
    m: 5, kicker: 'Missão final · NatalTech', titulo: 'As peças do nosso <em>sistema</em>',
    classe: 'q--pecas-sistema',
    corpo:
      tab(['Ferramenta', 'Função no NatalTech', 'Veio da'], [
        ['Variáveis', 'Guardar o nome e a quantidade', vem(2)],
        ['Condições', 'Classificar o estoque', vem(3)],
        ['Laços', 'Repetir a preparação', vem(4)],
        ['Saída (println)', 'Mostrar mensagens e resultados', vem(1)]
      ], { classe: 'tab--resumo tab--entra' }) +
      pil('Vamos montar em 3 etapas, uma de cada vez')
  });

  /* 70 --------------------------------------------------------------- */
  ficha(70, 'etapa-1', {
    m: 5, kicker: 'Missão final · Etapa 1 de 3', titulo: 'Guardar os dados do <em>presente</em>',
    classe: 'q--etapa',
    corpo:
      etapas3(1) +
      '<div class="fila" style="align-items:center">' +
      '<div class="c7">' + cod('etapa1', { classe: 'cod--m', rotulo: 'Terminal · dentro do main', digita: true }) + '</div>' +
      con({ id: 'etapa1' }, { classe: 'con--g c3' }) +
      '</div>' +
      perg('De qual missão veio cada linha? Qual tipo guarda o nome? E a quantidade?', '', 0),
    notas: 'As duas primeiras linhas vieram da Missão 2 (variáveis: String guarda o nome, int guarda a quantidade). A terceira junta a Missão 1 (println) com a concatenação da Missão 2.'
  });

  /* 71 --------------------------------------------------------------- */
  ficha(71, 'etapa-2', {
    m: 5, kicker: 'Missão final · Etapa 2 de 3', titulo: 'Classificar o <em>estoque</em>',
    classe: 'q--etapa',
    corpo:
      etapas3(2) +
      '<div class="fila" style="align-items:center">' +
      '<div class="c7">' + cod('etapa2', { classe: 'cod--p', rotulo: 'Terminal · dentro do main', marca: [4, 5] }) + '</div>' +
      '<div class="col c4">' + con({ id: 'etapa2' }, {}) + pil('Igual ao else if da Missão 3', 'ok') + '</div>' +
      '</div>'
  });

  /* 72 --------------------------------------------------------------- */
  ficha(72, 'etapa-3', {
    m: 5, kicker: 'Missão final · Etapa 3 de 3', titulo: 'Repetir a <em>preparação</em>',
    classe: 'q--etapa',
    corpo:
      etapas3(3) +
      '<div class="fila" style="align-items:center">' +
      '<div class="c7">' + cod('etapa3', { classe: 'cod--p', rotulo: 'Terminal · dentro do main', realce: [{ re: /i <= (quantidade)/, cl: 'mk-lim mk-fixo' }] }) + '</div>' +
      '<div class="c3">' + con({ id: 'etapa3' }, { classe: 'con--p' }) + '</div>' +
      '</div>' +
      pil('Novidade: o limite do for é a variável <b>quantidade</b>, não um número fixo')
  });

  /* 73 --------------------------------------------------------------- Atividade 8 */
  campo(73, 'at8', {
    m: 5, at: 8, kicker: 'Desafio final · 8 minutos · Valendo brinde', titulo: 'O NatalTech <em>completo</em>', min: 8,
    pedido: '“Junte as 3 etapas num programa só e acrescente as regras finais. O Natal depende de vocês!”',
    corpo:
      '<div class="fila">' +
      '<div class="c7">' + lista([
        'Quantidade negativa → “Quantidade inválida!”',
        'Quantidade 0 → “Nenhum presente para preparar!”',
        'Senão: classifique o estoque (baixo ou suficiente) e prepare os presentes com o for',
        'No fim, sempre: “Feliz Natal!”'
      ], { classe: 'lst--p lst--pp' }) + '</div>' +
      '<div class="col c4 meio">' +
      perg('Antes de rodar: o que sai com quantidade <b>3</b>, <b>0</b>, <b>5</b> e <b>-1</b>? Em quais o for não dá nenhuma volta?', '', 0, { rotulo: 'Pense antes de rodar' }) +
      '</div></div>',
    dicas: [
      'Comece pelas duas variáveis da Etapa 1.',
      'Uma cadeia: if (&lt; 0), else if (== 0), else if (&lt; 5), else.',
      'O for e o “Feliz Natal!” vêm depois da cadeia de if.'
    ],
    notas: 'Com 0 e com -1 o for não roda: a primeira pergunta (1 <= quantidade) já dá false. O “Feliz Natal!” aparece nos quatro casos.'
  });

  /* 74 --------------------------------------------------------------- */
  correcao(74, 'c8', {
    m: 5, at: 8, kicker: 'Correção · Desafio final', titulo: 'O NatalTech <em>completo</em>',
    arranjo: 'lado', classe: 'q--c8',
    corpo:
      '<div class="col c7">' + cod('a8', { classe: 'cod--pp', marca: [12, 13, 14] }) + '</div>' +
      '<div class="col c4">' +
      con({ id: 'a8' }, { rotulo: 'Com quantidade = 3', classe: 'con--p' }) +
      '</div>'
  });

  /* 75 --------------------------------------------------------------- */
  function linhaTeste(q, p) {
    var l = (q === '3' ? saida('a8') : saida('a8', q)).split('\n');
    return '<tr style="--n:' + (p - 1) + '"><td class="mono">' + q + '</td>' +
      '<td><span class="tarja" data-passo="' + p + '">' + esc(l[0]) + '</span></td>' +
      '<td class="mono"><span class="tarja" data-passo="' + p + '">' + (l.length - 2) + '</span></td>' +
      '<td><span class="tarja" data-passo="' + p + '">' + esc(l[l.length - 1]) + '</span></td></tr>';
  }
  ficha(75, 'testes', {
    m: 5, kicker: 'Missão final · Testes', titulo: 'Conferindo a solução <em>final</em>',
    classe: 'q--testes',
    corpo:
      '<p class="lead lead--p">Troque só o número da quantidade e rode de novo.</p>' +
      '<table class="tab tab--testes tab--entra"><thead><tr><th>Quantidade</th><th>Mensagem de estoque</th><th>Linhas de preparo</th><th>Encerramento</th></tr></thead><tbody>' +
      linhaTeste('0', 1) + linhaTeste('3', 2) + linhaTeste('5', 3) + linhaTeste('-1', 4) +
      '</tbody></table>' +
      pil('Com 0 e com -1 o for não dá nenhuma volta: ' + jv('1 <= 0') + ' e ' + jv('1 <= -1') + ' já são false', 'calma', 5),
    notas: 'A última etiqueta responde à pergunta do desafio final: por que o for não roda com 0 e com -1.'
  });

  /* 76 --------------------------------------------------------------- */
  cartela(76, 'concluida', {
    m: 5, kicker: 'Missão concluída!', titulo: 'O NatalTech está<br><em>funcionando!</em>',
    sub: 'Vocês quebraram a maldição, organizaram o depósito, ensinaram o sistema a decidir e automatizaram a fábrica. Feliz Natal!',
    extra:
      '<div class="feedback"><div class="feedback__qr"></div><p>Aponte a câmera e deixe <b>seu feedback</b></p></div>' +
      procurado({ carimbo: 'Caso encerrado', linha: 'O Natal está salvo' }),
    img: 'concluida', classe: 'cartela--fim',
    alt: 'Vila nevada à noite, vista de um telhado: presentes descem de paraquedas sobre as casas e o trenó cruza a lua cheia. Ao lado de uma chaminé, o Duke ergue uma caneca de chocolate quente, num brinde, com a maleta ao lado.'
  });

  /* ================================================================== Plano B */
  cartela(77, 'plano-b', {
    m: 6, num: 'B', kicker: 'Plano B · só se sobrar tempo', titulo: 'Scanner: o NatalTech <em>pergunta</em>',
    sub: 'Em vez de escrever o nome e a quantidade direto no código, o programa pede para a pessoa digitar.',
    img: 'planob',
    alt: 'Escritório de campo num abrigo na neve, à noite: um terminal antigo com o cursor aceso na tela verde, um microfone, uma luminária e um presente com a etiqueta em branco. O Duke, numa poltrona vermelha, digita no teclado.'
  });

  /* 78 --------------------------------------------------------------- */
  ficha(78, 'scanner', {
    m: 6, kicker: 'Plano B · Entrada de dados', titulo: 'Scanner: <em>recebendo</em> dados',
    arranjo: 'lado', classe: 'q--scanner',
    corpo:
      '<div class="col c6">' + cod('scanner', { classe: 'cod--p', foco: { 1: [1], 2: [3], 3: [4], 4: [5] } }) + '</div>' +
      '<div class="g2 c5 scanner-cartas">' +
      card('import', 'Traz o Scanner para o programa', { classe: 'card--mono', passo: 1 }) +
      card('Scanner', 'Lê o que foi digitado (System.in)', { classe: 'card--mono', passo: 2 }) +
      card('nextLine()', 'Lê uma linha de texto', { classe: 'card--mono', passo: 3 }) +
      card('nextInt()', 'Lê um número inteiro', { classe: 'card--mono', passo: 4 }) +
      '</div>'
  });

  /* 79 --------------------------------------------------------------- */
  function stdin(classe) {
    return '<figure class="stdin ' + (classe || '') + '" aria-label="Aba STDIN com duas linhas: Bola e 3">' +
      '<figcaption><span>Console</span><b>STDIN</b></figcaption>' +
      '<pre><span class="stdin__l stdin__l--1">Bola</span><span class="stdin__l stdin__l--2">3</span></pre></figure>';
  }
  ficha(79, 'stdin', {
    m: 6, kicker: 'Plano B · No OneCompiler', titulo: 'Os dados vão na aba <em>STDIN</em>',
    arranjo: 'lado', classe: 'q--stdin',
    corpo:
      '<div class="col c7">' +
      lista([
        'Clique na aba <b>STDIN</b>, ao lado do console.',
        'Na 1ª linha, digite o nome do presente: <b>Bola</b>',
        'Na 2ª linha, a quantidade inteira: <b>3</b>',
        'Depois, clique em <b>RUN</b>.'
      ], { passo: 1 }) +
      pil('Com o STDIN vazio, o programa dá erro: preencha antes do RUN', 'alerta') +
      '</div>' +
      '<div class="col c4">' + stdin('stdin--passos') +
      '<p class="run run--p" aria-hidden="true"><span>Run</span><svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z" fill="currentColor"/></svg></p>' +
      '</div>',
    notas: 'Com o STDIN vazio, o erro que aparece é ' + ((C['scanner-stdin-vazio'] || {}).erro || '') + '.'
  });

  /* 80 --------------------------------------------------------------- */
  ficha(80, 'scanner-muda', {
    m: 6, kicker: 'Plano B · NatalTech com Scanner', titulo: 'O que muda no programa <em>final</em>',
    arranjo: 'lado', classe: 'q--scannerfim',
    corpo:
      '<div class="col c7">' + cod('scanner-muda', { classe: 'cod--p', marca: [4, 5, 6, 10] }) + '</div>' +
      '<div class="col c4">' + stdin('stdin--p') + con({ id: 'scanner-natal' }, { classe: 'con--p' }) + '</div>'
  });
})();
