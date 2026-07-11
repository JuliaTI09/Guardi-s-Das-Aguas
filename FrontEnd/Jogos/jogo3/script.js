const BUILDINGS = [
    { id: 'tree', icon: '🌳', name: 'Árvore', cost: 20, sust: 4, saude: 0, san: 0, income: 0, desc: 'Melhora a qualidade do ar.' },
    { id: 'garden', icon: '🌽', name: 'Horta Comunitária', cost: 40, sust: 3, saude: 5, san: 0, income: 1, desc: 'Alimentos saudáveis + renda.' },
    { id: 'recycle', icon: '♻️', name: 'Ponto de Reciclagem', cost: 50, sust: 6, saude: 0, san: 4, income: 1, desc: 'Reduz lixo, gera renda.' },
    { id: 'solar', icon: '☀️', name: 'Painel Solar', cost: 60, sust: 7, saude: 0, san: 0, income: 2, desc: 'Energia limpa + renda extra.' },
    { id: 'health', icon: '🏥', name: 'Posto de Saúde', cost: 80, sust: 0, saude: 9, san: 2, income: 0, desc: 'Reduz impacto de surtos.' },
    { id: 'water', icon: '🚰', name: 'Estação de Tratamento', cost: 90, sust: 2, saude: 2, san: 9, income: 0, desc: 'Reduz impacto de enchentes.' },
];
const GRID_SIZE = 20;
const TOTAL_TURNS = 10;

let grid = [], coins = 150, turn = 1, selectedTile = null;
let meters = { saude: 50, san: 50, sust: 50 };
let buildingsPlaced = 0;

const screens = { start: document.getElementById('screen-start'), game: document.getElementById('screen-game'), end: document.getElementById('screen-end') };
function showScreen(name) { Object.values(screens).forEach(s => s.classList.remove('active')); screens[name].classList.add('active'); }

document.getElementById('btnStart').addEventListener('click', startGame);
document.getElementById('btnAdvance').addEventListener('click', advanceTurn);
document.getElementById('btnPlayAgain').addEventListener('click', () => showScreen('start'));
document.getElementById('btnSaveScore').addEventListener('click', saveScore);

function startGame() {
    grid = new Array(GRID_SIZE).fill(null);
    coins = 150; turn = 1; selectedTile = null; buildingsPlaced = 0;
    meters = { saude: 50, san: 50, sust: 50 };
    document.getElementById('eventBanner').textContent = 'Bem-vindo, prefeito! Selecione um lote vazio para começar a construir.';
    renderAll();
    showScreen('game');
}

function buildingCounts() {
    const counts = {};
    BUILDINGS.forEach(b => counts[b.id] = 0);
    grid.forEach(g => { if (g) counts[g]++; });
    return counts;
}

function currentIncome() {
    const counts = buildingCounts();
    let income = 15;
    BUILDINGS.forEach(b => { income += (counts[b.id] || 0) * b.income; });
    return income;
}

function renderAll() {
    document.getElementById('turnVal').textContent = turn;
    document.getElementById('coinsVal').textContent = coins;
    document.getElementById('incomeVal').textContent = currentIncome();
    document.getElementById('saudeNum').textContent = meters.saude;
    document.getElementById('sanNum').textContent = meters.san;
    document.getElementById('sustNum').textContent = meters.sust;
    document.getElementById('saudeBar').style.width = meters.saude + '%';
    document.getElementById('sanBar').style.width = meters.san + '%';
    document.getElementById('sustBar').style.width = meters.sust + '%';
    renderGrid();
    renderBuildPanel();
}

function renderGrid() {
    const gridEl = document.getElementById('cityGrid');
    gridEl.innerHTML = '';
    grid.forEach((bId, i) => {
        const tile = document.createElement('div');
        tile.className = 'tile' + (bId ? ' occupied' : '') + (selectedTile === i ? ' selected' : '');
        if (bId) {
            const b = BUILDINGS.find(x => x.id === bId);
            tile.textContent = b.icon;
            tile.title = b.name;
        }
        tile.addEventListener('click', () => onTileClick(i));
        gridEl.appendChild(tile);
    });
}

function onTileClick(i) {
    if (grid[i]) { return; }
    selectedTile = (selectedTile === i) ? null : i;
    renderGrid();
    renderBuildPanel();
}

function renderBuildPanel() {
    const panel = document.getElementById('buildPanel');
    if (selectedTile === null) {
        panel.innerHTML = '<h3>SELECIONE UM LOTE NO MAPA</h3><div class="empty-hint">Clique em um quadrado vazio do mapa para ver as opções de construção.</div>';
        return;
    }
    let html = `<h3>CONSTRUIR NO LOTE ${selectedTile + 1}</h3>`;
    BUILDINGS.forEach(b => {
        const affordable = coins >= b.cost;
        html += `<div class="build-item ${affordable ? '' : 'disabled'}" data-id="${b.id}">
        <div class="ic">${b.icon}</div>
        <div class="info"><b>${b.name}</b>${b.desc}</div>
        <div class="cost">${b.cost} 💰</div>
      </div>`;
    });
    panel.innerHTML = html;
    panel.querySelectorAll('.build-item').forEach(el => {
        el.addEventListener('click', () => {
            if (el.classList.contains('disabled')) return;
            placeBuilding(el.dataset.id);
        });
    });
}

function placeBuilding(id) {
    const b = BUILDINGS.find(x => x.id === id);
    if (coins < b.cost || selectedTile === null) return;
    coins -= b.cost;
    grid[selectedTile] = id;
    meters.saude = Math.min(100, meters.saude + b.saude);
    meters.san = Math.min(100, meters.san + b.san);
    meters.sust = Math.min(100, meters.sust + b.sust);
    buildingsPlaced++;
    selectedTile = null;
    document.getElementById('eventBanner').textContent = `${b.icon} ${b.name} construído! Continue planejando ou avance o turno.`;
    renderAll();
}

function advanceTurn() {
    const counts = buildingCounts();
    coins += currentIncome();

    const roll = Math.random();
    let msg = '';
    if (roll < 0.28) {
        msg = '😌 Semana tranquila na cidade. Nenhum evento relevante.';
    } else if (roll < 0.45) {
        const gain = 6;
        const keys = ['saude', 'san', 'sust'];
        const k = keys[Math.floor(Math.random() * 3)];
        meters[k] = Math.min(100, meters[k] + gain);
        msg = `🌟 Campanha de conscientização aumentou ${labelOf(k)} em +${gain}.`;
    } else if (roll < 0.65) {
        const dmg = Math.max(2, 14 - counts.solar * 4 - counts.tree * 2);
        meters.sust = Math.max(0, meters.sust - dmg);
        msg = `🔥 Onda de calor reduziu Sustentabilidade em -${dmg}.` + (counts.solar > 0 ? ' (Painéis solares amenizaram o impacto!)' : '');
    } else if (roll < 0.85) {
        const dmg = Math.max(2, 14 - counts.health * 4 - counts.garden * 2);
        meters.saude = Math.max(0, meters.saude - dmg);
        msg = `🦟 Surto de dengue reduziu Saúde em -${dmg}.` + (counts.health > 0 ? ' (Postos de saúde amenizaram o impacto!)' : '');
    } else {
        const dmg = Math.max(2, 14 - counts.water * 4 - counts.recycle * 2);
        meters.san = Math.max(0, meters.san - dmg);
        msg = `🌧️ Enchente reduziu Saneamento em -${dmg}.` + (counts.water > 0 ? ' (Estações de tratamento amenizaram o impacto!)' : '');
    }
    document.getElementById('eventBanner').textContent = msg;

    turn++;
    if (turn > TOTAL_TURNS) {
        setTimeout(endGame, 500);
        return;
    }
    renderAll();
}

function labelOf(k) { return k === 'saude' ? 'Saúde' : (k === 'san' ? 'Saneamento' : 'Sustentabilidade'); }

function endGame() {
    const avg = Math.round((meters.saude + meters.san + meters.sust) / 3);
    const score = Math.max(0, Math.round(avg * 8 + coins / 10 + buildingsPlaced * 5));
    let icon = '🏆', title = 'Sua cidade está pronta!', sub = '';
    if (avg >= 85) { sub = 'Cidade Modelo! Um exemplo de equilíbrio entre saúde, saneamento e sustentabilidade.'; }
    else if (avg >= 70) { sub = 'Excelente gestão! Sua cidade está bem equilibrada.'; }
    else if (avg >= 55) { sub = 'Boa gestão, mas alguns indicadores ainda precisam de atenção.'; }
    else if (avg >= 40) { sub = 'Sua cidade sobreviveu, mas há muito o que melhorar.'; icon = '🏗️'; }
    else { sub = 'Sua cidade enfrentou sérias dificuldades. Tente investir melhor da próxima vez.'; icon = '⚠️'; }
    document.getElementById('resultIcon').textContent = icon;
    document.getElementById('resultTitle').textContent = title;
    document.getElementById('resultSub').textContent = sub;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalAvg').textContent = avg;
    document.getElementById('finalBuildings').textContent = buildingsPlaced;
    window._lastScore = score;
    document.getElementById('playerName').value = '';
    document.getElementById('nameRow').style.display = 'flex';
    loadLeaderboard();
    showScreen('end');
}

async function loadLeaderboard(highlightName) {
    const box = document.getElementById('leaderboardBox');
    box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:14px;">Carregando ranking...</p>';
    try {
        const res = await window.storage.get('bionova_cidade_ranking', true);
        let list = res ? JSON.parse(res.value) : [];
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 10);
        if (list.length === 0) { box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:14px;">Seja o primeiro a entrar no ranking!</p>'; return; }
        box.innerHTML = list.map((entry, i) => `
        <div class="lb-row ${entry.name === highlightName ? 'me' : ''}">
          <div class="lb-rank">#${i + 1}</div>
          <div class="lb-name">${escapeHtml(entry.name)}</div>
          <div class="lb-score">${entry.score} pts</div>
        </div>`).join('');
    } catch (e) {
        box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:14px;">Ranking indisponível agora.</p>';
    }
}

async function saveScore() {
    const nameInput = document.getElementById('playerName');
    const name = nameInput.value.trim();
    if (!name) { nameInput.focus(); return; }
    try {
        const res = await window.storage.get('bionova_cidade_ranking', true).catch(() => null);
        let list = res ? JSON.parse(res.value) : [];
        list.push({ name, score: window._lastScore, date: new Date().toISOString() });
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 30);
        await window.storage.set('bionova_cidade_ranking', JSON.stringify(list), true);
        document.getElementById('nameRow').style.display = 'none';
        loadLeaderboard(name);
    } catch (e) { console.error('Erro ao salvar pontuação', e); }
}

function escapeHtml(str) { const d = document.createElement('div'); d.textContent = str; return d.innerHTML; }