/* Camada de estilo "Livro de história na neve, guardado na pasta do agente": o que fica por FORA
   da folha. O .quadro corta tudo o que passa da borda (overflow: hidden), então a pasta do agente
   e a neve do alto moram em duas camadas irmãs dele, com a mesma caixa e a mesma escala (as medidas
   estão em css/natal-pasta.css, em .fora-da-folha):
     .fora-da-folha--baixo  vai ANTES do .quadro: a capa de smoking, as duas cartolinas, o véu das
                            luzes apagadas e as abas das cinco missões (a página cobre o que é dela);
     .fora-da-folha--cima   vai DEPOIS: a neve acumulada em cima da folha e a gravata que fecha a pasta.
   As abas acompanham o deck: a cada deck:mudou, as missões já cumpridas ganham a classe --feita e a
   missão atual ganha --atual (na abertura, missão 0, nenhuma; no Plano B, missão 6, as cinco estão
   cumpridas e nenhuma fica puxada). É a mesma conta da rota do trenó, em js/deck.js.
   Só enfeite: nada aqui recebe clique nem é lido por leitor de tela. */
(function () {
  'use strict';
  var quadro = document.getElementById('quadro');
  if (!quadro || document.querySelector('.fora-da-folha')) return;

  function camada(classe, html) {
    var el = document.createElement('div');
    el.className = 'fora-da-folha ' + classe;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = html;
    return el;
  }
  /* o número de cada aba é o da trilha e da rota: 1 a 4 e a estrela da missão final */
  var abas = [1, 2, 3, 4, 5].map(function (n) {
    return '<li class="fora-da-folha__aba" data-m="' + n + '"><b>' + (n === 5 ? '&#9733;' : n) + '</b><i></i></li>';
  }).join('');
  var baixo = camada('fora-da-folha--baixo',
    '<i class="fora-da-folha__capa"></i>' +
    '<i class="fora-da-folha__cartolina fora-da-folha__cartolina--rosa"></i>' +
    '<i class="fora-da-folha__cartolina fora-da-folha__cartolina--vermelha"></i>' +
    '<i class="fora-da-folha__breu"></i>' +
    '<ol class="fora-da-folha__abas">' + abas + '</ol>');
  var cima = camada('fora-da-folha--cima', '<i class="fora-da-folha__neve"></i><i class="fora-da-folha__fecho"></i>');
  quadro.insertAdjacentElement('beforebegin', baixo);
  quadro.insertAdjacentElement('afterend', cima);

  var lis = baixo.querySelectorAll('.fora-da-folha__aba');
  function marcar(info) {
    var m = info && +info.m || 0;
    for (var k = 0; k < lis.length; k++) {
      lis[k].classList.toggle('fora-da-folha__aba--feita', m > k + 1 && m <= 6);
      lis[k].classList.toggle('fora-da-folha__aba--atual', m === k + 1);
    }
  }
  document.addEventListener('deck:mudou', function (ev) { marcar(ev.detail); });
  if (window.DECK && window.DECK.info) marcar(window.DECK.info());
})();
