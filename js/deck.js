/* Motor da apresentação: navegação, etapas dentro do slide, ordem editável (modo organizar),
   ordem dentro de um link (para mandar pelo WhatsApp) e cronômetro das atividades.
   Sem dependências. Parte do motor do deck FlashClip: Sherlock no Natal. */
(function () {
  'use strict';

  var CHAVE = 'operacao-natal:ordem:v1';
  var SL = window.SLIDES;
  var ORIGINAL = SL.map(function (s) { return s.id; });
  var porId = {}, porPag = {}, posOrig = {};
  SL.forEach(function (s, i) {
    if (porId[s.id]) console.error('id de slide repetido: ' + s.id);
    if (porPag[s.pag]) console.error('número de slide repetido: ' + s.pag);
    porId[s.id] = s; porPag[s.pag] = s; posOrig[s.id] = i;
  });
  /* Os slides em ordem crescente de número (pag): é nela que as faixas do link da ordem são
     lidas e escritas (ver codificar). O mesmo vale em js/controle-celular.js. */
  var PORNUM = ORIGINAL.slice().sort(function (a, b) { return porId[a].pag - porId[b].pag; });
  var posNum = {};
  PORNUM.forEach(function (id, i) { posNum[id] = i; });

  var $ = function (q, r) { return (r || document).querySelector(q); };
  var $$ = function (q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); };
  var palco = $('#palco');
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  var par = new URLSearchParams(location.search);

  var ordem = [], atual = 0, etapa = 0, idAtual = null;

  function avisar(nome, detalhe) { document.dispatchEvent(new CustomEvent('deck:' + nome, { detail: detalhe || {} })); }

  /* ---------- ordem: guardada no navegador e escrita em link ---------- */
  function igual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  /* Limpa uma lista de ids: tira repetidos e desconhecidos; slide que faltar entra depois do
     vizinho que ele tinha na ordem original. */
  function sanear(lista) {
    var visto = {}, out = [];
    lista.forEach(function (id) { if (porId[id] && !visto[id]) { visto[id] = 1; out.push(id); } });
    ORIGINAL.forEach(function (id, i) {
      if (visto[id]) return;
      var ant = ORIGINAL[i - 1], k = ant ? out.indexOf(ant) + 1 : 0;
      out.splice(k, 0, id); visto[id] = 1;
    });
    return out;
  }
  function lerSalva() {
    var salvo = null;
    try { salvo = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { salvo = null; }
    return Array.isArray(salvo) ? sanear(salvo) : null;
  }
  function salvarOrdem() {
    try {
      if (igual(ordem, ORIGINAL)) localStorage.removeItem(CHAVE);
      else localStorage.setItem(CHAVE, JSON.stringify(ordem));
      return true;
    } catch (e) { return false; }
  }

  /* A ordem vira texto curto: os números dos slides (pag), com os trechos de números seguidos
     escritos como faixa. Ex.: "1-12.15.13-14.16-80". Ordem original = texto vazio.
     A faixa anda pelos números em ordem crescente, e não pela ordem original. Até 29/11 as duas
     eram iguais; depois a ordem original mudou ("A história do Java", 10, veio para antes do 9, e o
     slide 81 entrou depois do 29). Lendo pelos números, um link feito antes continua dando a mesma
     ordem de antes, e o slide que ele não conhecia entra no lugar dele (sanear). */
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
    if (!txt || !/^[\d.\-]+$/.test(txt)) return null;
    var lista = [];
    txt.split('.').forEach(function (p) {
      var m = /^(\d+)(?:-(\d+))?$/.exec(p);
      if (!m) return;
      var a = porPag[+m[1]], b = m[2] ? porPag[+m[2]] : a;
      if (!a || !b) return;
      var ia = posNum[a.id], ib = posNum[b.id];
      if (ib < ia) return;
      for (var k = ia; k <= ib; k++) lista.push(PORNUM[k]);
    });
    return lista.length ? sanear(lista) : null;
  }
  function urlComOrdem(base) {
    var u = new URL(base || location.href);
    var c = codificar(ordem);
    if (c) u.searchParams.set('o', c); else u.searchParams.delete('o');
    return u;
  }
  function escreverEndereco() {
    var u = urlComOrdem();
    u.hash = idAtual ? '#/' + idAtual : '';
    /* os pontos e traços da ordem não precisam de escape: deixa o link legível */
    try { history.replaceState(null, '', u.pathname + u.search.replace(/%2E/gi, '.') + u.hash); } catch (e) { /* file:// em alguns navegadores */ }
  }

  /* ---------- montagem ---------- */
  function prepararEntradas(raiz) {
    var i = 0;
    $$('.kicker, .titulo, .selo--cab, .crono, .q__corpo > *, .cartela__sub, .cartela__top, .trilha, [data-e]', raiz).forEach(function (el) {
      if (el.hasAttribute('data-passo')) return;
      el.setAttribute('data-e', '');
      el.style.setProperty('--i', i++);
    });
  }

  function qr(texto, celula) {
    if (typeof window.qrcode !== 'function') return '';
    var q = window.qrcode(0, 'M'); q.addData(texto); q.make();
    return q.createSvgTag({ cellSize: celula || 8, margin: 2, scalable: true });
  }
  window.OPNATAL_QR = qr;

  function montar() {
    SL.forEach(function (s) {
      var el = document.createElement('section');
      el.className = 'slide slide--' + s.tipo;
      el.dataset.id = s.id; el.dataset.m = s.m == null ? '' : s.m;
      el.setAttribute('aria-roledescription', 'slide');
      el.innerHTML = s.html;
      s.el = el;
      s.passos = 0;
      $$('[data-passo]', el).forEach(function (p) { s.passos = Math.max(s.passos, +p.dataset.passo); });
      if (s.etapas) s.passos = Math.max(s.passos, s.etapas);
      prepararEntradas(el);
      palco.appendChild(el);
    });
  }

  function carregarImagens(raiz) {
    $$('img[data-src]', raiz).forEach(function (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); });
  }

  function renumerar() {
    ordem.forEach(function (id, i) {
      var s = porId[id];
      s.el.setAttribute('aria-label', 'Slide ' + (i + 1) + ' de ' + ordem.length + ': ' + s.nome);
    });
  }

  /* ---------- etapas e navegação ---------- */
  function aplicarEtapa(s, n, alvo) {
    var el = alvo || s.el;
    el.dataset.etapa = n;
    for (var k = 1; k <= 12; k++) el.classList.toggle('e' + k, k <= n);
    $$('[data-passo]', el).forEach(function (p) { p.classList.toggle('visto', +p.dataset.passo <= n); });
    /* foco de linhas do código: só na etapa indicada; fora dela, tudo aceso */
    $$('.cod[data-foco]', el).forEach(function (c) {
      var mapa = {};
      try { mapa = JSON.parse(c.dataset.foco); } catch (e) { mapa = {}; }
      var acesas = mapa[n];
      c.classList.toggle('cod--focando', !!acesas);
      $$('.ln', c).forEach(function (l) { l.classList.toggle('ln--foco', !!acesas && acesas.indexOf(+l.dataset.l) >= 0); });
    });
  }

  var tSai = null, tEntra = null, tPonto = null, pendente = null;
  var ponto = $('#ponto');
  function mostrar(i, e, op) {
    op = op || {};
    i = Math.max(0, Math.min(ordem.length - 1, i));
    var s = porId[ordem[i]], antigo = idAtual ? porId[idAtual] : null;
    var dir = op.dir || (i >= atual ? 1 : -1);
    var animar = !op.seco && !reduz.matches;

    /* troca para uma cartela de missão: o ponto (o nariz do Duke) cresce da rota, cobre a tela,
       e só então o slide troca por baixo. Outra troca no meio do caminho corta a espera. */
    if (pendente) { clearTimeout(tPonto); pendente = null; ponto.className = 'ponto'; }
    if (animar && ponto && s.tipo === 'cartela' && antigo && antigo !== s && !op.coberto) {
      ponto.dataset.m = s.m == null ? '' : s.m;
      var pAtual = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--p')) || 0;
      ponto.style.setProperty('--ox', (40 + pAtual * 1840 - 960) + 'px');
      ponto.style.setProperty('--oy', '517px');
      ponto.className = 'ponto cobre';
      pendente = { i: i, e: e };
      tPonto = setTimeout(function () {
        pendente = null;
        mostrar(i, e, { dir: dir, coberto: true });
        ponto.className = 'ponto abre';
        tPonto = setTimeout(function () { ponto.className = 'ponto'; }, 520);
      }, 330);
      return;
    }

    SL.forEach(function (x) { if (x !== s && x !== antigo) x.el.classList.remove('ativa', 'saindo', 'entrando'); });
    clearTimeout(tSai); clearTimeout(tEntra);

    if (antigo && antigo !== s) {
      antigo.el.classList.remove('ativa', 'entrando');
      if (animar) {
        antigo.el.style.setProperty('--dir', dir);
        antigo.el.classList.add('saindo');
        tSai = setTimeout(function () { antigo.el.classList.remove('saindo'); }, 240);
      }
      avisar('saiu', { id: antigo.id });
    }
    atual = i; etapa = Math.max(0, Math.min(s.passos, e || 0)); idAtual = s.id;
    for (var k = -1; k <= 2; k++) if (ordem[i + k]) carregarImagens(porId[ordem[i + k]].el);
    aplicarEtapa(s, etapa);
    if (antigo !== s) {
      s.el.classList.remove('saindo');
      s.el.style.setProperty('--dir', dir);
      s.el.classList.add('ativa');
      if (animar) {
        s.el.classList.remove('entrando');
        void s.el.offsetWidth;
        s.el.classList.add('entrando');
        tEntra = setTimeout(function () { s.el.classList.remove('entrando'); }, 3200);
        correrLuzes();
      }
      avisar('entrou', { id: s.id });
    }
    atualizarBarra();
    escreverEndereco();
  }

  /* pisca-pisca do topo: as lâmpadas acendem em fila a cada troca de slide */
  var luzes = $('#luzes');
  if (luzes) luzes.innerHTML = Array.from({ length: 46 }, function (_, n) { return '<i style="--n:' + n + '"></i>'; }).join('');
  function correrLuzes() {
    avisar('luzes', {});
    if (!luzes) return;
    luzes.classList.remove('corre'); void luzes.offsetWidth; luzes.classList.add('corre');
  }

  /* se uma troca está esperando o ponto cobrir a tela, as setas agem sobre o destino dela */
  function assentar() {
    if (!pendente) return;
    var p = pendente;
    clearTimeout(tPonto); pendente = null; ponto.className = 'ponto';
    mostrar(p.i, p.e, { seco: true });
  }

  function avancar() {
    assentar();
    var s = porId[ordem[atual]];
    if (etapa < s.passos) { etapa++; aplicarEtapa(s, etapa); atualizarBarra(); return; }
    if (atual < ordem.length - 1) mostrar(atual + 1, 0, { dir: 1 });
  }
  function voltar() {
    assentar();
    var s = porId[ordem[atual]];
    if (etapa > 0) { etapa--; aplicarEtapa(s, etapa); atualizarBarra(); return; }
    if (atual > 0) mostrar(atual - 1, porId[ordem[atual - 1]].passos, { dir: -1 });
  }
  function irParaId(id, seco) {
    var i = ordem.indexOf(id);
    if (i >= 0) mostrar(i, 0, { seco: seco });
  }

  /* repete a entrada do slide que está na tela (a abertura de filme usa ao chegar na capa) */
  function reentrar() {
    var s = porId[idAtual];
    if (!s || reduz.matches) return;
    clearTimeout(tEntra);
    s.el.classList.remove('entrando'); void s.el.offsetWidth; s.el.classList.add('entrando');
    tEntra = setTimeout(function () { s.el.classList.remove('entrando'); }, 3200);
    correrLuzes();
  }

  var NOME_M = ['Abertura', 'Missão 1', 'Missão 2', 'Missão 3', 'Missão 4', 'Missão final', 'Plano B'];
  function atualizarBarra() {
    var s = porId[ordem[atual]];
    $('#contador').textContent = (atual + 1) + ' / ' + ordem.length;
    document.body.dataset.slide = s.id; document.body.dataset.etapa = etapa;
    document.body.dataset.tipo = s.tipo; document.body.dataset.m = s.m == null ? '' : s.m;
    document.body.dataset.luz = (s.luz === 'apagada' && !(s.luzAcende && etapa >= s.luzAcende)) ? 'off' : 'on';
    var frac = (atual + (s.passos ? etapa / (s.passos + 1) : 0)) / Math.max(1, ordem.length - 1);
    document.documentElement.style.setProperty('--p', Math.min(1, frac));
    $('#hud-secao').textContent = NOME_M[s.m] || '';
    $('#hud-num').textContent = String(atual + 1).padStart(2, '0') + ' / ' + ordem.length;
    $$('#rota li').forEach(function (li, k) {
      li.classList.toggle('feita', s.m > k + 1 && s.m <= 6);
      li.classList.toggle('atual', s.m === k + 1);
    });
    $('#b-voltar').disabled = atual === 0 && etapa === 0;
    $('#b-avancar').disabled = atual === ordem.length - 1 && etapa === s.passos;
    neve.conferir();
    avisar('mudou', info());
  }
  function info() {
    var s = porId[ordem[atual]], p = ordem[atual + 1] ? porId[ordem[atual + 1]] : null;
    return { i: atual + 1, total: ordem.length, t: s.nome, prox: p ? p.nome : '', etapa: etapa, passos: s.passos, id: s.id, tipo: s.tipo, at: s.at || 0, cr: crono.estado(s),
      m: s.m == null ? 0 : s.m, nota: s.notas || '', o: codificar(ordem) };
  }

  /* ---------- escala do palco ---------- */
  function escalar() {
    var k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    document.documentElement.style.setProperty('--escala', k);
    if (org.aberto) escalarMinis();
  }

  /* ---------- neve (só aparece sobre fundo escuro: a mistura é "screen") ---------- */
  var neve = (function () {
    var c = $('#neve');
    if (!c) return { conferir: function () {} };
    var g = c.getContext('2d'), W = 1920, H = 1080, flocos = [], rodando = false, ultimo = 0;
    c.width = W; c.height = H;
    for (var k = 0; k < 90; k++) flocos.push({ x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 3.4, v: 26 + Math.random() * 60, f: Math.random() * 6.28, a: .3 + Math.random() * .6 });
    function quadro(t) {
      if (!rodando) return;
      var dt = Math.min(.05, (t - ultimo) / 1000); ultimo = t;
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#fff';
      for (var n = 0; n < flocos.length; n++) {
        var f = flocos[n];
        f.y += f.v * dt; f.f += dt * .7; f.x += Math.sin(f.f) * .5 * f.r;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        g.globalAlpha = f.a; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.2832); g.fill();
      }
      requestAnimationFrame(quadro);
    }
    function conferir() {
      var s = porId[idAtual];
      var deve = !document.hidden && !reduz.matches && !org.aberto && !!s && s.tipo === 'cartela';
      if (deve && !rodando) { rodando = true; ultimo = performance.now(); requestAnimationFrame(quadro); }
      else if (!deve && rodando) { rodando = false; g.clearRect(0, 0, W, H); }
    }
    document.addEventListener('visibilitychange', conferir);
    return { conferir: conferir };
  })();

  /* ---------- cronômetro das atividades ---------- */
  var crono = (function () {
    var t = null, st = {};     /* st[id] = {resta (s), rodando, fim (ms)} */
    function de(s) { return $('.crono', s.el); }
    function pegar(s) {
      var c = de(s);
      if (!c) return null;
      if (!st[s.id]) st[s.id] = { resta: (+c.dataset.min) * 60, rodando: false, fim: 0 };
      return st[s.id];
    }
    function pintar(s) {
      var c = de(s), e = pegar(s);
      if (!c) return;
      var r = e.rodando ? Math.max(0, Math.round((e.fim - Date.now()) / 1000)) : e.resta;
      if (e.rodando && r === 0) { e.rodando = false; e.resta = 0; }
      $('.crono__t', c).textContent = String(Math.floor(r / 60)).padStart(2, '0') + ':' + String(r % 60).padStart(2, '0');
      $('.crono__r', c).textContent = e.rodando ? 'pausar' : r === 0 ? 'tempo esgotado' : r === (+c.dataset.min) * 60 ? 'iniciar' : 'continuar';
      c.classList.toggle('crono--rodando', e.rodando);
      c.classList.toggle('crono--fim', r === 0);
      c.classList.toggle('crono--perto', r > 0 && r <= 30);
    }
    function tique() {
      var s = porId[idAtual], e = s && pegar(s);
      if (!e || !e.rodando) { clearInterval(t); t = null; return; }
      var antes = $('.crono__t', de(s)).textContent;
      pintar(s);
      if ($('.crono__t', de(s)).textContent !== antes) avisar('mudou', info());
    }
    function alternar() {
      var s = porId[idAtual], e = s && pegar(s);
      if (!e) return false;
      if (e.rodando) { e.resta = Math.max(0, Math.round((e.fim - Date.now()) / 1000)); e.rodando = false; }
      else {
        if (e.resta === 0) e.resta = (+de(s).dataset.min) * 60;
        e.fim = Date.now() + e.resta * 1000; e.rodando = true;
        if (!t) t = setInterval(tique, 250);
      }
      pintar(s); avisar('mudou', info());
      return true;
    }
    function zerar() {
      var s = porId[idAtual], e = s && pegar(s);
      if (!e) return false;
      e.rodando = false; e.resta = (+de(s).dataset.min) * 60;
      pintar(s); avisar('mudou', info());
      return true;
    }
    document.addEventListener('deck:saiu', function (ev) {
      var s = porId[ev.detail.id], e = s && st[s.id];
      if (e && e.rodando) { e.resta = Math.max(0, Math.round((e.fim - Date.now()) / 1000)); e.rodando = false; pintar(s); }
    });
    return {
      alternar: alternar, zerar: zerar,
      estado: function (s) { var e = pegar(s); if (!e) return null; return { r: e.rodando ? Math.max(0, Math.round((e.fim - Date.now()) / 1000)) : e.resta, on: e.rodando, min: +de(s).dataset.min }; }
    };
  })();

  /* ---------- modo organizar ---------- */
  var org = { aberto: false, montado: false, el: $('#organizar'), lista: $('#org-lista'), pego: null, antes: null, hist: [], drag: null };
  var vivo = $('#org-vivo');
  function anunciar(msg) { vivo.textContent = ''; setTimeout(function () { vivo.textContent = msg; }, 30); }

  function montarOrg() {
    SL.forEach(function (s) {
      var li = document.createElement('li');
      li.className = 'mini';
      li.dataset.id = s.id;
      li.tabIndex = -1;
      li.innerHTML =
        '<div class="mini__quadro" aria-hidden="true"><div class="mini__slide slide slide--' + s.tipo + ' miniatura ativa" data-m="' + (s.m == null ? '' : s.m) + '">' + s.html + '</div></div>' +
        '<div class="mini__pe"><span class="mini__n"></span><span class="mini__t"></span></div>' +
        '<div class="mini__acoes">' +
        '<button type="button" tabindex="-1" data-acao="antes" title="Mover para antes" aria-label="Mover para antes">&#9664;</button>' +
        '<button type="button" tabindex="-1" data-acao="abrir">Abrir</button>' +
        '<button type="button" tabindex="-1" data-acao="depois" title="Mover para depois" aria-label="Mover para depois">&#9654;</button>' +
        '</div>';
      $('.mini__t', li).textContent = s.nome;
      var mini = $('.mini__slide', li);
      $$('button, a, input', mini).forEach(function (b) { b.tabIndex = -1; });
      aplicarEtapa(s, 12, mini);
      carregarImagens(mini);
      s.li = li;
    });
    org.montado = true;
  }

  function escalarMinis() {
    var q = $('.mini__quadro', org.lista);
    if (q) org.lista.style.setProperty('--k', q.clientWidth / 1920);
  }

  function flip(mudar) {
    var antes = new Map();
    $$('.mini', org.lista).forEach(function (li) { antes.set(li, li.getBoundingClientRect()); });
    mudar();
    if (reduz.matches) return;
    $$('.mini', org.lista).forEach(function (li) {
      var a = antes.get(li), d = li.getBoundingClientRect();
      if (!a) return;
      var dx = a.left - d.left, dy = a.top - d.top;
      if (!dx && !dy) return;
      li.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  }

  function sincronizarOrg(animado) {
    var fazer = function () { ordem.forEach(function (id) { org.lista.appendChild(porId[id].li); }); };
    if (animado) flip(fazer); else fazer();
    ordem.forEach(function (id, i) {
      var li = porId[id].li;
      $('.mini__n', li).textContent = i + 1;
      li.setAttribute('aria-label', 'Slide ' + (i + 1) + ' de ' + ordem.length + ': ' + porId[id].nome);
      li.classList.toggle('mini--atual', id === idAtual);
      li.classList.toggle('mini--fora', posOrig[id] !== i);
      $('[data-acao="antes"]', li).disabled = i === 0;
      $('[data-acao="depois"]', li).disabled = i === ordem.length - 1;
    });
    var orig = igual(ordem, ORIGINAL);
    $('#org-original').disabled = orig;
    $('#org-desfazer').disabled = !org.hist.length;
    $('#org-estado').textContent = orig ? 'Ordem original do material.' : 'Ordem sua, guardada neste navegador.';
    $('#org-link-caixa').hidden = true;
  }

  function aposMudar(msg) {
    var ok = salvarOrdem();
    atual = Math.max(0, ordem.indexOf(idAtual));
    renumerar(); atualizarBarra(); escreverEndereco();
    if (org.aberto) sincronizarOrg(true);
    anunciar(msg + (ok ? '' : ' Atenção: este navegador não deixou guardar a ordem.'));
  }

  function mover(id, para, semHist) {
    var de = ordem.indexOf(id);
    para = Math.max(0, Math.min(ordem.length - 1, para));
    if (de < 0 || de === para) return false;
    if (!semHist) org.hist.push(ordem.slice());
    ordem.splice(de, 1); ordem.splice(para, 0, id);
    aposMudar('“' + porId[id].nome + '” agora é o slide ' + (para + 1) + ' de ' + ordem.length + '.');
    return true;
  }

  function focar(id) {
    $$('.mini', org.lista).forEach(function (li) { li.tabIndex = li.dataset.id === id ? 0 : -1; });
    var li = porId[id].li;
    li.focus({ preventScroll: true });
    li.scrollIntoView({ block: 'nearest', behavior: reduz.matches ? 'auto' : 'smooth' });
  }

  function soltar(cancelar) {
    if (!org.pego) return;
    var id = org.pego, li = porId[id].li;
    li.classList.remove('mini--pego');
    org.pego = null;
    if (cancelar) {
      ordem = org.antes.slice();
      aposMudar('Movimento cancelado. O slide voltou para o lugar.');
    } else if (!igual(ordem, org.antes)) {
      org.hist.push(org.antes);
      sincronizarOrg(false);
      anunciar('Solto na posição ' + (ordem.indexOf(id) + 1) + ' de ' + ordem.length + '.');
    } else anunciar('Solto no mesmo lugar.');
    org.antes = null;
    focar(id);
  }

  function colunas() {
    var lis = $$('.mini', org.lista);
    if (lis.length < 2) return 1;
    var y0 = lis[0].offsetTop, n = 1;
    while (n < lis.length && lis[n].offsetTop === y0) n++;
    return n;
  }

  function abrirOrganizar() {
    if (!org.montado) montarOrg();
    org.aberto = true;
    org.el.hidden = false;
    document.body.classList.add('organizando');
    sincronizarOrg(false);
    escalarMinis();
    focar(idAtual);
    avisar('organizar', { aberto: true });
  }
  function fecharOrganizar(irPara) {
    if (org.pego) soltar(true);
    org.aberto = false;
    org.el.hidden = true;
    document.body.classList.remove('organizando');
    mostrar(ordem.indexOf(irPara || idAtual), 0, { seco: true });
    $('#b-organizar').focus();
    avisar('organizar', { aberto: false });
  }
  function desfazer() {
    if (org.pego || !org.hist.length) return;
    ordem = org.hist.pop();
    aposMudar('Último movimento desfeito.');
  }
  function ordemOriginal() {
    if (igual(ordem, ORIGINAL)) return;
    if (org.pego) soltar(true);
    org.hist.push(ordem.slice());
    ordem = ORIGINAL.slice();
    aposMudar('Ordem original do material restaurada.');
  }

  /* troca a ordem inteira de uma vez (pedido do celular). nova: lista de ids ou o código do link */
  function aplicarOrdem(nova, msg) {
    var lista = typeof nova === 'string' ? decodificar(nova) : sanear(nova || []);
    if (!lista || igual(lista, ordem)) return false;
    if (org.pego) soltar(true);
    org.hist.push(ordem.slice());
    ordem = lista;
    aposMudar(msg || 'Ordem dos slides atualizada.');
    return true;
  }

  function teclaOrganizar(e) {
    var k = e.key;
    if (e.target && e.target.closest && e.target.closest('input, textarea')) { if (k === 'Escape') { e.preventDefault(); $('#org-link-caixa').hidden = true; } return; }
    if (k === 'Escape') { e.preventDefault(); if (org.pego) soltar(true); else fecharOrganizar(); return; }
    if ((e.metaKey || e.ctrlKey) && k.toLowerCase() === 'z') { e.preventDefault(); desfazer(); return; }
    var li = document.activeElement;
    if (!li || !li.classList || !li.classList.contains('mini')) {
      if ((k === 'o' || k === 'O') && !e.metaKey && !e.ctrlKey) { e.preventDefault(); fecharOrganizar(); }
      return;
    }
    var id = li.dataset.id, i = ordem.indexOf(id), d = null;
    if (k === 'ArrowRight') d = 1; else if (k === 'ArrowLeft') d = -1;
    else if (k === 'ArrowDown') d = colunas(); else if (k === 'ArrowUp') d = -colunas();
    else if (k === 'Home') d = -i; else if (k === 'End') d = ordem.length - 1 - i;
    else if (k === ' ' || k === 'Spacebar') {
      e.preventDefault();
      if (org.pego) soltar(false);
      else {
        org.pego = id; org.antes = ordem.slice(); li.classList.add('mini--pego');
        anunciar('Pegou o slide ' + (i + 1) + ', “' + porId[id].nome + '”. Setas movem, Espaço solta, Esc cancela.');
      }
      return;
    } else if (k === 'Enter') { e.preventDefault(); if (org.pego) soltar(false); else fecharOrganizar(id); return; }
    else if (k === 'o' || k === 'O') { e.preventDefault(); fecharOrganizar(); return; }
    else return;
    e.preventDefault();
    var j = Math.max(0, Math.min(ordem.length - 1, i + d));
    if (org.pego) { mover(id, j, true); focar(id); }
    else if (e.altKey) { mover(id, j); focar(id); }
    else focar(ordem[j]);
  }

  /* arrastar com o mouse */
  function inicioArrasto(e) {
    if (e.button !== 0 || e.pointerType === 'touch') return;
    var li = e.target.closest('.mini');
    if (!li || e.target.closest('button')) return;
    if (org.pego) soltar(false);
    org.drag = { li: li, id: e.pointerId, x: e.clientX, y: e.clientY, ativo: false, fantasma: null, antes: ordem.slice() };
  }
  function moveArrasto(e) {
    var d = org.drag;
    if (!d || e.pointerId !== d.id) return;
    if (!d.ativo) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
      var r = d.li.getBoundingClientRect();
      d.ativo = true; d.ox = d.x - r.left; d.oy = d.y - r.top;
      d.fantasma = d.li.cloneNode(true);
      d.fantasma.classList.add('mini--fantasma');
      d.fantasma.style.width = r.width + 'px';
      d.fantasma.style.setProperty('--k', r.width ? ($('.mini__quadro', d.li).clientWidth / 1920) : .15);
      document.body.appendChild(d.fantasma);
      d.li.classList.add('mini--arrastando');
      document.body.classList.add('arrastando');
    }
    e.preventDefault();
    d.fantasma.style.transform = 'translate(' + (e.clientX - d.ox) + 'px,' + (e.clientY - d.oy) + 'px) rotate(1.5deg)';
    encaixar(d, e.clientX, e.clientY);
    var rolo = $('#org-rolo'), rr = rolo.getBoundingClientRect();
    if (e.clientY < rr.top + 70) rolo.scrollTop -= 18; else if (e.clientY > rr.bottom - 70) rolo.scrollTop += 18;
  }
  /* Acha a miniatura sob o ponteiro pela posição de layout (que não muda durante a animação)
     e põe no lugar dela a que está sendo arrastada. */
  function encaixar(d, x, y) {
    var r = org.lista.getBoundingClientRect(), lx = x - r.left, ly = y - r.top;
    var lis = $$('.mini', org.lista), alvo = null;
    for (var i = 0; i < lis.length; i++) {
      var l = lis[i];
      if (lx >= l.offsetLeft && lx <= l.offsetLeft + l.offsetWidth && ly >= l.offsetTop && ly <= l.offsetTop + l.offsetHeight) { alvo = l; break; }
    }
    if (!alvo || alvo === d.li) return;
    var a = lis.indexOf(d.li), b = lis.indexOf(alvo);
    flip(function () { org.lista.insertBefore(d.li, b > a ? alvo.nextSibling : alvo); });
  }

  function fimArrasto(e, cancelar) {
    var d = org.drag;
    if (!d || (e && e.pointerId !== d.id)) return;
    org.drag = null;
    if (!d.ativo) { focar(d.li.dataset.id); return; }
    if (!cancelar && e) encaixar(d, e.clientX, e.clientY);
    d.fantasma.remove();
    d.li.classList.remove('mini--arrastando');
    document.body.classList.remove('arrastando');
    var nova = $$('.mini', org.lista).map(function (li) { return li.dataset.id; });
    if (cancelar || igual(nova, d.antes)) { sincronizarOrg(true); focar(d.li.dataset.id); return; }
    org.hist.push(d.antes);
    ordem = nova;
    var id = d.li.dataset.id;
    aposMudar('“' + porId[id].nome + '” agora é o slide ' + (ordem.indexOf(id) + 1) + ' de ' + ordem.length + '.');
    focar(id);
  }

  /* ---------- link da ordem (copiar e mandar pelo WhatsApp) ---------- */
  function basePublica() {
    var salvo = null;
    try { salvo = localStorage.getItem('operacao-natal:urlPublica'); } catch (e) { salvo = null; }
    var cfg = (window.OPNATAL_CONFIG || {}).urlPublica;
    return salvo || cfg || location.href.split(/[?#]/)[0];
  }
  function soNesteComputador(u) {
    u = new URL(u);
    return u.protocol === 'file:' || /^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(u.hostname);
  }
  function linkDaOrdem() {
    var u = urlComOrdem(new URL('index.html', basePublica()).href);
    u.hash = '';
    ['t', 'entrada'].forEach(function (k) { u.searchParams.delete(k); });
    return u.href.replace(/%2E/gi, '.');
  }
  function mostrarLink() {
    var caixa = $('#org-link-caixa'), campo = $('#org-link'), l = linkDaOrdem();
    caixa.hidden = false;
    campo.value = l;
    $('#org-link-aviso').hidden = !soNesteComputador(l);
    return l;
  }
  function copiarLink() {
    var l = mostrarLink(), campo = $('#org-link');
    var feito = function (ok) { anunciar(ok ? 'Link da ordem copiado.' : 'Selecione o link e copie com Ctrl+C.'); $('#org-link-ok').textContent = ok ? 'Copiado.' : 'Copie com Ctrl+C.'; };
    campo.focus(); campo.select();
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(l).then(function () { feito(true); }, function () { feito(false); });
    else { var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } feito(ok); }
  }
  function zapDaOrdem() {
    var l = mostrarLink();
    var txt = 'Operação Natal (Java): esta é a ordem dos slides que eu montei. Abra por este link: ' + l;
    $('#org-link-ok').textContent = 'Abrindo o WhatsApp em outra aba…';
    window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  }

  /* quando o endereço traz uma ordem diferente da guardada, pergunta qual vale */
  function perguntarOrdem(doLink) {
    var d = $('#ordem-link');
    d.hidden = false;
    $('#ordem-link-usar').focus();
    function fechar(usar) {
      d.hidden = true;
      if (usar) { org.hist.push(ordem.slice()); ordem = doLink; aposMudar('Ordem do link aplicada.'); mostrar(0, 0, { seco: true }); }
      else escreverEndereco();
      $('#b-avancar').focus();
    }
    $('#ordem-link-usar').onclick = function () { fechar(true); };
    $('#ordem-link-manter').onclick = function () { fechar(false); };
  }

  function ligarOrganizar() {
    org.lista.addEventListener('pointerdown', inicioArrasto);
    window.addEventListener('pointermove', moveArrasto, { passive: false });
    window.addEventListener('pointerup', function (e) { fimArrasto(e, false); });
    window.addEventListener('pointercancel', function (e) { fimArrasto(e, true); });
    org.lista.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-acao]');
      if (!b) return;
      var li = b.closest('.mini'), id = li.dataset.id, i = ordem.indexOf(id);
      if (b.dataset.acao === 'abrir') { fecharOrganizar(id); return; }
      if (org.pego) soltar(false);
      mover(id, i + (b.dataset.acao === 'antes' ? -1 : 1));
      focar(id);
    });
    $('#org-fechar').addEventListener('click', function () { fecharOrganizar(); });
    $('#org-desfazer').addEventListener('click', desfazer);
    $('#org-original').addEventListener('click', ordemOriginal);
    $('#org-copiar').addEventListener('click', copiarLink);
    $('#org-zap').addEventListener('click', zapDaOrdem);
  }

  /* ---------- ajuda, tela cheia, barra ---------- */
  var ajuda = $('#ajuda');
  function alternarAjuda(abrir) {
    ajuda.hidden = abrir === undefined ? !ajuda.hidden : !abrir;
    if (!ajuda.hidden) $('#ajuda-fechar').focus();
  }
  function telaCheia() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
  }
  function abrirGabarito() {
    var s = porId[idAtual];
    window.open('gabarito.html' + (s.at ? '#atividade-' + s.at : ''), '_blank', 'noopener');
  }

  var tOcio = null;
  function acordar() {
    document.body.classList.remove('ocioso');
    clearTimeout(tOcio);
    tOcio = setTimeout(function () { if (!org.aberto && ajuda.hidden) document.body.classList.add('ocioso'); }, 2600);
  }

  function ocupado() { return $$('.dialogo:not([hidden])').length > 0 || document.documentElement.classList.contains('com-entrada'); }

  function tecla(e) {
    if (org.aberto) { teclaOrganizar(e); return; }
    if (!ajuda.hidden) { if (e.key === 'Escape' || e.key === '?') { e.preventDefault(); alternarAjuda(false); } return; }
    if (ocupado()) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var emCampo = e.target && e.target.closest && e.target.closest('input, select, textarea');
    if (emCampo) return;
    var emBotao = e.target && e.target.closest && e.target.closest('button, a');
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': e.preventDefault(); avancar(); break;
      case ' ': case 'Enter': if (emBotao) return; e.preventDefault(); avancar(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': e.preventDefault(); voltar(); break;
      case 'Home': e.preventDefault(); mostrar(0, 0); break;
      case 'End': e.preventDefault(); mostrar(ordem.length - 1, 0); break;
      case 'o': case 'O': e.preventDefault(); abrirOrganizar(); break;
      case 'f': case 'F': e.preventDefault(); telaCheia(); break;
      case 'g': case 'G': e.preventDefault(); abrirGabarito(); break;
      case 't': case 'T': if (!crono.alternar()) return; e.preventDefault(); break;
      case 'r': case 'R': if (!crono.zerar()) return; e.preventDefault(); break;
      case '?': e.preventDefault(); alternarAjuda(); break;
      default: return;
    }
    acordar();
  }

  /* ---------- partida ---------- */
  function iniciar() {
    montar();
    var salva = lerSalva(), doLink = decodificar(par.get('o'));
    ordem = salva || ORIGINAL.slice();
    var conflito = false;
    if (doLink && !igual(doLink, ordem)) {
      if (salva) conflito = true;
      else { ordem = doLink; salvarOrdem(); }
    }
    renumerar();
    escalar();
    ligarOrganizar();

    var m = /^#\/([\w-]+)/.exec(location.hash), i = m ? ordem.indexOf(m[1]) : 0;
    mostrar(i < 0 ? 0 : i, 0, { seco: true });
    if (conflito) perguntarOrdem(doLink);

    document.addEventListener('keydown', tecla);
    window.addEventListener('resize', escalar);
    window.addEventListener('hashchange', function () {
      var h = /^#\/([\w-]+)/.exec(location.hash);
      if (h && h[1] !== idAtual && porId[h[1]] && !org.aberto) irParaId(h[1]);
    });
    ['mousemove', 'pointerdown', 'keydown'].forEach(function (ev) { window.addEventListener(ev, acordar, { passive: true }); });
    acordar();

    palco.addEventListener('click', function (e) { if (e.target.closest('.crono__b')) crono.alternar(); });
    $('#b-avancar').addEventListener('click', avancar);
    $('#b-voltar').addEventListener('click', voltar);
    $('#b-organizar').addEventListener('click', abrirOrganizar);
    $('#b-gabarito').addEventListener('click', abrirGabarito);
    $('#b-cheia').addEventListener('click', telaCheia);
    $('#b-ajuda').addEventListener('click', function () { alternarAjuda(); });
    $('#ajuda-fechar').addEventListener('click', function () { alternarAjuda(false); });
    document.body.classList.add('pronto');
  }

  window.DECK = {
    ir: irParaId, avancar: avancar, voltar: voltar, info: info, reentrar: reentrar, aplicarOrdem: aplicarOrdem,
    crono: crono, qr: qr, basePublica: basePublica, soNesteComputador: soNesteComputador,
    organizando: function () { return org.aberto; },
    ocupado: ocupado,
    codificar: codificar, decodificar: decodificar, linkDaOrdem: linkDaOrdem,
    estado: function () { return { ordem: ordem.slice(), atual: atual, etapa: etapa, id: idAtual, original: ORIGINAL.slice(), codigo: codificar(ordem) }; }
  };
  iniciar();
})();
