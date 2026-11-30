/* Missão 3: decisões no NatalTech (páginas 33 a 53 do PDF).
   Três pares de páginas viraram um slide cada, com a resposta numa etapa: 35+36, 46+47 e 49+50. */
(function () {
  'use strict';
  var K = 'Missão 3 · ', C = window.CODIGOS || {};
  function saida(id, v) { var c = C[id] || {}; return v == null ? (c.s || '') : ((c.v || {})[v] || ''); }
  function vf(texto) { return '<span class="' + (texto === 'true' ? 'sim' : 'nao') + '">' + texto + '</span>'; }

  cartela(33, 'm3', {
    m: 3, num: '03', kicker: 'Missão 3', titulo: 'Decisões no<br><em>NatalTech</em>',
    sub: 'Hora de carregar o trenó! O Duke observa os presentes de longe: nem todos podem sair. Só vai quem tem estoque, está pago e embrulhado.',
    topicos: 'Condições · if · else · else if · E, OU e NÃO',
    img: 'm3', trilha: 3,
    alt: 'Doca de carga no gelo, à noite: presentes passam numa esteira por um portal de inspeção com uma luz verde, uma vermelha e uma cancela listrada; atrás dele, o trenó de carga aberto. O Duke observa de longe, de binóculo, meio escondido atrás de um caixote.'
  });

  /* 34 --------------------------------------------------------------- */
  ficha(34, 'comentarios', {
    m: 3, kicker: K + 'Antes de decidir', titulo: 'Comentários: recados para <em>quem lê</em>',
    nome: 'Comentários: recados para quem lê o código',
    arranjo: 'lado', classe: 'q--comentarios',
    corpo:
      '<div class="col c6">' +
      cod('comentarios', { classe: 'cod--p' }) +
      pil(jv('//') + ' para uma linha · ' + jv('/* */') + ' para várias', 'calma') +
      '</div>' +
      '<div class="col c3">' +
      '<p class="lead lead--p">O programa <b>ignora os comentários</b>: eles servem para explicar o código para pessoas.</p>' +
      con({ id: 'comentarios' }, { classe: 'con--g', passos: [1] }) +
      '</div>'
  });

  /* 35 e 36 ---------------------------------------------------------- */
  function semaforo(classe, rotulos) {
    return '<div class="semaforo ' + (classe || '') + '" aria-hidden="true"><i class="semaforo__v"></i><i class="semaforo__f"></i>' +
      (rotulos ? '<small>' + rotulos + '</small>' : '') + '</div>';
  }
  ficha(35, 'condicao', {
    m: 3, kicker: K + 'Decisões', titulo: 'Uma condição é uma pergunta de <em>sim ou não</em>',
    classe: 'q--condicao',
    corpo:
      '<div class="pergunta-cond">' +
      '<code class="pergunta-cond__c">' + esc((C['condicao-expr'] || {}).c || '') + '</code>' +
      '<i aria-hidden="true">=</i>' +
      '<p>“Existe pelo menos um presente no estoque?”</p>' +
      '</div>' +
      '<div class="fila" style="align-items:center">' +
      '<div class="c6">' + cod('condicao', { classe: 'cod--m', rotulo: 'Terminal · dentro do main' }) + '</div>' +
      '<div class="troca-con c3">' +
      con({ id: 'condicao' }, { classe: 'con--g troca-con__a', passos: [1] }) +
      con({ id: 'condicao', v: '0' }, { classe: 'con--g con--alerta troca-con__b', passo: 2, rotulo: 'Com quantidade = 0' }) +
      '</div>' +
      semaforo('semaforo--cond') +
      '</div>' +
      perg('E se ' + jv('quantidade') + ' fosse 0?', '<b>' + esc(saida('condicao', '0')) + '</b>: não tem presente', 2, { tom: 'alerta' })
  });

  /* 37 --------------------------------------------------------------- */
  var R = saida('relacionais').split('\n');
  function linhaRel(op, pergunta, exemplo, i, p) {
    return '<tr style="--n:' + i + '"><td class="mono op">' + esc(op) + '</td><td>' + pergunta + '</td>' +
      '<td class="mono">' + esc(exemplo) + ' <i class="seta">→</i> <span class="tarja tarja--vf" data-passo="' + p + '">' + vf(R[i] || '') + '</span></td></tr>';
  }
  ficha(37, 'relacionais', {
    m: 3, kicker: K + 'Decisões', titulo: 'Operadores relacionais: <em>comparando</em> valores',
    classe: 'q--relacionais',
    corpo:
      '<table class="tab tab--rel tab--entra"><thead><tr><th>Operador</th><th>Pergunta</th><th>Exemplo com 3</th></tr></thead><tbody>' +
      linhaRel('>', 'É maior que?', '3 > 0', 0, 1) +
      linhaRel('<', 'É menor que?', '3 < 0', 1, 1) +
      linhaRel('>=', 'É maior ou igual?', '3 >= 3', 2, 2) +
      linhaRel('<=', 'É menor ou igual?', '3 <= 2', 3, 2) +
      linhaRel('==', 'É igual?', '3 == 3', 4, 3) +
      linhaRel('!=', 'É diferente?', '3 != 3', 5, 3) +
      '</tbody></table>'
  });

  /* 38 --------------------------------------------------------------- */
  ficha(38, 'atribui-compara', {
    m: 3, kicker: K + 'Decisões', titulo: jv('=') + ' e ' + jv('==') + ' fazem coisas <em>diferentes</em>', nome: '= e == fazem coisas diferentes',
    classe: 'q--igual',
    corpo:
      '<div class="g2 iguais">' +
      '<article class="card igual igual--1"><code class="igual__c">' + esc((C.atribui || {}).c || '') + '</code>' +
      '<h3>Um = atribui</h3><p>Guarda o 3 dentro da caixa.</p>' +
      '<div class="mini-caixa" aria-hidden="true"><b>3</b><span></span></div></article>' +
      '<article class="card igual igual--2"><code class="igual__c">' + esc((C.compara || {}).c || '') + '</code>' +
      '<h3>Dois == comparam</h3><p>Pergunta se é igual e responde true ou false.</p>' +
      '<p class="igual__resp" aria-hidden="true"><span>3</span><i>é igual a</i><span>3</span><i>?</i><b data-passo="2">' + vf(saida('compara')) + '</b></p></article>' +
      '</div>' +
      pil('Dentro da condição do if, para comparar, usamos <b>==</b>')
  });

  /* 39 --------------------------------------------------------------- */
  function cancela(classe, luzes) {
    return '<div class="cancela ' + classe + '" aria-hidden="true">' +
      '<div class="cancela__luzes">' + luzes.map(function (t, i) { return '<span class="cancela__luz cancela__luz--' + (i + 1) + '"><i></i><small>' + t + '</small></span>'; }).join('') + '</div>' +
      '<span class="cancela__poste"></span><span class="cancela__braco"></span>' +
      '<img class="cancela__carga" src="img/fig-presente.webp" width="417" height="420" alt="">' +
      '<span class="cancela__treno"><svg viewBox="0 0 46 26"><use href="#treno"/></svg></span>' +
      '<span class="cancela__chao"></span></div>';
  }
  ficha(39, 'if', {
    m: 3, kicker: K + 'Decisões', titulo: 'if: se for verdade, <em>faça</em>',
    arranjo: 'lado', etapas: 2, classe: 'q--if',
    corpo:
      '<div class="col c6">' +
      cod('if', {
        classe: 'cod--p', rotulo: 'Terminal · dentro do main',
        realce: [{ re: /\bif\b/, cl: 'mk-a' }, { re: /\(quantidade > 0\)/, cl: 'mk-b' }, { re: /\{|\}/, cl: 'mk-c' }]
      }) +
      '<div class="pils pils--chave">' + pil('<b>if</b> = “se”', 'if-a') + pil('<b>( )</b> a condição', 'if-b') + pil('<b>{ }</b> o bloco', 'if-c') + '</div>' +
      pil('O bloco só roda quando a condição é <b>true</b>', 'ok') +
      '</div>' +
      '<div class="col c5">' +
      cancela('cancela--if', ['condição']) +
      '<p class="teste" aria-hidden="true"><code>quantidade &gt; 0</code><i>→</i><code>3 &gt; 0</code><i>→</i><b data-passo="1">' + vf('true') + '</b></p>' +
      con({ id: 'if' }, { passos: [2] }) +
      '</div>'
  });

  /* 40 --------------------------------------------------------------- Atividade 3 */
  campo(40, 'at3', {
    m: 3, at: 3, kicker: K + 'Sua vez · 4 minutos', titulo: 'Estoque <em>disponível?</em>', min: 4,
    pedido: '“Avise quando ainda tiver presente no depósito! E, no fim, avise que a conferência acabou.”',
    corpo:
      lista([
        'Crie a variável ' + jv('quantidade') + ' valendo 2.',
        'Use <b>if</b> para mostrar “Tem presentes!” quando a quantidade for maior que zero.',
        'Depois do bloco, <b>fora das chaves</b>, mostre “Conferência encerrada.”',
        'Agora troque para 0. Antes de rodar, preveja: quais linhas aparecem?'
      ], { classe: 'lst--p' }),
    dicas: [
      'Copie a estrutura do slide anterior e mude só o necessário.',
      'A condição é ' + jv('quantidade > 0') + ', entre parênteses.',
      'O que está fora das chaves roda sempre, com a condição true ou false.'
    ],
    notas: 'Com 2 saem as duas linhas. Com 0 sai só “Conferência encerrada.”: a linha de fora das chaves não depende do if.'
  });

  /* 41 --------------------------------------------------------------- */
  correcao(41, 'c3', {
    m: 3, at: 3, kicker: 'Correção · Estoque disponível', titulo: 'A condição controla a <em>saída</em>',
    arranjo: 'lado', classe: 'q--c3',
    corpo:
      '<div class="col c6">' +
      cod('a3', { classe: 'cod--p', marca: [6] }) +
      '<p class="lead lead--p" data-passo="2">E se a gente quiser avisar quando <b>NÃO</b> tiver presente? Próximo slide!</p>' +
      '</div>' +
      '<div class="col c4">' +
      con({ id: 'a3' }, { rotulo: 'Com quantidade = 2', classe: 'con--p' }) +
      con({ id: 'a3', v: '0' }, { rotulo: 'Com quantidade = 0', classe: 'con--p', passo: 1 }) +
      pil('A linha de fora das chaves aparece nos dois casos', 'ok', 1) +
      '</div>'
  });

  /* 42 --------------------------------------------------------------- */
  ficha(42, 'else', {
    m: 3, kicker: K + 'Decisões', titulo: 'else: o outro <em>caminho</em>',
    arranjo: 'lado', etapas: 2, classe: 'q--else',
    corpo:
      '<div class="col c5">' +
      '<figure class="bifurca" aria-label="quantidade maior que zero? Se true, o if mostra Tem presentes! Se false, o else mostra Sem presentes!">' +
      '<p class="bifurca__q"><code>quantidade &gt; 0</code> ?</p>' +
      '<i class="bifurca__trilho" aria-hidden="true"></i><i class="bifurca__ficha" aria-hidden="true"></i>' +
      '<div class="bifurca__lado bifurca__lado--v">' + vf('true') + '<small>(if)</small><p>' + esc(saida('else')) + '</p></div>' +
      '<div class="bifurca__lado bifurca__lado--f">' + vf('false') + '<small>(else)</small><p>' + esc(saida('else', '0')) + '</p></div>' +
      '</figure>' +
      '</div>' +
      '<div class="col c7">' +
      cod('else', { classe: 'cod--m', rotulo: 'Terminal · dentro do main', foco: { 1: [1, 2], 2: [3, 4] } }) +
      '<div class="pils">' + pil('<b>else</b> = “senão”') + pil('Roda quando a condição do if é <b>false</b>', 'alerta') + pil('else não tem condição própria', 'calma') + '</div>' +
      '</div>'
  });

  /* 43 --------------------------------------------------------------- Atividade 4 */
  campo(43, 'at4', {
    m: 3, at: 4, kicker: K + 'Sua vez · 4 minutos', titulo: 'Depósito <em>vazio</em>', min: 4,
    pedido: '“Quando o depósito estiver vazio, quero ser avisado também!”',
    corpo:
      lista([
        'Continue o programa anterior e troque a quantidade para 0.',
        'Acrescente um <b>else</b> que mostre “Sem presentes!”. A linha “Conferência encerrada.” continua por último.',
        'Antes de rodar, preveja o console com quantidade <b>1</b> e com <b>-2</b>.'
      ], { classe: 'lst--p' }),
    dicas: [
      'O else vem logo depois da <b>}</b> do if: ' + jv('} else {'),
      '-2 é maior que 0? Então qual caminho o programa segue?',
      'Se o else ficar depois da linha da conferência, o Java reclama: else sem if.'
    ],
    notas: 'Com 0 e com -2: “Sem presentes!”. Com 1: “Tem presentes!”. Nos três casos a última linha é “Conferência encerrada.”'
  });

  /* 44 --------------------------------------------------------------- */
  correcao(44, 'c4', {
    m: 3, at: 4, kicker: 'Correção · Depósito vazio', titulo: 'Um caminho para cada <em>resposta</em>',
    arranjo: 'lado', classe: 'q--c4',
    corpo:
      '<div class="col c7">' +
      cod('a4', { classe: 'cod--p', marca: [5, 6, 7] }) +
      pil('else depois da última linha: o Java responde <b>' + esc((C['a4-else-fora-do-lugar'] || {}).erro || '') + '</b>', 'alerta', 3) +
      '</div>' +
      '<div class="col c5 consoles3">' +
      con({ id: 'a4' }, { rotulo: 'Com quantidade = 0', classe: 'con--pp' }) +
      con({ id: 'a4', v: '1' }, { rotulo: 'Com quantidade = 1', classe: 'con--pp', passo: 1 }) +
      con({ id: 'a4', v: '-2' }, { rotulo: 'Com quantidade = -2', classe: 'con--pp', passo: 2 }) +
      '</div>'
  });

  /* 45 --------------------------------------------------------------- */
  function regua() {
    return '<div class="regua" role="img" aria-label="0: vazio. 1 a 4: baixo. 5 ou mais: suficiente. Testando com quantidade igual a 3.">' +
      '<span class="regua__z regua__z--0"><b>0</b><small>vazio</small></span>' +
      '<span class="regua__z regua__z--1"><b>1 a 4</b><small>baixo</small></span>' +
      '<span class="regua__z regua__z--2"><b>5 ou mais</b><small>suficiente</small></span>' +
      '<span class="regua__m">Testando com quantidade = 3</span></div>';
  }
  ficha(45, 'else-if', {
    m: 3, kicker: K + 'Decisões', titulo: 'else if: mais de <em>dois caminhos</em>',
    arranjo: 'lado', classe: 'q--elseif',
    corpo:
      '<div class="col c7">' + cod('elseif', { classe: 'cod--p', rotulo: 'Terminal · dentro do main', foco: { 1: [2, 3], 2: [4, 5] } }) + '</div>' +
      '<div class="col c5">' +
      con({ id: 'elseif' }, { passos: [2] }) +
      card('else if = “senão, se”', 'Testa uma nova condição quando a anterior deu <b>false</b>. Pode ter quantos else if precisar.', { classe: 'card--verde' }) +
      '<p class="teste teste--p" data-passo="1" aria-hidden="true"><code>3 == 0</code><i>→</i>' + vf('false') + '<small>segue para o próximo teste</small></p>' +
      '</div>'
  });

  /* 46 e 47 ---------------------------------------------------------- */
  ficha(46, 'ordem', {
    m: 3, kicker: K + 'Passo a passo', titulo: 'A ordem das verificações <em>importa</em>',
    classe: 'q--ordem',
    corpo:
      regua() +
      tab(['Passo', 'Pergunta', 'Com 3', 'Resposta', 'O que acontece'], [
        ['1', esc('quantidade == 0'), esc('3 == 0'), vf('false'), 'Pula para o próximo teste'],
        ['2', esc('quantidade < 5'), esc('3 < 5'), vf('true'), 'Mostra “' + esc(saida('elseif')) + '” e <b>PARA</b>'],
        ['3', 'else', '—', '—', 'Nem é olhado']
      ], { passo: 1, mono: [1, 2], tons: { 2: 'apagada' }, classe: 'tab--p tab--ordem' }) +
      perg('E se o teste ' + jv('quantidade < 5') + ' viesse primeiro, com quantidade 0?', 'Diria “' + esc(saida('ordem-trocada')) + '” para um depósito vazio!', 4, { tom: 'alerta' })
  });

  /* 48 --------------------------------------------------------------- */
  var LG = saida('logicos').split('\n');
  function circuito(p, partes, resultado) {
    return '<p class="circuito" data-passo="' + p + '">' + partes.map(function (t) {
      return t === 'true' || t === 'false' ? vf(t) : '<code>' + esc(t) + '</code>';
    }).join('') + '<i>→</i><b>' + vf(resultado) + '</b></p>';
  }
  ficha(48, 'logicos', {
    m: 3, kicker: K + 'Decisões', titulo: 'E, OU, NÃO: <em>combinando</em> condições',
    classe: 'q--logicos',
    corpo:
      '<p class="lead lead--p">Primeiro resolvemos cada condição. Depois combinamos as respostas.</p>' +
      tab(['Operador', 'Significado', 'Exemplo'], [
        ['<code class="op">&amp;&amp;</code>', '<b>E</b>: as duas precisam ser true', esc('temEstoque && pago')],
        ['<code class="op">||</code>', '<b>OU</b>: pelo menos uma é true', esc('urgente || prioridade')],
        ['<code class="op">!</code>', '<b>NÃO</b>: inverte true e false', esc('!embrulhado')]
      ], { mono: [2], classe: 'tab--logicos tab--entra' }) +
      '<div class="circuitos" aria-label="Exemplos conferidos no Java">' +
      circuito(1, ['true', '&&', 'false'], LG[1] || '') +
      circuito(2, ['false', '||', 'true'], LG[2] || '') +
      circuito(3, ['!', 'true'], LG[4] || '') +
      '</div>' +
      pil(jv('!embrulhado') + ' se lê “não está embrulhado”', 'calma')
  });

  /* 49 e 50 ---------------------------------------------------------- */
  /* O console fica embaixo do código e a pergunta embaixo da cancela. Com o código a 31 px (29/11),
     código e pergunta na mesma coluna passavam da altura do corpo, e a janela subia por cima da perna
     do g de "entrega", no título. Assim as duas colunas cabem e a janela fica abaixo do título. */
  ficha(49, 'duas-condicoes', {
    m: 3, kicker: K + 'Decisões', titulo: 'Duas condições para liberar a <em>entrega</em>',
    arranjo: 'lado', etapas: 2, classe: 'q--duas',
    corpo:
      '<div class="col c6">' +
      cod('duas-condicoes', {
        classe: 'cod--p', rotulo: 'Terminal · dentro do main',
        realce: [{ re: /if \((quantidade > 0)/, cl: 'mk-a' }, { re: /&& (comprado)\)/, cl: 'mk-b' }]
      }) +
      '<div class="troca-con">' +
      con({ id: 'duas-condicoes' }, { passos: [1], classe: 'troca-con__a' }) +
      con({ id: 'duas-condicoes', v: 'comprado false' }, { passo: 2, classe: 'con--alerta troca-con__b', rotulo: 'Com comprado = false' }) +
      '</div></div>' +
      '<div class="col c5">' +
      cancela('cancela--duas', ['quantidade &gt; 0', 'comprado']) +
      perg('E se ' + jv('comprado') + ' fosse false?', '<b>' + esc(saida('duas-condicoes', 'comprado false')) + '</b><br>Com &amp;&amp;, basta uma ser false.', 2, { tom: 'alerta', classe: 'perg--pilha' }) +
      '</div>'
  });

  /* 51 --------------------------------------------------------------- */
  ficha(51, 'qual-estrutura', {
    m: 3, kicker: K + 'Resumo', titulo: 'Qual estrutura <em>usar?</em>',
    classe: 'q--resumo',
    corpo:
      tab(['Estrutura', 'Quando ajuda', 'No NatalTech'], [
        ['<code>if</code>', 'Uma ação depende de uma condição', 'Liberar se houver estoque'],
        ['<code>if / else</code>', 'Dois caminhos', 'Liberar ou avisar a falta'],
        ['<code>else if</code>', 'Uma sequência de testes', 'Classificar a quantidade'],
        ['<code>&amp;&amp; || !</code>', 'Juntar ou inverter condições', 'Estoque E pagamento']
      ], { classe: 'tab--resumo tab--entra' })
  });

  /* 52 --------------------------------------------------------------- Atividade 5 */
  function fichas(respostas) {
    var F = [['A', '3', 'true', 'false', saida('a5')], ['B', '0', 'false', 'false', saida('a5', 'ficha B')], ['C', '5', 'false', 'true', saida('a5', 'ficha C')]];
    return '<ul class="fichas">' + F.map(function (f, i) {
      return '<li><b>Ficha ' + f[0] + '</b><code>quantidade ' + f[1] + '</code><code>pago ' + f[2] + '</code><code>embrulhado ' + f[3] + '</code>' +
        (respostas ? '<span class="tarja" data-passo="' + (i + 1) + '">' + esc(f[4]) + '</span>' : '<span class="fichas__q">?</span>') + '</li>';
    }).join('') + '</ul>';
  }
  campo(52, 'at5', {
    m: 3, at: 5, kicker: K + 'Desafio · 7 minutos', titulo: 'A triagem do <em>trenó</em>', min: 7,
    pedido: '“Antes de subir no trenó, cada presente passa pela triagem. Escreva o programa que decide!”',
    corpo:
      '<div class="fila" style="align-items:center">' +
      '<div class="c4">' + cod('a5', { classe: 'cod--pp cod--sem-n', linhas: [1, 3], rotulo: 'Comece com' }) + '</div>' +
      '<div class="c7">' + lista([
        'Quantidade 0 → “Sem presentes!”',
        'Não foi pago → “Aguardando pagamento!”',
        'Não está embrulhado → “Embrulhe antes de entregar!”',
        'Tudo certo → “Pode ir para o trenó!”'
      ], { classe: 'lst--p lst--pp' }) + '</div>' +
      '</div>' +
      '<p class="rotulo-campo">Antes de rodar, preveja a resposta de cada ficha</p>' +
      fichas(false),
    dicas: [
      'Uma regra em cada: if, else if, else if, else.',
      jv('!pago') + ' quer dizer “não foi pago”.',
      'Com os valores do começo (ficha A), a resposta é “Embrulhe antes de entregar!”.'
    ],
    notas: 'Ficha A: Embrulhe antes de entregar! · Ficha B: Sem presentes! (a primeira regra ganha, mesmo sem pagamento) · Ficha C: Aguardando pagamento! (o embrulho nem é olhado).'
  });

  /* 53 --------------------------------------------------------------- */
  correcao(53, 'c5', {
    m: 3, at: 5, kicker: 'Correção · Missão 3', titulo: 'A triagem do <em>trenó</em>',
    arranjo: 'lado', classe: 'q--c5',
    corpo:
      '<div class="col c7">' + cod('a5', { classe: 'cod--pp', marca: [9, 10] }) + '</div>' +
      '<div class="col c5">' +
      con({ id: 'a5' }, { classe: 'con--pp' }) +
      '<p class="rotulo-campo">Teste trocando os valores</p>' +
      fichas(true) +
      pil('Tudo certo → ' + esc(saida('a5', 'tudo certo')), 'ok', 3) +
      '</div>',
    notas: 'A ficha B mostra que a ordem importa: quantidade 0 responde antes de olhar o pagamento.'
  });
})();
