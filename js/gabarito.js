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

  /* para cada uma das 80 páginas, em que slide ela está */
  function mapa() {
    var porPag = {}, ordem = SL.map(function (s) { return s.pag; });
    SL.forEach(function (s, i) { porPag[s.pag] = { s: s, n: i + 1 }; });
    var linhas = [];
    for (var p = 1; p <= 80; p++) {
      var d = porPag[p], junto = false, q = p;
      while (!d && q > 1) { q--; d = porPag[q]; junto = true; }
      if (!d) continue;
      linhas.push({ p: p, n: d.n, nome: d.s.nome, m: d.s.m, id: d.s.id, junto: junto, tipo: d.s.tipo });
    }
    return { linhas: linhas, total: SL.length, paginas: ordem.length };
  }
  function mapaHtml() {
    var M = mapa(), TIPO = { cartela: 'abertura de missão', campo: 'atividade', correcao: 'correção', ficha: '' };
    return '<table class="g-mapa"><thead><tr><th>Página do PDF</th><th>Slide</th><th>Título</th><th>Parte</th></tr></thead><tbody>' +
      M.linhas.map(function (l) {
        return '<tr' + (l.junto ? ' class="g-junto"' : '') + '><td>' + l.p + '</td><td>' + l.n + '</td>' +
          '<td><a href="index.html?entrada=0#/' + l.id + '">' + esc(l.nome) + '</a>' +
          (l.junto ? ' <small>(mesma tela da página ' + (l.p - 1) + ': a resposta aparece numa etapa)</small>' : '') +
          (TIPO[l.tipo] ? ' <small>· ' + TIPO[l.tipo] + '</small>' : '') + '</td><td>' + (NOME_M[l.m] || '') + '</td></tr>';
      }).join('') + '</tbody></table>';
  }

  function tudo() { return AT.map(function (a) { return atividade(a.n); }).join(''); }

  var alvo = document.getElementById('gabarito');
  if (alvo) {
    alvo.innerHTML = tudo();
    var m = document.getElementById('mapa');
    if (m) m.innerHTML = mapaHtml();
    var c = document.getElementById('conta-slides');
    if (c) c.textContent = SL.length + ' slides para as 80 páginas';
    var indice = document.getElementById('indice');
    if (indice) indice.innerHTML = AT.map(function (a) { return '<a href="#atividade-' + a.n + '">' + a.n + '. ' + esc(a.titulo) + '</a>'; }).join('');
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }

  return { atividade: atividade, mapa: mapa, mapaHtml: mapaHtml, tudo: tudo };
})();
