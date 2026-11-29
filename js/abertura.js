/* Entrada da Operação Natal: a carta para o Papai Noel (um clique; uns 2,5 segundos; Esc pula).

   A tela é a praça da vila, à noite. A carta está pronta e a caixa de correio do Polo Norte
   espera. Um clique na caixa, soltar a carta nela, o botão de baixo ou Enter, e:
     1. dois carimbos batem na carta, um depois do outro: ULTRASSECRETO e N.O.E.L.;
     2. a carta voa em arco e entra pela fenda da caixa;
     3. a câmera entra atrás dela e a capa aparece do outro lado, com as luzes acendendo.

   O som é sintetizado aqui (não há arquivo de áudio nem música de ninguém) e vem desligado: só
   toca se alguém ligar no botão "Som". A escolha fica guardada no navegador.
   Com movimento reduzido a praça fica parada e o clique leva direto à capa.

   window.ABERTURA = { fase(), iniciar(comSom), pular(), rever(), medirSom(), relogio(), linha } */
window.ABERTURA = (function () {
  'use strict';
  var raiz = document.documentElement, el = document.getElementById('entrada');
  if (!el) return null;
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  /* Os tempos, em milissegundos desde o clique. */
  var LINHA = { bang1: 140, bang2: 560, voa: 1000, cai: 1500, entra: 1560, chega: 2320, fim: 2820 };
  var FENDA = { x: .681, y: .502 };                       /* onde fica a fenda, em fração da cena */
  var CHAVE_SOM = 'operacao-natal:som';
  var fase = 'fora', relogios = [], som = null, t0 = 0, comSom = false, travados = [], arrasto = null, tSome = 0;

  function avisar() { document.dispatchEvent(new CustomEvent('abertura:estado', { detail: { fase: fase } })); }
  function em(ms, fn) { relogios.push(setTimeout(fn, ms)); }
  function $(sel) { return el.querySelector(sel); }
  function lerSom() { try { return window.localStorage.getItem(CHAVE_SOM) === '1'; } catch (e) { return false; } }
  function guardarSom(v) { try { window.localStorage.setItem(CHAVE_SOM, v ? '1' : '0'); } catch (e) { /* sem armazenamento: vale só agora */ } }

  /* Enquanto a entrada está na frente, o que fica atrás não recebe foco nem clique. */
  function travar(sim) {
    if (sim) {
      travados = [];
      [document.querySelector('.tela'), document.getElementById('barra')].forEach(function (n) {
        if (!n) return;
        travados.push({ n: n, antes: n.inert === true });
        n.inert = true;
      });
    } else {
      travados.forEach(function (t) { t.n.inert = t.antes; });
      travados = [];
    }
  }

  /* ------------------------------------------------------------------ a praça */
  function montar() {
    var movimento = !reduz.matches;
    el.innerHTML =
      '<div class="ent__cena">' +
        '<img class="ent__praca" src="img/entrada-praca.webp" alt="" draggable="false">' +
        '<i class="ent__brilho" aria-hidden="true"></i>' +
        '<button type="button" id="ent-correio" class="ent__correio" aria-label="' +
          (movimento ? 'Pôr a carta na caixa de correio do Papai Noel. A apresentação começa em seguida.' : 'Abrir a apresentação') + '">' +
          '<i class="ent__anel" aria-hidden="true"></i><i class="ent__anel ent__anel--2" aria-hidden="true"></i>' +
        '</button>' +
        '<div class="ent__carta" aria-hidden="true">' +
          '<span class="ent__papel"><img src="img/fig-carta.webp" alt="" draggable="false"></span>' +
          '<b class="ent__carimbo ent__carimbo--1">Ultrassecreto</b>' +
          '<b class="ent__carimbo ent__carimbo--2">N.O.E.L.</b>' +
        '</div>' +
      '</div>' +
      '<i class="ent__sombra" aria-hidden="true"></i>' +
      '<div class="ent__texto">' +
        '<p class="ent__kicker">FlashClip 2026.2 · Minicurso de Java</p>' +
        '<h1 class="ent__titulo">Operação <em>Natal</em></h1>' +
        '<p class="ent__linha">A carta para o Papai Noel está pronta. Falta pôr no correio.</p>' +
      '</div>' +
      '<button type="button" id="ent-dica" class="ent__bt ent__dica">' + (movimento ? 'Ponha a carta no correio' : 'Abrir a apresentação') + ' <kbd>Enter</kbd></button>' +
      (movimento ? '<button type="button" id="ent-som" class="ent__bt sec ent__som" aria-pressed="false"></button>' : '') +
      '<button type="button" id="ent-pular" class="ent__bt sec ent__pular">Pular a abertura <kbd>Esc</kbd></button>' +
      '<i class="ent__breu" aria-hidden="true"></i><i class="ent__flash" aria-hidden="true"></i>' +
      '<p class="so-leitor" role="status" id="ent-aviso"></p>';

    var liga = function (id, fn) { var b = document.getElementById(id); if (b) b.addEventListener('click', fn); };
    liga('ent-correio', function () { iniciar(); });
    liga('ent-dica', function () { iniciar(); });
    liga('ent-pular', pular);
    liga('ent-som', function () { comSom = !comSom; guardarSom(comSom); pintarSom(); });
    pintarSom();

    /* sem a imagem da praça não há o que clicar: vai direto para a capa */
    var praca = $('.ent__praca');
    if (praca) praca.addEventListener('error', function () { if (fase !== 'fora') pular(); });

    /* a carta: um clique nela vale como clicar na caixa; também dá para arrastar e soltar */
    var carta = $('.ent__carta');
    if (!carta) return;
    carta.addEventListener('pointerdown', function (ev) {
      if (fase !== 'porta' || ev.button > 0) return;
      arrasto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
      try { carta.setPointerCapture(ev.pointerId); } catch (e) { /* segue sem captura */ }
      if (movimento) carta.classList.add('pega');
      ev.preventDefault();
    });
    carta.addEventListener('pointermove', function (ev) {
      if (!arrasto || ev.pointerId !== arrasto.id || !movimento) return;
      carta.style.setProperty('--cx', (ev.clientX - arrasto.x) + 'px');
      carta.style.setProperty('--cy', (ev.clientY - arrasto.y) + 'px');
      /* a caixa acende quando a carta chega perto dela */
      var c = $('#ent-correio'), r = c && c.getBoundingClientRect();
      el.classList.toggle('perto', !!r && ev.clientX > r.left - 40 && ev.clientX < r.right + 40 && ev.clientY > r.top - 40 && ev.clientY < r.bottom + 40);
    });
    carta.addEventListener('pointerup', function (ev) {
      if (!arrasto || ev.pointerId !== arrasto.id) return;
      arrasto = null; carta.classList.remove('pega'); el.classList.remove('perto');
      iniciar();
    });
    carta.addEventListener('pointercancel', function () {
      arrasto = null; carta.classList.remove('pega'); el.classList.remove('perto');
      carta.style.removeProperty('--cx'); carta.style.removeProperty('--cy');
    });
  }

  function pintarSom() {
    var b = document.getElementById('ent-som');
    if (!b) return;
    b.setAttribute('aria-pressed', comSom ? 'true' : 'false');
    b.textContent = comSom ? 'Som: ligado' : 'Som: desligado';
  }

  function abrirPorta() {
    clearTimeout(tSome);
    fase = 'porta';
    comSom = lerSom();
    el.className = 'entrada';
    montar();
    travar(true);
    avisar();
    requestAnimationFrame(function () { var b = document.getElementById('ent-correio'); if (b && fase === 'porta') { try { b.focus({ preventScroll: true }); } catch (e) { /* sem foco */ } } });
  }

  /* ------------------------------------------------------------------ a linha do tempo */
  function bater(c) {
    el.classList.add(c);
    el.classList.remove('flash', 'treme'); void el.offsetWidth; el.classList.add('flash', 'treme');
  }

  /* De onde a carta está até a fenda da caixa, em pixels da cena (a cena ainda não foi ampliada). */
  function mirar() {
    var cena = $('.ent__cena'), carta = $('.ent__carta');
    if (!cena || !carta) return;
    var w = cena.offsetWidth, h = cena.offsetHeight;
    carta.style.setProperty('--tx', (FENDA.x * w - (carta.offsetLeft + carta.offsetWidth / 2)).toFixed(1) + 'px');
    carta.style.setProperty('--ty', (FENDA.y * h - (carta.offsetTop + carta.offsetHeight / 2)).toFixed(1) + 'px');
  }

  function iniciar(pedidoDeSom) {
    if (fase !== 'porta') return;
    if (reduz.matches) { pular(); return; }
    var tocar = typeof pedidoDeSom === 'boolean' ? pedidoDeSom : comSom;
    fase = 'rodando'; avisar();
    arrasto = null;
    mirar();
    el.classList.remove('perto');
    el.classList.add('rodando');
    var ativo = document.activeElement;
    if (ativo && el.contains(ativo) && ativo.id !== 'ent-pular') { try { ativo.blur(); } catch (e) { /* sem foco */ } }
    if (tocar) { try { som = criarSom(); } catch (e) { som = null; } }
    t0 = performance.now();
    if (som) som.tocar(LINHA);
    em(LINHA.bang1, function () { bater('t-bang1'); });
    em(LINHA.bang2, function () { bater('t-bang2'); });
    em(LINHA.voa, function () {
      el.classList.remove('flash', 'treme');
      el.classList.add('t-voa');
      var aviso = document.getElementById('ent-aviso'); if (aviso) aviso.textContent = 'Carta enviada. Abrindo a apresentação.';
    });
    em(LINHA.cai, function () { el.classList.add('t-cai'); });
    em(LINHA.entra, function () { el.classList.add('t-entra'); });
    em(LINHA.chega, function () {
      el.classList.add('t-chega');
      if (window.DECK && window.DECK.reentrar) window.DECK.reentrar();
    });
    em(LINHA.fim, function () { sair(1800, false); });
  }

  /* cauda: quanto o som ainda toca depois de sair; some: o desenho da entrada sai em dois décimos */
  function sair(cauda, some) {
    relogios.forEach(clearTimeout); relogios = [];
    if (som) { som.fechar(cauda || 0); som = null; }
    arrasto = null; t0 = 0;
    fase = 'fora';
    raiz.classList.remove('com-entrada');
    travar(false);
    clearTimeout(tSome);
    if (some && !reduz.matches) {
      el.className = 'entrada saindo';
      tSome = setTimeout(function () { if (fase === 'fora') { el.className = 'entrada'; el.innerHTML = ''; } }, 260);
    } else {
      el.className = 'entrada'; el.innerHTML = '';
    }
    avisar();
    var palco = document.getElementById('palco');
    if (palco) { palco.tabIndex = -1; try { palco.focus({ preventScroll: true }); } catch (e) { /* sem foco */ } }
  }

  function pular() {
    if (fase === 'fora') return;
    var jaChegou = el.classList.contains('t-chega');
    sair(0, !jaChegou);
    /* a capa se desenrola de novo, a não ser que a chegada já tenha feito isso */
    if (!jaChegou && window.DECK && window.DECK.reentrar) window.DECK.reentrar();
  }

  function rever() {
    if (fase !== 'fora') return;
    raiz.classList.add('com-entrada');
    abrirPorta();
  }

  function telaCheia() {
    if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen(); }
    else if (raiz.requestFullscreen) raiz.requestFullscreen().catch(function () {});
  }

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (fase === 'fora') {
      var D = window.DECK;
      if ((e.key === 'a' || e.key === 'A') && D && !D.ocupado() && !D.organizando() && D.info().id === 'capa' &&
          !(e.target && e.target.closest && e.target.closest('input, textarea, select'))) { e.preventDefault(); rever(); }
      return;
    }
    if (e.key === 'Tab') return;                                         /* anda entre a caixa, o som e o Pular */
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); pular(); return; }
    if (e.key === 'f' || e.key === 'F') { e.preventDefault(); e.stopPropagation(); telaCheia(); return; }
    if (fase !== 'porta') return;
    var emBotao = e.target && e.target.closest && e.target.closest('button');
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || ((e.key === 'Enter' || e.key === ' ') && !emBotao)) {
      e.preventDefault(); e.stopPropagation(); iniciar();
    }
  }, true);

  /* ------------------------------------------------------------------ o som (sintetizado) */
  /* Agenda a trilha inteira no relógio do áudio. Serve para tocar e para medir (contexto offline). */
  function agendar(ac, destino, L, inicio) {
    var mestre = ac.createGain(), comp = ac.createDynamicsCompressor();
    mestre.gain.value = .5; mestre.connect(comp); comp.connect(destino);
    var s = function (ms) { return inicio + ms / 1000; };
    var n = ac.sampleRate * 2, buf = ac.createBuffer(1, n, ac.sampleRate), dados = buf.getChannelData(0), semente = 12345;
    for (var i = 0; i < n; i++) { semente = (semente * 1664525 + 1013904223) >>> 0; dados[i] = semente / 2147483648 - 1; }
    function ruido(t, dur) { var f = ac.createBufferSource(); f.buffer = buf; f.loop = true; f.start(t); f.stop(t + dur + .05); return f; }
    function env(g, t, pico, ataque, queda) {
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + ataque + queda);
    }
    function tom(t, tipo, f, pico, ataque, queda, f2) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + ataque + queda * .45);
      env(g, t, pico, ataque, queda); o.connect(g); g.connect(mestre); o.start(t); o.stop(t + ataque + queda + .05);
    }
    function filtrado(t, dur, tipo, f0, f1, Q, pico, ataque, queda) {
      var fonte = ruido(t, dur), fl = ac.createBiquadFilter(), g = ac.createGain();
      fl.type = tipo; fl.Q.value = Q; fl.frequency.setValueAtTime(f0, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
      env(g, t, pico, ataque, queda); fonte.connect(fl); fl.connect(g); g.connect(mestre);
    }
    function estouro(t, forca) {            /* carimbo: corpo grave, estalo e cauda de sala */
      tom(t, 'sine', 170, .9 * forca, .003, .42, 42);
      filtrado(t, .16, 'highpass', 1400, 0, .7, .5 * forca, .001, .11);
      filtrado(t, .7, 'lowpass', 900, 140, .7, .3 * forca, .004, .6);
    }
    function sopro(t, dur, f0, f1, pico) { filtrado(t, dur, 'bandpass', f0, f1, 1.4, pico, dur * .82, dur * .18); }
    function guizo(t, v) { [3100, 4170, 5230, 6410, 7600].forEach(function (f, i) { tom(t + i * .003, 'triangle', f, v / 5, .002, .13); }); }
    function sino(t, f, v) { tom(t, 'sine', f, v, .004, 2.0); tom(t, 'sine', f * 2.76, v * .28, .004, .9); tom(t, 'triangle', f * 2, v * .12, .004, 1.3); }

    filtrado(s(0), .12, 'highpass', 2200, 0, .7, .1, .004, .09);                              /* o papel sai da mão */
    estouro(s(L.bang1), 1); estouro(s(L.bang2), 1.08);                                         /* os dois carimbos */
    sopro(s(L.voa), (L.cai - L.voa) / 1000, 520, 2600, .3);                                    /* a carta voando */
    tom(s(L.cai), 'sine', 150, .6, .004, .24, 62); guizo(s(L.cai + 25), .6);                   /* caiu na caixa */
    sopro(s(L.entra), (L.chega - L.entra) / 1000, 260, 1500, .32);                             /* a câmera entra pela fenda */
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { sino(s(L.chega + i * 75), f, .22); });   /* a chegada */
    guizo(s(L.chega), .3);
    return mestre;
  }

  function criarSom() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    var ac = new AC(), mestre = null;
    return {
      tocar: function (L) { if (ac.state === 'suspended') ac.resume(); mestre = agendar(ac, ac.destination, L, ac.currentTime + .06); },
      fechar: function (cauda) {
        if (mestre && !cauda) mestre.gain.setTargetAtTime(0, ac.currentTime, .04);
        setTimeout(function () { try { ac.close(); } catch (e) { /* já fechou */ } }, (cauda || 0) + 300);
      }
    };
  }

  /* Conferência do som sem alto-falante: renderiza a trilha e devolve o pico e o volume médio de
     cada segundo. Serve para saber se algum trecho ficou mudo ou estourado. */
  function medirSom() {
    var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC) return Promise.resolve(null);
    var dur = Math.ceil(LINHA.fim / 1000) + 2, oac = new OAC(1, 44100 * dur, 44100);
    agendar(oac, oac.destination, LINHA, .06);
    return oac.startRendering().then(function (b) {
      var d = b.getChannelData(0), porSegundo = [], picoTotal = 0;
      for (var sg = 0; sg < dur; sg++) {
        var pico = 0, soma = 0;
        for (var i = sg * 44100; i < (sg + 1) * 44100; i++) { var a = Math.abs(d[i]); if (a > pico) pico = a; soma += d[i] * d[i]; }
        porSegundo.push({ s: sg, pico: +pico.toFixed(3), rms: +Math.sqrt(soma / 44100).toFixed(4) });
        if (pico > picoTotal) picoTotal = pico;
      }
      return { duracao: dur, pico: +picoTotal.toFixed(3), porSegundo: porSegundo };
    });
  }

  if (raiz.classList.contains('com-entrada')) abrirPorta();

  return {
    fase: function () { return fase; }, iniciar: iniciar, pular: pular, rever: rever, medirSom: medirSom, linha: LINHA,
    /* milissegundos desde o clique (-1 fora da abertura): serve para conferir quadro a quadro */
    relogio: function () { return fase === 'rodando' && t0 ? performance.now() - t0 : -1; }
  };
})();
