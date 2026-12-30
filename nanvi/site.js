'use strict';

const agents = {
  online: {
    name: 'Agente Multiplayer',
    topics: [
      {
        label: 'O que é o mult-nanVi?',
        terms: ['mult nanvi', 'multnanvi', 'multiplayer', 'online proprio', 'projeto'],
        answer: 'É o multiplayer próprio do NanVI. Já foi testado em três PCs: os jogadores se veem com o personagem personalizado, andam juntos e dividem carros, tudo pelo servidor central.',
        link: ['Ver o marco do multiplayer', '#etapa-multi'],
      },
      {
        label: 'O que já passou em simulação?',
        terms: ['sala', 'salas', 'convite', 'chat', 'simulacao', 'reconectar', 'reconexao', 'sessao', 'sessoes'],
        answer: 'Com o jogo fechado, 115 testes automáticos passaram: três jogadores na mesma sala com perda de pacotes, reconexão, assentos e troca de motorista. Dentro do jogo, o teste em três PCs confirmou jogadores e carros sincronizados.',
        link: ['Ver a validação interna', '#etapa-base'],
      },
      {
        label: 'Já dá para dividir um carro?',
        terms: ['carro', 'carros', 'veiculo', 'veiculos', 'motorista', 'passageiro', 'assento', 'assentos'],
        answer: 'Sim. No teste em três PCs, os jogadores dividiram o mesmo carro como motorista e passageiro, e o carro apareceu em movimento para todos.',
        link: ['Ver o teste em três PCs', '#etapa-pcs'],
      },
      {
        label: 'O que é o Nanbank?',
        terms: ['nanbank', 'banco', 'dinheiro', 'saldo', 'transferir', 'transferencia', 'extrato', 'saque', 'sacar', 'deposito', 'depositar', 'caixa eletronico', 'vip'],
        answer: 'É o banco do NanVI, com o dinheiro guardado no servidor. No celular do jogo, mostra o saldo e o extrato e faz transferência. No caixa eletrônico, faz saque e depósito. Está no jogo de teste.',
        link: ['Ver o Nanbank no giro', '#giro-nanbank'],
      },
    ],
  },
  loader: {
    name: 'Agente Mod Loader',
    topics: [
      {
        label: 'Como funciona o Mod Loader?',
        terms: ['mod loader', 'modloader', 'loader', 'carregador', 'modulo', 'modulos', 'dll'],
        answer: 'O NanVI Mod Loader prepara e limpa os arquivos da sessão e confere a assinatura dos mods da sala antes de abrir o jogo. No LARP 1.2.4, o módulo do online roda com a partida.',
        link: ['Ver a etapa do Mod Loader', '#etapa-loader'],
      },
      {
        label: 'Como as peças se conectam?',
        terms: ['launcher', 'integracao', 'ponte', 'adaptador', 'como as pecas', 'servidor'],
        answer: 'O launcher conecta você ao servidor e prepara os mods. O Mod Loader prepara a ponte com o jogo. O mult-nanVi envia e recebe o estado dos jogadores e veículos. O servidor central reúne todos sem ninguém hospedar.',
        link: ['Entender os componentes', '#projeto'],
      },
      {
        label: 'O que ainda falta integrar?',
        terms: ['ciclo', 'ciclo de vida', 'iniciar', 'encerrar', 'carregamento', 'perfil', 'perfis'],
        answer: 'O módulo já roda com a partida e funcionou nos testes em três PCs. Seguimos desenvolvendo para melhorar a conexão e a sincronia.',
        link: ['Ver as próximas provas', '#etapa-loader'],
      },
    ],
  },
  release: {
    name: 'Agente Lançamento',
    topics: [
      {
        label: 'Quando sai a versão pública?',
        terms: ['windows', 'baixar', 'baixo', 'download', 'downloads', 'instalar', 'instalador', 'versao', 'quando chega', 'lancamento', 'liberar', 'prazo'],
        answer: 'A versão pública para Windows está em desenvolvimento. O online já foi testado em três PCs, mas a versão só sai quando estiver estável e completo para entrar e explorar a City NanVI.',
        link: ['Ver a versão Windows', '#lancamento'],
      },
      {
        label: 'Como a equipe testa?',
        terms: ['teste', 'testes', 'validacao', 'dois pcs', 'dois computadores', 'amigo', 'amigos', 'jogar online'],
        answer: 'Primeiro rodam os testes automáticos com o jogo fechado. Depois vem o jogo em um PC com um convidado simulado. Por fim, vários PCs entram pelo servidor central e cada pessoa confere os outros jogadores, a personalização e os carros. Essa rodada já foi feita com três PCs.',
        link: ['Ver o teste em três PCs', '#etapa-pcs'],
      },
      {
        label: 'Quantos jogadores cabem?',
        terms: ['quantos', 'jogadores', 'players', '500', 'limite', 'capacidade', 'escala'],
        answer: 'Hoje aparecem até seis jogadores perto de você ao mesmo tempo. A meta futura é integrar o servidor central para sessões com mais de 500 jogadores, mostrando a cada um apenas quem está por perto.',
        link: ['Ver a meta de 500 jogadores', '#etapa-escala'],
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
  // Azul para o que terminou, depois o que está em andamento e o que falta; o rosa do NanVI fecha a barra
  // marcando o próximo passo.
  // Azul = feito, laranja = em desenvolvimento, cinza = ainda não começou.
  const order = { done: 0, ongoing: 1, pending: 2 };
  const sorted = [...trackMilestones].sort((a, b) => order[a.dataset.state] - order[b.dataset.state]);
  for (const milestone of sorted) {
    const segment = document.createElement('span');
    segment.dataset.state = milestone.dataset.state;
    segments.append(segment);
  }

  const totals = track.querySelector('.progress-totals');
  const singularLabels = { done: 'concluída', ongoing: 'em desenvolvimento', pending: 'pendente' };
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

const opening = document.querySelector('#startup');
const replay = document.querySelector('#replay');
const pageContent = document.querySelector('#page');
const skipOpening = document.querySelector('#skip-opening');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
// Celular e telas de toque: vinheta mais curta e sem o traçado em máscara, que pesa no aparelho.
const light = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
if (light) document.documentElement.classList.add('light-motion');
const coverArt = document.querySelector('.cover-art');
const openingSprite = new Image();
openingSprite.src = './assets/nanvi-opening.png';
let closeOpening = null;

function playOpening(manual) {
  if (closeOpening || (!manual && motion.matches)) return;
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const returnFocus = manual ? replay : document.querySelector('#principal');
  opening.classList.remove('playing', 'fallback');
  coverArt.classList.remove('arrive');
  opening.hidden = false;
  pageContent.inert = true;
  skipOpening.focus({ preventScroll: true });
  let fallbackTimer;
  let finishTimer;

  function finish() {
    if (controller.signal.aborted) return;
    controller.abort();
    clearTimeout(fallbackTimer);
    clearTimeout(finishTimer);
    opening.hidden = true;
    pageContent.inert = false;
    returnFocus.focus({ preventScroll: true });
    coverArt.classList.add('arrive');
    closeOpening = null;
  }
  closeOpening = finish;
  function start(fallback) {
    if (controller.signal.aborted || opening.classList.contains('playing')) return;
    clearTimeout(fallbackTimer);
    opening.classList.toggle('fallback', fallback);
    opening.classList.add('playing');
    finishTimer = setTimeout(finish, light ? 1300 : 1900);
  }
  skipOpening.addEventListener('click', finish, options);
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { event.preventDefault(); finish(); }
    if (event.key === 'Tab') { event.preventDefault(); skipOpening.focus(); }
  }, options);
  motion.addEventListener('change', (event) => { if (event.matches) finish(); }, options);
  opening.addEventListener('animationend', (event) => {
    if (event.target === opening && event.animationName === 'boot-finish') finish();
  }, options);
  fallbackTimer = setTimeout(() => start(true), 240);
  openingSprite.decode().then(() => start(false), () => start(true));
}

replay.hidden = false;
replay.addEventListener('click', () => playOpening(true));
// A vinheta automática aparece só na primeira visita deste navegador; depois, só pelo botão "Rever vinheta".
const seenKey = 'nanvi-vinheta-vista';
let seen = false;
try { seen = localStorage.getItem(seenKey) === '1'; } catch (error) { seen = false; }
if (!location.hash && !seen) {
  playOpening(false);
  try { localStorage.setItem(seenKey, '1'); } catch (error) { /* navegação privada: segue sem lembrar */ }
}

if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: .08 });
  document.querySelectorAll('.section-heading,.progress-track,.component,.release-panel')
    .forEach((element) => observer.observe(element));
}

// Data e hora da última publicação, lidas do último commit do site (horário de Brasília).
const updated = document.querySelector('[data-updated]');
if (updated) {
  fetch('https://api.github.com/repos/L3Nan/L3Nan.github.io/commits?path=nanvi&per_page=1')
    .then((response) => (response.ok ? response.json() : null))
    .then((commits) => {
      const iso = commits && commits[0] && commits[0].commit.committer.date;
      if (!iso) return;
      const when = new Date(iso);
      const zone = { timeZone: 'America/Sao_Paulo' };
      const day = when.toLocaleDateString('pt-BR', { ...zone, day: 'numeric', month: 'long', year: 'numeric' });
      const time = when.toLocaleTimeString('pt-BR', { ...zone, hour: '2-digit', minute: '2-digit' });
      updated.textContent = `${day} às ${time}`;
      updated.title = 'Horário de Brasília';
    })
    .catch(() => {});
}

// Giro pela cidade: uma parada por vez. Quando o vídeo acaba, passa para a próxima; sem JavaScript, todas aparecem em lista.
const tour = document.querySelector('.tour');
if (tour) {
  const links = [...tour.querySelectorAll('.tour-rail a')];
  const stops = [...tour.querySelectorAll('.stop')];
  const rail = tour.querySelector('.tour-rail');
  const pause = tour.querySelector('.tour-pause');
  let current = 0;
  let visible = false;
  let paused = motion.matches;
  let timer;

  function run() {
    clearTimeout(timer);
    stops.forEach((stop, index) => {
      const video = stop.querySelector('video');
      if (!video) return;
      if (index === current && visible && !paused) video.play().catch(() => {});
      else video.pause();
    });
    if (visible && !paused && !stops[current].querySelector('video')) timer = setTimeout(() => show(current + 1), 7000);
    tour.classList.toggle('running', visible && !paused);
  }
  function show(index) {
    current = (index + stops.length) % stops.length;
    stops.forEach((stop, i) => { stop.hidden = i !== current; });
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    const link = links[current];
    rail.scrollTo({ left: link.offsetLeft - (rail.clientWidth - link.offsetWidth) / 2, behavior: motion.matches ? 'auto' : 'smooth' });
    const video = stops[current].querySelector('video');
    if (video) video.currentTime = 0;
    run();
  }
  function label() {
    pause.textContent = paused ? 'Continuar o giro' : 'Pausar o giro';
    pause.setAttribute('aria-pressed', String(paused));
  }
  function indexOf(hash) { return stops.findIndex((stop) => '#' + stop.id === hash); }

  tour.classList.add('ready');
  for (const video of tour.querySelectorAll('video')) {
    video.controls = false;
    video.addEventListener('ended', () => show(current + 1));
  }
  pause.hidden = false;
  pause.addEventListener('click', () => { paused = !paused; label(); run(); });
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    const index = link ? indexOf(link.hash) : -1;
    if (index < 0) return;
    event.preventDefault();
    show(index);
    if (!rail.contains(link)) document.querySelector('#giro').scrollIntoView();
  });
  addEventListener('hashchange', () => {
    const index = indexOf(location.hash);
    if (index < 0) return;
    show(index);
    document.querySelector('#giro').scrollIntoView();
  });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }, { threshold: .35 })
    .observe(tour.querySelector('.tour-stage'));
  label();
  show(Math.max(0, indexOf(location.hash)));
  if (indexOf(location.hash) >= 0) document.querySelector('#giro').scrollIntoView();
}

// Depois que a página rola, o logo ganha fundo para não se misturar com o que passa embaixo.
const markScroll = () => document.documentElement.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', markScroll, { passive: true });
markScroll();

// Vídeos de fundo: só tocam na tela e respeitam quem prefere menos movimento.
for (const video of document.querySelectorAll('[data-ambient]')) {
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !motion.matches) video.play().catch(() => {});
    else video.pause();
  }, { threshold: .2 }).observe(video);
}
