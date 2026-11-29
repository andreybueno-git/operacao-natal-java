/* Ajustes da apresentação. Nada aqui é obrigatório: a apresentação abre sem internet.

   urlPublica   Endereço público da pasta, depois de publicar (termina em /). É ele que vai no
                QR code do controle e no link da ordem. Também dá para colar no quadro "Celular",
                sem mexer neste arquivo: fica guardado no navegador.
   urlFeedback  Link do formulário de feedback. Vira o QR code do slide "Missão concluída".
                Também dá para colar no quadro "Celular".
   corretores   Serviços públicos de mensagens (MQTT sobre WebSocket, sem conta) por onde o
                celular fala com a apresentação. Se o primeiro não responder, tenta o seguinte.
                Trafegam: o código da sala, o nome do slide atual e do próximo, a etapa, a nota
                de quem apresenta, a ordem dos slides, o estado do cronômetro e os comandos
                (avançar, voltar, ir para um slide, nova ordem, cronômetro). O último estado fica
                guardado no serviço até "Desligar o controle". Quem souber o código da sala lê e
                manda comandos: não ponha nas notas nada que não possa ser público. */
window.OPNATAL_CONFIG = {
  urlPublica: 'https://andreybueno-git.github.io/operacao-natal-java/',
  urlFeedback: '',
  corretores: [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt',
    'wss://test.mosquitto.org:8081/mqtt'
  ]
};
