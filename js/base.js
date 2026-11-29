/* Ajudantes para escrever os slides da Operação Natal.

   Cada slide tem um id fixo e um número (pag): a página do PDF de origem. É por eles que a ordem
   escolhida é guardada e cabe num link, então NÃO troque id nem pag de slide que já existe.

   Regra das animações: o estilo normal de cada peça é o estado FINAL. A animação parte do estado
   inicial. Assim a miniatura do modo organizar, o movimento reduzido e a impressão mostram tudo
   pronto, sem depender de roteiro.

   Código Java nunca é digitado aqui: vem de window.CODIGOS (js/codigos.js), que só é gravado
   depois de ferramentas/conferir_java.py compilar e rodar cada trecho. */
(function () {
  'use strict';

  window.SLIDES = [];
  var COD = window.CODIGOS || {};

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  window.esc = esc;

  /* ------------------------------------------------------------------ Java colorido */
  var RE_JAVA = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|(\b(?:public|class|static|void|int|double|char|boolean|if|else|for|while|new|import|true|false)\b)/g;

  /* Devolve, para cada caractere do fonte, a classe de sintaxe ('' = texto comum). */
  function sintaxe(src) {
    var cls = new Array(src.length).fill(''), m;
    RE_JAVA.lastIndex = 0;
    while ((m = RE_JAVA.exec(src))) {
      var c = m[1] ? 'j-c' : m[2] ? 'j-s' : m[3] ? 'j-s' : m[4] ? 'j-n' : 'j-k';
      for (var i = m.index; i < m.index + m[0].length; i++) cls[i] = c;
    }
    return cls;
  }

  /* Junta caracteres vizinhos com as mesmas classes em <span>. marcas[i] = classes extras. */
  function pintar(src, marcas) {
    var sx = sintaxe(src), out = '', i = 0;
    while (i < src.length) {
      var a = sx[i], b = marcas ? marcas[i] : '', j = i + 1;
      while (j < src.length && sx[j] === a && (marcas ? marcas[j] : '') === b && src[j] !== '\n' && src[i] !== '\n') j++;
      var t = esc(src.slice(i, j)), k = (a + ' ' + b).trim();
      out += k ? '<span class="' + k + '">' + t + '</span>' : t;
      i = j;
    }
    return out;
  }

  /* Java em linha, dentro de texto. */
  window.jv = function (src, classe) {
    return '<code class="jv ' + (classe || '') + '">' + pintar(src) + '</code>';
  };

  /* Bloco de código.
     fonte: id de window.CODIGOS (o normal) ou {txt: '...'} para um fragmento que só ilustra.
     op.linhas  [a, b]  mostra só as linhas a..b do trecho (1 = primeira)
     op.passos  {linha: etapa}  a linha só aparece a partir daquela etapa
     op.foco    {etapa: [linhas]}  naquela etapa só essas linhas ficam acesas
     op.marca   [linhas]  faixa de destaque fixa
     op.realce  [{re: /.../g, cl: 'mk-a'}]  envolve o que casar numa classe (para etiquetar partes)
     op.rotulo  texto da aba (padrão: Main.java);  op.semAba  tira a aba
     op.classe  cod--g (grande), cod--gg (enorme), cod--p (pequeno)
     op.digita  true = todas as linhas entram digitadas, em fila; [linhas] = só essas */
  window.cod = function (fonte, op) {
    op = op || {};
    var src = typeof fonte === 'string' ? (COD[fonte] && COD[fonte].c) : fonte.txt;
    if (src == null) { console.error('Código não conferido: ' + fonte); src = '// código "' + fonte + '" não encontrado em js/codigos.js'; }
    var marcas = null;
    if (op.realce) {
      marcas = new Array(src.length).fill('');
      op.realce.forEach(function (r) {
        var re = new RegExp(r.re.source, r.re.flags.indexOf('g') < 0 ? r.re.flags + 'g' : r.re.flags), m;
        while ((m = re.exec(src))) {
          var ini = m.index, fim = m.index + m[0].length;
          if (m[1] != null) { ini = m.index + m[0].indexOf(m[1]); fim = ini + m[1].length; }
          for (var i = ini; i < fim; i++) marcas[i] = (marcas[i] + ' mk ' + r.cl).trim();
          if (!m[0].length) re.lastIndex++;
        }
      });
    }
    var html = pintar(src, marcas);
    /* fecha e reabre os spans em cada quebra de linha, para cada linha ser um elemento */
    var linhas = [], aberto = [], atual = '';
    html.replace(/<span class="([^"]*)">|<\/span>|\n|[^<\n]+/g, function (tok, cl) {
      if (tok === '\n') {
        linhas.push(atual + aberto.map(function () { return '</span>'; }).join(''));
        atual = aberto.map(function (c) { return '<span class="' + c + '">'; }).join('');
      } else {
        if (cl != null) aberto.push(cl); else if (tok === '</span>') aberto.pop();
        atual += tok;
      }
      return '';
    });
    linhas.push(atual);
    var a = op.linhas ? op.linhas[0] : 1, b = op.linhas ? op.linhas[1] : linhas.length;
    var maior = 0, corpo = '', fila = {};
    for (var n = a; n <= b; n++) {
      var bruto = src.split('\n')[n - 1] || '';
      maior = Math.max(maior, bruto.length);
      /* --ini: quando a linha começa a ser digitada, em fila com as outras da mesma etapa */
      var ps = (op.passos && op.passos[n]) || 0, vazio = bruto.trim() === '';
      var dg = !vazio && (op.digita === true || (Array.isArray(op.digita) && op.digita.indexOf(n) >= 0));
      var ini = fila[ps] || 0;
      if (dg) fila[ps] = ini + bruto.trim().length * 26 + 110;
      var rec = /^ +/.exec(linhas[n - 1]), recuo = rec ? rec[0].length : 0;
      var at = ' data-l="' + n + '" style="--len:' + Math.max(1, bruto.length - recuo) + ';--rec:' + recuo + ';--n:' + (n - a) + ';--ini:' + ini + '"';
      if (ps) at += ' data-passo="' + ps + '"';
      var k = 'ln' + (op.marca && op.marca.indexOf(n) >= 0 ? ' ln--marca' : '') + (vazio ? ' ln--vazia' : '') + (dg ? ' ln--dg' : '');
      /* o recuo fica fora do trecho digitado, para o cursor começar onde o texto começa */
      corpo += '<span class="' + k + '"' + at + '><i class="ln__n">' + (n - a + 1) + '</i><span class="ln__c">' + (vazio ? '&nbsp;' : esc(bruto.slice(0, recuo)) + '<span class="ln__t">' + linhas[n - 1].slice(recuo) + '</span>') + '</span></span>';
    }
    return '<figure class="cod ' + (op.classe || '') + '"' +
      (op.foco ? ' data-foco="' + esc(JSON.stringify(op.foco)) + '"' : '') + ' style="--cols:' + maior + '">' +
      (op.semAba ? '' : '<figcaption class="cod__aba"><i></i><span>' + (op.rotulo || 'Terminal · Main.java') + '</span></figcaption>') +
      '<pre>' + corpo + '</pre></figure>';
  };

  /* Console. fonte: {id, v} (saída conferida do caso; v = variante) ou lista de linhas.
     op.rotulo  (padrão: No console aparece);  op.passos [etapa por linha];  op.passo (o quadro todo)
     op.classe  con--g, con--alerta;  op.imprime false = sem a entrada linha a linha */
  window.con = function (fonte, op) {
    op = op || {};
    var linhas;
    if (Array.isArray(fonte)) linhas = fonte;
    else {
      var c = COD[fonte.id] || {}, s = fonte.v != null ? (c.v || {})[fonte.v] : c.s;
      if (s == null) { console.error('Saída não conferida: ' + fonte.id + ' ' + (fonte.v || '')); s = '(saída não conferida)'; }
      linhas = s === '' ? [] : s.split('\n');
      if (fonte.linhas) linhas = linhas.slice(fonte.linhas[0] - 1, fonte.linhas[1]);
    }
    var corpo = linhas.map(function (l, i) {
      var p = op.passos && op.passos[i] ? ' data-passo="' + op.passos[i] + '"' : '';
      return '<span class="cl' + (l === '' ? ' cl--vazia' : '') + '" style="--n:' + i + '"' + p + '>' + (l === '' ? '&nbsp;' : esc(l)) + '</span>';
    }).join('');
    if (!linhas.length) corpo = '<span class="cl cl--nada">' + (op.vazio || '(nada aparece)') + '</span>';
    return '<figure class="con ' + (op.classe || '') + (op.imprime === false ? '' : ' con--imprime') + '"' + (op.passo ? ' data-passo="' + op.passo + '"' : '') + '>' +
      '<figcaption class="con__rot">' + (op.rotulo || 'No console aparece') + '</figcaption><pre>' + corpo + '</pre></figure>';
  };

  /* ------------------------------------------------------------------ peças de texto */
  function passo(p) { return p ? ' data-passo="' + p + '"' : ''; }

  /* Transmissão do Duke (no PDF: "O Duke pede", "O Duke conta", "O Duke avisa"). */
  window.tx = function (rotulo, texto, op) {
    op = op || {};
    return '<blockquote class="tx ' + (op.classe || '') + (op.semDuke ? ' tx--sem' : '') + '"' + passo(op.passo) + '>' +
      (op.semDuke ? '' : '<span class="tx__dot"><img src="img/duke.webp" width="420" height="520" alt="" decoding="async"></span>') +
      '<div class="tx__fala"><p class="tx__rot"><i class="tx__onda" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i>' + rotulo + '</p>' +
      '<p class="tx__txt">' + texto + '</p></div></blockquote>';
  };

  /* Pergunta para a turma, com a resposta que aparece numa etapa. */
  window.perg = function (pergunta, resposta, p, op) {
    op = op || {};
    return '<div class="perg ' + (op.classe || '') + '"' + passo(op.passo) + '><div class="perg__q"><p class="perg__rot">' + (op.rotulo || 'Pergunte à turma') + '</p><p>' + pergunta + '</p></div>' +
      (resposta ? '<p class="perg__r ' + (op.tom || '') + '"' + passo(p) + '>' + resposta + '</p>' : '') + '</div>';
  };

  /* Pílula. tom: '' (ouro), 'ok' (verde-aurora), 'alerta' (carmim), 'calma' (gelo) */
  window.pil = function (texto, tom, p) {
    return '<p class="pil ' + (tom ? 'pil--' + tom : '') + '"' + passo(p) + '>' + texto + '</p>';
  };
  window.pils = function (lista, classe) {
    return '<div class="pils ' + (classe || '') + '">' + lista.join('') + '</div>';
  };

  /* Cartão de papel (ficha de dossiê). */
  window.card = function (titulo, texto, op) {
    op = op || {};
    return '<article class="card ' + (op.classe || '') + '"' + passo(op.passo) + '>' + (op.icone || '') +
      (titulo ? '<h3>' + titulo + '</h3>' : '') + (texto ? '<p>' + texto + '</p>' : '') + '</article>';
  };

  /* Tabela. cab: títulos; linhas: listas de células (HTML). op.passo: a linha k aparece na etapa
     op.passo + k; op.mono: índices de colunas em fonte de código; op.tons: {linha: 'alerta'} */
  window.tab = function (cab, linhas, op) {
    op = op || {};
    var mono = op.mono || [];
    return '<table class="tab ' + (op.classe || '') + '"><thead><tr>' + cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      linhas.map(function (l, i) {
        var tom = op.tons && op.tons[i] ? ' class="tab--' + op.tons[i] + '"' : '';
        return '<tr' + tom + (op.passo != null ? passo(op.passo + i) : '') + ' style="--n:' + i + '">' + l.map(function (c, j) {
          return '<td' + (mono.indexOf(j) >= 0 ? ' class="mono"' : '') + '>' + c + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table>';
  };

  /* Lista numerada de instruções. op.passo: o item k aparece na etapa op.passo + k */
  window.lista = function (itens, op) {
    op = op || {};
    return '<ol class="lst ' + (op.classe || '') + '">' + itens.map(function (t, i) {
      return '<li' + (op.passo != null ? passo(op.passo + i) : '') + ' style="--n:' + i + '"><b>' + (op.sinal || (i + 1)) + '</b><span>' + t + '</span></li>';
    }).join('') + '</ol>';
  };

  /* Dicas de uma atividade: ficam viradas e abrem uma por etapa, para a turma tentar antes. */
  window.dicas = function (itens, primeira) {
    return '<div class="dicas dicas--' + itens.length + '">' + itens.map(function (t, i) {
      return '<div class="dica"' + passo((primeira || 1) + i) + '><p class="dica__rot">Dica ' + (i + 1) + '</p><p>' + t + '</p></div>';
    }).join('') + '</div>';
  };

  /* Trilha das 5 missões (as bolinhas do PDF). atual: 1 a 5 */
  var MISSOES = ['Maldição', 'Depósito', 'Decisões', 'Fábrica', 'NatalTech'];
  window.MISSOES = MISSOES;
  window.trilha = function (atual) {
    return '<ol class="trilha" aria-label="As cinco missões">' + MISSOES.map(function (nome, i) {
      var n = i + 1, k = n < atual ? 'feita' : n === atual ? 'atual' : 'depois';
      return '<li class="trilha__p trilha__p--' + k + '" style="--n:' + i + '"><b>' + (n === 5 ? '&#9733;' : n) + '</b><span>' + nome + '</span></li>';
    }).join('') + '</ol>';
  };

  /* Imagem de cena (gerada). Só carrega quando o slide chega perto: o deck troca data-src por src. */
  window.cena = function (nome, alt, classe) {
    return '<img class="cena ' + (classe || '') + '" data-src="img/' + nome + '.webp" alt="' + esc(alt || '') + '" decoding="async">';
  };

  /* Cartaz de "procurado" (brincadeira do dossiê). O suspeito aparece só em silhueta: é desenho
     próprio, não a arte do personagem. op.linha: a frase de baixo; op.carimbo: carimbo por cima. */
  window.procurado = function (op) {
    op = op || {};
    return '<figure class="procurado ' + (op.classe || '') + '"' + passo(op.passo) + '>' +
      '<img src="img/fig-procurado.webp" width="542" height="720" alt="Cartaz de procurado preso com um percevejo: a silhueta verde de uma criatura peluda, de gorro de Papai Noel e olhos amarelos." decoding="async">' +
      '<figcaption><b>Procurado</b><strong>Grinch</strong><small>' + (op.linha || 'Suspeito nº 1 da maldição') + '</small></figcaption>' +
      (op.carimbo ? '<span class="procurado__carimbo">' + op.carimbo + '</span>' : '') + '</figure>';
  };

  window.selo = function (texto, classe) {
    return '<span class="selo ' + (classe || '') + '" aria-hidden="true">' + texto + '</span>';
  };

  /* ------------------------------------------------------------------ moldes de slide */
  function registrar(pag, id, o, html) {
    o.id = id; o.pag = pag; o.html = html;
    o.nome = o.nome || String(o.titulo || id).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    window.SLIDES.push(o);
  }

  /* número gigante da missão no canto da folha */
  function numero(m) { return m >= 1 && m <= 4 ? ' data-n="0' + m + '"' : m === 5 ? ' data-n="05"' : m === 6 ? ' data-n="B"' : ''; }

  /* Slide de conteúdo. o: {m (missão 0-6), kicker, titulo, corpo, classe, etapas, notas}
     No título, a palavra entre <em> sai na serifa itálica de contraste, na cor da missão. */
  window.ficha = function (pag, id, o) {
    o.tipo = o.tipo || 'ficha';
    registrar(pag, id, o,
      '<div class="q q--' + o.tipo + ' ' + (o.classe || '') + '"' + numero(o.m) + '>' +
      '<header class="q__cab">' + (o.selo ? selo(o.selo, 'selo--cab') : '') + '<p class="kicker">' + o.kicker + '</p><h2 class="titulo">' + o.titulo + '</h2></header>' +
      '<div class="q__corpo ' + (o.arranjo || '') + '">' + o.corpo + '</div></div>');
  };

  /* Cartela de filme: abre cada missão. o: {m, kicker, titulo, sub, topicos, img, alt, trilha} */
  window.cartela = function (pag, id, o) {
    o.tipo = 'cartela';
    registrar(pag, id, o,
      '<div class="cartela ' + (o.classe || '') + (o.num ? ' cartela--com-n' : '') + '">' +
      (o.img ? cena(o.img, o.alt, 'cartela__img') : '') + '<i class="cartela__veu" aria-hidden="true"></i>' +
      '<div class="cartela__texto">' +
      (o.num ? '<span class="cartela__n" aria-hidden="true">' + o.num + '</span>' : '') +
      '<p class="kicker">' + o.kicker + '</p><h2 class="titulo titulo--cartela">' + o.titulo + '</h2>' +
      (o.sub ? '<p class="cartela__sub">' + o.sub + '</p>' : '') +
      (o.topicos ? '<p class="cartela__top">' + o.topicos + '</p>' : '') +
      (o.extra || '') + '</div>' +
      (o.trilha ? trilha(o.trilha) : '') + '</div>');
  };

  /* Atividade (no PDF: Desafio e Sua vez). o: {m, kicker, titulo, min, pedido, corpo, dicas, at}
     at = número da atividade (1 a 8): liga o slide ao gabarito de quem apresenta. */
  window.campo = function (pag, id, o) {
    o.tipo = 'campo';
    var nd = (o.dicas || []).length;
    registrar(pag, id, o,
      '<div class="q q--campo ' + (o.classe || '') + '"' + numero(o.m) + '>' +
      '<header class="q__cab">' + selo('Missão de campo', 'selo--cab selo--campo') +
      '<p class="kicker">' + o.kicker + '</p><h2 class="titulo">' + o.titulo + '</h2>' +
      '<div class="crono" data-min="' + o.min + '"><button type="button" class="crono__b" aria-label="Iniciar ou pausar o cronômetro de ' + o.min + ' minutos"><span class="crono__t">' + String(o.min).padStart(2, '0') + ':00</span><span class="crono__r">iniciar</span></button></div></header>' +
      '<div class="q__corpo ' + (o.arranjo || '') + '">' + (o.pedido ? tx(o.rotulo || 'O Duke pede', o.pedido, { duke: o.duke }) : '') + o.corpo +
      (nd ? dicas(o.dicas, (o.etapasAntes || 0) + 1) : '') + '</div></div>');
  };

  /* Correção de atividade. */
  window.correcao = function (pag, id, o) {
    o.tipo = 'correcao'; o.selo = o.selo || 'Gabarito';
    window.ficha(pag, id, o);
  };
})();
