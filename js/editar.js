/* Modo de edição dos textos dos slides: tecla E ou botão "Editar" da barra.

   Quem apresenta clica num texto do slide e digita. Dá para mudar títulos, kicker, parágrafos,
   itens de lista, títulos e textos de cartões, pílulas, células de tabela e legendas. Não dá para
   mudar código (.cod, pre), console (.con), SVG, imagens, desenhos (role="img"), enfeites
   (aria-hidden), o cronômetro, botões e links. Sai com Esc, com o botão "Pronto" ou com o botão
   "Editar" da barra. A tecla E só entra: quem continua digitando com o cursor fora de um texto não
   pode sair da edição sem querer (e as letras de fora de um texto não fazem nada, só lembram onde
   clicar).

   Onde fica guardado
   - No navegador (localStorage), uma chave por slide: 'operacao-natal:edicoes:' + id do slide.
   - Cada texto é guardado pela posição dele entre os textos editáveis do slide, em ordem de
     documento, junto com um resumo (hash) do texto ORIGINAL ("h") e de onde ele fica: quantos
     textos do slide têm o mesmo original ("n"), qual deles é este ("o") e o resumo do texto
     editável de antes ("a") e do de depois ("d"). Numa versão nova dos slides a edição só vale se o
     original ainda for achado sem dúvida: se ele é o único com aquele texto (antes e agora), vale
     onde estiver; se há outros iguais (um "true", um "0"), só vale onde os dois vizinhos também
     batem. Senão ela não é aplicada e o aviso conta quantas "não couberam mais".
   - As edições "de fábrica" (js/edicoes.js, window.OPNATAL_EDICOES) valem para todo mundo; as do
     navegador vêm por cima. "Desfazer neste slide" e "Apagar todas as edições" apagam só as do
     navegador: o texto volta ao que está publicado. "Baixar as edições" junta as duas num
     edicoes.js novo; "Carregar edições" junta um arquivo desses (ou o JSON puro) às do navegador e
     pergunta antes de trocar um texto que este navegador já tinha mudado.
   - Duas abas abertas não apagam o que a outra guardou: cada gravação lê o que está guardado e
     troca só os textos que esta aba mudou, e a outra aba fica sabendo pelo evento 'storage'.

   Segurança: todo texto passa por limpar() ao salvar, ao carregar arquivo e ao aplicar. Só ficam
   b, strong, em, i, br, code, sub, sup e span; o único atributo que sobra é class, e só com as
   classes que os próprios slides usam dentro de texto. O resto vira texto; script, style, svg,
   img e afins somem com o que tiverem dentro. O arquivo carregado é lido com JSON.parse, nunca
   executado, e o HTML é montado num documento à parte (DOMParser), que não roda nada.

   O que não é texto simples dentro de um texto editável (um enfeite aria-hidden, uma peça que
   aparece numa etapa, uma tag fora da lista) é uma "ilha": fica no lugar, não se edita, e no
   texto guardado vira a marca <span class="ed-ilha-N"></span>. O que há de texto dentro dela pode
   ser outro texto editável.

   Nada muda de medida: fora da edição nenhum atributo é posto nos slides; editando, o contorno é
   outline (css/editar.css). Um texto que cresce além do cartão não rola o cartão por dentro (a
   rolagem volta a zero) e o aviso diz quando ele não cabe mais na folha. As miniaturas do modo
   organizar recebem as mesmas edições, e o nome do slide (celular, organizar) acompanha o título
   editado. Carregado como script clássico logo depois de js/deck.js (e de js/edicoes.js): assim
   pega os slides do jeito que saíram do deck, antes de qualquer outro roteiro mexer neles, e o
   ouvinte de teclas dele vem antes dos outros. */
(function () {
  'use strict';
  var D = window.DECK, SL = window.SLIDES;
  if (!D || !SL || typeof window.DOMParser !== 'function' || typeof window.Map !== 'function' || typeof window.Set !== 'function') return;

  var PREFIXO = 'operacao-natal:edicoes:';
  var CHAVE_COPIA = 'operacao-natal:edicoes-baixadas';   /* resumo das edições na última vez que foram baixadas */
  var VERSAO = 1;
  var NS = 'http://www.w3.org/1999/xhtml';
  var PERMITIDAS = { B: 1, STRONG: 1, EM: 1, I: 1, BR: 1, CODE: 1, SUB: 1, SUP: 1, SPAN: 1 };
  /* somem junto com tudo o que tiverem dentro */
  var DESCARTA = { SCRIPT: 1, STYLE: 1, TEMPLATE: 1, NOSCRIPT: 1, IFRAME: 1, FRAME: 1, FRAMESET: 1, OBJECT: 1, EMBED: 1,
    APPLET: 1, HEAD: 1, TITLE: 1, META: 1, LINK: 1, BASE: 1, XMP: 1, PLAINTEXT: 1, NOEMBED: 1, NOFRAMES: 1, TEXTAREA: 1,
    SELECT: 1, OPTION: 1, OPTGROUP: 1, DATALIST: 1, AUDIO: 1, VIDEO: 1, CANVAS: 1, PICTURE: 1, SOURCE: 1, TRACK: 1, IMG: 1,
    INPUT: 1, MAP: 1, AREA: 1, PARAM: 1 };
  /* blocos que não são permitidos: o texto de dentro fica, começando numa linha nova */
  var BLOCO = { DIV: 1, P: 1, LI: 1, UL: 1, OL: 1, DL: 1, DT: 1, DD: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, TR: 1,
    TABLE: 1, BLOCKQUOTE: 1, PRE: 1, SECTION: 1, ARTICLE: 1, HEADER: 1, FOOTER: 1, ASIDE: 1, NAV: 1, MAIN: 1, FIGURE: 1,
    FIGCAPTION: 1, ADDRESS: 1, FORM: 1, FIELDSET: 1, HR: 1, DETAILS: 1, SUMMARY: 1 };
  /* o que nunca se edita (nem o que estiver dentro) */
  var FORA = '.cod, pre, .con, svg, math, [aria-hidden="true"], [role="img"], .crono, [data-qr], .feedback__qr, ' +
    'button, a, input, select, textarea, label, img, picture, canvas, video, audio, iframe, object, embed, script, style, ' +
    'template, noscript';
  var MARCA = /^ed-ilha-(\d{1,3})$/;
  var CLASSE_OK = /^[A-Za-z0-9_-]{1,60}$/;
  var CLASSES = Object.create(null);    /* classes que os slides usam dentro de texto: as únicas que o limpador deixa */
  var DICA_FORA = 'Para escrever, clique num texto com contorno tracejado (código, console e desenhos não mudam por aqui). Para sair: Esc ou Pronto.';

  var palco = document.getElementById('palco');
  var temOwn = Object.prototype.hasOwnProperty;
  var num = function (x, y) { return x - y; };

  /* ================================================================== limpador */
  function escTexto(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a0/g, '&nbsp;');
  }
  /* a marca de ilha só vale em span; as outras classes, só as que os slides usam */
  function classesLimpas(valor, tag) {
    if (!valor) return '';
    var ok = [], visto = Object.create(null);
    String(valor).split(/\s+/).forEach(function (c) {
      if (!c || visto[c] || !CLASSE_OK.test(c)) return;
      if (CLASSES[c] === 1 || (tag === 'SPAN' && MARCA.test(c))) { ok.push(c); visto[c] = 1; }
    });
    return ok.join(' ');
  }
  /* Escreve o conteúdo de um nó como HTML limpo. ilhas: Map nó -> número (só no texto ao vivo). */
  function escrever(no, ilhas, saida) {
    for (var n = no.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) { if (n.nodeValue) { saida.partes.push(escTexto(n.nodeValue)); saida.algo = true; } continue; }
      if (n.nodeType !== 1) continue;                                 /* comentários e afins somem */
      if (ilhas && ilhas.has(n)) { saida.partes.push('<span class="ed-ilha-' + ilhas.get(n) + '"></span>'); saida.algo = true; continue; }
      if (n.namespaceURI !== NS) continue;                            /* svg, math: somem inteiros */
      var tag = String(n.localName || '').toUpperCase();
      if (DESCARTA[tag]) continue;
      if (PERMITIDAS[tag]) {
        var nome = tag.toLowerCase();
        if (nome === 'br') { saida.partes.push('<br>'); saida.algo = true; continue; }
        var cls = classesLimpas(n.getAttribute('class'), tag);
        saida.partes.push('<' + nome + (cls ? ' class="' + cls + '"' : '') + '>');
        escrever(n, ilhas, saida);
        saida.partes.push('</' + nome + '>');
        saida.algo = true;
        continue;
      }
      if (BLOCO[tag] && saida.algo && saida.partes[saida.partes.length - 1] !== '<br>') saida.partes.push('<br>');
      escrever(n, ilhas, saida);                                      /* o resto vira texto */
    }
    return saida;
  }
  function serializar(no, ilhas) { return escrever(no, ilhas, { partes: [], algo: false }).partes.join(''); }
  function analisar(html) {
    return new DOMParser().parseFromString('<!doctype html><html><head></head><body>' + html + '</body></html>', 'text/html').body;
  }
  function limpar(html) {
    if (typeof html !== 'string') return '';
    if (html.length > 60000) html = html.slice(0, 60000);
    return serializar(analisar(html), null);
  }
  function textoPlano(html) { return analisar(String(html).replace(/<br>/g, ' ')).textContent.replace(/\s+/g, ' ').trim(); }

  /* resumo do texto original (cyrb53): o mesmo número em qualquer navegador */
  function resumo(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }

  /* ================================================================== o que é editável */
  function soClass(el) {
    for (var i = 0; i < el.attributes.length; i++) if (el.attributes[i].name !== 'class') return false;
    return true;
  }
  function puroInline(el) {
    if (el.namespaceURI !== NS || !PERMITIDAS[String(el.localName).toUpperCase()] || !soClass(el)) return false;
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (!puroInline(c)) return false;
    return true;
  }
  function textoDireto(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true;
    return false;
  }
  /* Os textos editáveis de um slide, em ordem de documento: todo elemento com texto direto (fora
     das áreas de FORA). Filho que não é texto simples vira ilha, e o que há dentro da ilha é
     procurado de novo. caminho: índices de elemento a partir da raiz do slide. */
  function escolher(raiz) {
    var lista = [];
    function andar(el, caminho) {
      for (var i = 0, filhos = el.children; i < filhos.length; i++) {
        var c = filhos[i], cam = caminho.concat(i);
        if (c.matches(FORA)) continue;
        if (!textoDireto(c)) { andar(c, cam); continue; }
        var ilhas = [];
        for (var j = 0; j < c.children.length; j++) if (c.children[j].matches(FORA) || !puroInline(c.children[j])) ilhas.push(j);
        lista.push({ el: c, caminho: cam, ilhas: ilhas });
        ilhas.forEach(function (j) { if (!c.children[j].matches(FORA)) andar(c.children[j], cam.concat(j)); });
      }
    }
    andar(raiz, []);
    return lista;
  }
  function textoSemIlhas(el, ilhas) {
    var t = '';
    (function andar(no) {
      for (var n = no.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3) t += n.nodeValue;
        else if (n.nodeType === 1 && ilhas.indexOf(n) < 0) andar(n);
      }
    })(el);
    return t;
  }
  function juntarClasses(el, ilhas) {
    (function andar(no) {
      for (var c = no.firstElementChild; c; c = c.nextElementSibling) {
        if (ilhas.indexOf(c) >= 0) continue;
        String(c.getAttribute('class') || '').split(/\s+/).forEach(function (k) { if (CLASSE_OK.test(k)) CLASSES[k] = 1; });
        andar(c);
      }
    })(el);
  }
  function mapaDe(ilhas) { var m = new Map(); ilhas.forEach(function (n, k) { m.set(n, k); }); return m; }

  /* acha, numa cópia do slide (o slide vivo ou a miniatura), o elemento de um alvo */
  function ligar(a, raiz) {
    var el = raiz;
    for (var k = 0; k < a.caminho.length && el; k++) el = el.children[a.caminho[k]];
    if (!el || el.tagName !== a.tag) return null;
    var ilhas = a.ilhas.map(function (j) { return el.children[j] || null; });
    if (ilhas.indexOf(null) >= 0 || textoSemIlhas(el, ilhas) !== a.texto) return null;
    return { el: el, ilhas: ilhas, mapa: mapaDe(ilhas), aplicado: a.orig };
  }

  var porId = Object.create(null);    /* id do slide -> { s, alvos, titulo, nomeDoTitulo, nomeOriginal } */
  var todos = [];                     /* todos os alvos, na ordem original dos slides */
  var doVivo = new WeakMap();         /* elemento vivo -> alvo */
  (function preparar() {
    var feitos = SL.map(function (s) {
      var t = document.createElement('template');
      t.innerHTML = s.html;
      var lista = escolher(t.content);
      lista.forEach(function (x) {
        x.ilhasEl = x.ilhas.map(function (j) { return x.el.children[j]; });
        juntarClasses(x.el, x.ilhasEl);
      });
      return { s: s, lista: lista };
    });
    feitos.forEach(function (f) {
      var reg = { s: f.s, alvos: [], titulo: null, nomeDoTitulo: false, nomeOriginal: f.s.nome };
      f.lista.forEach(function (x, pos) {
        var orig = serializar(x.el, mapaDe(x.ilhasEl));
        /* a ilha que vinha antes de todo o texto volta para o começo se o texto perder a marca dela */
        var antes = x.ilhasEl.map(function (il) {
          for (var n = x.el.firstChild; n && n !== il; n = n.nextSibling) {
            if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return false;
            if (n.nodeType === 1 && x.ilhasEl.indexOf(n) < 0) return false;
          }
          return true;
        });
        var a = { id: f.s.id, pos: pos, caminho: x.caminho, tag: x.el.tagName, ilhas: x.ilhas, antes: antes,
          orig: orig, h: resumo(orig), texto: textoSemIlhas(x.el, x.ilhasEl), vivo: null, mini: null };
        a.vivo = f.s.el ? ligar(a, f.s.el) : null;
        if (a.vivo) doVivo.set(a.vivo.el, a);
        if (!reg.titulo && x.el.classList && x.el.classList.contains('titulo')) reg.titulo = a;
        reg.alvos.push(a); todos.push(a);
      });
      /* onde cada texto fica no slide: serve para achá-lo de novo numa versão nova dos slides */
      var conta = Object.create(null), vez = Object.create(null);
      reg.alvos.forEach(function (a) { conta[a.h] = (conta[a.h] || 0) + 1; });
      reg.alvos.forEach(function (a, i) {
        a.n = conta[a.h];
        a.oc = vez[a.h] = temOwn.call(vez, a.h) ? vez[a.h] + 1 : 0;
        a.ant = i > 0 ? reg.alvos[i - 1].h : '';
        a.dep = i + 1 < reg.alvos.length ? reg.alvos[i + 1].h : '';
      });
      /* o nome do slide (celular, organizar) acompanha o título só se ele saiu do próprio título */
      reg.nomeDoTitulo = !!(reg.titulo && typeof f.s.nome === 'string' && textoPlano(reg.titulo.orig) === textoPlano(escTexto(f.s.nome)));
      porId[f.s.id] = reg;
    });
  })();

  /* põe um texto (já limpo de novo aqui) num elemento, com as ilhas de volta no lugar das marcas */
  function aplicar(ref, a, html, forcar) {
    html = limpar(html);
    if (!forcar && ref.aplicado === html) return;
    var el = ref.el, usadas = [];
    ref.ilhas.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    el.innerHTML = html;
    Array.prototype.slice.call(el.querySelectorAll('span')).forEach(function (sp) {
      var k = -1;
      String(sp.getAttribute('class') || '').split(/\s+/).forEach(function (c) { var m = MARCA.exec(c); if (m) k = +m[1]; });
      if (k < 0) return;
      if (ref.ilhas[k] && !usadas[k]) { sp.parentNode.replaceChild(ref.ilhas[k], sp); usadas[k] = true; }
      else sp.parentNode.removeChild(sp);
    });
    var inicio = el.firstChild;
    ref.ilhas.forEach(function (n, k) {
      if (usadas[k]) return;
      if (a.antes[k]) el.insertBefore(n, inicio); else el.appendChild(n);
    });
    ref.aplicado = html;
  }
  /* O texto ao vivo tem algo que o limpador tiraria (ou perdeu uma ilha)? Os atributos que o deck
     põe para a entrada das peças (data-e e style só com variáveis, como --i) não contam: são dele
     desde o começo, não do navegador. */
  var SO_VARIAVEIS = /^\s*(--[\w-]+\s*:[^;]*;?\s*)*$/;
  function atributosDoDeck(el) {
    for (var i = 0; i < el.attributes.length; i++) {
      var at = el.attributes[i];
      if (at.name === 'class' || at.name === 'data-e') continue;
      if (at.name === 'style' && SO_VARIAVEIS.test(at.value)) continue;
      return false;
    }
    return true;
  }
  function sujo(ref) {
    for (var k = 0; k < ref.ilhas.length; k++) if (!ref.el.contains(ref.ilhas[k])) return true;
    return (function ruim(no) {
      for (var c = no.firstElementChild; c; c = c.nextElementSibling) {
        if (ref.mapa.has(c)) continue;
        var tag = String(c.localName).toUpperCase();
        if (c.namespaceURI !== NS || !PERMITIDAS[tag] || !atributosDoDeck(c)) return true;
        if (c.hasAttribute('class') && classesLimpas(c.getAttribute('class'), tag) !== c.getAttribute('class').trim().replace(/\s+/g, ' ')) return true;
        if (ruim(c)) return true;
      }
      return false;
    })(ref.el);
  }
  /* o que está na tela é diferente deste texto? */
  function difere(ref, html) { return sujo(ref) || serializar(ref.el, ref.mapa) !== limpar(html); }

  /* ================================================================== as edições guardadas */
  var navReg = Object.create(null);     /* id -> { posição de hoje: {html} }  as do navegador (html já limpo) */
  var navVelhas = Object.create(null);  /* id -> { chave: registro }  as do navegador que não acharam mais o texto */
  var fabReg = Object.create(null);     /* o mesmo, de js/edicoes.js */
  var fabFora = 0;                      /* quantas de js/edicoes.js não acharam mais o texto */
  var tocadas = Object.create(null);    /* id -> Set de posições que esta aba mudou e ainda não gravou */
  var inteiro = Object.create(null);    /* id -> true: esta aba refez o slide inteiro (desfazer, apagar) */
  var falhas = new Set();               /* slides que o navegador não deixou gravar: tenta de novo a cada gravação */

  function registro(guarda, a) { var r = a && guarda[a.id]; return r && temOwn.call(r, a.pos) ? r[a.pos] : null; }
  function base(a) { var f = registro(fabReg, a); return f ? f.html : a.orig; }
  function efetivo(a) { var r = registro(navReg, a); return r ? r.html : base(a); }

  function inteiroOk(x, max) { return typeof x === 'number' && isFinite(x) && x >= 0 && x < max && Math.floor(x) === x; }
  function registroLimpo(r) {
    if (!r || typeof r !== 'object' || typeof r.h !== 'string' || typeof r.html !== 'string') return null;
    var o = { h: r.h.slice(0, 40), html: limpar(r.html) };
    /* o lugar do texto no slide; registro de antes desta versão não tem: vale só pela posição */
    if (inteiroOk(r.n, 100000) && r.n >= 1 && inteiroOk(r.o, r.n) && typeof r.a === 'string' && typeof r.d === 'string') {
      o.n = r.n; o.o = r.o; o.a = r.a.slice(0, 40); o.d = r.d.slice(0, 40);
    }
    return o;
  }
  /* {id: {pos: registro}} de fora (arquivo, js/edicoes.js ou o navegador) -> guarda limpa */
  function normalizar(slides) {
    var guarda = Object.create(null), n = 0;
    if (!slides || typeof slides !== 'object' || Array.isArray(slides)) return guarda;
    Object.keys(slides).forEach(function (id) {
      var regs = slides[id];
      if (n > 20000 || !/^[\w-]{1,80}$/.test(id) || !regs || typeof regs !== 'object' || Array.isArray(regs)) return;
      var limpo = Object.create(null);
      Object.keys(regs).forEach(function (pos) {
        if (!/^\d{1,4}$/.test(pos)) return;
        var r = registroLimpo(regs[pos]);
        if (!r) return;
        limpo[+pos] = r;
        n++;
      });
      guarda[id] = limpo;
    });
    return guarda;
  }

  /* O texto de um registro no slide de hoje. Registro sem lugar (de antes): só na mesma posição, com o
     mesmo original. Com lugar: o único com aquele original (antes e agora) vale onde estiver. Havendo
     outros iguais (um "true", um "0"), vale onde os dois vizinhos batem (e, se ainda sobrar dúvida, a
     mesma ordem entre os iguais); ou, se continua havendo o mesmo tanto de iguais, onde a ordem entre
     eles e um dos vizinhos batem. Qualquer outra dúvida: não vale, e o aviso conta. */
  function achar(alvos, r, chave) {
    if (r.n == null) { var a = alvos[chave]; return a && a.h === r.h ? a : null; }
    var mesmos = alvos.filter(function (x) { return x.h === r.h; });
    if (r.n === 1 && mesmos.length === 1) return mesmos[0];
    var c = mesmos.filter(function (x) { return x.ant === r.a && x.dep === r.d; });
    if (c.length > 1) c = c.filter(function (x) { return x.oc === r.o; });
    if (!c.length && mesmos.length === r.n) c = mesmos.filter(function (x) { return x.oc === r.o && (x.ant === r.a || x.dep === r.d); });
    return c.length === 1 ? c[0] : null;
  }
  /* registros de um slide -> { por: {posição de hoje: {html}}, fora: {chave: registro}, mudou } */
  function resolver(id, regs) {
    var res = { por: Object.create(null), fora: Object.create(null), mudou: false }, reg = porId[id];
    var lista = Object.keys(regs).map(function (k) { return { k: k, r: regs[k], a: reg ? achar(reg.alvos, regs[k], +k) : null }; });
    /* primeiro os que continuam na mesma posição */
    lista.sort(function (x, y) { return (x.a && String(x.a.pos) === x.k ? 0 : 1) - (y.a && String(y.a.pos) === y.k ? 0 : 1); });
    lista.forEach(function (x) {
      if (x.a && !temOwn.call(res.por, x.a.pos)) {
        res.por[x.a.pos] = { html: x.r.html };
        if (String(x.a.pos) !== x.k || x.r.n == null) res.mudou = true;
      } else res.fora[x.k] = x.r;
    });
    return res;
  }

  function lerFabrica() {
    var f = window.OPNATAL_EDICOES;
    if (!f || typeof f !== 'object' || (f.versao != null && +f.versao !== VERSAO)) return;
    var g = normalizar(f.slides);
    Object.keys(g).forEach(function (id) {
      var res = resolver(id, g[id]);
      fabReg[id] = res.por;
      fabFora += Object.keys(res.fora).length;
    });
  }
  function chavesGuardadas() {
    var lista = [];
    try {
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PREFIXO) === 0) lista.push(k); }
    } catch (e) { /* sem localStorage: só vale até fechar */ }
    return lista;
  }
  function deTexto(txt) {
    if (txt == null) return Object.create(null);
    var o = null;
    try { o = JSON.parse(txt); } catch (e) { o = null; }
    return normalizar(o && typeof o === 'object' && !Array.isArray(o) ? { x: o } : null).x || Object.create(null);
  }
  /* o que está guardado agora para um slide (pode lançar, se o navegador não deixar ler) */
  function lerChave(id) { return deTexto(localStorage.getItem(PREFIXO + id)); }

  /* Junta ao que esta aba sabe o que está guardado para um slide (outra aba pode ter mudado): as
     posições que esta aba mudou e ainda não gravou ficam como estão aqui. */
  function adotar(id, regs) {
    if (inteiro[id]) return false;
    var res = resolver(id, regs), meu = navReg[id] || Object.create(null), t = tocadas[id], novo = Object.create(null);
    Object.keys(res.por).forEach(function (pos) { if (!(t && t.has(+pos))) novo[pos] = res.por[pos]; });
    if (t) t.forEach(function (pos) { if (temOwn.call(meu, pos)) novo[pos] = meu[pos]; });
    navReg[id] = novo;
    navVelhas[id] = res.fora;
    return res.mudou;
  }
  function gravar(id) {
    var ok = true;
    try {
      if (!inteiro[id]) adotar(id, lerChave(id));
      var regs = navReg[id] || Object.create(null), velhas = navVelhas[id] || Object.create(null), reg = porId[id], o = {}, n = 0;
      Object.keys(velhas).forEach(function (k) { if (!temOwn.call(regs, k)) { o[k] = velhas[k]; n++; } });
      if (reg) Object.keys(regs).map(Number).sort(num).forEach(function (pos) {
        var a = reg.alvos[pos];
        if (!a) return;
        o[pos] = { h: a.h, html: regs[pos].html, o: a.oc, n: a.n, a: a.ant, d: a.dep };
        n++;
      });
      if (!n) localStorage.removeItem(PREFIXO + id);
      else localStorage.setItem(PREFIXO + id, JSON.stringify(o));
    } catch (e) { ok = false; }
    if (ok) { delete tocadas[id]; delete inteiro[id]; falhas.delete(id); } else falhas.add(id);
    return ok;
  }
  /* o slide que o navegador não deixou gravar antes: tenta de novo */
  function gravarFalhas() { Array.from(falhas).forEach(gravar); }
  /* guarda (só na memória) o texto de um alvo: igual ao que já vale sem o navegador = sem registro */
  function definir(a, html) {
    var regs = navReg[a.id] || (navReg[a.id] = Object.create(null));
    if (html === base(a)) delete regs[a.pos];
    else regs[a.pos] = { html: html };
    (tocadas[a.id] || (tocadas[a.id] = new Set())).add(a.pos);
  }
  /* põe na tela (e nas miniaturas) o texto que vale, sem mexer no texto que está sendo digitado */
  function reaplicar(id) {
    var reg = porId[id];
    if (!reg) return;
    var foco = document.activeElement;
    reg.alvos.forEach(function (a) {
      var e = efetivo(a);
      if (a.vivo && !(foco && (a.vivo.el === foco || a.vivo.el.contains(foco))) && difere(a.vivo, e)) aplicar(a.vivo, a, e, true);
      if (a.mini) aplicar(a.mini, a, e, false);
    });
  }

  /* o nome do slide (celular, rótulo da miniatura, leitor de tela) acompanha o título editado */
  function atualizarNome(id) {
    var reg = porId[id];
    if (!reg || !reg.nomeDoTitulo) return;
    var nome = efetivo(reg.titulo) === reg.titulo.orig ? reg.nomeOriginal : (textoPlano(efetivo(reg.titulo)) || reg.nomeOriginal);
    if (reg.s.nome === nome) return;
    reg.s.nome = nome;
    [reg.s.el, reg.s.li].forEach(function (el) {
      if (!el) return;
      var al = el.getAttribute('aria-label') || '', k = al.indexOf(': ');
      if (k >= 0) el.setAttribute('aria-label', al.slice(0, k + 2) + nome);
    });
    var t = reg.s.li && reg.s.li.querySelector('.mini__t');
    if (t) t.textContent = nome;
  }

  /* a assinatura das edições deste navegador: diz se elas mudaram desde a última vez que foram baixadas */
  function assinatura() {
    var partes = [];
    Object.keys(navReg).sort().forEach(function (id) {
      Object.keys(navReg[id]).map(Number).sort(num).forEach(function (pos) { partes.push(id + '#' + pos + '=' + navReg[id][pos].html); });
    });
    return partes.length ? resumo(partes.join('\n')) : '';
  }
  var copiaFeita = '';
  try { copiaFeita = localStorage.getItem(CHAVE_COPIA) || ''; } catch (e) { copiaFeita = ''; }

  lerFabrica();
  chavesGuardadas().forEach(function (k) {
    var id = k.slice(PREFIXO.length), regs;
    try { regs = lerChave(id); } catch (e) { return; }
    var mudou = adotar(id, regs);
    /* registro que só repete o que já vale (por exemplo, igual ao publicado) não precisa ficar guardado */
    var reg = porId[id], limpou = false;
    if (reg) Object.keys(navReg[id]).forEach(function (pos) {
      var a = reg.alvos[+pos];
      if (a && navReg[id][pos].html === base(a)) { delete navReg[id][pos]; limpou = true; }
    });
    /* texto que mudou de posição numa versão nova (ou registro de antes): grava de novo no lugar de hoje */
    if (mudou || limpou) { inteiro[id] = true; gravar(id); }
  });
  todos.forEach(function (a) { var e = efetivo(a); if (a.vivo && e !== a.orig) aplicar(a.vivo, a, e, true); });
  Object.keys(porId).forEach(atualizarNome);

  function contar() {
    var c = { nav: 0, navSlide: 0, pub: 0, pubSlide: 0, velhas: 0, naoCouberam: 0 }, id = D.info().id;
    todos.forEach(function (a) {
      var r = registro(navReg, a), f = registro(fabReg, a);
      if (r && r.html !== base(a)) { c.nav++; if (a.id === id) c.navSlide++; }
      if (f && f.html !== a.orig) { c.pub++; if (a.id === id) c.pubSlide++; }
    });
    Object.keys(navVelhas).forEach(function (sid) { c.velhas += Object.keys(navVelhas[sid]).length; });
    c.naoCouberam = c.velhas + fabFora;
    return c;
  }

  /* ================================================================== o aviso do modo de edição */
  var painel = document.createElement('section');
  painel.id = 'edicao'; painel.className = 'edicao'; painel.hidden = true;
  painel.setAttribute('aria-label', 'Modo de edição');
  painel.innerHTML =
    '<div class="edicao__linha">' +
      '<p class="edicao__titulo"><i aria-hidden="true"></i>Modo de edição</p>' +
      '<div class="edicao__botoes">' +
        '<button type="button" class="edicao__pronto" data-ed="pronto" title="Sair do modo de edição (Esc)">Pronto</button>' +
        '<button type="button" data-ed="desfazer" title="Desfaz as mudanças deste slide feitas neste navegador">Desfazer neste slide</button>' +
        '<button type="button" data-ed="baixar" title="Baixa o arquivo edicoes.js com todas as edições">Baixar as edições</button>' +
        '<button type="button" data-ed="carregar" title="Junta as edições de um arquivo edicoes.js às deste navegador">Carregar edições</button>' +
        '<button type="button" class="edicao__perigo" data-ed="apagar" title="Desfaz todas as mudanças feitas neste navegador">Apagar todas as edições</button>' +
      '</div>' +
    '</div>' +
    '<div class="edicao__confirma" hidden><p class="edicao__pergunta"></p>' +
      '<button type="button" class="edicao__perigo" data-ed="sim"></button><button type="button" data-ed="nao">Não</button></div>' +
    '<p class="edicao__estado" role="status" aria-live="polite"></p>' +
    '<input type="file" class="edicao__arquivo" accept=".js,.json,.txt,text/javascript,application/json,text/plain" tabindex="-1" aria-hidden="true">';
  var barra = document.getElementById('barra');
  document.body.insertBefore(painel, barra || null);
  var $p = function (q) { return painel.querySelector(q); };
  var linha = $p('.edicao__linha'), caixaConfirma = $p('.edicao__confirma'), pergunta = $p('.edicao__pergunta');
  var bSim = $p('[data-ed="sim"]'), bNao = $p('[data-ed="nao"]'), bDesfazer = $p('[data-ed="desfazer"]'), bApagar = $p('[data-ed="apagar"]');
  var estado = $p('.edicao__estado'), arquivo = $p('.edicao__arquivo');
  var botao = document.getElementById('b-editar');

  var editando = false, ligado = null, confirmando = null, avisoAgora = '', tAviso = null;
  var espaco = { id: null, base: null, falta: false };

  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function aviso(msg) {
    avisoAgora = msg || '';
    clearTimeout(tAviso);
    if (avisoAgora) tAviso = setTimeout(function () { avisoAgora = ''; atualizar(); }, 8000);
    atualizar();
  }
  function semAviso() { avisoAgora = ''; clearTimeout(tAviso); }
  function atualizar() {
    if (!editando) return;
    var c = contar(), i = D.info(), partes = [], alertas = [];
    bDesfazer.disabled = !c.navSlide && !(navVelhas[i.id] && Object.keys(navVelhas[i.id]).length);
    bApagar.disabled = !c.nav && !c.velhas;
    if (avisoAgora) partes.push(avisoAgora);
    else if (c.nav) {
      partes.push(plural(c.nav, 'texto editado', 'textos editados') + ' neste navegador' + (c.navSlide ? ' (' + c.navSlide + ' neste slide)' : '') + '.');
      if (c.pub) partes.push(plural(c.pub, 'texto já vem mudado', 'textos já vêm mudados') + ' na versão publicada.');
      if (assinatura() !== copiaFeita) partes.push('Guarde uma cópia com “Baixar as edições”.');
    } else {
      partes.push('Clique num texto com contorno tracejado e digite.');
      partes.push(c.pub ? plural(c.pub, 'texto já vem mudado', 'textos já vêm mudados') + ' na versão publicada.' : 'O que você mudar fica guardado só neste navegador.');
    }
    if (espaco.falta && espaco.id === i.id) alertas.push('Atenção: o texto não cabe mais na folha e uma parte ficou escondida. Encurte o texto' + (bDesfazer.disabled ? '.' : ' ou use “Desfazer neste slide”.'));
    if (falhas.size) alertas.push('Atenção: este navegador não deixou guardar. As mudanças valem só até fechar a página: use “Baixar as edições” para não perder.');
    if (c.naoCouberam) alertas.push(c.naoCouberam === 1 ? '1 edição não coube mais: o slide mudou depois que ela foi feita.'
      : c.naoCouberam + ' edições não couberam mais: os slides mudaram depois que elas foram feitas.');
    var onde = 'Slide ' + i.i + ' de ' + i.total + '.', msg = partes.join(' '), alerta = alertas.join(' ');
    /* o mesmo texto que já está lá não é escrito de novo (o leitor de tela não repete a linha à toa) */
    if (estado.textContent === onde + ' ' + msg + (alerta ? ' ' + alerta : '')) return;
    estado.textContent = '';
    var pedaco = function (txt, classe) {
      if (estado.firstChild) estado.appendChild(document.createTextNode(' '));
      var s = document.createElement('span'); s.className = classe; s.textContent = txt; estado.appendChild(s);
    };
    pedaco(onde, 'edicao__onde');
    pedaco(msg, 'edicao__msg');
    if (alerta) pedaco(alerta, 'edicao__alerta');
  }

  /* ================================================================== cabe na folha? */
  /* Os slides foram encaixados para caber: um texto que cresce empurra o resto para fora de uma caixa
     que corta o que passa dela (a folha, um cartão), e o que passa some. Para cada texto editável e
     cada peça (código, console, imagem, cartão), mede quanto ele passa das caixas que o cortam, e
     compara com o mesmo slide com os textos originais. Mede a caixa desenhada (getBoundingClientRect),
     com a mesma folga de 2 px da conferência de encaixe do projeto; o que só entra na margem de dentro
     da folha (o padding) não é cortado e não conta. */
  var baseEspaco = Object.create(null);
  var PECAS = '.cod, .con, img, figure, figcaption, .card, .pil, .dica, .tx, [data-cabe]';
  function medir(reg) {
    var m = new Map(), el = reg.s.el, quadro = document.getElementById('quadro');
    if (!el) return m;
    var k = (quadro ? quadro.getBoundingClientRect().width : 1920) / 1920 || 1, caixas = new Map();
    function corta(n) {
      if (caixas.has(n)) return caixas.get(n);
      var cs = getComputedStyle(n), c = null;
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        var b = n.getBoundingClientRect();
        c = { l: b.left + (parseFloat(cs.borderLeftWidth) || 0) * k, t: b.top + (parseFloat(cs.borderTopWidth) || 0) * k,
          r: b.right - (parseFloat(cs.borderRightWidth) || 0) * k, b: b.bottom - (parseFloat(cs.borderBottomWidth) || 0) * k,
          x: cs.overflowX !== 'visible', y: cs.overflowY !== 'visible' };
      }
      caixas.set(n, c);
      return c;
    }
    var lista = reg.alvos.filter(function (a) { return !!a.vivo; }).map(function (a) { return a.vivo.el; });
    Array.prototype.forEach.call(el.querySelectorAll(PECAS), function (n) { if (lista.indexOf(n) < 0) lista.push(n); });
    lista.forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (!r.width && !r.height) return;
      var pior = 0;
      for (var p = n.parentElement; p && p !== el.parentElement; p = p.parentElement) {
        var c = corta(p);
        if (!c) continue;
        if (c.y) pior = Math.max(pior, r.bottom - c.b, c.t - r.top);
        if (c.x) pior = Math.max(pior, r.right - c.r, c.l - r.left);
      }
      m.set(n, Math.max(0, pior / k));
    });
    return m;
  }
  /* a medida com os textos originais (troca e destroca na mesma volta, sem pintar a tela no meio) */
  function medirOriginal(reg) {
    var foco = document.activeElement, trocados = [];
    reg.alvos.forEach(function (a) {
      if (!a.vivo || a.vivo.aplicado === a.orig || (foco && (a.vivo.el === foco || a.vivo.el.contains(foco)))) return;
      if (sujo(a.vivo)) return;
      trocados.push({ a: a, html: a.vivo.aplicado });
      aplicar(a.vivo, a, a.orig, true);
    });
    var m = medir(reg);
    trocados.forEach(function (t) { aplicar(t.a.vivo, t.a, t.html, true); });
    return m;
  }
  /* espera as animações e transições (de duração fixa) do slide acabarem e as imagens carregarem; sem
     getAnimations no navegador, espera a entrada do slide acabar */
  function quandoParar(el, fn) {
    var limite = Date.now() + 15000;
    (function olhar() {
      var corre;
      try {
        corre = el.getAnimations({ subtree: true }).some(function (an) {
          if (an.playState !== 'running') return false;
          var t = an.effect && an.effect.getComputedTiming ? an.effect.getComputedTiming() : null;
          return !!t && isFinite(t.endTime);
        });
      } catch (e) { corre = el.classList.contains('entrando'); }
      if (!corre) corre = Array.prototype.some.call(el.querySelectorAll('img[src]'), function (im) { return !im.complete; });
      if (corre && Date.now() < limite) { setTimeout(olhar, 200); return; }
      fn();
    })();
  }
  /* Na edição o slide não precisa de animação: a entrada e as etapas que acabaram de aparecer vão
     direto para o fim. Assim a medida com os textos originais sai na hora, antes de qualquer digitação. */
  function acabarAnimacoes(el) {
    try {
      el.getAnimations({ subtree: true }).forEach(function (an) {
        var t = an.effect && an.effect.getComputedTiming ? an.effect.getComputedTiming() : null;
        if (an.playState === 'running' && t && isFinite(t.endTime)) an.finish();
      });
    } catch (e) { /* navegador sem getAnimations: a medida espera as animações acabarem */ }
  }
  function prepararEspaco(id) {
    espaco = { id: id, base: null, falta: false };
    var reg = porId[id];
    if (!reg || !reg.s.el) return;
    acabarAnimacoes(reg.s.el);
    quandoParar(reg.s.el, function () {
      if (!editando || espaco.id !== id) return;
      espaco.base = baseEspaco[id] || (baseEspaco[id] = medirOriginal(reg));
      conferirEspaco();
    });
  }
  function conferirEspaco() {
    if (!editando || !espaco.base) return;
    var id = espaco.id, reg = porId[id];
    quandoParar(reg.s.el, function () {
      if (!editando || espaco.id !== id || !espaco.base) return;
      var quem = [];
      medir(reg).forEach(function (v, el) {
        var b = espaco.base.get(el) || 0;
        /* mais de 2 px cortados além do que já era cortado com o texto original */
        if (v > b + 2) quem.push(el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0] + ' ' + Math.round(v - b) + 'px');
      });
      espaco.quem = quem;
      if (!!quem.length !== espaco.falta) { espaco.falta = !!quem.length; atualizar(); }
    });
  }

  /* Um texto que passa do cartão faria o navegador rolar o cartão (ou a folha) por dentro para mostrar
     o cursor, mesmo com overflow: hidden, e a folha ficaria pulada. Na edição, a rolagem dessas caixas
     volta a zero (as que rolam de propósito, com overflow auto ou scroll, ficam como estão). */
  function zerarRolagem(el) {
    if (!el || el.nodeType !== 1) return;
    var cs = getComputedStyle(el);
    if (/auto|scroll/.test(cs.overflowX + ' ' + cs.overflowY)) return;
    if (el.scrollTop) el.scrollTop = 0;
    if (el.scrollLeft) el.scrollLeft = 0;
  }
  document.addEventListener('scroll', function (e) {
    if (!editando) return;
    var t = e.target;
    if (t === document || t === document.documentElement || t === document.body) { if (window.scrollX || window.scrollY) window.scrollTo(0, 0); return; }
    if (t && t.nodeType === 1 && (palco.contains(t) || t.contains(palco))) zerarRolagem(t);
  }, true);
  function zerarTudo(raiz) {
    if (!raiz) return;
    Array.prototype.forEach.call(raiz.querySelectorAll('*'), function (n) { if (n.scrollTop || n.scrollLeft) zerarRolagem(n); });
    for (var n = palco; n && n.nodeType === 1; n = n.parentNode) if (n.scrollTop || n.scrollLeft) zerarRolagem(n);
  }

  /* ================================================================== salvar enquanto digita */
  var pendentes = new Set(), tSalvar = null;
  function alvoDe(t) {
    var el = t && (t.nodeType === 1 ? t : t.parentElement);
    var dono = el && el.closest ? el.closest('[contenteditable="true"]') : null;
    return dono ? doVivo.get(dono) || null : null;
  }
  function salvar(a) {
    if (!a.vivo) return;
    definir(a, limpar(serializar(a.vivo.el, a.vivo.mapa)));
    gravar(a.id);
    reaplicar(a.id);
    if (porId[a.id] && porId[a.id].titulo === a) atualizarNome(a.id);
  }
  function salvarPendentes() {
    clearTimeout(tSalvar); tSalvar = null;
    if (pendentes.size) {
      semAviso();                     /* o aviso de uma ação de antes não vale mais para o que foi digitado agora */
      pendentes.forEach(salvar);
      pendentes.clear();
    }
    gravarFalhas();
    atualizar();
    conferirEspaco();
  }
  function normalizarVivo(a) {
    if (!a.vivo) return;
    if (sujo(a.vivo)) aplicar(a.vivo, a, efetivo(a), true);
    else a.vivo.aplicado = efetivo(a);
  }
  /* Uma ilha apagada sem querer (Backspace encostado nela, ou digitar por cima de uma seleção que a
     pegava) volta na hora para o lado em que estava. */
  function restaurarIlhas(a) {
    var ref = a.vivo;
    if (!ref) return;
    for (var k = ref.ilhas.length - 1; k >= 0; k--) {
      var n = ref.ilhas[k];
      if (ref.el.contains(n)) continue;
      if (a.antes[k]) ref.el.insertBefore(n, ref.el.firstChild); else ref.el.appendChild(n);
    }
  }
  /* Ctrl/Cmd+A dentro de um texto seleciona só o texto dele, sem as ilhas das pontas. O do navegador
     não serve aqui: com um enfeite no começo ele não seleciona nada, e num texto que mora dentro de
     uma ilha ele pega o texto de fora. */
  function selecionarTudo(a) {
    var el = a.vivo.el, nos = el.childNodes, ini = 0, fim = nos.length;
    var ponta = function (n) { return a.vivo.mapa.has(n) || (n.nodeType === 3 && !/\S/.test(n.nodeValue)); };
    while (ini < fim && ponta(nos[ini])) ini++;
    while (fim > ini && ponta(nos[fim - 1])) fim--;
    var r = document.createRange(), sel = window.getSelection();
    if (ini < fim) { r.setStart(el, ini); r.setEnd(el, fim); } else r.selectNodeContents(el);
    sel.removeAllRanges(); sel.addRange(r);
  }
  function quebrarLinha(a) {
    if (document.execCommand('insertLineBreak')) return;
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    var r = sel.getRangeAt(0), br = document.createElement('br');
    r.deleteContents(); r.insertNode(br); r.setStartAfter(br); r.collapse(true);
    sel.removeAllRanges(); sel.addRange(r);
    if (a) { pendentes.add(a); clearTimeout(tSalvar); tSalvar = setTimeout(salvarPendentes, 400); }
  }
  /* a seleção que ficou num texto do slide some ao sair (senão a palavra fica marcada na aula) */
  function limparSelecao() {
    var s = window.getSelection ? window.getSelection() : null;
    if (s && s.rangeCount && s.anchorNode && palco.contains(s.anchorNode)) s.removeAllRanges();
  }

  /* tipos de entrada que ficam: texto, apagar, desfazer e negrito, itálico, sobrescrito, subscrito.
     Colar é tratado à parte (só o texto); soltar com o mouse e as outras formatações não passam. */
  var ENTRADA_OK = { insertText: 1, insertReplacementText: 1, insertLineBreak: 1, insertCompositionText: 1, insertFromComposition: 1,
    deleteCompositionText: 1, deleteByComposition: 1, insertTranspose: 1, insertFromYank: 1, deleteWordBackward: 1, deleteWordForward: 1,
    deleteSoftLineBackward: 1, deleteSoftLineForward: 1, deleteEntireSoftLine: 1, deleteHardLineBackward: 1, deleteHardLineForward: 1,
    deleteContent: 1, deleteContentBackward: 1, deleteContentForward: 1, deleteByCut: 1, historyUndo: 1, historyRedo: 1,
    formatBold: 1, formatItalic: 1, formatSuperscript: 1, formatSubscript: 1 };

  palco.addEventListener('beforeinput', function (e) {
    var a = editando && alvoDe(e.target);
    if (!a) return;
    var tipo = e.inputType || '';
    if (tipo === 'insertParagraph') { e.preventDefault(); quebrarLinha(a); return; }
    if (tipo && !ENTRADA_OK[tipo]) e.preventDefault();
  });
  palco.addEventListener('input', function (e) {
    var a = editando && alvoDe(e.target);
    if (!a) return;
    restaurarIlhas(a);
    pendentes.add(a);
    clearTimeout(tSalvar);
    tSalvar = setTimeout(salvarPendentes, 400);
  });
  palco.addEventListener('paste', function (e) {
    var a = editando && alvoDe(e.target);
    if (!a) return;
    e.preventDefault();
    var dt = e.clipboardData, txt = '';
    try { txt = dt ? dt.getData('text/plain') || dt.getData('text') || '' : ''; } catch (erro) { txt = ''; }
    txt = String(txt).replace(/\r\n?|\n|\t/g, ' ').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '');
    if (txt) document.execCommand('insertText', false, txt);
  });
  palco.addEventListener('drop', function (e) { if (editando && alvoDe(e.target)) e.preventDefault(); });
  palco.addEventListener('focusout', function (e) {
    var a = editando && alvoDe(e.target);
    if (!a || !a.vivo || e.target !== a.vivo.el) return;
    pendentes.delete(a);
    salvar(a);
    var para = e.relatedTarget;
    if (!(para && a.vivo.el.contains(para))) normalizarVivo(a);
    atualizar();
    conferirEspaco();
  });
  ['pagehide', 'beforeunload'].forEach(function (ev) { window.addEventListener(ev, salvarPendentes); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) salvarPendentes(); });

  /* outra aba (ou janela) desta apresentação guardou: este navegador fica sabendo na hora */
  window.addEventListener('storage', function (e) {
    var k = e.key, ids;
    if (k === null) { ids = Object.keys(navReg).concat(Object.keys(navVelhas)); copiaFeita = ''; }   /* localStorage.clear() */
    else if (typeof k === 'string' && k.indexOf(PREFIXO) === 0) ids = [k.slice(PREFIXO.length)];
    else {
      if (k === CHAVE_COPIA) { copiaFeita = e.newValue || ''; atualizar(); }
      return;
    }
    ids.forEach(function (id) {
      adotar(id, k === null ? Object.create(null) : deTexto(e.newValue));
      reaplicar(id);
      atualizarNome(id);
    });
    atualizar();
    conferirEspaco();
  });

  /* ================================================================== entrar e sair */
  function pendenteNaTroca() { var p = document.getElementById('ponto'); return !!(p && p.classList.contains('cobre')); }
  function expandir(id) {
    if (pendenteNaTroca()) return;
    for (var k = 0; k < 24; k++) {
      var i = D.info();
      if (i.id !== id || i.etapa >= i.passos) break;
      D.avancar();
    }
  }
  function ligarSlide(id, etapa) {
    desligarSlide();
    var reg = porId[id];
    if (!reg) return;
    ligado = { id: id, etapa: etapa, visto: D.info().etapa };
    reg.alvos.forEach(function (a) {
      if (!a.vivo) return;
      a.vivo.el.setAttribute('contenteditable', 'true');
      a.vivo.ilhas.forEach(function (n) { n.setAttribute('contenteditable', 'false'); });
    });
  }
  function desligarSlide() {
    if (!ligado) return;
    salvarPendentes();
    var reg = porId[ligado.id], foco = document.activeElement;
    if (reg && foco && reg.s.el && reg.s.el.contains(foco) && foco.blur) foco.blur();
    limparSelecao();
    if (reg) reg.alvos.forEach(function (a) {
      if (!a.vivo) return;
      a.vivo.el.removeAttribute('contenteditable');
      a.vivo.ilhas.forEach(function (n) { n.removeAttribute('contenteditable'); });
      normalizarVivo(a);
    });
    if (reg) zerarTudo(reg.s.el);
    ligado = null;
  }
  function atualizarBotao() {
    if (!botao) return;
    botao.classList.toggle('ligado', editando);
    botao.setAttribute('aria-pressed', editando ? 'true' : 'false');
  }
  function entrar() {
    if (editando || D.organizando() || D.ocupado()) return;
    editando = true;
    document.body.classList.add('editando');
    painel.hidden = false;
    atualizarBotao();
    var i = D.info();
    ligarSlide(i.id, i.etapa);
    expandir(i.id);
    semAviso();
    atualizar();
    prepararEspaco(i.id);
  }
  function sair(op) {
    if (!editando) return;
    fecharConfirmacao();
    var era = ligado;
    desligarSlide();
    editando = false;
    document.body.classList.remove('editando');
    painel.hidden = true;
    atualizarBotao();
    semAviso();
    espaco = { id: null, base: null, falta: false };
    /* o slide volta para a etapa em que estava quando a edição começou nele */
    if (era && !(op && op.semEtapa) && !pendenteNaTroca()) {
      for (var k = 0; k < 24; k++) {
        var i = D.info();
        if (i.id !== era.id || i.etapa <= era.etapa) break;
        D.voltar();
      }
    }
    var f = document.activeElement;
    if (f && f !== document.body && (painel.contains(f) || f === botao) && f.blur) f.blur();
    limparSelecao();
  }

  /* ================================================================== desfazer, apagar, baixar, carregar */
  function fecharConfirmacao() {
    confirmando = null;
    caixaConfirma.hidden = true;
    linha.hidden = false;
  }
  /* a pergunta guarda o slide em que foi feita: confirmar depois de trocar de slide não desfaz outro */
  function perguntar(qual, extra) {
    salvarPendentes();
    semAviso();
    var c = contar(), txt, sim, nao = 'Não';
    confirmando = { qual: qual, id: D.info().id, extra: extra || null };
    if (qual === 'apagar') {
      txt = 'Apagar todas as edições feitas neste navegador? Os textos de todos os slides voltam ' + (c.pub ? 'à versão publicada' : 'ao original') + '. Não tem volta.';
      sim = 'Sim, apagar tudo';
    } else if (qual === 'desfazer') {
      txt = 'Desfazer as mudanças deste slide? Os textos dele voltam ' + (c.pubSlide ? 'à versão publicada' : 'ao original') + '.';
      sim = 'Sim, desfazer';
    } else {
      txt = 'Este arquivo troca ' + plural(extra.trocar, 'texto que você já tinha mudado', 'textos que você já tinha mudado') + ' neste navegador. Usar os do arquivo?';
      sim = 'Sim, usar os do arquivo'; nao = 'Não, manter os meus';
    }
    pergunta.textContent = txt; bSim.textContent = sim; bNao.textContent = nao;
    linha.hidden = true;
    caixaConfirma.hidden = false;
    bNao.focus();
    atualizar();
  }
  function cancelarPergunta() {
    var q = confirmando;
    fecharConfirmacao();
    if (q && q.qual === 'carregar') aviso('Nada foi carregado.');
    else atualizar();
  }
  /* apaga o que este navegador mudou num slide: o texto volta ao publicado (ou ao original) */
  function desfazerSlide(id) {
    var reg = porId[id];
    if (!reg) return;
    var pub = reg.alvos.some(function (a) { var f = registro(fabReg, a); return !!f && f.html !== a.orig; });
    navReg[id] = Object.create(null); navVelhas[id] = Object.create(null);
    inteiro[id] = true; delete tocadas[id];
    reg.alvos.forEach(function (a) { pendentes.delete(a); });
    reaplicar(id);
    gravar(id);
    atualizarNome(id);
    aviso('Os textos deste slide voltaram ' + (pub ? 'à versão publicada.' : 'ao original.'));
    conferirEspaco();
  }
  function apagarTudo() {
    var pub = contar().pub > 0, naoApagou = [];
    pendentes.clear();
    navReg = Object.create(null); navVelhas = Object.create(null); tocadas = Object.create(null); inteiro = Object.create(null);
    falhas.clear();
    chavesGuardadas().forEach(function (k) { try { localStorage.removeItem(k); } catch (e) { naoApagou.push(k.slice(PREFIXO.length)); } });
    /* o que o navegador não deixou apagar fica marcado para gravar de novo (vazio) na próxima vez */
    naoApagou.forEach(function (id) { inteiro[id] = true; falhas.add(id); });
    Object.keys(porId).forEach(function (id) { reaplicar(id); atualizarNome(id); });
    aviso('Todas as edições deste navegador foram apagadas. Os textos voltaram ' + (pub ? 'à versão publicada.' : 'ao original.'));
    conferirEspaco();
  }

  function textoDoArquivo() {
    var slides = {}, n = 0;
    SL.forEach(function (s) {
      (porId[s.id] ? porId[s.id].alvos : []).forEach(function (a) {
        var e = efetivo(a), f = registro(fabReg, a);
        /* igual ao original não precisa de registro, a não ser para desfazer um texto que está publicado */
        if (e === a.orig && !(f && f.html !== a.orig)) return;
        (slides[s.id] = slides[s.id] || {})[a.pos] = { h: a.h, html: e, o: a.oc, n: a.n, a: a.ant, d: a.dep, antes: textoPlano(a.orig) };
        n++;
      });
    });
    var json = JSON.stringify({ versao: VERSAO, slides: slides }, null, 2).replace(/[\u2028\u2029]/g, function (c) { return '\\u' + c.charCodeAt(0).toString(16); });
    var d = new Date(), dia = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear() +
      ', ' + String(d.getHours()).padStart(2, '0') + 'h' + String(d.getMinutes()).padStart(2, '0');
    return {
      n: n,
      txt: '/* Edições dos textos da apresentação Operação Natal, baixadas em ' + dia + ' (' + plural(n, 'texto editado', 'textos editados') + ').\n\n' +
        '   Para valer em outro computador: abra a apresentação lá, aperte E e use "Carregar edições" com este arquivo.\n' +
        '   Para valer para todo mundo: mande este arquivo para quem publica a apresentação. Quem publica abre a\n' +
        '   apresentação numa janela anônima, aperta E, usa "Carregar edições" com este arquivo e depois "Baixar as\n' +
        '   edições"; o arquivo baixado lá entra no lugar de js/edicoes.js e a apresentação é publicada de novo.\n\n' +
        '   "h" é um resumo do texto original e "o", "n", "a" e "d" dizem onde ele fica no slide (se o slide mudar, a\n' +
        '   edição só vale se o original ainda for achado sem dúvida). "html" é o texto novo e "antes" é o texto\n' +
        '   original, só para conferir. Depois do sinal de igual o arquivo precisa continuar sendo JSON. */\n' +
        'window.OPNATAL_EDICOES = ' + json + ';\n'
    };
  }
  function baixar() {
    salvarPendentes();
    var arq = textoDoArquivo();
    var url = URL.createObjectURL(new Blob([arq.txt], { type: 'text/javascript;charset=utf-8' }));
    var ln = document.createElement('a');
    ln.href = url; ln.download = 'edicoes.js'; ln.style.display = 'none';
    document.body.appendChild(ln); ln.click(); document.body.removeChild(ln);
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    copiaFeita = assinatura();
    try { if (copiaFeita) localStorage.setItem(CHAVE_COPIA, copiaFeita); else localStorage.removeItem(CHAVE_COPIA); } catch (e) { /* vale só até fechar */ }
    aviso('Baixado: edicoes.js, com ' + plural(arq.n, 'texto editado', 'textos editados') + '. Procure na pasta de downloads.');
  }

  /* acha o objeto {versao, slides} num edicoes.js (depois de "OPNATAL_EDICOES =") ou num JSON puro */
  function fechaChave(s, ini) {
    var n = 0, aspas = false;
    for (var i = ini; i < s.length; i++) {
      var c = s.charAt(i);
      if (aspas) { if (c === '\\') i++; else if (c === '"') aspas = false; continue; }
      if (c === '"') aspas = true;
      else if (c === '{') n++;
      else if (c === '}' && --n === 0) return i;
    }
    return -1;
  }
  function objetoDe(txt, ini) {
    var fim = fechaChave(txt, ini), o = null;
    if (fim < 0) return null;
    try { o = JSON.parse(txt.slice(ini, fim + 1)); } catch (e) { return null; }
    if (!o || typeof o !== 'object' || Array.isArray(o) || !o.slides || typeof o.slides !== 'object' || Array.isArray(o.slides)) return null;
    if (o.versao != null && +o.versao !== VERSAO) return null;
    return o;
  }
  function lerObjeto(txt) {
    txt = String(txt).replace(/^\uFEFF/, '');
    var t = txt.replace(/^\s+/, '');
    if (t.charAt(0) === '{') return objetoDe(txt, txt.indexOf('{'));
    /* no máximo três tentativas: cada uma lê o arquivo até o fim no pior caso, e um arquivo feito para
       isso (muitas aberturas sem fecho) não pode travar a apresentação */
    var re = /OPNATAL_EDICOES\s*=\s*\{/g, m, tentativas = 0;
    while (tentativas++ < 3 && (m = re.exec(txt))) { var o = objetoDe(txt, m.index + m[0].length - 1); if (o) return o; }
    return null;
  }
  function carregarTexto(txt) {
    var o = lerObjeto(txt);
    if (!o) { aviso('Este arquivo não é de edições. Use o edicoes.js baixado pelo botão “Baixar as edições”.'); return; }
    var guarda = normalizar(o.slides), plano = [], fora = 0, trocar = 0;
    Object.keys(guarda).forEach(function (id) {
      var res = resolver(id, guarda[id]);
      fora += Object.keys(res.fora).length;
      Object.keys(res.por).forEach(function (pos) {
        var a = porId[id].alvos[+pos], html = res.por[pos].html, meu = registro(navReg, a);
        var conflito = !!(meu && meu.html !== html);
        if (conflito) trocar++;
        plano.push({ a: a, html: html, conflito: conflito });
      });
    });
    function executar(manterMeus) {
      var mexidos = Object.create(null), ok = 0, trocados = 0, mantidos = 0;
      plano.forEach(function (p) {
        if (p.conflito && manterMeus) { mantidos++; return; }
        definir(p.a, p.html);
        mexidos[p.a.id] = 1; ok++;
        if (p.conflito) trocados++;
      });
      Object.keys(mexidos).forEach(function (id) { gravar(id); reaplicar(id); atualizarNome(id); });
      var msg = ok ? 'Edições carregadas: ' + plural(ok, 'texto', 'textos') + '.' : (mantidos ? 'Nada foi trocado.' : 'O arquivo não tinha nenhuma edição que coubesse nestes slides.');
      if (trocados) msg += ' ' + (trocados === 1 ? '1 texto que você tinha mudado neste navegador foi trocado pelo do arquivo.' : trocados + ' textos que você tinha mudado neste navegador foram trocados pelos do arquivo.');
      if (mantidos) msg += ' ' + (mantidos === 1 ? '1 texto seu ficou como estava.' : mantidos + ' textos seus ficaram como estavam.');
      if (fora) msg += ' ' + (fora === 1 ? '1 edição do arquivo não coube: o slide mudou.' : fora + ' edições do arquivo não couberam: os slides mudaram.');
      aviso(msg);
      conferirEspaco();
    }
    if (trocar) perguntar('carregar', { trocar: trocar, executar: executar });
    else executar(false);
  }
  arquivo.addEventListener('change', function () {
    var f = arquivo.files && arquivo.files[0];
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) { arquivo.value = ''; aviso('Este arquivo é grande demais para ser de edições.'); return; }
    var leitor = new FileReader();
    leitor.onload = function () { arquivo.value = ''; if (editando) carregarTexto(String(leitor.result || '')); };
    leitor.onerror = function () { arquivo.value = ''; aviso('Não consegui ler este arquivo.'); };
    leitor.readAsText(f, 'utf-8');
  });

  painel.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-ed]');
    if (!b || b.disabled) return;
    var o = b.getAttribute('data-ed');
    /* o texto que estava sendo digitado é guardado antes, tire o clique o foco dele ou não */
    var f = document.activeElement;
    if (f && f.isContentEditable && palco.contains(f) && f.blur) f.blur();
    salvarPendentes();
    if (o === 'pronto') { sair(); return; }
    if (o === 'sim' || o === 'nao') {
      var q = confirmando;
      fecharConfirmacao();
      if (q && q.qual === 'carregar') q.extra.executar(o === 'nao');
      else if (q && o === 'sim') { if (q.qual === 'apagar') apagarTudo(); else if (q.qual === 'desfazer') desfazerSlide(q.id); }
      else atualizar();
    } else if (o === 'desfazer' || o === 'apagar') perguntar(o);
    else if (o === 'baixar') baixar();
    else if (o === 'carregar') arquivo.click();
    /* clicado com o mouse, o botão não fica com o foco: um Espaço digitado depois não o aperta de novo */
    if (e.detail && document.activeElement === b) b.blur();
  });
  if (botao) botao.addEventListener('click', function () {
    if (editando) { sair(); return; }
    entrar();
    if (editando) botao.blur();      /* Espaço e Enter não ficam presos no botão */
  });
  /* ◀ e ▶ da barra no modo de edição: trocam de slide como as setas (o slide chega todo à vista) */
  window.addEventListener('click', function (e) {
    if (!editando || D.organizando() || D.ocupado()) return;
    var b = e.target && e.target.closest ? e.target.closest('#b-voltar, #b-avancar') : null;
    if (!b || b.disabled) return;
    e.preventDefault(); e.stopPropagation();
    var st = D.estado();
    irPara(st.atual + (b.id === 'b-avancar' ? 1 : -1));
    if (e.detail && document.activeElement === b) b.blur();
  }, true);

  /* ================================================================== teclado
     Fica na captura da janela: chega antes do deck e dos outros roteiros. Dentro de um texto,
     toda tecla é só para escrever (Esc sai). Fora dele, no modo de edição, as setas trocam de
     slide e as letras não fazem nada além de lembrar onde clicar (assim, digitar fora de um texto
     não sai da edição, não abre nem passa nada). */
  function campo(t) { return !!(t && t.closest && t.closest('input, select, textarea')); }
  function eBotao(t) { return !!(t && t.closest && t.closest('button, a, [role="button"]')); }
  /* botão com foco de teclado (Tab): Espaço e Enter apertam. Com foco que veio de um clique, não. */
  function focoDeTeclado(t) { try { return t.matches(':focus-visible'); } catch (e) { return true; } }
  function irPara(i) {
    var st = D.estado();
    if (i < 0 || i >= st.ordem.length || i === st.atual) return;
    D.ir(st.ordem[i], true);
  }
  function dicaFora() { aviso(DICA_FORA); }
  window.addEventListener('keydown', function (e) {
    if (D.organizando() || D.ocupado()) return;
    var t = e.target, k = e.key, mod = e.metaKey || e.ctrlKey || e.altKey;
    if (!editando) {
      if ((k === 'e' || k === 'E') && !mod && !campo(t) && !(t && t.isContentEditable)) { e.preventDefault(); e.stopImmediatePropagation(); entrar(); }
      return;
    }
    if (e.isComposing || e.keyCode === 229) { e.stopImmediatePropagation(); return; }
    var a = alvoDe(t), noTexto = !!(a && t.isContentEditable);
    if (confirmando && k === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); cancelarPergunta(); return; }
    if (noTexto) {
      if (k === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); sair(); return; }
      if (k === 'Enter' && !mod) { e.preventDefault(); quebrarLinha(a); }
      else if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (k === 'a' || k === 'A')) { e.preventDefault(); selecionarTudo(a); }
      else if ((e.metaKey || e.ctrlKey) && (k === 'u' || k === 'U')) e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (campo(t)) return;
    if (mod) return;
    /* com uma pergunta aberta, nada troca de slide: ela é sobre o slide da tela */
    if (confirmando && /^(Arrow(Left|Right|Up|Down)|Page(Up|Down)|Home|End)$/.test(k)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    var st;
    switch (k) {
      case 'Escape': e.preventDefault(); e.stopImmediatePropagation(); sair(); return;
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': st = D.estado(); e.preventDefault(); e.stopImmediatePropagation(); irPara(st.atual + 1); return;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': st = D.estado(); e.preventDefault(); e.stopImmediatePropagation(); irPara(st.atual - 1); return;
      case 'Home': e.preventDefault(); e.stopImmediatePropagation(); irPara(0); return;
      case 'End': e.preventDefault(); e.stopImmediatePropagation(); irPara(D.estado().ordem.length - 1); return;
      case 'Tab': return;
      case ' ': case 'Enter': case 'Spacebar':
        if (eBotao(t) && focoDeTeclado(t)) { e.stopImmediatePropagation(); return; }
        e.preventDefault(); e.stopImmediatePropagation(); dicaFora(); return;
      case 'Backspace': case 'Delete': e.preventDefault(); e.stopImmediatePropagation(); dicaFora(); return;
      default:
        if (k && k.length === 1) { e.preventDefault(); e.stopImmediatePropagation(); dicaFora(); }
    }
  }, true);

  /* ================================================================== junto com o deck */
  document.addEventListener('deck:saiu', function (ev) {
    if (!editando || !ev.detail) return;
    /* a pergunta "desfazer neste slide" é sobre o slide que saiu */
    if (confirmando && confirmando.qual === 'desfazer' && confirmando.id === ev.detail.id) { fecharConfirmacao(); atualizar(); }
    if (ligado && ev.detail.id === ligado.id) desligarSlide();
  });
  document.addEventListener('deck:entrou', function (ev) {
    if (!editando || !ev.detail) return;
    var id = ev.detail.id;
    ligarSlide(id, D.info().etapa);
    /* depois que o deck terminar a troca: o slide novo também mostra todas as etapas */
    Promise.resolve().then(function () { if (editando && ligado && ligado.id === id) { expandir(id); atualizar(); prepararEspaco(id); } });
  });
  /* No modo de edição o slide fica sempre todo à vista. Se ele voltou uma etapa (o ◀ do celular, que
     chama o voltar do deck), vai para o slide anterior, como a seta; qualquer outra volta de etapa
     (o celular mandando ir ao mesmo slide, por exemplo) mostra tudo de novo. */
  document.addEventListener('deck:mudou', function (ev) {
    if (!editando) return;
    var i = ev.detail && ev.detail.id ? ev.detail : D.info();
    if (ligado && i.id === ligado.id) {
      if (i.etapa < ligado.visto) {
        var voltou = ligado.visto === i.passos && i.etapa === i.passos - 1, id = i.id;
        ligado.visto = i.etapa;
        Promise.resolve().then(function () {
          if (!editando || !ligado || ligado.id !== id || pendenteNaTroca()) return;
          var j = D.info();
          if (j.id !== id || j.etapa >= j.passos) return;
          var st = D.estado();
          if (voltou && st.atual > 0) irPara(st.atual - 1); else expandir(id);
        });
      } else ligado.visto = i.etapa;
    }
    atualizar();
  });
  /* o modo organizar fecha a edição; as miniaturas (cópias dos slides) recebem as edições */
  var minisProntas = false;
  document.addEventListener('deck:organizar', function (ev) {
    if (!ev.detail || !ev.detail.aberto) return;
    if (editando) sair({ semEtapa: true });
    if (!minisProntas) {
      SL.forEach(function (s) {
        var mini = s.li && s.li.querySelector('.mini__slide'), reg = porId[s.id];
        if (mini && reg) reg.alvos.forEach(function (a) { a.mini = ligar(a, mini); });
      });
      minisProntas = true;
    }
    todos.forEach(function (a) { if (a.mini) aplicar(a.mini, a, efetivo(a), false); });
    SL.forEach(function (s) { var t = s.li && s.li.querySelector('.mini__t'); if (t && t.textContent !== s.nome) t.textContent = s.nome; });
  });

  window.EDICAO = {
    ativo: function () { return editando; },
    entrar: entrar,
    sair: function () { sair(); },
    contar: contar,
    limpar: limpar,
    /* para as conferências: quantos textos editáveis cada slide tem e quantos não acharam o elemento */
    diagnostico: function () {
      var por = {}, sem = [];
      todos.forEach(function (a) { por[a.id] = (por[a.id] || 0) + 1; if (!a.vivo) sem.push(a.id + '#' + a.pos); });
      return { total: todos.length, porSlide: por, semElemento: sem, classes: Object.keys(CLASSES).length, naoCabe: !!(editando && espaco.falta), passaram: editando && espaco.quem ? espaco.quem.slice(0, 6) : [] };
    }
  };
})();
