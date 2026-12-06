'use strict';

const agents = {
  launcher: {
    name: 'Agente Launcher',
    topics: [
      {
        label: 'O que é o NanVI?',
        terms: ['o que e o nanvi', 'que e nanvi', 'launcher', 'projeto'],
        answer: 'O NanVI é um launcher Windows para organizar cidades, sessões e convites. Ele também centraliza a preparação do jogo e as atualizações do próprio launcher.',
        link: ['Ver o projeto', '#projeto'],
      },
      {
        label: 'Como instalar ou atualizar?',
        terms: ['instalar', 'instalador', 'baixar', 'download', 'downloads', 'atualizar', 'atualizacao', 'versao', 'windows'],
        answer: 'Baixe o instalador Windows x64 no canal público do NanVI. Se você já usa a edição instalada, abra Downloads, clique em Verificar atualizações e escolha Atualizar agora quando houver uma nova versão.',
        link: ['Abrir downloads', '#downloads'],
      },
      {
        label: 'Para que serve o LARP?',
        terms: ['larp', 'motor', 'gpu', 'nvidia', 'amd', 'solo', 'shader', 'shaders', 'preparacao', 'pipeline'],
        answer: 'O LARP é o motor adotado pelo NanVI para jogar solo. O launcher oferece variantes NVIDIA e AMD e ajuda a preparar a instalação local. A integração online desse motor está em validação.',
        link: ['Ver os próximos testes', '#desenvolvimento'],
      },
    ],
  },
  online: {
    name: 'Agente Online',
    topics: [
      {
        label: 'Posso testar com um amigo?',
        terms: ['amigo', 'amigos', 'radmin', 'vpn', 'blacksi', 'blacksi port', 'dois pcs', 'jogar online', 'lan'],
        answer: 'O Blacksi Port é o piloto usado pelo NanVI para testar dois jogadores via Radmin. A sonda UDP passou localmente. A equipe ainda está verificando se os dois jogadores aparecem e interagem no mesmo mundo em dois PCs.',
        link: ['Ver a etapa do piloto', '#desenvolvimento'],
      },
      {
        label: 'Como funcionam as salas?',
        terms: ['sala', 'salas', 'convite', 'codigo', 'chat', 'anfitriao', 'convidado', 'reconectar', 'reconexao', 'sessao', 'sessoes'],
        answer: 'Um jogador cria a sala e o outro entra por convite. O servidor do NanVI controla vagas, participantes e chat. A reconexão pela mesma vaga já foi exercitada com clientes de teste.',
        link: ['Ver um exemplo de sala', '#projeto'],
      },
      {
        label: 'Já dá para dividir um carro?',
        terms: ['carro', 'carros', 'veiculo', 'veiculos', 'motorista', 'passageiro', 'assento', 'assentos', 'mesmo mundo'],
        answer: 'Com o jogo fechado, dois clientes simulados já testaram motorista, passageiro, troca de controle e reconexão. A interação visível dentro do jogo ainda depende da ponte do mult-nanVi com o LARP.',
        link: ['Ver o estado da integração', '#desenvolvimento'],
      },
    ],
  },
  dev: {
    name: 'Agente Desenvolvimento',
    topics: [
      {
        label: 'O que é o mult-nanVi?',
        terms: ['mult nanvi', 'multnanvi', 'mod proprio', 'ponte', 'adaptador', 'sdk', 'o que estamos desenvolvendo', 'sincronizacao'],
        answer: 'É a integração multiplayer própria em desenvolvimento. A primeira entrega liga o servidor de sessões a um adaptador capaz de criar e atualizar avatares e veículos remotos no jogo.',
        link: ['Acompanhar o desenvolvimento', '#desenvolvimento'],
      },
      {
        label: 'Como a equipe testa?',
        terms: ['teste', 'testes', 'validacao', 'ida', 'simulacao', 'perda', 'atraso', 'udp', 'rust', 'diagnostico'],
        answer: 'A equipe começa com o jogo fechado. A bateria compara sala 2/2, transporte UDP local, movimento, assentos e recuperação com atraso e perda. A próxima etapa reproduz o cenário entre dois computadores.',
        link: ['Ver as etapas', '#desenvolvimento'],
      },
      {
        label: 'Quando chega o RP?',
        terms: ['rp', 'roleplay', 'economia', 'personagem', 'persistencia', 'lancamento', 'quando chega', 'prazo', 'roadmap'],
        answer: 'Cidades com personagens e economia persistentes estão no roteiro. O marco anterior é comprovar que duas pessoas se veem, andam juntas e conseguem reconectar dentro do mesmo mundo.',
        link: ['Ver o roteiro do projeto', '#desenvolvimento'],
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
let activeAgent = 'launcher';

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
      answer: 'As respostas cobrem instalação, salas, conexão e os próximos testes. Tente usar uma dessas palavras ou selecione uma pergunta sugerida.',
    });
  }
});

selectAgent(activeAgent);
form.hidden = false;

async function showLatestDownload() {
  const response = await fetch('https://api.github.com/repos/L3Nan/NanVI-Downloads/releases/latest', {
    signal: AbortSignal.timeout(4000),
    credentials: 'omit',
  });
  if (!response.ok) return;
  const release = await response.json();
  if (!/^v\d+\.\d+\.\d+$/.test(release.tag_name) || !Array.isArray(release.assets)) return;
  const name = 'NanVI_' + release.tag_name.slice(1) + '_x64-setup.exe';
  const publicUrl = 'https://github.com/L3Nan/NanVI-Downloads/releases/download/' + release.tag_name + '/' + name;
  const installer = release.assets.find((asset) => asset.name === name && asset.browser_download_url === publicUrl);
  if (!installer) return;
  const link = document.querySelector('#download-button');
  link.href = publicUrl;
  link.textContent = 'Baixar para Windows';
  document.querySelector('#download-version').textContent = 'NanVI ' + release.tag_name.slice(1) + ' · Windows x64';
}

showLatestDownload().catch(() => {
  // The stable official releases link remains available during API failures.
});
