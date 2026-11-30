/* Edições dos textos dos slides que valem para todo mundo ("de fábrica").

   Quem apresenta muda os textos no próprio navegador (tecla E ou botão "Editar" da barra) e, com
   o botão "Baixar as edições", recebe um arquivo edicoes.js igual a este, com as mudanças dentro.
   Para as mudanças valerem em qualquer computador, quem publica:
   1. abre a apresentação numa janela anônima (assim não entra nenhuma edição do navegador dele),
      aperta E, usa "Carregar edições" com o arquivo recebido e depois "Baixar as edições";
   2. põe o arquivo baixado ali no lugar deste (js/edicoes.js) e publica de novo.
   Este arquivo é executado pela página: o passo 1 garante que ele é só o que a própria apresentação
   escreve (um comentário e o objeto abaixo), sem nenhum código que alguém tenha posto no caminho.
   As edições feitas no navegador continuam valendo por cima destas.

   Como é por dentro: em "slides", cada slide (pelo id dele) tem os textos mudados, contados pela
   posição do texto entre os textos editáveis do slide, em ordem. "h" é um resumo do texto
   ORIGINAL; "o", "n", "a" e "d" dizem onde ele fica no slide (qual dos textos iguais ele é,
   quantos iguais há, e o resumo do texto de antes e do de depois). Se uma versão nova dos slides
   mudar aquele texto, a edição só é aplicada se o original ainda for achado sem dúvida; senão o
   modo de edição avisa quantas "não couberam mais". "html" é o texto novo e "antes" só ajuda a
   conferir o que mudou. Antes de entrar na página, todo texto passa pelo limpador de js/editar.js.

   Este arquivo precisa continuar sendo JSON puro depois do sinal de igual: o botão
   "Carregar edições" lê o objeto com JSON.parse e nunca executa o arquivo. */
window.OPNATAL_EDICOES = {
  "versao": 1,
  "slides": {}
};
