/* Figurinhas de espião e de Natal coladas nos slides de conteúdo (as mesmas da folha de adesivos).
   Em cada slide entram no máximo duas: uma na borda ESQUERDA da folha, metade para fora (como no
   deck de Prolog), e outra num canto onde sobre papel. Antes de colar, o roteiro mede o que já está
   no slide e desiste do lugar que estiver ocupado. Dá para arrastar com o mouse.
   Não entram nas cartelas, nas atividades, nas correções nem nas miniaturas do modo organizar.
   A colagem na borda só vale quando a camada #figurinhas mora fora da folha (irmã do .quadro).

   A borda direita não recebe figurinha: é das abas das cinco missões e do fecho da pasta
   (css/natal-pasta.css). Esses lugares, as duas casinhas e as colinas do pé da página e a neve do
   alto estão em RESERVA: mesmo que um dia alguém acrescente um lugar novo, a figurinha não cola em
   cima deles. Quem prova é ferramentas/provar-borda.mjs: todos os slides,
   todas as etapas, cinco tamanhos de janela, zero batidas. */
(function () {
  'use strict';
  var camada = document.getElementById('figurinhas'), FIG = window.FIGURINHAS || {};
  if (!camada || !window.DECK) return;
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  var POR_MISSAO = [
    ['maleta', 'gravata', 'oculos', 'dossie'],
    ['radio', 'lupa', 'telefone', 'dossie', 'envelope', 'xicara'],
    ['presente', 'envelope', 'bola', 'guirlanda', 'meia', 'maleta'],
    ['binoculo', 'radar', 'relogio', 'oculos', 'lupa', 'bengala'],
    ['biscoito', 'treno', 'bengala', 'relogio', 'gorro', 'rena'],
    ['estrela', 'pinheiro', 'globo', 'rena', 'gorro', 'treno'],
    ['telefone', 'radio', 'envelope', 'lupa']
  ];
  /* Lugares, em medidas do palco (1920 x 1080): x, lado (l) e giro (g); y é o alto da figurinha, ou
     b é a base dela (nos cantos de baixo a figurinha senta acima das colinas, tenha a altura que tiver). */
  var CANTOS = [
    { x: 1668, y: 86, l: 168, g: 9 },      /* alto, à direita do título */
    { x: 1640, b: 972, l: 160, g: -8 },    /* canto de baixo, à direita (antes da casinha) */
    { x: 1440, y: 96, l: 150, g: -7 },     /* alto, mais para dentro */
    { x: 116, b: 972, l: 150, g: 7 }       /* canto de baixo, à esquerda (depois da casinha) */
  ];
  /* lugares na borda da folha: metade da figurinha fica para fora, em cima do mundo. Só à esquerda,
     e nunca abaixo de 850: ali embaixo fica a casinha do canto. */
  var NA_BORDA = !camada.closest('#quadro');
  var BORDA_E = [{ x: -76, y: 246, l: 152, g: -8 }, { x: -72, y: 452, l: 146, g: 6 }, { x: -70, y: 644, l: 140, g: -5 }];
  var BORDA_D = [];                        /* a borda direita é das abas e do fecho */
  /* o que é da folha e não pode ficar debaixo de figurinha */
  var RESERVA = [
    { x0: 1900, y0: 120, x1: 2040, y1: 700 },      /* as abas das cinco missões (com a neve e o aro da atual) */
    { x0: 1890, y0: 700, x1: 2040, y1: 812 },      /* o fecho da pasta (a tira e a gravata-borboleta) */
    { x0: 1822, y0: 908, x1: 1920, y1: 1034 },     /* a casinha do canto de baixo, à direita */
    { x0: 0, y0: 880, x1: 98, y1: 1034 },          /* a casinha do canto de baixo, à esquerda */
    { x0: 0, y0: 992, x1: 1920, y1: 1080 },        /* as colinas do pé da página e a rota do trenó */
    { x0: -60, y0: -80, x1: 1980, y1: 30 }         /* a neve do alto da folha */
  ];
  var tLimpa = null;

  function ocupados(slide) {
    var q = document.getElementById('quadro').getBoundingClientRect(), k = q.width / 1920, lista = [];
    slide.querySelectorAll('.kicker, .titulo, .selo, .q__corpo > *, .q__corpo > * > *, .procurado').forEach(function (el) {
      var r = el.getBoundingClientRect();
      /* título e parágrafo são caixas da largura toda: o que ocupa lugar é o texto de dentro */
      if (el.matches('.titulo, .lead, .q__corpo > p')) { var faixa = document.createRange(); faixa.selectNodeContents(el); r = faixa.getBoundingClientRect(); }
      /* a cancela levanta o braço bem acima da própria caixa: reserva esse espaço */
      var folga = el.querySelector && el.querySelector('.cancela') || el.matches('.cancela') ? 460 : 0;
      if (r.width && r.height) lista.push({ x0: (r.left - q.left) / k, y0: (r.top - q.top) / k - folga, x1: (r.right - q.left) / k, y1: (r.bottom - q.top) / k });
    });
    return lista;
  }
  function cruza(a, lista) { return lista.some(function (o) { return o.x0 < a.x1 && o.x1 > a.x0 && o.y0 < a.y1 && o.y1 > a.y0; }); }
  /* livre do que está no slide (a caixa da figurinha, com 14 px de folga) e livre do que é da folha
     (aí a conta é com a caixa depois do giro, que é mais larga: figurinha nenhuma encosta em aba) */
  function livre(c, y, alto, lista) {
    var m = 14, a = Math.abs(c.g) * Math.PI / 180;
    var dx = (c.l * Math.cos(a) + alto * Math.sin(a) - c.l) / 2, dy = (c.l * Math.sin(a) + alto * Math.cos(a) - alto) / 2;
    return !cruza({ x0: c.x - m, y0: y - m, x1: c.x + c.l + m, y1: y + alto + m }, lista) &&
      !cruza({ x0: c.x - dx - 4, y0: y - dy - 4, x1: c.x + c.l + dx + 4, y1: y + alto + dy + 4 }, RESERVA);
  }

  function limpar() { clearTimeout(tLimpa); camada.innerHTML = ''; }

  function colar(info) {
    limpar();
    if (info.tipo !== 'ficha') return;
    var slide = document.querySelector('#palco > .slide[data-id="' + info.id + '"]');
    if (!slide) return;
    var lista = ocupados(slide), nomes = POR_MISSAO[info.m] || POR_MISSAO[0], postas = 0, lugares = CANTOS;
    if (NA_BORDA) {
      /* primeiro a borda (uma altura diferente a cada slide), depois os cantos de dentro; se a
         figurinha da vez não coube na borda (comprida demais), as outras duas alturas tentam de novo
         no fim, com outra figurinha. Na borda entra uma só. */
      var n = BORDA_E.length;
      lugares = [BORDA_E[info.i % n]].concat(CANTOS, BORDA_E[(info.i + 1) % n], BORDA_E[(info.i + 2) % n], BORDA_D);
    }
    var naBorda = 0;
    lugares.forEach(function (c, i) {
      var borda = c.x < 0 || c.x + c.l > 1920;
      if (postas >= 2 || (borda && naBorda)) return;
      var nome = nomes[(info.i + i * 2 + postas) % nomes.length], med = FIG[nome];
      if (!med) return;
      var alto = Math.round(c.l * med[1] / med[0]);
      if (c.b == null && alto > c.l * 1.25) return;                         /* comprida demais para um lugar do alto ou da borda (nos cantos de baixo ela senta na base e sobe o quanto precisar) */
      var y = c.b == null ? c.y : c.b - alto;
      if (!livre(c, y, alto, lista)) return;
      var im = document.createElement('img');
      im.className = 'figurinha'; im.src = 'img/fig-' + nome + '.webp'; im.alt = ''; im.draggable = false;
      im.style.cssText = 'left:' + c.x + 'px;top:' + y + 'px;width:' + c.l + 'px;height:' + alto + 'px;--g:' + c.g + 'deg;--n:' + postas;
      camada.appendChild(im);
      lista.push({ x0: c.x, y0: y, x1: c.x + c.l, y1: y + alto });
      postas++; if (borda) naBorda++;
    });
  }

  /* espera a folha assentar para medir (a entrada do slide desloca as peças) */
  var tCola = null;
  document.addEventListener('deck:entrou', function () {
    limpar(); clearTimeout(tCola);
    tCola = setTimeout(function () { if (!window.DECK.organizando()) colar(window.DECK.info()); }, reduz.matches ? 60 : 620);
  });
  document.addEventListener('deck:organizar', function (ev) {
    clearTimeout(tCola);
    if (ev.detail && ev.detail.aberto) { limpar(); return; }
    /* ao fechar o organizar o deck volta ao mesmo slide sem avisar deck:entrou: cola de novo aqui */
    tCola = setTimeout(function () { if (!window.DECK.organizando()) colar(window.DECK.info()); }, reduz.matches ? 60 : 620);
  });

  /* arrastar */
  var pega = null;
  camada.addEventListener('pointerdown', function (ev) {
    var im = ev.target.closest('.figurinha');
    if (!im) return;
    var q = document.getElementById('quadro').getBoundingClientRect();
    pega = { im: im, k: q.width / 1920, x: ev.clientX, y: ev.clientY, l: parseFloat(im.style.left), t: parseFloat(im.style.top) };
    im.setPointerCapture(ev.pointerId); im.classList.add('pega');
    ev.preventDefault();
  });
  camada.addEventListener('pointermove', function (ev) {
    if (!pega) return;
    var folga = NA_BORDA ? 110 : 0;                                         /* fora da folha dá para largar em cima do mundo */
    pega.im.style.left = Math.max(-folga, Math.min(1920 - 60 + folga, pega.l + (ev.clientX - pega.x) / pega.k)) + 'px';
    pega.im.style.top = Math.max(58 - folga, Math.min(1034 - 60, pega.t + (ev.clientY - pega.y) / pega.k)) + 'px';
  });
  var solta = function () { if (pega) { pega.im.classList.remove('pega'); pega = null; } };
  camada.addEventListener('pointerup', solta); camada.addEventListener('pointercancel', solta);

  if (document.body.classList.contains('pronto')) colar(window.DECK.info());
})();
