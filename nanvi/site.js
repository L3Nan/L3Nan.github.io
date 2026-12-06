'use strict';

const agents = {
  online: {
    name: 'Agente Multiplayer',
    topics: [
      {
        label: 'O que é o mult-nanVi?',
        terms: ['mult nanvi', 'multnanvi', 'multiplayer', 'online proprio', 'projeto'],
        answer: 'É o multiplayer próprio do NanVI em desenvolvimento. A primeira meta é uma sessão em que dois jogadores se vejam, andem juntos e possam compartilhar um veículo.',
        link: ['Ver o marco do multiplayer', '#etapa-multi'],
      },
      {
        label: 'O que já passou em simulação?',
        terms: ['sala', 'salas', 'convite', 'chat', 'simulacao', 'reconectar', 'reconexao', 'sessao', 'sessoes'],
        answer: 'Em testes com o jogo fechado, dois clientes entraram na mesma sala, trocaram mensagens e reconectaram. Também verificamos assentos e troca de motorista com atraso e perda de mensagens.',
        link: ['Ver a validação interna', '#etapa-base'],
      },
      {
        label: 'Já dá para dividir um carro?',
        terms: ['carro', 'carros', 'veiculo', 'veiculos', 'motorista', 'passageiro', 'assento', 'assentos'],
        answer: 'A simulação já verificou motorista e passageiro no mesmo carro, troca de motorista e retorno após uma queda. A confirmação dentro do jogo vem na rodada com dois PCs.',
        link: ['Ver o plano para dois PCs', '#etapa-pcs'],
      },
    ],
  },
  loader: {
    name: 'Agente Mod Loader',
    topics: [
      {
        label: 'Como funciona o Mod Loader?',
        terms: ['mod loader', 'modloader', 'loader', 'carregador', 'modulo', 'modulos', 'dll'],
        answer: 'O NanVI Mod Loader é o carregador próprio que estamos integrando. Ele prepara os módulos de cada sessão e coordena a inicialização, a execução e a limpeza da integração com o jogo.',
        link: ['Ver a etapa do Mod Loader', '#etapa-loader'],
      },
      {
        label: 'Como as peças se conectam?',
        terms: ['launcher', 'integracao', 'ponte', 'adaptador', 'como as pecas', 'servidor'],
        answer: 'O launcher cria a sessão e organiza os convites. O Mod Loader prepara a ponte com o jogo. O mult-nanVi envia e recebe o estado dos jogadores e veículos.',
        link: ['Entender os componentes', '#projeto'],
      },
      {
        label: 'O que ainda falta integrar?',
        terms: ['ciclo', 'ciclo de vida', 'iniciar', 'encerrar', 'carregamento', 'perfil', 'perfis'],
        answer: 'A equipe ainda precisa confirmar que o carregador inicia o módulo, recebe suas atualizações e encerra a sessão com limpeza dos componentes. Essa é uma das verificações antes de abrir o jogo em dois PCs.',
        link: ['Ver as próximas provas', '#etapa-loader'],
      },
    ],
  },
  release: {
    name: 'Agente Lançamento',
    topics: [
      {
        label: 'Quando posso baixar para Windows?',
        terms: ['windows', 'baixar', 'baixo', 'download', 'downloads', 'instalar', 'instalador', 'versao', 'quando chega', 'lancamento', 'liberar', 'prazo'],
        answer: 'A versão pública para Windows está em desenvolvimento. A liberação vem após validar a integração e a primeira partida entre dois computadores.',
        link: ['Ver a versão Windows', '#lancamento'],
      },
      {
        label: 'Como a equipe testa?',
        terms: ['teste', 'testes', 'validacao', 'dois pcs', 'dois computadores', 'amigo', 'amigos', 'jogar online'],
        answer: 'Primeiro a equipe compara os testes com o jogo fechado. Depois, em dois PCs, cada pessoa precisa ver o outro jogador, compartilhar um veículo e reconectar. Os papéis de anfitrião e convidado são invertidos na repetição.',
        link: ['Ver o plano de validação', '#etapa-pcs'],
      },
      {
        label: 'Onde acompanho as próximas etapas?',
        terms: ['etapa', 'etapas', 'progresso', 'roadmap', 'andamento', 'cronograma'],
        answer: 'O painel de progresso mostra os marcos do mult-nanVi e do Mod Loader. Abra uma etapa para conferir o resultado do teste ou a verificação que ainda falta.',
        link: ['Abrir o painel de progresso', '#progresso'],
      },
    ],
  },
};

const guide = document.querySelector('[data-guide]');
const form = document.querySelector('#guide-form');
const input = document.querySelector('#guide-input');
const suggestions = document.querySelector('#guide-suggestions');
const speaker = document.querySelector('#guide-speaker');
const questionTitle = document.querySelector('#guide-topic');
const response = document.querySelector('#guide-response');
const guideLink = document.querySelector('#guide-link');
const agentButtons = [...guide.querySelectorAll('[data-agent]')];
let activeAgent = 'online';

function showAnswer(topic) {
  speaker.textContent = agents[activeAgent].name;
  questionTitle.textContent = topic.label;
  response.textContent = topic.answer;
  guideLink.hidden = !topic.link;
  if (topic.link) {
    guideLink.textContent = topic.link[0];
    guideLink.href = topic.link[1];
  }
  for (const button of suggestions.children) {
    button.setAttribute('aria-pressed', String(button.textContent === topic.label));
  }
}

function selectAgent(id, topic = agents[id].topics[0]) {
  activeAgent = id;
  for (const button of agentButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.agent === id));
  }
  suggestions.replaceChildren(...agents[id].topics.map((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.label;
    button.addEventListener('click', () => showAnswer(item));
    return button;
  }));
  showAnswer(topic);
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function findAnswer(text) {
  const words = ' ' + normalize(text) + ' ';
  let best = null;
  let maxScore = 0;
  for (const [id, agent] of Object.entries(agents)) {
    for (const topic of agent.topics) {
      const score = topic.terms.reduce((total, term) => {
        if (!words.includes(' ' + term + ' ')) return total;
        return total + term.split(' ').length ** 2;
      }, 0);
      if (score > 0 && (score > maxScore || (score === maxScore && id === activeAgent))) {
        best = { id, topic };
        maxScore = score;
      }
    }
  }
  return best;
}

for (const button of agentButtons) {
  button.addEventListener('click', () => selectAgent(button.dataset.agent));
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const answer = findAnswer(input.value);
  if (answer) {
    if (answer.id === activeAgent) showAnswer(answer.topic);
    else selectAgent(answer.id, answer.topic);
  } else {
    showAnswer({
      label: 'Escolha um tema',
      answer: 'As respostas cobrem o mult-nanVi, o Mod Loader, os testes e a versão Windows. Tente um desses temas ou escolha uma pergunta sugerida.',
    });
  }
});

const stages = [...document.querySelectorAll('.stage-list details')];
const stageLinks = [...document.querySelectorAll('.stage-rail a')];

function markOpenStage() {
  const open = stages.find((stage) => stage.open);
  for (const link of stageLinks) {
    if (open && link.hash === '#' + open.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function openStage(hash) {
  const stage = stages.find((item) => hash === '#' + item.id);
  if (stage) stage.open = true;
}

for (const stage of stages) stage.addEventListener('toggle', markOpenStage);
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href^="#etapa-"]');
  if (link) openStage(link.hash);
});
window.addEventListener('hashchange', () => openStage(location.hash));
openStage(location.hash);
markOpenStage();

selectAgent(activeAgent);
form.hidden = false;

const progressToolbar = document.querySelector('.progress-toolbar');
const progressFilters = [...progressToolbar.querySelectorAll('[data-filter]')];
const milestones = [...document.querySelectorAll('.progress-milestones details')];

for (const track of document.querySelectorAll('.progress-track')) {
  const trackMilestones = [...track.querySelectorAll('details[data-state]')];
  const segments = track.querySelector('.progress-segments');
  for (const milestone of trackMilestones) {
    const segment = document.createElement('span');
    segment.dataset.state = milestone.dataset.state;
    segments.append(segment);
  }

  const totals = track.querySelector('.progress-totals');
  const singularLabels = { done: 'concluída', ongoing: 'em andamento', pending: 'pendente' };
  for (const filter of progressFilters.slice(1)) {
    const state = filter.dataset.filter;
    const count = trackMilestones.filter((milestone) => milestone.dataset.state === state).length;
    const total = document.createElement('span');
    total.dataset.state = state;
    const number = document.createElement('strong');
    number.textContent = count;
    total.append(number, ' ' + (count === 1 ? singularLabels[state] : filter.textContent.toLowerCase()));
    totals.append(total);
  }
  track.querySelector('.progress-overview').hidden = false;
}

for (const filter of progressFilters) {
  filter.addEventListener('click', () => {
    const state = filter.dataset.filter;
    for (const button of progressFilters) {
      button.setAttribute('aria-pressed', String(button === filter));
    }
    let visible = 0;
    for (const milestone of milestones) {
      milestone.hidden = state !== 'all' && milestone.dataset.state !== state;
      if (!milestone.hidden) visible += 1;
    }
    progressToolbar.querySelector('[data-filter-result]').textContent = visible + ' etapas exibidas.';
  });
}
progressToolbar.hidden = false;
