const levelUpBanner = document.getElementById('levelUpBanner');
const levelBannerText = document.getElementById('levelBannerText');
const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const levelDisplay = document.getElementById('level');
const gameOver = document.getElementById('gameOver');
const victory = document.getElementById('victory');
const trophiesContainer = document.getElementById('trophies');
const opsBanner = document.getElementById('opsBanner');
const inventoryContainer = document.getElementById('inventory');

// Arrays de itens (ATUALIZADOS)

// LIXOS (O que DEVE ser coletado: Recicláveis, eletrônicos e poluição)
const lixos = [
  '🥫', // Lata
  '🥤', // Copo de plástico
  '📄', // Papel
  '📦', // Papelão
  '💿', // CD/DVD (Lixo eletrônico)
  '📱', // Celular velho
  '🛞', // Pneu
  '🔋', // Pilha/Bateria
  '🛍️'  // Sacola plástica
]; 

// PROIBIDOS (O que NÃO DEVE ser tocado: Animais, plantas e orgânicos)
const proibidos = [
  '🍌', // Casca de banana (Orgânico)
  '🍎', // Resto de maçã (Orgânico)
  '🐢', // Tartaruga (Fauna)
  '🦆', // Pato (Fauna)
  '🐸', // Sapo (Fauna)
  '🍄', // Cogumelo (Flora/Fungi)
  '🌸', // Flor (Flora)
  '🐞'  // Joaninha (Fauna)
];
// Variáveis de controle de inventário
let inventarioColetado = {};
const listaTrofeus = ['🌱', '🌳', '🦋', '🌍', '🌟', '👑']; // Variedade de prêmios

let score = 0;
let lives = 3;
let level = 1;
let gameInterval;
let configDificuldade = {};
let trofeusGanhos = 0;
let tapTimeouts = []; // Array para limpar itens pendentes se o jogo acabar
let jogoRodando = false;

// Configurações lógicas para cada modo
const modos = {
  facil: { vidas: 5, tempoBase: 3000, reducaoNivel: 50, metaVitoria: 300, pontosPorClique: 10 },
  medio: { vidas: 3, tempoBase: 2000, reducaoNivel: 80, metaVitoria: 500, pontosPorClique: 10 },
  dificil: { vidas: 1, tempoBase: 1200, reducaoNivel: 120, metaVitoria: 800, pontosPorClique: 15 } // Risco maior, recompensa um pouco melhor
};

function startGame(dificuldade) {
  configDificuldade = modos[dificuldade];
  lives = configDificuldade.vidas;
  score = 0;
  level = 1;
  trofeusGanhos = 0;
  
  // Atualiza a interface
  livesDisplay.textContent = lives;
  scoreDisplay.textContent = score;
  levelDisplay.textContent = level;
  trophiesContainer.innerHTML = '';
  
  jogoRodando = true; // Libera o jogo

  document.getElementById('menu').classList.add('hidden');
  document.getElementById('game').classList.remove('hidden');

  inventarioColetado = {};
  atualizarInventarioDOM();

  startSpawning();
}

function startSpawning() {
  const spawnRate = Math.max(400, 1000 - (level * 50)); // Impede que o spawn seja absurdamente rápido
  
  gameInterval = setInterval(() => {
    createItem(); // CORREÇÃO AQUI: Agora chama createItem ao invés de createTap
  }, spawnRate);
}

function createItem() {
  const itemEl = document.createElement('div');
  itemEl.classList.add('tap'); // Mantém a classe 'tap' para aproveitar o CSS que você já tinha

  // Decide se é um item bom (75% de chance) ou proibido (25% de chance)
  const isProibido = Math.random() < 0.25;
  let tipoItem;

  if (isProibido) {
    tipoItem = proibidos[Math.floor(Math.random() * proibidos.length)];
  } else {
    tipoItem = lixos[Math.floor(Math.random() * lixos.length)];
  }

  itemEl.innerHTML = tipoItem;

  const maxX = window.innerWidth - 120;
  const maxY = window.innerHeight - 250; 
  itemEl.style.left = Math.max(10, Math.random() * maxX) + 'px';
  itemEl.style.top = Math.max(10, Math.random() * maxY) + 'px';

  gameArea.appendChild(itemEl);

  const tempoSumir = Math.max(500, configDificuldade.tempoBase - (level * configDificuldade.reducaoNivel));

  // Lógica do Timeout (Quando some sozinho)
  const timeoutId = setTimeout(() => {
    if (itemEl.parentNode) {
      itemEl.remove();
      // Se for lixo e sumiu, perde vida. Se for proibido, nada acontece.
      if (!isProibido) {
        perderVida();
      }
    }
  }, tempoSumir);
  
  tapTimeouts.push(timeoutId);

  // Lógica do Clique
  itemEl.addEventListener('click', () => {
    if (itemEl.parentNode && jogoRodando) {
      itemEl.remove();

      if (isProibido) {
        // Clicou no proibido: Erro!
        mostrarErroOps();
        perderVida();
      } else {
        // Clicou no lixo: Sucesso!
        score += configDificuldade.pontosPorClique;
        scoreDisplay.textContent = score;
        
        // Adiciona ao inventário
        if (!inventarioColetado[tipoItem]) inventarioColetado[tipoItem] = 0;
        inventarioColetado[tipoItem]++;
        atualizarInventarioDOM();

        checarProgresso();
      }
    }
  });
}

// Funções Auxiliares:

function atualizarInventarioDOM() {
  inventoryContainer.innerHTML = '';
  for (let tipo in inventarioColetado) {
    const div = document.createElement('div');
    div.classList.add('inventory-item');
    div.innerHTML = `${tipo} <span>${inventarioColetado[tipo]}</span>`;
    inventoryContainer.appendChild(div);
  }
}

function mostrarErroOps() {
  opsBanner.classList.remove('hidden', 'ops-anim');
  void opsBanner.offsetWidth; // Força reflow
  opsBanner.classList.add('ops-anim');
  
  setTimeout(() => {
    opsBanner.classList.add('hidden');
    opsBanner.classList.remove('ops-anim');
  }, 1000);
}

function perderVida() {
  lives--;
  livesDisplay.textContent = lives;
  if (lives <= 0) {
    endGame(false);
  }
}

function checarProgresso() {
  if (!jogoRodando) return; // Trava inicial obrigatória para evitar bugs

  // 1. PRIORIDADE MÁXIMA: Checar Vitória primeiro de tudo
  if (score >= configDificuldade.metaVitoria) {
    jogoRodando = false; // Trava o jogo
    endGame(true);
    return; // Interrompe a função imediatamente
  }

  // 2. Checar Troféus Intermediários Dinâmicos (ÚNICA lógica de troféus)
  const qtdTrofeus = listaTrofeus.length;
  const pontosPorTrofeu = Math.floor(configDificuldade.metaVitoria / (qtdTrofeus + 1));
  
  if (score >= pontosPorTrofeu * (trofeusGanhos + 1) && trofeusGanhos < qtdTrofeus) {
    darTrofeu(listaTrofeus[trofeusGanhos]);
  }

  // 3. Checar Subida de Nível
  if (Math.floor(score / 100) + 1 > level) {
    level++;
    levelDisplay.textContent = level;
    
    // Animação do banner
    levelBannerText.textContent = level;
    levelUpBanner.classList.remove('hidden', 'level-anim'); 
    void levelUpBanner.offsetWidth; // Força reflow do navegador
    levelUpBanner.classList.add('level-anim');

    setTimeout(() => {
      levelUpBanner.classList.add('hidden');
      levelUpBanner.classList.remove('level-anim');
    }, 1500);

    clearInterval(gameInterval);
    startSpawning();
  }
}

function darTrofeu(emoji) {
  trofeusGanhos++;
  const div = document.createElement('div');
  div.classList.add('trophy');
  div.textContent = emoji;
  trophiesContainer.appendChild(div);
}

function clearAllTimeouts() {
  tapTimeouts.forEach(id => clearTimeout(id));
  tapTimeouts = [];
  gameArea.innerHTML = ''; // Limpa a tela
}

function endGame(vitoria) {
  clearInterval(gameInterval);
  clearAllTimeouts();

  if (vitoria) {
    document.getElementById('game').classList.add('hidden');
    victory.classList.remove('hidden');
  } else {
    gameOver.classList.remove('hidden');
  }
}

function restartGame() {
  location.reload();
}