/* 3D da Operação Natal (Three.js r185 empacotado em vendor/three-opnatal.min.js).
   - carregar(): traz o Three.js e o modelo do Duke só quando alguém precisa (script comum, para
     funcionar também abrindo o index.html direto do arquivo).
   - Duke em 3D dentro de um slide: qualquer elemento [data-3d="duke"] ganha um canvas; o boneco
     gira devagar e dá para girar arrastando. Fora do slide, o desenho para. Se o 3D não carregar,
     fica a imagem que já está no slide. */
window.CENA3D = (function () {
  'use strict';
  var promessa = null;
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)');

  function script(src) {
    return new Promise(function (ok, erro) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = function () { erro(new Error('não carregou: ' + src)); };
      document.head.appendChild(s);
    });
  }
  function carregar() {
    if (!promessa) {
      promessa = script('vendor/three-opnatal.min.js').then(function () { return script('js/modelo-duke.js'); }).then(function () {
        if (!window.THREE || !window.THREE_EXTRA || !window.MODELO_DUKE) throw new Error('3D incompleto');
        var teste = document.createElement('canvas');
        if (!(teste.getContext('webgl2') || teste.getContext('webgl'))) throw new Error('sem WebGL');
        return window.THREE;
      });
    }
    return promessa;
  }
  function bytes(b64) {
    var bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return u.buffer;
  }
  /* Normais lisas: as de cada vértice e, nas costuras, a média das que caem no mesmo ponto. */
  function alisar(geo) {
    geo.computeVertexNormals();
    var pos = geo.attributes.position, nor = geo.attributes.normal, grupos = {}, i, chave;
    for (i = 0; i < pos.count; i++) {
      chave = Math.round(pos.getX(i) * 1e4) + ',' + Math.round(pos.getY(i) * 1e4) + ',' + Math.round(pos.getZ(i) * 1e4);
      (grupos[chave] || (grupos[chave] = [])).push(i);
    }
    for (chave in grupos) {
      var lista = grupos[chave], x = 0, y = 0, z = 0;
      if (lista.length < 2) continue;
      lista.forEach(function (j) { x += nor.getX(j); y += nor.getY(j); z += nor.getZ(j); });
      var m = Math.sqrt(x * x + y * y + z * z) || 1;
      lista.forEach(function (j) { nor.setXYZ(j, x / m, y / m, z / m); });
    }
    nor.needsUpdate = true;
  }
  /* Entrega o Duke com 2 unidades de altura, de pé no chão (y = 0), olhando para +z. */
  function duke(pronto, falhou) {
    var T = window.THREE;
    new window.THREE_EXTRA.GLTFLoader().parse(bytes(window.MODELO_DUKE), '', function (g) {
      var caixa = new T.Box3().setFromObject(g.scene), tam = new T.Vector3(), meio = new T.Vector3();
      caixa.getSize(tam); caixa.getCenter(meio);
      var k = 2 / tam.y, grupo = new T.Group();
      g.scene.position.set(-meio.x, -caixa.min.y, -meio.z);
      grupo.add(g.scene); grupo.scale.setScalar(k);
      grupo.traverse(function (o) {
        if (!o.isMesh) return;
        o.castShadow = true; o.material.roughness = .42; o.material.metalness = 0;
        /* o modelo vem sem normais, e aí o carregador liga o sombreado facetado: as facetas apareciam
           na cabeça, no nariz e nos braços. Calcula as normais, junta as dos vértices repetidos nas
           costuras da textura (mesma posição, UV diferente) e volta ao sombreado liso. */
        if (!o.geometry.attributes.normal) { alisar(o.geometry); o.material.flatShading = false; o.material.needsUpdate = true; }
      });
      pronto(grupo);
    }, falhou || function () {});
  }

  /* Acha o nariz vermelho do Duke pela cor da textura: devolve o centro e o raio, nas medidas do
     grupo entregue por duke(). Se a textura não puder ser lida, devolve a posição medida uma vez. */
  function nariz(grupo) {
    var T = window.THREE, pts = [], v = new T.Vector3();
    try {
      grupo.updateMatrixWorld(true);
      grupo.traverse(function (o) {
        if (!o.isMesh) return;
        var g = o.geometry, pos = g.attributes.position, uv = g.attributes.uv, mapa = o.material.map;
        if (!pos || !uv || !mapa || !mapa.image) return;
        var im = mapa.image, c = document.createElement('canvas'), w = c.width = Math.min(512, im.width), h = c.height = Math.min(512, im.height);
        var x2 = c.getContext('2d', { willReadFrequently: true });
        x2.drawImage(im, 0, 0, w, h);
        var px = x2.getImageData(0, 0, w, h).data;
        for (var i = 0; i < pos.count; i++) {
          var u = uv.getX(i), t = uv.getY(i);
          u -= Math.floor(u); t -= Math.floor(t);
          if (mapa.flipY) t = 1 - t;
          var k = (Math.min(h - 1, Math.floor(t * h)) * w + Math.min(w - 1, Math.floor(u * w))) * 4;
          if (px[k] > 150 && px[k + 1] < 80 && px[k + 2] < 80) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); pts.push(v.clone()); }
        }
      });
    } catch (e) { pts = []; }
    /* o gorro (lá em cima) e a gravata (logo abaixo) também são vermelhos: o nariz é a faixa do
       meio, na frente. Medido neste modelo: de y 0,87 a 1,32, com a ponta em z 0,40. */
    pts = pts.filter(function (p) { return p.y > .87 && p.y < 1.4 && p.z > .1; });
    if (pts.length < 12) return { p: new T.Vector3(.015, 1.095, .175), r: .225, medido: false };
    var cx = new T.Box3().setFromPoints(pts), tam = new T.Vector3(), centro = new T.Vector3();
    cx.getSize(tam); cx.getCenter(centro);
    var r = Math.max(tam.x, tam.y) / 2;
    centro.z = cx.max.z - r;
    return { p: centro, r: r, medido: true };
  }

  /* ---------- Duke dentro de um slide ---------- */
  var vistas = {};
  function montarVista(caixa, id) {
    var T = window.THREE, X = window.THREE_EXTRA;
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    var r;
    try { r = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { return null; }
    r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
    var cena = new T.Scene();
    var pm = new T.PMREMGenerator(r); cena.environment = pm.fromScene(new X.RoomEnvironment(), .04).texture;
    var cam = new T.PerspectiveCamera(30, 1, .1, 50); cam.position.set(0, 1.12, 5.6); cam.lookAt(0, 1.0, 0);
    var l1 = new T.DirectionalLight(0xfff1d6, 2.2); l1.position.set(2.5, 4, 3); cena.add(l1);
    var l2 = new T.DirectionalLight(0xff3b2f, 1.6); l2.position.set(-3, 1.5, -2.5); cena.add(l2);
    var v = { r: r, cena: cena, cam: cam, canvas: canvas, giro: -.45, alvo: -.45, vel: 0, pega: null, rodando: false, t0: 0, duke: null, parado: 0 };
    duke(function (g) { v.duke = g; cena.add(g); caixa.classList.add('com-3d'); medir(); desenhar(v, performance.now()); });
    caixa.insertBefore(canvas, caixa.firstChild.nextSibling);
    function medir() {
      var b = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!b.width || !b.height) return;
      r.setPixelRatio(dpr); r.setSize(b.width, b.height, false);
      cam.aspect = b.width / b.height; cam.updateProjectionMatrix();
    }
    v.medir = medir;
    canvas.addEventListener('pointerdown', function (e) { v.pega = { x: e.clientX, g: v.alvo }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
    canvas.addEventListener('pointermove', function (e) { if (v.pega) { v.alvo = v.pega.g + (e.clientX - v.pega.x) * .012; v.parado = performance.now(); if (!v.rodando) desenhar(v, performance.now()); } });
    var solta = function () { v.pega = null; canvas.style.cursor = ''; };
    canvas.addEventListener('pointerup', solta); canvas.addEventListener('pointercancel', solta);
    window.addEventListener('resize', function () { medir(); desenhar(v, performance.now()); });
    vistas[id] = v;
    return v;
  }
  function desenhar(v, t) {
    if (!v.duke) return;
    v.giro += (v.alvo - v.giro) * .14;
    v.duke.rotation.y = v.giro;
    v.duke.position.y = reduz.matches ? 0 : Math.sin(t / 900) * .035;
    v.r.render(v.cena, v.cam);
  }
  function laco(v) {
    if (!v.rodando) return;
    var t = performance.now();
    if (!v.pega && !reduz.matches && t - v.parado > 2500) v.alvo += .0035;      /* gira sozinho quando ninguém mexe */
    desenhar(v, t);
    requestAnimationFrame(function () { laco(v); });
  }
  function entrou(id) {
    var slide = document.querySelector('#palco > .slide[data-id="' + id + '"]');
    var caixa = slide && slide.querySelector('[data-3d="duke"]');
    if (!caixa) return;
    carregar().then(function () {
      var v = vistas[id] || montarVista(caixa, id);
      if (!v) return;
      v.medir();
      if (!v.rodando && document.body.dataset.slide === id) { v.rodando = true; laco(v); }
    }).catch(function () { /* fica a imagem do slide */ });
  }
  function saiu(id) { if (vistas[id]) vistas[id].rodando = false; }
  document.addEventListener('deck:entrou', function (e) { entrou(e.detail.id); });
  document.addEventListener('deck:saiu', function (e) { saiu(e.detail.id); });
  document.addEventListener('visibilitychange', function () {
    var id = document.body.dataset.slide, v = vistas[id];
    if (!v) return;
    if (document.hidden) v.rodando = false; else if (!v.rodando) { v.rodando = true; laco(v); }
  });

  /* se a página abriu direto num slide com 3D, o aviso de entrada já passou: liga agora */
  if (document.body.dataset.slide) entrou(document.body.dataset.slide);

  return { carregar: carregar, duke: duke, nariz: nariz, entrou: entrou };
})();
