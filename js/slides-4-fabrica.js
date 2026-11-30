/* Missão 4: a fábrica automática (páginas 54 a 67 do PDF). */
(function () {
  'use strict';
  var K = 'Missão 4 · ', C = window.CODIGOS || {};
  function saida(id, v) { var c = C[id] || {}; return v == null ? (c.s || '') : ((c.v || {})[v] || ''); }
  function vf(texto) { return '<span class="' + (texto === 'true' ? 'sim' : 'nao') + '">' + texto + '</span>'; }

  cartela(54, 'm4', {
    m: 4, num: '04', kicker: 'Missão 4', titulo: 'A fábrica<br><em>automática</em>',
    sub: 'Encomenda urgente: 100 bonecos! Copiar e colar 100 println? O Duke tem um jeito melhor: ensinar a fábrica a repetir sozinha.',
    topicos: 'for · i++ · Teste de mesa · while',
    img: 'm4', trilha: 4,
    alt: 'Fábrica de brinquedos automática: esteiras em laço levam caixas de presente iguais, em fileiras sem fim, e braços mecânicos amarram um laço em cada uma, entre engrenagens douradas e canos listrados. O Duke puxa uma alavanca grande num painel de controle.'
  });

  /* 55 --------------------------------------------------------------- */
  ficha(55, 'mesma-tarefa', {
    m: 4, kicker: K + 'A fábrica automática', titulo: 'Vários presentes, a mesma <em>tarefa</em>',
    arranjo: 'lado', classe: 'q--repetido',
    corpo:
      '<div class="col c7">' +
      '<div class="pilha-papel">' + cod('repetido', { classe: 'cod--p', rotulo: 'Terminal · dentro do main', digita: [1, 2, 3] }) + '</div>' +
      '<p class="conta100" aria-hidden="true"><b></b><span>linhas iguais, uma por presente?!</span></p>' +
      '</div>' +
      '<div class="col c4">' +
      card('Laço de repetição', 'Executa as mesmas instruções várias vezes, <b>enquanto uma regra permitir</b>. Sem copiar e colar.', { classe: 'card--cor' }) +
      pil('O programa precisa saber quando continuar e quando parar') +
      '</div>'
  });

  /* 56 --------------------------------------------------------------- */
  ficha(56, 'for', {
    m: 4, kicker: K + 'O for', titulo: 'for: quando sabemos <em>quantas vezes</em> repetir',
    arranjo: 'lado', etapas: 4, classe: 'q--for',
    corpo:
      '<div class="col c7">' +
      cod('for', {
        classe: 'cod--m', rotulo: 'Terminal · dentro do main',
        realce: [{ re: /int i = 1/, cl: 'mk-1' }, { re: /i <= 5/, cl: 'mk-2' }, { re: /i\+\+/, cl: 'mk-3' }]
      }) +
      '<div class="g3 pecas">' +
      card('int i = 1', '<b>1. Começa:</b> cria o contador i valendo 1.', { classe: 'card--mono peca peca--1' }) +
      card('i <= 5', '<b>2. Testa:</b> antes de cada volta. Se der true, repete.', { classe: 'card--mono peca peca--2' }) +
      card('i++', '<b>3. Avança:</b> soma 1 no contador depois de cada volta.', { classe: 'card--mono peca peca--3' }) +
      '</div></div>' +
      '<div class="col c4">' +
      '<div class="orbita" aria-hidden="true"><i class="orbita__trilho"></i><i class="orbita__bola"></i>' +
      '<span class="orbita__p orbita__p--1">testa</span><span class="orbita__p orbita__p--2">repete</span><span class="orbita__p orbita__p--3">avança</span>' +
      '<p class="orbita__meio"><small>volta</small><b></b></p></div>' +
      con({ id: 'for' }, { classe: 'con--pp con--voltas', passo: 4 }) +
      '</div>'
  });

  /* 57 --------------------------------------------------------------- */
  ficha(57, 'incremento', {
    m: 4, kicker: K + 'Passo a passo', titulo: 'O que o ' + jv('i++') + ' <em>faz?</em>', nome: 'O que o i++ faz?',
    etapas: 2, classe: 'q--incremento',
    corpo:
      '<div class="mesmo">' +
      '<code class="mesmo__c">i++;</code><span>é o mesmo que</span><code class="mesmo__c">i = i + 1;</code>' +
      '<p>“pegue o valor de i, some 1 e guarde de volta em i”</p>' +
      '</div>' +
      '<div class="fila" style="align-items:center">' +
      '<div class="odo" role="img" aria-label="i vale 1; depois de i++, i vale 2; depois de mais um i++, i vale 3">' +
      '<small>i vale</small><span class="odo__janela"><span class="odo__fita"><b>1</b><b>2</b><b>3</b></span></span></div>' +
      '<ol class="passos-i c6" aria-hidden="true">' +
      '<li class="passos-i__v passos-i--0">i vale 1</li><li class="passos-i__op passos-i--1">i++</li><li class="passos-i__v passos-i--1">i vale 2</li>' +
      '<li class="passos-i__op passos-i--2">i++</li><li class="passos-i__v passos-i--2">i vale 3</li></ol>' +
      '</div>' +
      card('E o i-- ?', 'É o contrário: ' + jv('i = i - 1') + '. Tira 1 do contador. Vamos usar no while e no desafio.', { classe: 'card--escuro' })
  });

  /* 58 --------------------------------------------------------------- */
  var FM = saida('for-mesa').split('\n');
  ficha(58, 'for-mesa', {
    m: 4, kicker: K + 'Teste de mesa', titulo: 'O for passo a passo, <em>volta por volta</em>',
    classe: 'q--formesa',
    corpo:
      '<div class="fila" style="align-items:center">' +
      '<div class="c7">' + cod('for-mesa', { classe: 'cod--p', rotulo: 'Terminal · dentro do main' }) + '</div>' +
      '<div class="odo odo--mesa c4" aria-hidden="true"><small>i vale</small><span class="odo__janela"><span class="odo__fita odo__fita--4"><b>1</b><b>2</b><b>3</b><b>4</b></span></span></div>' +
      '</div>' +
      tab(['Volta', 'i vale', 'i <= 3 ?', 'Console mostra', 'Depois do i++'], [
        ['1ª', '1', vf('true'), esc(FM[0] || ''), 'i vira 2'],
        ['2ª', '2', vf('true'), esc(FM[1] || ''), 'i vira 3'],
        ['3ª', '3', vf('true'), esc(FM[2] || ''), 'i vira 4'],
        ['fim', '4', vf('false'), 'nada: o for termina', '—']
      ], { passo: 1, mono: [1, 3], tons: { 3: 'alerta' }, classe: 'tab--p tab--mesa' })
  });

  /* 59 --------------------------------------------------------------- */
  var CEM = saida('for-embalado', '100').split('\n');
  ficha(59, 'for-funcionando', {
    m: 4, kicker: K + 'O for', titulo: 'O for <em>funcionando</em>',
    arranjo: 'lado', classe: 'q--forfun',
    corpo:
      '<div class="col c6">' +
      cod('for-embalado', { classe: 'cod--m', rotulo: 'Terminal · dentro do main', realce: [{ re: /i <= (5)/, cl: 'mk-lim' }] }) +
      pil('Troque o 5 por 100 e rode: 100 presentes num segundo!', '', 1) +
      '</div>' +
      '<div class="col c5 troca-con">' +
      con({ id: 'for-embalado' }, { classe: 'troca-con__a' }) +
      '<figure class="con rolo troca-con__b" data-passo="1"><figcaption class="con__rot">Com 100 no lugar do 5</figcaption>' +
      '<div class="rolo__janela"><pre class="rolo__fita" style="--linhas:' + CEM.length + '">' + CEM.map(function (l) { return '<span class="cl">' + esc(l) + '</span>'; }).join('') + '</pre></div></figure>' +
      '</div>'
  });

  /* 60 --------------------------------------------------------------- Atividade 6 */
  campo(60, 'at6', {
    m: 4, at: 6, kicker: K + 'Sua vez · 4 minutos', titulo: 'Oito <em>presentes</em>', min: 4,
    pedido: '“A encomenda aumentou: agora são 8 presentes!”',
    corpo:
      lista([
        'Altere o for para embalar oito presentes.',
        'Mantenha o contador começando em 1.',
        'Antes de rodar, preveja a primeira e a última linha do console.',
        'Depois troque ' + jv('<=') + ' por ' + jv('<') + ' e preveja de novo: quantas linhas saem?'
      ], { classe: 'lst--p' }),
    dicas: [
      'Só um número muda no código.',
      'Teste de mesa da última volta: i = 8 dá true; i = 9 dá false.',
      'Com ' + jv('<') + ', faça a pergunta da última volta: 8 &lt; 8 é true?'
    ],
    notas: 'Com <= 8 saem 8 linhas, de Presente 1 a Presente 8. Com < 8 saem 7: o 8 fica de fora, porque 8 < 8 é false.'
  });

  /* 61 --------------------------------------------------------------- */
  correcao(61, 'c6', {
    m: 4, at: 6, kicker: 'Correção · Oito presentes', titulo: 'Mudando o <em>limite</em>',
    arranjo: 'lado', classe: 'q--c6',
    corpo:
      '<div class="col c6">' +
      cod('a6', { classe: 'cod--m', realce: [{ re: /i <= (8)/, cl: 'mk-lim mk-fixo' }] }) +
      pil('Só o 5 virou 8', 'ok') +
      pil('Com ' + jv('<') + ' no lugar de ' + jv('<=') + ': ' + saida('a6', '<').split('\n').length + ' linhas, e a última é “' + esc(saida('a6', '<').split('\n').pop()) + '”', 'alerta', 1) +
      '</div>' +
      '<div class="col c5">' + con({ id: 'a6' }, { classe: 'con--p' }) + '</div>'
  });

  /* 62 --------------------------------------------------------------- */
  ficha(62, 'while', {
    m: 4, kicker: K + 'O while', titulo: 'while: repita <em>enquanto</em> for verdade',
    arranjo: 'lado', classe: 'q--while',
    /* 8:4 (desde a letra maior de 29/11): a linha mais longa do código cabe em cod--p */
    corpo:
      '<div class="col" style="flex:8">' +
      '<p class="lead lead--p">Testa a condição antes de cada volta. Útil quando <b>não sabemos de antemão</b> quantas voltas serão.</p>' +
      cod('while', { classe: 'cod--p', rotulo: 'Terminal · dentro do main', foco: { 1: [2, 3, 4], 2: [2, 3, 4], 3: [2, 3, 4], 4: [2, 6] } }) +
      '</div>' +
      '<div class="col c4">' +
      '<div class="restam" role="img" aria-label="Três presentes por embalar; a cada volta, um a menos.">' +
      '<p><small>restantes</small><span class="odo__janela"><span class="odo__fita odo__fita--4"><b>3</b><b>2</b><b>1</b><b>0</b></span></span></p>' +
      '<div class="restam__fila"><img src="img/fig-presente.webp" alt=""><img src="img/fig-presente.webp" alt=""><img src="img/fig-presente.webp" alt=""></div>' +
      '</div>' +
      con({ id: 'while' }, { classe: 'con--p', passos: [1, 2, 3, 4] }) +
      '</div>'
  });

  /* 63 --------------------------------------------------------------- */
  var W = saida('while').split('\n');
  ficha(63, 'while-mesa', {
    m: 4, kicker: K + 'Teste de mesa', titulo: 'O while <em>passo a passo</em>',
    classe: 'q--whilemesa',
    corpo:
      tab(['restantes', 'restantes > 0 ?', 'Console mostra', 'Depois do --'], [
        ['3', vf('true'), esc(W[0] || ''), 'vira 2'],
        ['2', vf('true'), esc(W[1] || ''), 'vira 1'],
        ['1', vf('true'), esc(W[2] || ''), 'vira 0'],
        ['0', vf('false'), 'sai do while e mostra “' + esc(W[3] || '') + '”', '—']
      ], { passo: 1, mono: [0], tons: { 3: 'alerta' }, classe: 'tab--mesa' }) +
      pil('Cada volta precisa chegar mais perto do fim', '', 4)
  });

  /* 64 --------------------------------------------------------------- */
  var INF = saida('loop-infinito');
  ficha(64, 'loop-infinito', {
    m: 4, kicker: K + 'O while', titulo: 'Cuidado com o <em>loop infinito</em>',
    arranjo: 'lado', classe: 'q--infinito',
    /* 14:5 (desde a letra maior de 29/11): a linha mais longa do código cabe em cod--p, e o rótulo
       do console quebra em “No console aparece, / sem parar”, com a sirene junto */
    corpo:
      '<div class="col" style="flex:14">' +
      cod('loop-infinito', { classe: 'cod--p', rotulo: 'Terminal · dentro do main', marca: [4] }) +
      card('Condição + atualização', 'Se ' + jv('restantes') + ' nunca diminuir, ' + jv('restantes > 0') + ' continua <b>true para sempre</b>.', { classe: 'card--rosa' }) +
      '</div>' +
      '<div class="col" style="flex:5">' +
      '<figure class="con con--alerta rolo rolo--infinito"><figcaption class="con__rot">No console aparece, sem parar <i class="sirene" aria-hidden="true"></i></figcaption>' +
      '<div class="rolo__janela"><pre class="rolo__fita">' + Array.from({ length: 9 }, function () { return '<span class="cl">' + esc(INF) + '</span>'; }).join('') + '</pre></div></figure>' +
      pil('Travou? Recarregue a página do OneCompiler', 'alerta') +
      '</div>'
  });

  /* 65 --------------------------------------------------------------- */
  ficha(65, 'for-ou-while', {
    m: 4, kicker: K + 'Resumo', titulo: 'for ou <em>while?</em>',
    classe: 'q--resumo',
    corpo:
      '<p class="lead">Escolha a estrutura que deixa a intenção mais clara.</p>' +
      tab(['Laço', 'O teste acontece', 'Use quando'], [
        ['<code>for</code>', 'Antes de cada volta', 'Já sabe quantas vezes: embalar 5 presentes'],
        ['<code>while</code>', 'Antes de cada volta', 'Repetir enquanto houver pendências']
      ], { classe: 'tab--resumo tab--entra' })
  });

  /* 66 --------------------------------------------------------------- Atividade 7 */
  campo(66, 'at7', {
    m: 4, at: 7, kicker: K + 'Desafio · 6 minutos', titulo: 'Contagem regressiva para o <em>Natal</em>', min: 6,
    /* o pedido do Duke vem dentro da coluna (e não no alto, como nas outras atividades): o título
       ocupa duas linhas e, com o console embaixo do pedido, as dicas saíam da folha depois da letra
       maior de 29/11. Em 6:2 o pedido cabe em duas linhas e o rótulo do console em uma. */
    corpo:
      '<div class="fila">' +
      '<div class="col c6">' +
      tx('O Duke pede', '“O trenó só sai depois da contagem regressiva! Programe a fábrica para contar de 10 até 2, de 2 em 2, e soltar o Feliz Natal.”') +
      perg('E se a condição fosse ' + jv('i >= 0') + '? Apareceria alguma linha a mais?', '', 0, { rotulo: 'Pense antes de rodar' }) +
      pil('+ Bônus: faça a mesma contagem usando <b>while</b>', 'calma') +
      '</div>' +
      con({ id: 'a7' }, { rotulo: 'O console tem que mostrar', classe: 'c2 con--pp', imprime: false }) +
      '</div>',
    dicas: [
      'Começa em 10 e continua enquanto ' + jv('i >= 2') + '.',
      'Para descer de 2 em 2: ' + jv('i = i - 2') + ', no lugar do i--.',
      'O “Feliz Natal!” fica fora das chaves do for.'
    ],
    notas: 'Com i >= 0 sairia mais uma linha: Contagem: 0. Com i >= 1 o resultado é igual ao pedido, porque o contador pula do 2 para o 0.'
  });

  /* 67 --------------------------------------------------------------- */
  correcao(67, 'c7', {
    m: 4, at: 7, kicker: 'Correção · Missão 4', titulo: 'Contagem <em>regressiva</em>',
    arranjo: 'lado', classe: 'q--c7',
    corpo:
      '<div class="col c6">' +
      cod('a7', { classe: 'cod--pp', rotulo: 'Com for', realce: [{ re: /i = i - 2/, cl: 'mk-lim mk-fixo' }] }) +
      cod('a7-while', { classe: 'cod--pp', rotulo: 'Bônus com while' }) +
      '</div>' +
      '<div class="col c5">' +
      con({ id: 'a7' }, { classe: 'con--pp' }) +
      pil('Com ' + jv('i >= 0') + ' sairia também “' + esc(saida('a7', 'i >= 0').split('\n')[5] || '') + '”', 'alerta', 1) +
      pil('Com ' + jv('i >= 1') + ' o console fica igual: o contador pula do 2 para o 0', 'ok', 2) +
      '</div>'
  });
})();
