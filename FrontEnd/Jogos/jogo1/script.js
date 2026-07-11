const STAGES = [
    { id: 0, name: "Captação", desc: "Água é retirada do rio ou represa." },
    { id: 1, name: "Coagulação", desc: "Produtos químicos juntam as impurezas." },
    { id: 2, name: "Floculação", desc: "Impurezas formam flocos maiores." },
    { id: 3, name: "Decantação", desc: "Flocos pesados afundam e se separam." },
    { id: 4, name: "Filtração", desc: "Água passa por areia e carvão." },
    { id: 5, name: "Desinfecção", desc: "Cloro elimina microrganismos." },
];

let chosenTime = 0, chosenLabel = "";
let timeLeft = 0, timerInterval = null;
let slots = new Array(6).fill(null); // stage id placed in each slot index, or null
let pool = []; // remaining stage ids not yet placed
let selectedCardId = null;
let errorsCount = 0;
let gameActive = false;

const screens = {
    start: document.getElementById('screen-start'),
    game: document.getElementById('screen-game'),
    end: document.getElementById('screen-end'),
};
function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
}

document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.style.outline = 'none');
        btn.style.outline = '3px solid #48C9E0';
        chosenTime = parseInt(btn.dataset.time);
        chosenLabel = btn.dataset.label;
        const startBtn = document.getElementById('btnStart');
        startBtn.disabled = false;
        startBtn.textContent = 'Iniciar AquaPura';
    });
});

document.getElementById('btnStart').addEventListener('click', startGame);
document.getElementById('btnCheck').addEventListener('click', checkSequence);
document.getElementById('btnReset').addEventListener('click', shufflePool);
document.getElementById('btnPlayAgain').addEventListener('click', () => { showScreen('start'); });
document.getElementById('btnSaveScore').addEventListener('click', saveScore);

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function startGame() {
    slots = new Array(6).fill(null);
    pool = shuffle(STAGES.map(s => s.id));
    selectedCardId = null;
    errorsCount = 0;
    timeLeft = chosenTime;
    document.getElementById('diffPill').textContent = 'Dificuldade: ' + chosenLabel;
    document.getElementById('correctCount').textContent = '0';
    document.getElementById('feedbackMsg').textContent = '';
    document.getElementById('waterTank').style.background = 'linear-gradient(180deg, #8C6A3F, #5a4527)';
    renderSlots();
    renderPool();
    showScreen('game');
    gameActive = true;
    clearInterval(timerInterval);
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame(false);
        }
    }, 1000);
}

function shufflePool() {
    if (!gameActive) return;
    // put all placed stages back, reshuffle
    slots = new Array(6).fill(null);
    pool = shuffle(STAGES.map(s => s.id));
    selectedCardId = null;
    document.getElementById('feedbackMsg').textContent = 'Etapas reembaralhadas.';
    renderSlots();
    renderPool();
}

function updateTimerDisplay() {
    document.getElementById('timerVal').textContent = String(Math.max(timeLeft, 0)).padStart(2, '0');
    const pill = document.getElementById('timerVal').closest('.pill');
    if (timeLeft <= 10) { pill.id = 'timerPill'; pill.classList.add('warn'); }
}

function renderSlots() {
    const container = document.getElementById('slotsContainer');
    container.innerHTML = '';
    for (let i = 0; i < 6; i++) {
        const div = document.createElement('div');
        div.className = 'slot' + (slots[i] !== null ? ' filled' : '');
        div.dataset.index = i;
        const stage = slots[i] !== null ? STAGES.find(s => s.id === slots[i]) : null;
        div.innerHTML = `<div class="num">${i + 1}</div>` + (stage ? `<div><b>${stage.name}</b>${stage.desc}</div>` : `<div class="slot-label">Clique aqui após selecionar uma etapa</div>`);
        div.addEventListener('click', () => onSlotClick(i));
        container.appendChild(div);
    }
}

function renderPool() {
    const container = document.getElementById('poolContainer');
    container.innerHTML = '';
    if (pool.length === 0) {
        container.innerHTML = '<p style="opacity:0.6; font-size:14px; text-align:center;">Todas as etapas foram posicionadas. Clique em Verificar!</p>';
        return;
    }
    pool.forEach(id => {
        const stage = STAGES.find(s => s.id === id);
        const div = document.createElement('div');
        div.className = 'stage-card' + (selectedCardId === id ? ' selected' : '');
        div.innerHTML = `<b>${stage.name}</b>${stage.desc}`;
        div.addEventListener('click', () => onCardClick(id));
        container.appendChild(div);
    });
}

function onCardClick(id) {
    selectedCardId = (selectedCardId === id) ? null : id;
    renderPool();
}

function onSlotClick(index) {
    if (selectedCardId === null) {
        // if slot filled and nothing selected, pick it back up
        if (slots[index] !== null) {
            pool.push(slots[index]);
            slots[index] = null;
            renderSlots();
            renderPool();
        }
        return;
    }
    // place selected card here; if slot occupied, return that stage to pool
    if (slots[index] !== null) {
        pool.push(slots[index]);
    }
    slots[index] = selectedCardId;
    pool = pool.filter(p => p !== selectedCardId);
    selectedCardId = null;
    renderSlots();
    renderPool();
}

function checkSequence() {
    if (!gameActive) return;
    if (slots.includes(null)) {
        document.getElementById('feedbackMsg').textContent = 'Preencha todas as 6 etapas antes de verificar.';
        document.getElementById('feedbackMsg').style.color = '#F0A93B';
        return;
    }
    let correct = 0;
    const slotEls = document.querySelectorAll('.slot');
    slots.forEach((id, i) => {
        slotEls[i].classList.remove('correct', 'wrong');
        if (id === STAGES[i].id) {
            slotEls[i].classList.add('correct');
            correct++;
        } else {
            slotEls[i].classList.add('wrong');
        }
    });
    document.getElementById('correctCount').textContent = correct;
    // tint water tank toward clean proportional to correctness
    const ratio = correct / 6;
    const r = Math.round(140 - 100 * ratio), g = Math.round(105 + 95 * ratio), b = Math.round(63 + 161 * ratio);
    document.getElementById('waterTank').style.background = `linear-gradient(180deg, rgb(${r},${g},${b}), rgb(${Math.max(r - 40, 20)},${Math.max(g - 30, 40)},${Math.max(b - 30, 60)}))`;

    if (correct === 6) {
        document.getElementById('feedbackMsg').style.color = '#4FBE7A';
        document.getElementById('feedbackMsg').textContent = 'Sequência perfeita! Água potável obtida.';
        clearInterval(timerInterval);
        setTimeout(() => endGame(true), 700);
    } else {
        errorsCount += (6 - correct);
        document.getElementById('feedbackMsg').style.color = '#E0556B';
        document.getElementById('feedbackMsg').textContent = `${correct} de 6 corretas. Ajuste as etapas em vermelho e tente de novo.`;
    }
}

function endGame(won) {
    gameActive = false;
    clearInterval(timerInterval);
    const correct = parseInt(document.getElementById('correctCount').textContent);
    const timeUsed = chosenTime - Math.max(timeLeft, 0);
    let score = 0;
    if (won) {
        score = Math.max(0, 1000 - timeUsed * 4 - errorsCount * 25);
    } else {
        score = Math.max(0, Math.round(correct / 6 * 400) - errorsCount * 15);
    }
    document.getElementById('resultIcon').textContent = won ? '🏆' : '⏰';
    document.getElementById('resultTitle').textContent = won ? 'Água tratada com sucesso!' : 'O tempo esgotou!';
    document.getElementById('resultSub').textContent = won ? 'Você montou a estação de tratamento corretamente.' : `Você acertou ${correct} de 6 etapas. Tente novamente!`;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalErrors').textContent = errorsCount;
    document.getElementById('finalTime').textContent = timeUsed + 's';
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
        const res = await window.storage.get('bionova_aquapura_ranking', true);
        let list = res ? JSON.parse(res.value) : [];
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 10);
        if (list.length === 0) {
            box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:13px;">Seja o primeiro a entrar no ranking!</p>';
            return;
        }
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
        const res = await window.storage.get('bionova_aquapura_ranking', true).catch(() => null);
        let list = res ? JSON.parse(res.value) : [];
        list.push({ name, score: window._lastScore, date: new Date().toISOString() });
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 30);
        await window.storage.set('bionova_aquapura_ranking', JSON.stringify(list), true);
        document.getElementById('nameRow').style.display = 'none';
        loadLeaderboard(name);
    } catch (e) {
        console.error('Erro ao salvar pontuação', e);
    }
}

function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
}