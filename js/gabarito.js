/* Gabarito de quem apresenta: monta as 8 atividades e o mapa "página do PDF → slide".
   Usado por gabarito.html e pela aba Gabarito do controle no celular.
   Precisa de: js/codigos.js, js/base.js, os js/slides-*.js e js/atividades.js. */
window.GABARITO = (function () {
  'use strict';
  var C = window.CODIGOS || {}, AT = window.ATIVIDADES || [], SL = window.SLIDES || [];
  var esc = window.esc || function (t) { return String(t); };
  var NOME_M = ['Abertura', 'Missão 1', 'Missão 2', 'Missão 3', 'Missão 4', 'Missão final', 'Plano B'];

  function codigo(id, rotulo) {
    var c = C[id];
    if (!c || c.c == null) return '';
    return '<figure class="g-cod"><figcaption>' + (rotulo || 'Main.java, dentro do main') + '</figcaption><pre>' + window.jv(c.c) + '</pre></figure>';
  }
  function console_(texto, rotulo, classe) {
    var linhas = texto === '' ? '<i>(nada aparece)</i>' : esc(texto);
    return '<figure class="g-con ' + (classe || '') + '"><figcaption>' + (rotulo || 'No console aparece') + '</figcaption><pre>' + linhas + '</pre></figure>';
  }
  function saida(id, v) { var c = C[id] || {}; return v == null ? c.s : (c.v || {})[v]; }

  function atividade(n, op) {
    op = op || {};
    var a = AT.filter(function (x) { return x.n === n; })[0];
    if (!a) return '';
    var h = '<article class="g-at" id="atividade-' + a.n + '">' +
      '<header><p class="g-kicker">Atividade ' + a.n + ' · ' + NOME_M[a.missao] + ' · ' + a.min + ' minutos · páginas ' + a.paginas + ' do PDF</p>' +
      '<h2>' + esc(a.titulo) + '</h2></header>' +
      '<dl class="g-ficha"><dt>Objetivo</dt><dd>' + esc(a.objetivo) + '</dd>' +
      '<dt>No PDF</dt><dd>' + esc(a.pdf) + '</dd>' +
      '<dt>O que mudou</dt><dd>' + esc(a.mudou) + '</dd></dl>' +
      '<h3>Resposta</h3><div class="g-par">' + codigo(a.solucao) + console_(saida(a.solucao) || '') + '</div>';
    if (a.bonus) h += '<h3>Bônus</h3><div class="g-par">' + codigo(a.bonus, 'A mesma resposta, com while') + console_(saida(a.bonus) || '') + '</div>';
    if (a.previsoes && a.previsoes.length) {
      h += '<h3>Previsões e variações</h3><ul class="g-lista">' + a.previsoes.map(function (p) {
        var s = saida(p[1], p[2]);
        return '<li><p>' + esc(p[0]) + '</p>' + console_(s == null ? '(saída não conferida)' : s, 'Console') + '</li>';
      }).join('') + '</ul>';
    }
    if (a.erros && a.erros.length) {
      h += '<h3>Erro comum</h3><ul class="g-lista">' + a.erros.map(function (e) {
        return '<li><p>' + esc(e[0]) + '</p>' + console_((C[e[1]] || {}).erro || '', 'Mensagem do Java', 'g-con--erro') + '</li>';
      }).join('') + '</ul>';
    }
    h += '<p class="g-nota"><b>Para quem apresenta:</b> ' + esc(a.notas) + '</p>';
    if (!op.semLink) h += '<p class="g-link"><a href="index.html?entrada=0#/' + a.slide + '">Abrir o slide da atividade</a> · <a href="index.html?entrada=0#/' + a.correcao + '">Abrir o slide da correção</a></p>';
    return h + '</article>';
  }

  /* Cada página do PDF de 29/11 (91 páginas) e o slide em que ela está. O número interno do slide
     (pag) é a página do PDF de 28/11 e não muda, porque guarda a ordem e os links; por isso o mapa do
     PDF novo é esta lista. O terceiro campo marca a página que é a anterior com mais um passo: aqui
     esse passo é uma etapa do mesmo slide. */
  var PDF = 'PDF de 29/11', PAGINAS = 91;
  var MAPA_PDF = [
    [1, 'capa'], [2, 'equipe'], [3, 'historia'], [4, 'm1'],
    [5, 'instrucoes'], [6, 'instrucoes', 'os passos aparecem nas etapas'], [7, 'ponte'],
    [8, 'prazer-java'], [9, 'prazer-java', 'a pergunta e o título ficam juntos na cartela'],
    [10, 'o-que-e-java'], [11, 'o-que-e-java', 'a pergunta fica ao lado'], [12, 'o-que-e-java', 'a resposta aparece numa etapa'],
    [13, 'historia-java'], [14, 'onde-java'], [15, 'onde-programar'], [16, 'editor'], [17, 'maldicao'], [18, 'classe'],
    [19, 'main'], [20, 'main', 'a resposta aparece numa etapa'], [21, 'println'], [22, 'quebrada'],
    [23, 'at1'], [24, 'at1', 'as dicas abrem uma por etapa'], [25, 'c1'],
    [26, 'm2'], [27, 'algoritmo'], [28, 'entrada-saida'], [29, 'variavel'], [30, 'tipos'],
    [31, 'aspas'], [32, 'aspas', 'a resposta aparece numa etapa'], [33, 'mostrar'],
    [34, 'concatenacao'], [35, 'concatenacao', 'o resto aparece nas etapas'], [36, 'soma-ou-junta'], [37, 'aritmeticos'],
    [38, 'inventario'], [39, 'inventario', 'o console aparece nas etapas'],
    [40, 'at2'], [41, 'at2', 'as dicas abrem uma por etapa'], [42, 'c2'], [43, 'c2', 'o console já fica à vista desde o começo'],
    [44, 'm3'], [45, 'comentarios'], [46, 'condicao'], [47, 'condicao', 'a resposta aparece numa etapa'],
    [48, 'relacionais'], [49, 'atribui-compara'], [50, 'if'], [51, 'at3'], [52, 'c3'], [53, 'else'], [54, 'at4'], [55, 'c4'],
    [56, 'else-if'], [57, 'ordem'], [58, 'ordem', 'a resposta aparece numa etapa'], [59, 'logicos'],
    [60, 'duas-condicoes'], [61, 'duas-condicoes', 'a resposta aparece numa etapa'], [62, 'qual-estrutura'], [63, 'at5'], [64, 'c5'],
    [65, 'm4'], [66, 'mesma-tarefa'], [67, 'for'], [68, 'incremento'], [69, 'for-mesa'], [70, 'for-funcionando'], [71, 'at6'], [72, 'c6'],
    [73, 'while'], [74, 'while-mesa'], [75, 'loop-infinito'], [76, 'for-ou-while'], [77, 'at7'], [78, 'c7'],
    [79, 'final'], [80, 'pecas-do-sistema'], [81, 'etapa-1'], [82, 'etapa-2'], [83, 'etapa-3'], [84, 'at8'], [85, 'c8'], [86, 'testes'], [87, 'concluida'],
    [88, 'plano-b'], [89, 'scanner'], [90, 'stdin'], [91, 'scanner-muda']
  ];
  function mapa() {
    var porId = {};
    SL.forEach(function (s, i) { porId[s.id] = { s: s, n: i + 1 }; });
    var linhas = [], ant = null;
    MAPA_PDF.forEach(function (m) {
      var d = porId[m[1]];
      if (!d) { console.error('Mapa do PDF: slide inexistente ' + m[1]); return; }
      linhas.push({ p: m[0], n: d.n, nome: d.s.nome, m: d.s.m, id: d.s.id, junto: !!m[2], nota: m[2] || '', pAnt: ant, tipo: d.s.tipo });
      ant = m[0];
    });
    var semPagina = SL.filter(function (s) { return !MAPA_PDF.some(function (m) { return m[1] === s.id; }); }).map(function (s) { return s.id; });
    if (semPagina.length) console.error('Mapa do PDF: slides sem página ' + semPagina.join(', '));
    return { linhas: linhas, total: SL.length, paginas: PAGINAS };
  }
  /* As páginas do PDF de 29/11 de um slide, em texto curto: "p. 37", "p. 23 e 24", "p. 10 a 12".
     Para quem mostra a página de um slide: o pag do slide é a página do PDF de 28/11. */
  function paginas(id) {
    var ps = MAPA_PDF.filter(function (m) { return m[1] === id; }).map(function (m) { return m[0]; }), u = ps.length - 1;
    if (!ps.length) return '';
    if (ps.length === 1) return 'p. ' + ps[0];
    if (ps.length > 2 && ps[u] - ps[0] === u) return 'p. ' + ps[0] + ' a ' + ps[u];
    return 'p. ' + ps.slice(0, u).join(', ') + ' e ' + ps[u];
  }

  /* o rótulo de cada linha do mapa; nem toda cartela abre missão */
  var TIPO = { campo: 'atividade', correcao: 'correção', ficha: '' };
  var CARTELA = { capa: 'capa', 'prazer-java': 'cartela', concluida: 'conclusão', 'plano-b': 'abertura do Plano B' };
  function rotulo(l) { return l.tipo === 'cartela' ? (CARTELA[l.id] || 'abertura de missão') : (TIPO[l.tipo] || ''); }

  function mapaHtml() {
    var M = mapa();
    return '<table class="g-mapa"><thead><tr><th>Página do ' + PDF + '</th><th>Slide</th><th>Título</th><th>Parte</th></tr></thead><tbody>' +
      M.linhas.map(function (l) {
        return '<tr' + (l.junto ? ' class="g-junto"' : '') + '><td>' + l.p + '</td><td>' + l.n + '</td>' +
          '<td><a href="index.html?entrada=0#/' + l.id + '">' + esc(l.nome) + '</a>' +
          (l.junto ? ' <small>(mesma tela da página ' + l.pAnt + ': ' + esc(l.nota) + ')</small>' : '') +
          (rotulo(l) ? ' <small>· ' + rotulo(l) + '</small>' : '') + '</td><td>' + (NOME_M[l.m] || '') + '</td></tr>';
      }).join('') + '</tbody></table>';
  }

  function tudo() { return AT.map(function (a) { return atividade(a.n); }).join(''); }

  var alvo = document.getElementById('gabarito');
  if (alvo) {
    alvo.innerHTML = tudo();
    var m = document.getElementById('mapa');
    if (m) m.innerHTML = mapaHtml();
    var c = document.getElementById('conta-slides');
    if (c) c.textContent = SL.length + ' slides para as ' + PAGINAS + ' páginas do ' + PDF;
    var indice = document.getElementById('indice');
    if (indice) indice.innerHTML = AT.map(function (a) { return '<a href="#atividade-' + a.n + '">' + a.n + '. ' + esc(a.titulo) + '</a>'; }).join('');
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }

  return { atividade: atividade, mapa: mapa, mapaHtml: mapaHtml, tudo: tudo, paginas: paginas, rotulo: rotulo };
})();
