/* As 8 atividades do minicurso, para o gabarito de quem apresenta (gabarito.html e o celular).

   Cada atividade ficou um degrau acima da versão do PDF: mesmo assunto e mesmo objetivo, com um
   passo de raciocínio a mais (um caso de borda, a junção de duas coisas já vistas, ou prever a
   saída antes de rodar). "pdf" diz o que o material original pedia; "mudou" diz o que mudou.

   Nenhum código nem saída é escrito aqui: tudo vem de js/codigos.js, que só é gravado depois de
   ferramentas/conferir_java.py compilar e rodar cada trecho. Aqui ficam só os identificadores.
   solucao: id do código da resposta.   previsoes: [texto, id, variante]   erros: [texto, id] */
window.ATIVIDADES = [
  {
    n: 1, slide: 'at1', correcao: 'c1', paginas: '18 e 19', min: 4, missao: 1,
    titulo: 'O cartão de Natal do Duke',
    objetivo: 'Usar println para mostrar várias linhas.',
    pdf: 'Um cartão de 3 linhas: título, saudação e assinatura.',
    mudou: 'O cartão ganhou uma linha em branco antes da assinatura. São 4 println: a linha vazia do console também precisa do seu, com as aspas vazias.',
    solucao: 'a1',
    previsoes: [
      ['Quem só pula uma linha no editor, sem println, vê o cartão sem o espaço:', 'a1-linha-em-branco-no-editor', null]
    ],
    notas: 'Pergunte antes: “quantos println esse cartão precisa?”. A resposta é 4. Se alguém escrever println() sem nada entre os parênteses, também funciona, mas isso o material não ensinou.'
  },
  {
    n: 2, slide: 'at2', correcao: 'c2', paginas: '31 e 32', min: 6, missao: 2,
    titulo: 'A etiqueta do presente',
    objetivo: 'Criar variáveis de cinco tipos e juntar texto com valores.',
    pdf: 'Etiqueta de 4 linhas: presente, quantidade, total e embrulhado.',
    mudou: 'Entrou uma linha: “Com a reserva: 6”. Ela pede uma soma (quantidade + 2) dentro de um texto, e sem parênteses o + junta em vez de somar.',
    solucao: 'a2',
    previsoes: [
      ['Sem os parênteses na reserva, o console mostra:', 'a2-armadilha', null],
      ['O total sai certo mesmo sem parênteses, porque o * é feito antes do +:', 'a2-total-sem-parenteses', null]
    ],
    notas: 'A pergunta do slide (“6 ou 42?”) é o coração da atividade: junta o slide “o + soma ou junta?” com a etiqueta. Aceite respostas com outro nome de variável.'
  },
  {
    n: 3, slide: 'at3', correcao: 'c3', paginas: '40 e 41', min: 4, missao: 3,
    titulo: 'Estoque disponível?',
    objetivo: 'Escrever um if e prever o que acontece quando a condição é false.',
    pdf: 'if que mostra “Tem presentes!”; depois trocar a quantidade para 0 e prever (nada aparece).',
    mudou: 'Entrou uma linha depois do bloco, fora das chaves: “Conferência encerrada.”. Com 0, a turma precisa perceber que essa linha continua aparecendo.',
    solucao: 'a3',
    previsoes: [
      ['Com quantidade = 0:', 'a3', '0']
    ],
    notas: 'O erro mais comum é colocar a última linha dentro das chaves. Aí, com 0, não aparece nada.'
  },
  {
    n: 4, slide: 'at4', correcao: 'c4', paginas: '43 e 44', min: 4, missao: 3,
    titulo: 'Depósito vazio',
    objetivo: 'Acrescentar um else e prever o caminho com valores diferentes.',
    pdf: 'Acrescentar um else que mostra “Sem presentes!” e, como extra, prever com -2.',
    mudou: 'O else precisa entrar no lugar certo: logo depois da } do if, antes da linha “Conferência encerrada.”. A previsão agora é com 1 e com -2.',
    solucao: 'a4',
    previsoes: [
      ['Com quantidade = 1:', 'a4', '1'],
      ['Com quantidade = -2:', 'a4', '-2']
    ],
    erros: [
      ['Se o else ficar depois da linha da conferência, o programa nem roda. O Java responde:', 'a4-else-fora-do-lugar']
    ],
    notas: '-2 não é maior que 0, então vai para o else, igual ao 0.'
  },
  {
    n: 5, slide: 'at5', correcao: 'c5', paginas: '52 e 53', min: 7, missao: 3,
    titulo: 'A triagem do trenó',
    objetivo: 'Encadear if, else if e else, usando o operador !.',
    pdf: 'Escrever a triagem de 4 regras com os valores dados (3, true, false).',
    mudou: 'Antes de rodar, a turma prevê a resposta de três fichas. A ficha B mostra que a ordem das regras decide: quantidade 0 responde antes de olhar o pagamento.',
    solucao: 'a5',
    previsoes: [
      ['Ficha A (quantidade 3, pago true, embrulhado false):', 'a5', null],
      ['Ficha B (quantidade 0, pago false, embrulhado false):', 'a5', 'ficha B'],
      ['Ficha C (quantidade 5, pago false, embrulhado true):', 'a5', 'ficha C'],
      ['Tudo certo (3, true, true):', 'a5', 'tudo certo']
    ],
    notas: 'Na ficha C o embrulho nem é olhado: a regra do pagamento vem antes e já responde.'
  },
  {
    n: 6, slide: 'at6', correcao: 'c6', paginas: '60 e 61', min: 4, missao: 4,
    titulo: 'Oito presentes',
    objetivo: 'Mudar o limite de um for e prever a primeira e a última volta.',
    pdf: 'Trocar o 5 por 8 e prever a primeira e a última linha do console.',
    mudou: 'Depois de acertar, a turma troca <= por < e prevê de novo. Saem 7 linhas: o 8 fica de fora, porque 8 < 8 é false.',
    solucao: 'a6',
    previsoes: [
      ['Com < no lugar de <=:', 'a6', '<']
    ],
    notas: 'É o teste de mesa da última volta, só que com o operador trocado.'
  },
  {
    n: 7, slide: 'at7', correcao: 'c7', paginas: '66 e 67', min: 6, missao: 4,
    titulo: 'Contagem regressiva para o Natal',
    objetivo: 'Escrever um for que diminui o contador e uma linha depois do laço.',
    pdf: 'Contar de 5 até 1 com i-- e mostrar “Feliz Natal!”. Bônus: a mesma contagem com while.',
    mudou: 'A contagem agora vai de 10 até 2, de 2 em 2. O i-- não serve: é preciso i = i - 2, a forma longa que o slide do i++ mostrou. A pergunta do slide testa o limite: e se fosse i >= 0?',
    solucao: 'a7',
    bonus: 'a7-while',
    previsoes: [
      ['Com i >= 0 no lugar de i >= 2, sai uma linha a mais:', 'a7', 'i >= 0'],
      ['Com i >= 1 o console fica igual ao pedido (o contador pula do 2 para o 0):', 'a7', 'i >= 1']
    ],
    notas: 'Quem usar i-- vai ver 10, 9, 8... Peça para compararem com o console pedido.'
  },
  {
    n: 8, slide: 'at8', correcao: 'c8', paginas: '73 a 75', min: 8, missao: 5,
    titulo: 'O NatalTech completo',
    objetivo: 'Juntar variáveis, condições e laço num programa só.',
    pdf: 'Juntar as 3 etapas e acrescentar as regras finais (quantidade negativa, zero, estoque e “Feliz Natal!”).',
    mudou: 'Antes de rodar, a turma prevê a tabela de testes (3, 0, 5 e -1) e diz em quais casos o for não dá nenhuma volta. A resposta aparece no slide “Conferindo a solução final”.',
    solucao: 'a8',
    previsoes: [
      ['Com quantidade = 0:', 'a8', '0'],
      ['Com quantidade = 5:', 'a8', '5'],
      ['Com quantidade = -1:', 'a8', '-1'],
      ['Com quantidade = 4 (ainda é estoque baixo):', 'a8', '4']
    ],
    notas: 'Com 0 e com -1 o for não roda nenhuma vez: a primeira pergunta, 1 <= quantidade, já dá false. O “Feliz Natal!” aparece sempre, porque está fora de tudo. Vale brinde.'
  }
];
