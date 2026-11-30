/* Missão 2: organizando o depósito (páginas 20 a 32 do PDF de 28/11; 26 a 43 do de 29/11, que
   acrescentou os operadores aritméticos, slide 81).
   As páginas 25 e 26 viraram um slide só: a 26 é a 25 com a resposta, que aqui aparece numa etapa. */
(function () {
  'use strict';
  var K = 'Missão 2 · ', C = window.CODIGOS || {};

  cartela(20, 'm2', {
    m: 2, num: '02', kicker: 'Missão 2', titulo: 'Organizando<br>o <em>depósito</em>',
    sub: 'O depósito virou bagunça: presentes sem etiqueta por todo lado! O Duke precisa registrar cada um no NatalTech.',
    topicos: 'Algoritmo · Variáveis · Tipos de dados · Concatenação',
    img: 'm2', trilha: 2,
    alt: 'Depósito enorme à noite: prateleiras tortas cheias de presentes, todos com a etiqueta em branco, luminárias acesas e presentes espalhados pelo chão. O Duke segura uma prancheta e uma etiqueta em branco.'
  });

  /* 21 --------------------------------------------------------------- */
  ficha(21, 'algoritmo', {
    m: 2, kicker: K + 'Organizando o depósito', titulo: 'O que é um <em>algoritmo?</em>',
    classe: 'q--algoritmo',
    corpo:
      '<p class="lead">Uma <b>sequência finita de passos</b> para resolver um problema.</p>' +
      '<div class="esteira">' +
      '<ol class="esteira__paradas">' +
      ['Localizar', 'Conferir', 'Separar', 'Entregar'].map(function (t, i) { return '<li style="--n:' + i + '"><b>' + (i + 1) + '</b>' + t + '</li>'; }).join('') +
      '</ol>' +
      '<i class="esteira__faixa" aria-hidden="true"></i>' +
      '<img class="esteira__carga" src="img/fig-presente.webp" width="417" height="420" alt="" decoding="async">' +
      '</div>' +
      pil('Lembra do Duke buscando a bicicleta? Aquilo era um algoritmo. E a ordem faz diferença!')
  });

  /* 22 --------------------------------------------------------------- */
  function bolas(n, classe, p, texto) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<i style="--k:' + i + '"></i>';
    return '<div class="bolas ' + (classe || '') + '" data-passo="' + p + '" role="img" aria-label="' + texto + '">' + s + '</div>';
  }
  ficha(22, 'entrada-saida', {
    m: 2, kicker: K + 'Organizando o depósito', titulo: 'Entrada, processamento e <em>saída</em>',
    classe: 'q--eps',
    corpo:
      '<p class="lead">Todo programa recebe informações, faz alguma coisa com elas e mostra um resultado.</p>' +
      '<div class="ponte eps">' +
      '<article class="card ponte__no"><h3>Entrada</h3><p>Chegaram 3 presentes</p>' + bolas(3, '', 1, 'três presentes') + '</article>' +
      '<i class="ponte__seta" style="--n:0"></i>' +
      '<article class="card ponte__no ponte__no--meio card--cor"><h3>Processamento</h3><p>Somar mais 2 presentes</p>' + bolas(2, 'bolas--mais', 2, 'mais dois presentes') + '</article>' +
      '<i class="ponte__seta" style="--n:1"></i>' +
      '<article class="card ponte__no"><h3>Saída</h3><p class="eps__saida">Quantidade atual: 5</p>' + bolas(5, 'bolas--5', 3, 'cinco presentes') + '</article>' +
      '</div>'
  });

  /* 23 --------------------------------------------------------------- */
  ficha(23, 'variavel', {
    m: 2, kicker: K + 'Guardando informações', titulo: 'Variável: uma caixa com <em>etiqueta</em>',
    etapas: 5, classe: 'q--variavel',
    corpo:
      '<div class="fila" style="align-items:center">' +
      '<div class="caixa" role="img" aria-label="Uma caixa de presente do tipo int, com a etiqueta quantidade e o valor 3 guardado dentro.">' +
      '<span class="caixa__tampa"></span><span class="caixa__corpo"></span>' +
      '<b class="caixa__valor">3</b><span class="caixa__tipo">int</span>' +
      '<span class="caixa__etq">quantidade</span>' +
      '<small class="caixa__leg caixa__leg--etq">etiqueta</small><small class="caixa__leg caixa__leg--dentro">dentro</small>' +
      '</div>' +
      '<div class="col c7">' +
      cod('variavel', {
        classe: 'cod--gg cod--sem-n', rotulo: 'Terminal · dentro do main',
        realce: [{ re: /\bint\b/, cl: 'mk-1' }, { re: /quantidade/, cl: 'mk-2' }, { re: /=/, cl: 'mk-3' }, { re: /\b3\b/, cl: 'mk-4' }, { re: /;/, cl: 'mk-5' }]
      }) +
      '</div></div>' +
      '<div class="g5 pecas">' +
      card('int', 'O tipo: número inteiro', { classe: 'card--mono peca peca--1' }) +
      card('quantidade', 'O nome da caixa', { classe: 'card--mono peca peca--2' }) +
      card('=', 'Guarda o valor na caixa', { classe: 'card--mono peca peca--3' }) +
      card('3', 'O valor guardado', { classe: 'card--mono peca peca--4' }) +
      card(';', 'Termina a instrução', { classe: 'card--mono peca peca--5' }) +
      '</div>'
  });

  /* 24 --------------------------------------------------------------- */
  ficha(24, 'tipos', {
    m: 2, kicker: K + 'Guardando informações', titulo: 'Cada caixa tem um <em>tipo</em>',
    classe: 'q--tipos',
    corpo:
      tab(['Tipo', 'Guarda', 'Exemplo'], [
        ['<code>String</code>', 'Texto, sempre entre aspas duplas', jv('"Bola"')],
        ['<code>int</code>', 'Número inteiro', jv('3')],
        ['<code>double</code>', 'Número com parte decimal', jv('29.90')],
        ['<code>char</code>', 'Um único caractere, entre aspas simples', jv("'A'")],
        ['<code>boolean</code>', 'Verdadeiro ou falso', jv('true')]
      ], { classe: 'tab--tipos tab--entra', mono: [0] }) +
      pils([pil('No código, o decimal usa ponto: <b>29.90</b>, e não 29,90'), pil('<b>String</b> começa com S maiúsculo', 'calma')])
  });

  /* 25 e 26 ---------------------------------------------------------- */
  ficha(25, 'aspas', {
    m: 2, kicker: K + 'Guardando informações', titulo: 'Aspas, atribuição e <em>ponto e vírgula</em>',
    classe: 'q--aspas',
    corpo:
      '<div class="fila" style="align-items:center">' +
      '<div class="c6">' + cod('aspas', {
        classe: 'cod--m', rotulo: 'Terminal · dentro do main',
        realce: [{ re: /"Bola"/, cl: 'mk-a' }, { re: /'A'/, cl: 'mk-b' }, { re: /= (3)/, cl: 'mk-c' }]
      }) + '</div>' +
      '<ul class="legenda c5">' +
      '<li class="legenda--a"><code>" "</code><span>aspas duplas: <b>texto</b> (String)</span></li>' +
      '<li class="legenda--b"><code>\' \'</code><span>aspas simples: <b>um caractere</b> (char)</span></li>' +
      '<li class="legenda--c"><code>3</code><span>Número <b>não leva aspas</b></span></li>' +
      '</ul></div>' +
      perg('E se eu escrever ' + jv('int quantidade = "3";') + ' ?', 'Erro! <b>"3"</b> com aspas é texto, e a caixa <b>int</b> só aceita número.', 1, { tom: 'alerta' }) +
      '<div class="fila" style="align-items:center">' +
      con([(C['aspas-erro'] || {}).erro || ''], { rotulo: 'O Java responde', classe: 'con--alerta con--p c7', passo: 1, imprime: false }) +
      '<div class="recusa c3" data-passo="1" aria-hidden="true"><b class="recusa__ficha">"3"</b><span class="recusa__x">✕</span><span class="recusa__caixa">int</span></div>' +
      '</div>'
  });

  /* 27 --------------------------------------------------------------- */
  ficha(27, 'mostrar', {
    m: 2, kicker: K + 'Guardando informações', titulo: 'Mostrando o que tem na <em>caixa</em>',
    arranjo: 'lado', classe: 'q--mostrar',
    corpo:
      '<div class="col c6">' +
      cod('mostrar', { classe: 'cod--m', foco: { 1: [2, 3], 2: [4] } }) +
      perg('As duas linhas mostram a mesma coisa?', '', 0) +
      '</div>' +
      '<div class="col c5">' +
      con({ id: 'mostrar' }, { classe: 'con--g', passos: [1, 2] }) +
      card('Sem aspas', 'Mostra o que está <b>dentro da caixa</b>.', { classe: 'card--verde', passo: 1 }) +
      card('Com aspas', 'Mostra o texto <b>exatamente como foi escrito</b>.', { classe: 'card--ouro', passo: 2 }) +
      '</div>'
  });

  /* 28 --------------------------------------------------------------- */
  ficha(28, 'concatenacao', {
    m: 2, kicker: K + 'Concatenação', titulo: 'Concatenação: <em>juntando</em> com +',
    classe: 'q--concat',
    corpo:
      '<div class="junta" role="img" aria-label="O texto Quantidade, dois-pontos e espaço, mais a variável quantidade, dá Quantidade: 3">' +
      '<span class="junta__p junta__p--txt">"Quantidade: "</span><i class="junta__op junta__op--mais">+</i>' +
      '<span class="junta__p junta__p--var">quantidade<em>3</em></span><i class="junta__op">=</i>' +
      '<span class="junta__p junta__p--res" data-passo="1">Quantidade: 3</span>' +
      '</div>' +
      '<div class="fila" style="align-items:center">' +
      '<div class="c7">' + cod('concat', { classe: 'cod--p', rotulo: 'Terminal · dentro do main', foco: { 2: [1, 2], 3: [1, 3] } }) + '</div>' +
      con({ id: 'concat' }, { classe: 'c4', passos: [2, 3] }) +
      '</div>' +
      pil('Repare no espaço dentro das aspas: sem ele, sairia <b>' + esc((C['concat-sem-espaco'] || {}).s || '') + '</b>', '', 2)
  });

  /* 29 --------------------------------------------------------------- */
  function linhaSoma(id, porque, p) {
    var c = C[id] || { c: '', s: '' };
    return '<tr style="--n:' + (p - 1) + '"><td>' + jv(c.c) + '</td><td class="mono"><span class="tarja" data-passo="' + p + '">' + esc(c.s) + '</span></td>' +
      '<td><span data-passo="' + p + '">' + porque + '</span></td></tr>';
  }
  function aval(classe, p, partes) {
    return '<p class="aval ' + classe + '" data-passo="' + p + '" aria-hidden="true">' + partes.map(function (t, i) {
      return (i ? '<i style="--k:' + (i * 2 - 1) + '">→</i>' : '') + '<code style="--k:' + (i * 2) + '">' + esc(t) + '</code>';
    }).join('') + '</p>';
  }
  ficha(29, 'soma-ou-junta', {
    m: 2, kicker: K + 'Concatenação', titulo: 'Cuidado: o + soma ou <em>junta?</em>',
    classe: 'q--soma',
    corpo:
      '<table class="tab tab--soma tab--entra"><thead><tr><th>Código</th><th>Console</th><th>Por quê?</th></tr></thead><tbody>' +
      linhaSoma('soma1', 'Dois números: soma', 1) +
      linhaSoma('soma2', 'Dois textos: junta', 2) +
      linhaSoma('soma3', 'Depois de um texto, tudo é juntado', 3) +
      linhaSoma('soma4', 'Parênteses: a conta vem primeiro', 4) +
      '</tbody></table>' +
      '<div class="aval-pilha">' +
      aval('aval--3', 3, ['"Total: " + 2 + 3', '"Total: 2" + 3', '"Total: 23"']) +
      aval('aval--4', 4, ['"Total: " + (2 + 3)', '"Total: " + 5', '"Total: 5"']) +
      '</div>' +
      pils([pil('O Java lê da esquerda para a direita'), pil('Para multiplicar, use <b>*</b>: ' + jv('(quantidade * valor)'), 'calma')])
  });

  /* 81 (novo: página 37 do PDF de 29/11) ------------------------------ */
  /* Os exemplos vêm linha a linha do caso 'aritmeticos', conferido em ferramentas/conferir_java.py
     (17 / 5 dá 3 e 17 % 5 dá 2). Os cinco símbolos ficam desde a etapa 0; o que cada um faz e o
     exemplo entram um por etapa (1 a 5), depois que a turma responde, e as dicas na 6
     (css/conceitos.css, .tab--ar). */
  var AR = ((C.aritmeticos || {}).c || '').split('\n');
  function opAr(simbolo, nome, i) { return ['<code class="op">' + esc(simbolo) + '</code>', nome, jv(AR[i] || '')]; }
  ficha(81, 'aritmeticos', {
    m: 2, kicker: K + 'Operadores aritméticos', titulo: 'Os operadores <em>aritméticos</em>',
    classe: 'q--aritmeticos',
    corpo:
      tab(['Operador', 'O que faz', 'Exemplo em Java'], [
        opAr('+', 'Soma', 0), opAr('-', 'Subtração', 1), opAr('*', 'Multiplicação', 2), opAr('/', 'Divisão', 3), opAr('%', 'Resto da divisão', 4)
      ], { passo: 1, classe: 'tab--ar' }) +
      pils([pil('Divisão entre inteiros descarta o resto: <b>17 / 5</b> vale <b>3</b>', '', 6), pil('Use <b>%</b> para obter o resto da divisão', 'calma', 6)]),
    notas: 'Os cinco símbolos já estão na tela; o que cada um faz e o exemplo entram um por etapa. Antes de cada avanço, pergunte o que faz o próximo: +, -, *, / e %. Antes da divisão, peça o chute de 17 / 5 (dá 3: a divisão entre inteiros descarta o resto) e, antes do %, o do resto (2). As duas dicas entram na última etapa.'
  });

  /* 30 --------------------------------------------------------------- */
  ficha(30, 'inventario', {
    m: 2, kicker: K + 'Juntando tudo', titulo: 'Nosso primeiro <em>inventário</em>',
    arranjo: 'lado', classe: 'q--inventario',
    corpo:
      '<div class="col c7">' + cod('inventario', { classe: 'cod--p', foco: { 1: [2, 3, 7], 2: [4, 8], 3: [5, 9], 4: [6, 10] } }) + '</div>' +
      '<div class="col c4">' +
      con({ id: 'inventario' }, { classe: 'con--p', passos: [1, 2, 3, 4] }) +
      '<p class="lead lead--p" data-passo="2">Repare: o Java mostra <b>29.9</b>, sem o zero do final.</p>' +
      '</div>'
  });

  /* 31 --------------------------------------------------------------- Atividade 2 */
  campo(31, 'at2', {
    m: 2, at: 2, kicker: K + 'Desafio · 6 minutos', titulo: 'A etiqueta do <em>presente</em>', min: 6,
    pedido: '“Chegaram 4 carrinhos de R$ 12,50, no setor B, ainda sem embrulho. Cadastre no NatalTech e imprima a etiqueta com o total! Vêm mais 2 de reserva: mostre também quantos serão.”',
    corpo:
      '<div class="fila">' +
      con({ id: 'a2' }, { rotulo: 'O console tem que mostrar', classe: 'c6 con--p', imprime: false }) +
      '<div class="col c4 meio">' +
      perg('Se você esquecer os parênteses na linha da reserva, o console mostra <b>6</b> ou <b>42</b>?', '', 0, { rotulo: 'Pense antes de rodar' }) +
      '</div></div>',
    dicas: [
      'Crie as 5 caixas primeiro, cada uma com seu tipo.',
      'Junte com <b>+</b>. Cuidado com os espaços dentro das aspas.',
      'Total = quantidade * valor. Reserva = quantidade + 2. Cada conta entre parênteses.'
    ],
    notas: 'São 5 variáveis e 5 println. A linha nova é a da reserva: sem parênteses, o + junta e sai 42 em vez de 6.'
  });

  /* 32 --------------------------------------------------------------- */
  /* Com o código a 27 px (29/11), a linha mais longa (67 caracteres) pede 1173 px e o console
     (28 caracteres) 562: lado a lado não cabem nos 1720 do corpo, e empilhados passam da altura.
     A coluna do código fica na largura do próprio código, as duas colunas entram 30 px nas margens
     da folha, o vão cai para 36 e a fileira fica a 30 px do alto do corpo, em vez de centrada:
     assim o canto de baixo do código passa acima da casinha do pé da página. */
  correcao(32, 'c2', {
    m: 2, at: 2, kicker: 'Correção · Missão 2', titulo: 'A etiqueta do <em>carrinho</em>',
    arranjo: 'lado lado--topo', classe: 'q--c2',
    corpo:
      '<div class="col" style="flex:none;margin:30px 0 0 -30px">' + cod('a2', { classe: 'cod--pp sincro', marca: [9, 10] }) + '</div>' +
      '<div class="col c1" style="margin:30px -30px 0 -10px">' +
      con({ id: 'a2' }, { classe: 'con--pp sincro' }) +
      pil('Sem os parênteses, a reserva sai <b>' + esc(((C['a2-armadilha'] || {}).s || '').replace('Com a reserva: ', '')) + '</b>: depois de um texto, o + junta', 'alerta', 1) +
      pil('Com os parênteses, a conta vem primeiro: <b>6</b>', 'ok', 1) +
      '</div>',
    notas: 'O total sai certo mesmo sem parênteses, porque o * é feito antes do +. A soma da reserva não: precisa dos parênteses.'
  });
})();
