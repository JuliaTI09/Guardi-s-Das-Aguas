const body = document.body;
const water = document.getElementById('water');
const fillButton = document.getElementById('fillButton');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const levelDisplay = document.getElementById('level');
const victoryScreen = document.getElementById('victoryScreen');
const gameOver = document.getElementById('gameOver');
const finalRank = document.getElementById('finalRank');

// Declarando a imagem da planta corretamente
const plantImage = document.getElementById('plantImage');

let score = 0;
let level = 1;
let waterLevel = 0;
let time = 10;
let timer;
let difficulty = 'facil';

/* ========================= */
/* INICIAR JOGO */
/* ========================= */
function startGame(mode) {
    difficulty = mode;
    document.getElementById('menu').classList.add('hidden');
    document.getElementById('game').classList.remove('hidden');
    setDifficultyTime();
    startTimer();
}

/* ========================= */
/* CRESCIMENTO DA PLANTA (IMAGENS SVG) */
/* ========================= */
function atualizarCrescimentoPlanta() {
    if (waterLevel === 0) {
        plantImage.src = 'baude-img/planta-seca.svg'; 
    } else if (waterLevel > 0 && waterLevel < 40) {
        plantImage.src = 'baude-img/planta-broto.svg'; 
    } else if (waterLevel >= 40 && waterLevel < 80) {
        plantImage.src = 'baude-img/planta-jovem.svg'; 
    } else if (waterLevel >= 80 && waterLevel < 100) {
        plantImage.src = 'baude-img/planta-adulta.svg'; 
    }
}

/* ========================= */
/* BOTÃO */
/* ========================= */
fillButton.addEventListener('click', () => {
    let clickPower = 0;

    if (difficulty === 'facil') clickPower = 8 - (level * 0.2);
    if (difficulty === 'medio') clickPower = 5 - (level * 0.15);
    if (difficulty === 'dificil') clickPower = 3 - (level * 0.1);

    if (clickPower < 1) clickPower = 1;

    waterLevel += clickPower;
    score += 5;

    if (waterLevel > 100) {
        waterLevel = 100;
    }

    water.style.height = waterLevel + '%';
    scoreDisplay.textContent = score;

    atualizarCrescimentoPlanta();

    if (waterLevel >= 100) {
        winGame();
    }
});

/* ========================= */
/* TIMER */
/* ========================= */
function startTimer() {
    clearInterval(timer);
    timeDisplay.textContent = time;

    timer = setInterval(() => {
        time--;
        timeDisplay.textContent = time;

        if (time <= 0) {
            loseGame();
        }
    }, 1000);
}

/* ========================= */
/* DIFICULDADE */
/* ========================= */
function setDifficultyTime() {
    if (difficulty === 'facil') {
        time = Math.max(8, 18 - level);
    }
    if (difficulty === 'medio') {
        time = Math.max(5, 13 - level);
    }
    if (difficulty === 'dificil') {
        time = Math.max(3, 9 - level);
    }
}

/* ========================= */
/* RANKS */
/* ========================= */
function getRank() {
    if (level <= 1) return '🥤 Pinguinho Perdido';
    if (level <= 2) return '🚿 Fechador de Torneiras';
    if (level <= 3) return '💧 Escudeiro do Balde';
    if (level <= 4) return '🌊 Aprendiz das Águas';
    if (level <= 5) return '🪣 Mestre do Balde';
    if (level <= 6) return '🐟 Guardião do Rio';
    if (level <= 7) return '🌧️ Invocador da Chuva';
    if (level <= 8) return '🚰 Protetor das Famílias';
    if (level <= 9) return '💦 Senhor das Represas';
    if (level <= 10) return '🌎 Herói da Seca';
    if (level <= 11) return '⚡ Hidromante Supremo';
    if (level <= 12) return '🌊 Rei das Águas';
    if (level <= 13) return '🌍 Salvador do Sertão';
    if (level <= 14) return '☁️ Mestre das Tempestades';
    if (level <= 15) return '💎 Titã da Água';
    if (level <= 16) return '🌌 Entidade Hidráulica';
    if (level <= 17) return '🔱 Deus das Correntes';
    if (level <= 18) return '🌊 Imperador Oceânico';
    if (level <= 19) return '☔ Senhor das Monções';
    return '👑 HIDRODEUS ETERNO';
}

/* ========================= */
/* VITÓRIA E FIM DE JOGO */
/* ========================= */
function winGame() {
    clearInterval(timer);
    
    plantImage.src = 'baude-img/planta-frutos.svg';

    const victoryTitle = document.querySelector('#victoryScreen h2');
    const victoryText = document.querySelector('#victoryScreen p');
    const victoryBtn = document.querySelector('#victoryScreen button');
    const rankTitleElement = document.getElementById('rankTitle');

    if (level >= 20) {
        victoryTitle.textContent = '👑 VOCÊ ZEROU O JOGO!';
        victoryText.textContent = 'Você transformou o deserto em um oásis verde!';
        rankTitleElement.innerHTML = `🏆 RANK FINAL:<br>${getRank()}`;
        
        victoryBtn.textContent = 'Voltar ao Menu';
        victoryBtn.setAttribute('onclick', 'backMenu()');
    } else {
        victoryTitle.textContent = '🎉 A NATUREZA AGRADECE!';
        victoryText.textContent = 'A água chegou a tempo!';
        rankTitleElement.innerHTML = `🏆 RANK ATUAL:<br>${getRank()}`;
        
        victoryBtn.textContent = 'Próximo Nível';
        victoryBtn.setAttribute('onclick', 'nextLevel()');
    }

    // Esconde a área de jogo para não bugar a tela
    document.getElementById('game').classList.add('hidden');
    victoryScreen.classList.remove('hidden');
}

/* ========================= */
/* DERROTA */
/* ========================= */
function loseGame() {
    clearInterval(timer);
    
    plantImage.src = 'baude-img/planta-seca.svg';

    finalRank.innerHTML = `
    🏆 SUA CLASSIFICAÇÃO:<br><br>
    ${getRank()}
    `;

    document.getElementById('game').classList.add('hidden');
    gameOver.classList.remove('hidden');
}

/* ========================= */
/* PRÓXIMO NÍVEL */
/* ========================= */
function nextLevel() {
    level++;
    levelDisplay.textContent = level;
    waterLevel = 0;
    water.style.height = '0%';
    
    victoryScreen.classList.add('hidden');
    
    // Mostra o jogo de novo e volta a planta para a estaca zero
    document.getElementById('game').classList.remove('hidden');
    plantImage.src = 'baude-img/planta-seca.svg';
    
    setDifficultyTime();
    startTimer();
}

/* ========================= */
/* RESET E VOLTAR */
/* ========================= */
function restartGame() {
    location.reload();
}

function backMenu() {
    location.reload();
}