/* Controle no celular. Três abas:
   Slides    avançar, voltar, cronômetro das atividades, a nota de quem apresenta e a abertura.
   Ordem     subir e descer slides, ir direto a um deles, aplicar a ordem no telão e mandá-la
             pelo WhatsApp (a ordem viaja dentro do link).
   Gabarito  a resposta da atividade que está no telão, ou as 8.
   O celular só manda comandos; quem decide é a apresentação. */
(function () {
  'use strict';
  var cfg = window.OPNATAL_CONFIG || {};
  var par = new URLSearchParams(location.search);
  var modo = par.get('t') === 'local' ? 'local' : 'mqtt';
  var sala = (par.get('s') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  var corretor = parseInt(par.get('b'), 10) || 0;
  var $ = function (id) { return document.getElementById(id); };
  var T = null, P = null, tVigia = null, aba = 'slides', crBase = null, gabTodos = false;

  /* ---------- a ordem dos slides, igual à da apresentação ---------- */
  var SL = window.SLIDES || [], ORIGINAL = SL.map(function (s) { return s.id; });
  var porId = {}, porPag = {}, posOrig = {};
  SL.forEach(function (s, i) { porId[s.id] = s; porPag[s.pag] = s; posOrig[s.id] = i; });
  /* As faixas do link da ordem andam pelos números (pag) em ordem crescente, como em js/deck.js
     (lá está o porquê). */
  var PORNUM = ORIGINAL.slice().sort(function (a, b) { return porId[a].pag - porId[b].pag; });
  var posNum = {};
  PORNUM.forEach(function (id, i) { posNum[id] = i; });
  var NOME_M = ['Abertura', 'Missão 1', 'Missão 2', 'Missão 3', 'Missão 4', 'Missão final', 'Plano B'];
  var ordem = ORIGINAL.slice(), sujo = false;
  function igual(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function codificar(lista) {
    if (igual(lista, ORIGINAL)) return '';
    var partes = [], i = 0;
    while (i < lista.length) {
      var j = i;
      while (j + 1 < lista.length && posNum[lista[j + 1]] === posNum[lista[j]] + 1) j++;
      partes.push(j > i ? porId[lista[i]].pag + '-' + porId[lista[j]].pag : String(porId[lista[i]].pag));
      i = j + 1;
    }
    return partes.join('.');
  }
  function decodificar(txt) {
    if (!txt) return ORIGINAL.slice();
    if (!/^[\d.\-]+$/.test(txt)) return null;
    var lista = [], visto = {};
    txt.split('.').forEach(function (p) {
      var m = /^(\d+)(?:-(\d+))?$/.exec(p);
      if (!m) return;
      var a = porPag[+m[1]], b = m[2] ? porPag[+m[2]] : a;
      if (!a || !b) return;
      for (var k = posNum[a.id]; k <= posNum[b.id]; k++) if (!visto[PORNUM[k]]) { visto[PORNUM[k]] = 1; lista.push(PORNUM[k]); }
    });
    /* slide que faltar entra depois do vizinho que ele tinha na ordem original, como no deck */
    ORIGINAL.forEach(function (id, i) {
      if (visto[id]) return;
      var ant = ORIGINAL[i - 1], k = ant ? lista.indexOf(ant) + 1 : 0;
      lista.splice(k, 0, id); visto[id] = 1;
    });
    return lista;
  }

  function chave() {
    var r = new Uint32Array(2); crypto.getRandomValues(r);
    return r[0].toString(36) + r[1].toString(36);
  }
  function mandar(a, extra) {
    if (!T) return;
    var d = extra || {}; d.a = a; d.k = chave();
    T.publicar('c', d);
    if (navigator.vibrate) navigator.vibrate(12);
  }

  /* ---------- ligação ---------- */
  function ligar() {
    if (T) T.fechar();
    T = window.Ligacao({
      sala: 'c' + sala, modo: modo, corretor: corretor, fixo: true,
      aoEstado: function (txt, ok) { var c = $('conexao'); c.textContent = ok && !P ? 'Procurando…' : txt; c.classList.toggle('ok', ok && !!P); }
    });
    T.assinar('p', function (sufixo, d) {
      if (!d || d.v !== 1) return;
      var antes = P;
      P = d;
      crBase = d.cr ? { r: d.cr.r, on: d.cr.on, t: Date.now() } : null;
      $('conexao').textContent = 'Ligado'; $('conexao').classList.add('ok');
      if (!sujo) {
        var nova = decodificar(d.o || '');
        if (nova && !igual(nova, ordem)) { ordem = nova; desenharOrdem(); }
        else if (!antes || antes.id !== d.id) desenharOrdem();
      }
      desenhar();
      if (aba === 'gabarito' && (!antes || antes.at !== d.at)) desenharGabarito();
    });
    clearTimeout(tVigia);
    if (modo === 'mqtt' && (cfg.corretores || []).length > 1) {
      tVigia = setTimeout(function () {
        if (P) return;
        corretor = (corretor + 1) % cfg.corretores.length;
        ligar();
      }, 7000);
    }
  }

  /* ---------- aba Slides ---------- */
  function tempo(seg) { seg = Math.max(0, Math.round(seg)); return String(Math.floor(seg / 60)).padStart(2, '0') + ':' + String(seg % 60).padStart(2, '0'); }
  function resta() { return !crBase ? 0 : crBase.on ? crBase.r - (Date.now() - crBase.t) / 1000 : crBase.r; }
  function desenhar() {
    var temSala = !!sala;
    $('t-codigo').hidden = temSala;
    $('abas').hidden = !temSala;
    ['slides', 'ordem', 'gabarito'].forEach(function (a) { $('t-' + a).hidden = !temSala || aba !== a; });
    Array.prototype.forEach.call($('abas').querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.aba === aba)); });
    if (!P) return;
    var naAbertura = P.ab && P.ab !== 'fora';
    $('ctl-pos').textContent = 'Slide ' + P.i + ' de ' + P.total + (NOME_M[P.m] ? ' · ' + NOME_M[P.m] : '');
    $('ctl-titulo').textContent = P.t;
    $('ctl-etapa').textContent = P.passos ? 'Etapa ' + P.etapa + ' de ' + P.passos + ' neste slide' : '';
    $('ctl-prox').textContent = P.prox ? 'Depois: ' + P.prox : 'Este é o último slide.';
    $('ctl-nota').hidden = !P.nota; $('ctl-nota').textContent = P.nota ? 'Nota: ' + P.nota : '';
    $('ctl-abertura').hidden = !naAbertura;
    $('ctl-abrir').disabled = P.ab !== 'porta';
    $('ctl-avancar').disabled = naAbertura || (P.i === P.total && P.etapa === P.passos);
    $('ctl-voltar').disabled = naAbertura || (P.i === 1 && P.etapa === 0);
    $('ctl-crono').hidden = !P.cr || naAbertura;
    if (P.cr) {
      $('ctl-tempo').textContent = tempo(resta());
      $('ctl-crono-b').textContent = crBase && crBase.on ? 'Pausar o cronômetro' : (P.cr.r < P.cr.min * 60 && P.cr.r > 0 ? 'Continuar' : 'Iniciar o cronômetro');
      $('ctl-crono').classList.toggle('c-crono--fim', resta() <= 0);
    }
  }
  setInterval(function () { if (P && P.cr && crBase && crBase.on && aba === 'slides') { $('ctl-tempo').textContent = tempo(resta()); $('ctl-crono').classList.toggle('c-crono--fim', resta() <= 0); } }, 250);

  /* A página do PDF de 29/11 ("p. 37", "p. 23 e 24"). O pag do slide é a página do PDF de 28/11, e
     não dá para mostrar essa na mesma tela em que o gabarito mostra a outra. */
  function paginaPdf(id) { return window.GABARITO && window.GABARITO.paginas ? window.GABARITO.paginas(id) : ''; }

  /* ---------- aba Ordem ---------- */
  function desenharOrdem() {
    var lista = $('ord-lista'), atual = P ? P.id : '';
    lista.innerHTML = ordem.map(function (id, i) {
      var s = porId[id], fora = posOrig[id] !== i;
      return '<li data-id="' + id + '" class="' + (id === atual ? 'atual ' : '') + (fora ? 'fora' : '') + '">' +
        '<button type="button" class="c-ordem__n" data-acao="ir" aria-label="Ir para o slide ' + (i + 1) + '">' + (i + 1) + '</button>' +
        '<span class="c-ordem__t">' + window.esc(s.nome) + '<small>' + [paginaPdf(id), NOME_M[s.m] || '', id === atual ? 'no telão' : ''].filter(Boolean).join(' · ') + '</small></span>' +
        '<button type="button" data-acao="sobe" aria-label="Subir"' + (i === 0 ? ' disabled' : '') + '>&#9650;</button>' +
        '<button type="button" data-acao="desce" aria-label="Descer"' + (i === ordem.length - 1 ? ' disabled' : '') + '>&#9660;</button></li>';
    }).join('');
    $('ord-aplicar').disabled = !sujo;
    $('ord-original').disabled = igual(ordem, ORIGINAL);
    var naTela = P ? decodificar(P.o || '') : null;
    $('ord-estado').textContent = sujo ? 'Você mudou a ordem aqui. Toque em “Aplicar na apresentação” para valer no telão.'
      : igual(ordem, ORIGINAL) ? 'Ordem original do material.' : 'Ordem personalizada' + (naTela && igual(naTela, ordem) ? ', igual à do telão.' : '.');
  }
  function linkDaOrdem() {
    var u = new URL('index.html', location.href);
    u.search = ''; u.hash = '';
    var c = codificar(ordem);
    if (c) u.searchParams.set('o', c);
    return u.href.replace(/%2E/gi, '.');
  }

  /* ---------- aba Gabarito ---------- */
  function desenharGabarito() {
    var G = window.GABARITO, n = P ? P.at : 0;
    if (!G) return;
    if (n && !gabTodos) {
      $('gab-qual').textContent = 'Atividade ' + n + ', a que está no telão agora.';
      $('gab-corpo').innerHTML = G.atividade(n, { semLink: true });
      $('gab-todos').hidden = false; $('gab-todos').textContent = 'Ver as 8 atividades';
    } else {
      $('gab-qual').textContent = n ? 'As 8 atividades.' : 'O slide do telão não é uma atividade. Aqui estão as 8.';
      $('gab-corpo').innerHTML = (window.ATIVIDADES || []).map(function (a) { return G.atividade(a.n, { semLink: true }); }).join('');
      $('gab-todos').hidden = !n; $('gab-todos').textContent = 'Ver só a atividade do telão';
    }
  }

  function irParaAba(a) {
    aba = a;
    if (a === 'ordem') desenharOrdem();
    if (a === 'gabarito') { gabTodos = false; desenharGabarito(); }
    desenhar();
    window.scrollTo(0, 0);
  }

  /* mantém a tela do celular acesa enquanto o controle está aberto, quando o aparelho deixa */
  function acender() {
    if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    navigator.wakeLock.request('screen').catch(function () { /* o aparelho não deixou */ });
  }

  $('abas').addEventListener('click', function (ev) { var b = ev.target.closest('button[data-aba]'); if (b) irParaAba(b.dataset.aba); });
  $('ctl-avancar').addEventListener('click', function () { mandar('avancar'); });
  $('ctl-voltar').addEventListener('click', function () { mandar('voltar'); });
  $('ctl-abrir').addEventListener('click', function () { mandar('abertura'); });
  $('ctl-pular').addEventListener('click', function () { mandar('pular'); });
  $('ctl-crono-b').addEventListener('click', function () { mandar('crono'); });
  $('ctl-zerar').addEventListener('click', function () { mandar('zerar'); });
  $('ctl-ver-gabarito').addEventListener('click', function () { irParaAba('gabarito'); });
  $('gab-todos').addEventListener('click', function () { gabTodos = !gabTodos; desenharGabarito(); });
  $('ord-lista').addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-acao]');
    if (!b) return;
    var id = b.closest('li').dataset.id, i = ordem.indexOf(id);
    if (b.dataset.acao === 'ir') { mandar('ir', { id: id }); irParaAba('slides'); return; }
    var para = i + (b.dataset.acao === 'sobe' ? -1 : 1);
    if (para < 0 || para >= ordem.length) return;
    ordem.splice(i, 1); ordem.splice(para, 0, id);
    sujo = true;
    desenharOrdem();
    var li = $('ord-lista').querySelector('li[data-id="' + id + '"]');
    if (li) { li.classList.add('movido'); var foco = li.querySelector('[data-acao="' + b.dataset.acao + '"]'); if (foco && !foco.disabled) foco.focus({ preventScroll: true }); li.scrollIntoView({ block: 'nearest' }); }
  });
  $('ord-aplicar').addEventListener('click', function () { mandar('ordem', { o: codificar(ordem) }); sujo = false; desenharOrdem(); $('ord-estado').textContent = 'Ordem enviada para a apresentação.'; });
  $('ord-original').addEventListener('click', function () { ordem = ORIGINAL.slice(); sujo = true; desenharOrdem(); });
  $('ord-zap').addEventListener('click', function () {
    var txt = 'Operação Natal (Java): esta é a ordem dos slides que eu montei. Abra por este link: ' + linkDaOrdem();
    window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });
  $('form-codigo').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var c = $('campo-codigo').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length !== 6) { $('campo-codigo').focus(); return; }
    var u = new URL(location.href);
    u.searchParams.set('s', c);
    location.href = u.href;
  });
  document.addEventListener('visibilitychange', acender);

  window.CONTROLE_CELULAR = { estado: function () { return { P: P, ordem: ordem.slice(), sujo: sujo, aba: aba, link: linkDaOrdem() }; } };
  if (sala) { ligar(); acender(); } else $('conexao').textContent = '';
  desenhar();
})();
