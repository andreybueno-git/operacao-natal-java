/* Pequenos efeitos que dependem de roteiro: QR codes, imagem que falhou, link de feedback.
   As animações dos slides são todas CSS; aqui só entra o que o CSS não faz. */
(function () {
  'use strict';
  var $$ = function (q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); };

  /* imagem que não carregou some, em vez de mostrar o ícone quebrado */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') t.classList.add('quebrada');
  }, true);

  function desenharQR(raiz) {
    $$('[data-qr]', raiz).forEach(function (q) {
      if (q.dataset.qr) q.innerHTML = window.DECK.qr(q.dataset.qr, 8);
    });
  }

  /* link do formulário de feedback: do navegador (quadro Celular) ou de js/config.js */
  var CHAVE_FB = 'operacao-natal:urlFeedback';
  function lerFeedback() {
    var v = null;
    try { v = localStorage.getItem(CHAVE_FB); } catch (e) { v = null; }
    return v || (window.OPNATAL_CONFIG || {}).urlFeedback || '';
  }
  function aplicarFeedback() {
    var url = lerFeedback();
    $$('.feedback').forEach(function (f) {
      var q = f.querySelector('.feedback__qr');
      f.classList.toggle('feedback--pronto', !!url);
      if (q) q.innerHTML = url ? window.DECK.qr(url, 8) : '<span>[QR Code do feedback]</span>';
    });
  }
  window.OPNATAL_FEEDBACK = {
    ler: lerFeedback,
    guardar: function (url) {
      try { if (url) localStorage.setItem(CHAVE_FB, url); else localStorage.removeItem(CHAVE_FB); } catch (e) { /* vale até fechar */ }
      aplicarFeedback();
    }
  };

  desenharQR(document);
  aplicarFeedback();
  document.addEventListener('deck:organizar', function (ev) { if (ev.detail.aberto) { desenharQR(document); aplicarFeedback(); } });
})();
