# Operação Natal — Introdução à programação com Java

Apresentação do minicurso FlashClip 2026.2, em HTML. A turma vira uma equipe de agentes secretos que ajuda o Papai Noel a organizar a entrega dos presentes, com o Duke, o mascote do Java. O visual mistura desenho animado de Natal com filme de espião: cada slide é uma página de livro de história guardada na pasta do agente, na frente de uma vila de Natal à noite, com um pisca-pisca de verdade no alto da tela.

**No ar:** https://andreybueno-git.github.io/operacao-natal-java/

## Para apresentar

1. Abra o endereço acima, ou dê dois cliques em **`index.html`** (abre no navegador, sem internet).
2. Aparece a praça da vila, com a carta para o Papai Noel. **Clique na caixa de correio vermelha** (ou aperte Enter, ou arraste a carta até ela): a carta leva dois carimbos, entra na caixa e a capa aparece. **Pular a abertura** vai direto para a capa. O botão **Som** liga o som dos carimbos; ele vem desligado e a escolha fica guardada.
3. Passe os slides com a seta para a direita ou a barra de espaço. Alguns slides têm etapas: a mesma tecla revela uma coisa de cada vez.

| Tecla | O que faz |
|---|---|
| → ou Espaço | Avançar |
| ← | Voltar |
| O | Organizar a ordem dos slides |
| C | Passar os slides pelo celular |
| T e R | Nas atividades: iniciar ou pausar o cronômetro, e zerar |
| G | Gabarito de quem apresenta, em outra aba |
| F | Tela cheia |
| A | Na capa: voltar à praça da entrada |
| ? | Lista de atalhos |

Os mesmos comandos estão nos botões da barra, que aparece quando você mexe o mouse.

As lâmpadas do pisca-pisca acendem em fila a cada slide. Nos slides da maldição elas apagam, a vila escurece e a página fica sob a lanterna do agente; quando o programa funciona, a luz volta. As abas na borda direita mostram em qual das cinco missões a aula está. As figurinhas coladas na borda da folha podem ser arrastadas com o mouse.

## Organizar os slides

Tecla **O**. Arraste uma miniatura para onde quiser, ou use os botões ◀ ▶ de cada uma. A ordem fica guardada no seu navegador. **Voltar à ordem original** desfaz tudo. **Copiar link da ordem** e **Enviar ordem pelo WhatsApp** mandam a sua ordem para outra pessoa: quem abrir o link vê os slides na mesma ordem.

## Pelo celular e pelo WhatsApp

Tecla **C**. Aparece um QR code e o botão **Enviar o link pelo WhatsApp**. No celular, a página que abre tem três abas:

- **Slides**: avançar, voltar, cronômetro da atividade e a nota de quem apresenta.
- **Ordem**: subir e descer slides e aplicar a nova ordem no telão.
- **Gabarito**: a resposta da atividade que está na tela.

Precisa de internet no computador e no celular. O QR code aponta para o endereço publicado, então funciona abrindo a apresentação pelo link ou pelo arquivo.

## Gabarito

**`gabarito.html`** (ou a tecla G) tem as 8 atividades com a resposta, o que mudou em relação ao PDF, as previsões e os erros comuns. No fim da página há o mapa “página do PDF → slide”.

## Para quem for mexer

As notas de passagem (`PASSAGEM.md`) e as ferramentas de conferência (`ferramentas/`) ficam na cópia de trabalho do projeto; a versão publicada leva só o que a página usa. Em resumo: os slides ficam em `js/slides-*.js`; código Java nunca é digitado neles, vem de `ferramentas/conferir_java.py`, que compila e roda cada trecho antes de gravar `js/codigos.js`. A aparência das peças fica nas folhas `css/natal*.css`, que não mudam nenhuma medida; os desenhos (moldura, neve, casinhas, gravata) são gerados por `ferramentas/natal-desenhos.mjs`.

## Créditos e licenças

- **Duke**, o mascote do Java, foi liberado pela Sun Microsystems em 2006 sob a licença BSD. As cenas e o Duke em 3D são releituras feitas para esta apresentação. Este material não tem ligação com a Oracle nem com a Sun.
- **Fontes** em `fontes/`: licença SIL OFL 1.1, com a procedência de cada uma em `fontes/PROCEDENCIA.txt`. Duas foram recortadas e renomeadas porque a licença reserva o nome original.
- **Bibliotecas** em `vendor/`: three.js, MQTT.js e o gerador de QR code de Kazuhiko Arase, todos sob a licença MIT, com as licenças ao lado.
- A tela do editor onde a turma programa é uma captura de onecompiler.com; a marca OneCompiler é dos seus donos.
