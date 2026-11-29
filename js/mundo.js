/* O mundo atrás da folha: a vila à noite, a neve e o pisca-pisca de verdade.

   - A vila anda: do primeiro ao último slide a câmera atravessa o panorama (--viagem, de 0 a 1).
   - O olhar: a vila acompanha o ponteiro bem de leve (--olhar-x, --olhar-y).
   - A neve cai em caracol num canvas próprio (a neve das cartelas, dentro da folha, é outra).
   - O pisca-pisca fica pendurado no alto da janela, na frente da folha. A cada troca de slide as
     lâmpadas acendem em fila; nos slides da maldição (body[data-luz="off"]) elas apagam de vez, e
     voltam quando a turma conserta o código. Nas cartelas de missão elas correm em circuito.

   Tudo para quando ninguém vê: aba escondida, modo organizar e a entrada na frente. Com movimento
   reduzido a vila fica parada, a neve vira um quadro só e as lâmpadas ficam acesas e paradas.
   As variáveis são escritas no #mundo, nunca no <html>.

   window.MUNDO = { estado(), acender() } */
window.MUNDO = (function () {
  'use strict';
  var mundo = document.getElementById('mundo'), D = window.DECK;
  if (!mundo || !D) return null;
  var raiz = document.documentElement, corpo = document.body;
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pisca = document.getElementById('luzes-mundo'), tela = document.getElementById('neve-mundo');

  function naFrente() { return raiz.classList.contains('com-entrada'); }       /* a entrada cobre tudo */
  function parado() { return document.hidden || D.organizando() || naFrente(); }

  /* ------------------------------------------------------------------ a viagem */
  var viagem = -1;
  function viajar(info) {
    var f = info && info.total > 1 ? (info.i - 1) / (info.total - 1) : 0;
    if (f === viagem) return;
    viagem = f;
    mundo.style.setProperty('--viagem', f.toFixed(4));
  }

  /* ------------------------------------------------------------------ o olhar */
  var olho = { x: 0, y: 0, ax: 0, ay: 0, raf: 0 };
  function passoDoOlhar() {
    olho.raf = 0;
    olho.x += (olho.ax - olho.x) * .06; olho.y += (olho.ay - olho.y) * .06;
    mundo.style.setProperty('--olhar-x', olho.x.toFixed(2) + 'px');
    mundo.style.setProperty('--olhar-y', olho.y.toFixed(2) + 'px');
    if (!parado() && (Math.abs(olho.ax - olho.x) > .05 || Math.abs(olho.ay - olho.y) > .05)) olho.raf = requestAnimationFrame(passoDoOlhar);
  }
  window.addEventListener('pointermove', function (ev) {
    if (reduz.matches || ev.pointerType === 'touch' || parado()) return;
    olho.ax = (.5 - ev.clientX / window.innerWidth) * 26;
    olho.ay = (.5 - ev.clientY / window.innerHeight) * 14;
    if (!olho.raf) olho.raf = requestAnimationFrame(passoDoOlhar);
  }, { passive: true });

  /* ------------------------------------------------------------------ a neve */
  var neve = (function () {
    if (!tela || !tela.getContext) return { conferir: function () {}, medir: function () {}, rodando: function () { return false; } };
    var x = tela.getContext('2d'), flocos = [], w = 0, h = 0, dpr = 1, raf = 0, antes = 0, folha = null, semente = 20261225;
    function sorte() { semente = (semente + 0x6D2B79F5) >>> 0; var t = semente; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    for (var n = 0; n < 130; n++) flocos.push({ x: sorte(), y: sorte(), r: .8 + sorte() * 2.6, v: 16 + sorte() * 42, f: sorte() * 6.283, k: 6 + sorte() * 26, a: .35 + sorte() * .6 });
    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5); w = window.innerWidth; h = window.innerHeight;
      tela.width = Math.round(w * dpr); tela.height = Math.round(h * dpr);
      /* o que cai atrás da folha ninguém vê: esses flocos não são desenhados */
      var q = document.getElementById('quadro'), r = q && q.getBoundingClientRect();
      folha = r && r.width ? { x0: r.left + 6, y0: r.top + 6, x1: r.right - 6, y1: r.bottom - 6 } : null;
      if (!raf) desenhar(0);
    }
    function desenhar(dt) {
      /* com o Duke em 3D na tela a neve cai pela metade, para sobrar placa de vídeo para ele */
      var passo = corpo.dataset.slide === 'historia' ? 2 : 1;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); x.fillStyle = '#eef3ff';
      for (var i = 0; i < flocos.length; i += passo) {
        var f = flocos[i];
        f.y += f.v * dt / h; f.f += dt * (.5 + f.r * .22);
        if (f.y > 1.03) { f.y = -.03; f.x = sorte(); }
        var px = f.x * w + Math.sin(f.f) * f.k, py = f.y * h;
        if (folha && px > folha.x0 && px < folha.x1 && py > folha.y0 && py < folha.y1) continue;
        x.globalAlpha = f.a; x.beginPath(); x.arc(px, py, f.r, 0, 6.283); x.fill();
      }
      x.globalAlpha = 1;
    }
    function laco(t) {
      raf = 0;
      if (parado() || reduz.matches) return;
      var dt = Math.min(.05, Math.max(0, (t - antes) / 1000)); antes = t;
      desenhar(dt);
      raf = requestAnimationFrame(laco);
    }
    function conferir() {
      if (parado() || reduz.matches) { if (raf) { cancelAnimationFrame(raf); raf = 0; } return; }
      if (!raf) { antes = performance.now(); raf = requestAnimationFrame(laco); }
    }
    return { conferir: conferir, medir: medir, rodando: function () { return !!raf; } };
  })();

  /* ------------------------------------------------------------------ o pisca-pisca */
  /* Monta o cordão dentro de um elemento .pisca: pregos, fio com barriga e as lâmpadas. */
  function montarPisca(alvo, opcoes) {
    var o = {
      largura: 1920,                  /* o cordão é desenhado para 1920 de largura e escala com a janela */
      vaos: [4, 5, 4, 5, 5, 4, 5],    /* lâmpadas em cada vão entre dois pregos (a soma é o total) */
      topo: 11,                       /* altura dos pregos */
      barriga: .075,                  /* flecha de cada vão, em fração da largura do vão */
      sobra: 26,                      /* quanto o cordão passa das bordas (os pregos das pontas ficam fora da tela) */
      cores: ['vm', 'vd', 'ou', 'az', 'rs'],
      circuitos: 4,
      cintilam: 7,                    /* quantas lâmpadas piscam no jeito "cintila" (mais ou menos uma em cada cinco) */
      semente: 2026
    };
    for (var ch in (opcoes || {})) o[ch] = opcoes[ch];
    var s = o.semente >>> 0;
    function sorte() { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }

    var total = o.vaos.reduce(function (a, b) { return a + b; }, 0);
    var passo = (o.largura + 2 * o.sobra) / total;
    var pregos = [{ x: -o.sobra, y: o.topo + (sorte() - .5) * 5 }], pontos = [], fio = [pregos[0]];
    o.vaos.forEach(function (n) {
      var a = pregos[pregos.length - 1], L = n * passo;
      var b = { x: a.x + L, y: o.topo + (sorte() - .5) * 5 };
      var flecha = L * o.barriga * (.82 + sorte() * .36);
      for (var k = 0; k < n; k++) {
        var t = (k + .5) / n;
        var p = { x: a.x + L * t, y: a.y + (b.y - a.y) * t + 4 * flecha * t * (1 - t) };
        var inclina = Math.atan(((b.y - a.y) + 4 * flecha * (1 - 2 * t)) / L) * 180 / Math.PI;
        p.r = inclina * .4 + (sorte() - .5) * 13;
        pontos.push(p); fio.push(p);
      }
      pregos.push(b); fio.push(b);
    });

    /* o fio: de ponto em ponto, com uma barriguinha entre dois soquetes (o peso da lâmpada faz o bico) */
    var d = 'M' + fio[0].x.toFixed(1) + ' ' + fio[0].y.toFixed(1);
    for (var i = 1; i < fio.length; i++) {
      var p0 = fio[i - 1], p1 = fio[i], dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      d += ' Q' + ((p0.x + p1.x) / 2).toFixed(1) + ' ' + ((p0.y + p1.y) / 2 + dist * .045).toFixed(1) + ' ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1);
    }
    var alto = 0; pontos.forEach(function (p) { alto = Math.max(alto, p.y); });
    var svg = '<svg class="pisca__fio" width="' + o.largura + '" height="' + Math.ceil(alto + 20) + '" viewBox="0 0 ' + o.largura + ' ' + Math.ceil(alto + 20) + '">' +
      '<defs><radialGradient id="pisca-prego" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#cfc8b8"/><stop offset=".4" stop-color="#7d776b"/><stop offset="1" stop-color="#26231e"/></radialGradient></defs>' +
      '<path d="' + d + '" fill="none" stroke="#020c07" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#124a30" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#3a9a6c" stroke-width="1" stroke-dasharray="3 6" stroke-linecap="round" opacity=".5" transform="translate(0 -.6)"/>' +
      pregos.map(function (p) { return '<circle cx="' + p.x.toFixed(1) + '" cy="' + (p.y - 1).toFixed(1) + '" r="3.3" fill="url(#pisca-prego)" stroke="#12100d" stroke-width=".8"/>'; }).join('') +
      '</svg>';

    /* quais cintilam: espalhadas, nunca duas vizinhas */
    var escolhidas = {}, tentativas = 0, quantas = 0;
    while (quantas < Math.min(o.cintilam, Math.floor(total / 3)) && tentativas++ < 400) {
      var c = Math.floor(sorte() * total), perto = false;
      for (var v = -2; v <= 2; v++) if (escolhidas[c + v]) perto = true;
      if (!perto) { escolhidas[c] = true; quantas++; }
    }

    var corpos = '', luzes = '';
    pontos.forEach(function (p, n) {
      var cor = o.cores[n % o.cores.length];
      var lugar = 'left:' + p.x.toFixed(1) + 'px;top:' + p.y.toFixed(1) + 'px;--r:' + p.r.toFixed(1) + 'deg';
      corpos += '<i class="' + cor + '" style="' + lugar + '"></i>';
      luzes += '<b class="' + cor + (escolhidas[n] ? ' t' : '') + '" style="' + lugar + ';--n:' + n + ';--k:' + (n % o.circuitos) +
        ';--b:' + (.84 + sorte() * .16).toFixed(2) + ';--d:' + (2.6 + sorte() * 3.2).toFixed(2) + 's;--t:-' + (sorte() * 6).toFixed(2) + 's"><u></u></b>';
    });
    alvo.innerHTML = svg + '<div class="pisca__corpos">' + corpos + '</div><div class="pisca__luzes">' + luzes + '</div>';
    return total;
  }

  var totalDeLuzes = 0, apagada = null, tFila = 0;
  /* acende em fila uma vez e volta ao jeito de piscar que estava */
  function acender() {
    if (!pisca || reduz.matches || apagada || parado()) return;
    pisca.classList.remove('pisca--acendendo'); void pisca.offsetWidth; pisca.classList.add('pisca--acendendo');
    clearTimeout(tFila);
    tFila = setTimeout(function () { pisca.classList.remove('pisca--acendendo'); }, totalDeLuzes * 24 + 480);
  }
  function jeito() {
    if (!pisca) return;
    var tipo = corpo.dataset.tipo;
    pisca.dataset.padrao = reduz.matches ? 'fixo' : tipo === 'cartela' ? 'corrida' : (tipo === 'campo' || tipo === 'correcao') ? 'fixo' : 'cintila';
  }
  function luz(avisarQuandoVoltar) {
    if (!pisca) return;
    var off = corpo.dataset.luz === 'off';
    if (off === apagada) return;
    var voltou = apagada === true && !off;
    apagada = off;
    pisca.classList.toggle('pisca--apagado', off);
    if (voltou && avisarQuandoVoltar) acender();
  }
  /* O cordão escala junto com a folha (pela menor medida da janela), para as lâmpadas ficarem sempre
     na mesma altura em relação ao cabeçalho dela. Em janela mais larga que 16:9 (navegador sem tela
     cheia, monitor largo) ele é redesenhado mais comprido, com mais lâmpadas, para ir de ponta a ponta.
     Antes escalava pela largura: em 1920 x 970 as lâmpadas desciam sobre o "N.O.E.L. Operação Natal". */
  var larguraPisca = 0;
  function vaosPara(largura) {
    var base = [4, 5, 4, 5, 5, 4, 5], alvo = Math.round(32 * (largura + 52) / 1972), v = [], soma = 0, i = 0;
    while (soma < alvo) { var n = Math.min(base[i % base.length], alvo - soma); v.push(n); soma += n; i++; }
    return v;
  }
  function medirPisca() {
    if (!pisca) return;
    var k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080) || 1;
    var largura = Math.max(1920, Math.round(window.innerWidth / k));
    if (Math.abs(largura - larguraPisca) > 8) {
      larguraPisca = largura;
      totalDeLuzes = montarPisca(pisca, largura > 1920 ? { largura: largura, vaos: vaosPara(largura) } : null);
    }
    pisca.style.width = larguraPisca + 'px';
    pisca.style.setProperty('--kx', k.toFixed(4));
  }

  if (pisca) medirPisca();

  /* ------------------------------------------------------------------ ligações com o deck */
  document.addEventListener('deck:mudou', function (e) { viajar(e.detail); jeito(); luz(true); });
  document.addEventListener('deck:entrou', function () { jeito(); luz(false); });
  document.addEventListener('deck:luzes', acender);                         /* a cada troca de slide, e quando a capa se desenrola depois da entrada */
  document.addEventListener('deck:organizar', function () { neve.conferir(); });
  document.addEventListener('abertura:estado', function () { neve.conferir(); });
  document.addEventListener('visibilitychange', function () { neve.conferir(); });
  window.addEventListener('resize', function () { medirPisca(); neve.medir(); });
  if (reduz.addEventListener) reduz.addEventListener('change', function () { jeito(); neve.medir(); neve.conferir(); });

  viajar(D.info()); jeito(); luz(false);
  neve.medir(); neve.conferir();

  return {
    acender: acender,
    estado: function () { return { viagem: viagem, neve: neve.rodando(), luzes: totalDeLuzes, apagada: !!apagada, jeito: pisca ? pisca.dataset.padrao : '', parado: parado() }; }
  };
})();
