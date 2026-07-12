const ITEMS = [
    { icon: "🦟", fact: "Transmite dengue, zika e chikungunya" },
    { icon: "💧", fact: "Recurso natural que precisa ser economizado" },
    { icon: "♻️", fact: "Coleta seletiva separa o lixo reciclável" },
    { icon: "☀️", fact: "Fonte de energia limpa e renovável" },
    { icon: "🧼", fact: "Lavar as mãos previne diversas doenças" },
    { icon: "🌳", fact: "Reflorestamento ajuda a equilibrar o clima" },
    { icon: "🚰", fact: "Saneamento básico trata esgoto e água" },
    { icon: "💉", fact: "Vacinação previne grandes epidemias" },
    { icon: "🐝", fact: "Polinizadores são essenciais para os alimentos" },
    { icon: "🌡️", fact: "Mudanças climáticas alteram a temperatura global" },
];

let totalPairs = 0, cols = 4, diffLabel = "", diffMultiplier = 1;
let deck = [], flipped = [], matchedCount = 0, moves = 0, lockBoard = false;
let timerInterval = null, secondsElapsed = 0;

const screens = { start: document.getElementById('screen-start'), game: document.getElementById('screen-game'), end: document.getElementById('screen-end') };
function showScreen(name) { Object.values(screens).forEach(s => s.classList.remove('active')); screens[name].classList.add('active'); }

document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.style.outline = 'none');
        btn.style.outline = '3px solid #E0567A';
        totalPairs = parseInt(btn.dataset.pairs);
        cols = parseInt(btn.dataset.cols);
        diffLabel = btn.dataset.label;
        diffMultiplier = diffLabel === 'Fácil' ? 1 : (diffLabel === 'Médio' ? 1.3 : 1.6);
        const sBtn = document.getElementById('btnStart');
        sBtn.disabled = false;
        sBtn.textContent = 'Iniciar EcoMemória';
    });
});

document.getElementById('btnStart').addEventListener('click', startGame);
document.getElementById('btnRestart').addEventListener('click', startGame);
document.getElementById('btnChangeDiff').addEventListener('click', () => { clearInterval(timerInterval); showScreen('start'); });
document.getElementById('btnPlayAgain').addEventListener('click', () => showScreen('start'));
document.getElementById('btnSaveScore').addEventListener('click', saveScore);

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
    return a;
}

function startGame() {
    clearInterval(timerInterval);
    const chosen = shuffle(ITEMS).slice(0, totalPairs);
    let cards = [];
    chosen.forEach((item, idx) => {
        cards.push({ pairId: idx, type: 'icon', content: item.icon });
        cards.push({ pairId: idx, type: 'fact', content: item.fact });
    });
    deck = shuffle(cards);
    flipped = []; matchedCount = 0; moves = 0; lockBoard = false; secondsElapsed = 0;
    document.getElementById('movesVal').textContent = '0';
    document.getElementById('pairsVal').textContent = '0';
    document.getElementById('pairsTotal').textContent = totalPairs;
    document.getElementById('timeVal').textContent = '00:00';
    document.getElementById('factBanner').textContent = '';
    renderBoard();
    showScreen('game');
    timerInterval = setInterval(() => {
        secondsElapsed++;
        const m = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
        const s = String(secondsElapsed % 60).padStart(2, '0');
        document.getElementById('timeVal').textContent = `${m}:${s}`;
    }, 1000);
}

function renderBoard() {
    const board = document.getElementById('board');
    board.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    board.innerHTML = '';
    deck.forEach((card, i) => {
        const el = document.createElement('div');
        el.className = 'mem-card';
        el.dataset.index = i;
        el.innerHTML = `
        <div class="mem-card-inner">
          <div class="face face-back">🔮</div>
          <div class="face face-front ${card.type === 'icon' ? 'icon' : ''}">${card.content}</div>
        </div>`;
        el.addEventListener('click', () => onCardClick(i));
        board.appendChild(el);
    });
}

function onCardClick(i) {
    if (lockBoard) return;
    const el = document.querySelector(`.mem-card[data-index="${i}"]`);
    if (el.classList.contains('flipped') || el.classList.contains('matched')) return;
    el.classList.add('flipped');
    flipped.push(i);
    if (flipped.length === 2) {
        moves++;
        document.getElementById('movesVal').textContent = moves;
        lockBoard = true;
        const [a, b] = flipped;
        const cardA = deck[a], cardB = deck[b];
        if (cardA.pairId === cardB.pairId && cardA.type !== cardB.type) {
            setTimeout(() => {
                document.querySelector(`.mem-card[data-index="${a}"]`).classList.add('matched');
                document.querySelector(`.mem-card[data-index="${b}"]`).classList.add('matched');
                matchedCount++;
                document.getElementById('pairsVal').textContent = matchedCount;
                document.getElementById('factBanner').textContent = '✅ ' + cardB.content;
                flipped = []; lockBoard = false;
                if (matchedCount === totalPairs) { setTimeout(endGame, 600); }
            }, 350);
        } else {
            const elA = document.querySelector(`.mem-card[data-index="${a}"]`);
            const elB = document.querySelector(`.mem-card[data-index="${b}"]`);
            elA.classList.add('wrongflash'); elB.classList.add('wrongflash');
            setTimeout(() => {
                elA.classList.remove('flipped', 'wrongflash');
                elB.classList.remove('flipped', 'wrongflash');
                flipped = []; lockBoard = false;
            }, 900);
        }
    }
}

function endGame() {
    clearInterval(timerInterval);
    const optimalMoves = totalPairs;
    const extraMoves = Math.max(0, moves - optimalMoves);
    let stars = 3;
    if (extraMoves > totalPairs * 0.6) stars = 2;
    if (extraMoves > totalPairs * 1.4) stars = 1;
    const score = Math.max(50, Math.round((1000 - extraMoves * 30 - secondsElapsed * 2) * diffMultiplier));
    document.getElementById('resultSub').textContent = `Dificuldade ${diffLabel} · ${totalPairs} pares encontrados`;
    document.getElementById('starsBox').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalMoves').textContent = moves;
    document.getElementById('finalTime').textContent = secondsElapsed + 's';
    window._lastScore = score;
    document.getElementById('playerName').value = '';
    document.getElementById('nameRow').style.display = 'flex';
    loadLeaderboard();
    showScreen('end');
}

async function loadLeaderboard(highlightName) {
    const box = document.getElementById('leaderboardBox');
    box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:13px;">Carregando ranking...</p>';
    try {
        const res = await window.storage.get('bionova_ecomemoria_ranking', true);
        let list = res ? JSON.parse(res.value) : [];
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 10);
        if (list.length === 0) { box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:13px;">Seja o primeiro a entrar no ranking!</p>'; return; }
        box.innerHTML = list.map((entry, i) => `
        <div class="lb-row ${entry.name === highlightName ? 'me' : ''}">
          <div class="lb-rank">#${i + 1}</div>
          <div class="lb-name">${escapeHtml(entry.name)}</div>
          <div class="lb-score">${entry.score} pts</div>
        </div>`).join('');
    } catch (e) {
        box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:13px;">Ranking indisponível agora.</p>';
    }
}

async function saveScore() {
    const nameInput = document.getElementById('playerName');
    const name = nameInput.value.trim();
    if (!name) { nameInput.focus(); return; }
    try {
        const res = await window.storage.get('bionova_ecomemoria_ranking', true).catch(() => null);
        let list = res ? JSON.parse(res.value) : [];
        list.push({ name, score: window._lastScore, date: new Date().toISOString() });
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 30);
        await window.storage.set('bionova_ecomemoria_ranking', JSON.stringify(list), true);
        document.getElementById('nameRow').style.display = 'none';
        loadLeaderboard(name);
    } catch (e) { console.error('Erro ao salvar pontuação', e); }
}

function escapeHtml(str) { const d = document.createElement('div'); d.textContent = str; return d.innerHTML; }