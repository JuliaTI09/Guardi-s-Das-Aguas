const CASES = [
    {
        cat: "SAÚDE", icon: "🪣", text: "Você percebe uma poça de água parada acumulada no quintal do vizinho há dias.",
        opts: [
            { label: "Avisar o vizinho e ajudar a esvaziar a poça imediatamente", type: "best", fb: "Água parada é o principal criadouro do mosquito Aedes aegypti, transmissor da dengue, zika e chikungunya. Eliminar o foco rapidamente é a melhor ação." },
            { label: "Apenas comentar com o vizinho, sem ajudar a resolver", type: "partial", fb: "Avisar já ajuda, mas sem ação direta o foco pode continuar existindo por mais alguns dias." },
            { label: "Ignorar, isso não é da minha conta", type: "harmful", fb: "Ignorar focos de água parada aumenta o risco de epidemias na vizinhança inteira, não só para quem mora na casa." }]
    },
    {
        cat: "MEIO AMBIENTE", icon: "🏭", text: "Uma fábrica próxima despeja resíduos não tratados diretamente em um rio da região.",
        opts: [
            { label: "Denunciar aos órgãos ambientais e à prefeitura responsável", type: "best", fb: "A denúncia formal aciona fiscalização e pode parar o despejo, além de gerar responsabilização legal pela poluição." },
            { label: "Comentar sobre o problema nas redes sociais", type: "partial", fb: "Dar visibilidade ajuda a pressionar, mas sem denúncia formal a fiscalização pode não ser acionada." },
            { label: "Ignorar, não é um problema que me afeta", type: "harmful", fb: "A poluição de rios afeta toda a cadeia: água potável, agricultura, pesca e saúde pública da região." }]
    },
    {
        cat: "SANEAMENTO", icon: "🌧️", text: "Antes de uma chuva forte, você nota um bueiro completamente entupido de lixo na sua rua.",
        opts: [
            { label: "Remover o lixo visível e descartá-lo corretamente", type: "best", fb: "Bueiros entupidos causam alagamentos e contaminação da água da chuva. Remover o lixo evita esse risco imediato." },
            { label: "Avisar a prefeitura e esperar a equipe chegar", type: "partial", fb: "Avisar é importante, mas em uma emergência próxima de chuva, agir imediatamente evita o alagamento." },
            { label: "Empurrar o lixo mais para dentro do bueiro", type: "harmful", fb: "Isso pode entupir ainda mais a tubulação e piorar o alagamento na sua rua e nas vizinhas." }]
    },
    {
        cat: "SAÚDE", icon: "🚰", text: "Em uma comunidade rural, crianças bebem água de um poço sem qualquer tipo de tratamento.",
        opts: [
            { label: "Orientar a fervura ou filtragem da água e buscar apoio para tratamento", type: "best", fb: "Fervura e filtragem eliminam boa parte dos microrganismos. Buscar apoio público pode trazer uma solução definitiva." },
            { label: "Apenas avisar que pode ser perigoso, sem indicar soluções", type: "partial", fb: "Alertar é um primeiro passo, mas sem soluções práticas o risco para a saúde continua o mesmo." },
            { label: "Deixar como está, pois 'sempre foi assim'", type: "harmful", fb: "Água não tratada é uma das principais causas de doenças como diarreia, cólera e hepatite A em crianças." }]
    },
    {
        cat: "MEIO AMBIENTE", icon: "🍳", text: "Você vê um vizinho despejando óleo de cozinha usado direto na pia.",
        opts: [
            { label: "Explicar o problema e indicar um ponto de coleta de óleo", type: "best", fb: "Um litro de óleo pode contaminar milhares de litros de água. Reciclar o óleo evita esse impacto e ainda gera matéria-prima reutilizável." },
            { label: "Apenas pedir para parar, sem explicar o destino correto", type: "partial", fb: "Pedir para parar ajuda, mas sem uma alternativa clara o hábito pode continuar." },
            { label: "Não dizer nada", type: "harmful", fb: "O óleo despejado na pia contamina rios, prejudica estações de tratamento e mata a vida aquática." }]
    },
    {
        cat: "SAÚDE", icon: "🤧", text: "Vários alunos de uma escola estão gripados na mesma semana.",
        opts: [
            { label: "Reforçar a higienização das mãos e a ventilação das salas", type: "best", fb: "Mãos limpas e ambientes ventilados reduzem significativamente a transmissão de vírus respiratórios." },
            { label: "Apenas avisar os pais sobre o ocorrido", type: "partial", fb: "Comunicar é importante, mas sem medidas práticas na escola o surto pode continuar se espalhando." },
            { label: "Ignorar e manter a rotina exatamente igual", type: "harmful", fb: "Sem nenhuma medida de prevenção, o surto pode se espalhar rapidamente entre alunos e professores." }]
    },
    {
        cat: "MEIO AMBIENTE", icon: "🌳", text: "Você descobre que uma área de mata nativa está sendo desmatada para uma construção irregular.",
        opts: [
            { label: "Denunciar ao órgão ambiental competente", type: "best", fb: "Órgãos ambientais podem embargar a obra e responsabilizar os envolvidos, protegendo a área de novos danos." },
            { label: "Comentar com vizinhos, sem denunciar formalmente", type: "partial", fb: "Conversar gera consciência, mas sem denúncia formal o desmatamento pode continuar sem consequências." },
            { label: "Aproveitar a madeira derrubada para uso próprio", type: "harmful", fb: "Isso incentiva e se beneficia diretamente de uma ação ilegal que destrói o ecossistema local." }]
    },
    {
        cat: "SANEAMENTO", icon: "🗑️", text: "Em um bairro sem coleta regular, o lixo está se acumulando nas ruas há semanas.",
        opts: [
            { label: "Organizar um mutirão e cobrar a prefeitura por coleta regular", type: "best", fb: "Ação coletiva tem mais força para resolver o problema na raiz e garantir que a coleta volte a ser regular." },
            { label: "Reclamar individualmente apenas uma vez", type: "partial", fb: "Uma reclamação isolada raramente é suficiente para mudar um problema estrutural de coleta de lixo." },
            { label: "Queimar o lixo acumulado a céu aberto", type: "harmful", fb: "Queimar lixo libera gases tóxicos no ar e pode causar graves problemas respiratórios na vizinhança." }]
    },
    {
        cat: "SANEAMENTO", icon: "💧", text: "Esgoto a céu aberto corre em uma vala próxima a diversas casas no bairro.",
        opts: [
            { label: "Reportar a situação ao serviço de saneamento da cidade", type: "best", fb: "O órgão responsável pode investigar a causa e planejar obras de saneamento básico para a região." },
            { label: "Cobrir a vala com terra, sem resolver a causa", type: "partial", fb: "Isso esconde o problema temporariamente, mas o esgoto continua contaminando o solo e a água subterrânea." },
            { label: "Ignorar, pois 'é assim desde sempre'", type: "harmful", fb: "Esgoto a céu aberto é uma das maiores causas de doenças infecciosas em áreas urbanas." }]
    },
    {
        cat: "SAÚDE", icon: "💉", text: "Uma campanha de vacinação chega ao bairro, mas muitas pessoas estão inseguras sobre participar.",
        opts: [
            { label: "Buscar informações oficiais e se vacinar, incentivando outros", type: "best", fb: "Informação de fontes confiáveis combate a desinformação e a vacinação em massa protege toda a comunidade." },
            { label: "Esperar para ver o que acontece com quem se vacinou primeiro", type: "partial", fb: "Esperar atrasa a proteção individual e coletiva, reduzindo a eficácia da campanha." },
            { label: "Espalhar boatos não confirmados sobre a vacina", type: "harmful", fb: "Desinformação reduz a adesão à vacinação e pode causar o retorno de doenças já controladas." }]
    },
];

let order = [], currentIndex = 0, score = 0, lives = 3, locked = false;
const screens = { start: document.getElementById('screen-start'), game: document.getElementById('screen-game'), end: document.getElementById('screen-end') };
function showScreen(name) { Object.values(screens).forEach(s => s.classList.remove('active')); screens[name].classList.add('active'); }

document.getElementById('btnStart').addEventListener('click', startGame);
document.getElementById('btnNext').addEventListener('click', nextCase);
document.getElementById('btnPlayAgain').addEventListener('click', () => showScreen('start'));
document.getElementById('btnSaveScore').addEventListener('click', saveScore);

function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

function startGame() {
    order = shuffle(CASES.map((_, i) => i));
    currentIndex = 0; score = 0; lives = 3; locked = false;
    document.getElementById('scoreVal').textContent = '0';
    updateHearts();
    renderCase();
    showScreen('game');
}

function updateHearts() {
    document.getElementById('heartsVal').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
}

function renderCase() {
    locked = false;
    const c = CASES[order[currentIndex]];
    document.getElementById('caseVal').textContent = currentIndex + 1;
    document.getElementById('caseEyebrow').textContent = `CASO #${String(currentIndex + 1).padStart(2, '0')} — ${c.cat}`;
    document.getElementById('caseIcon').textContent = c.icon;
    document.getElementById('caseText').textContent = c.text;
    const shuffledOpts = shuffle(c.opts);
    const box = document.getElementById('optionsBox');
    box.innerHTML = '';
    shuffledOpts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.textContent = opt.label;
        btn.addEventListener('click', () => chooseOption(opt, btn));
        box.appendChild(btn);
    });
    document.getElementById('feedbackBox').className = 'feedback-box';
    document.getElementById('nextBtnWrap').style.display = 'none';
}

function chooseOption(opt, btnEl) {
    if (locked) return;
    locked = true;
    document.querySelectorAll('.opt-btn').forEach(b => b.classList.add('locked'));
    let points = 0, fbClass = '', fbTitle = '';
    if (opt.type === 'best') { points = 100; fbClass = 'feedback-best'; fbTitle = '✅ Ótima escolha!'; btnEl.classList.add('opt-best'); }
    else if (opt.type === 'partial') { points = 40; fbClass = 'feedback-partial'; fbTitle = '⚠️ Atitude parcial'; btnEl.classList.add('opt-partial'); }
    else { points = 0; lives--; fbClass = 'feedback-harmful'; fbTitle = '❌ Atitude prejudicial'; btnEl.classList.add('opt-harmful'); updateHearts(); }
    score += points;
    document.getElementById('scoreVal').textContent = score;
    const fb = document.getElementById('feedbackBox');
    fb.className = 'feedback-box show ' + fbClass;
    document.getElementById('feedbackTitle').textContent = fbTitle + ` (+${points} pts)`;
    document.getElementById('feedbackText').textContent = opt.fb;
    document.getElementById('nextBtnWrap').style.display = 'block';
    document.getElementById('btnNext').textContent = (lives <= 0 || currentIndex >= order.length - 1) ? 'Ver resultado final →' : 'Próximo caso →';
}

function nextCase() {
    if (lives <= 0) { endGame(); return; }
    currentIndex++;
    if (currentIndex >= order.length) { endGame(); return; }
    renderCase();
}

function endGame() {
    const solved = currentIndex + (locked ? 1 : 0);
    let badge = 'Aprendiz de Detetive 📋', sub = 'Continue investigando para ganhar mais experiência.';
    if (score >= 900) { badge = 'Detetive Sênior do Meio Ambiente 🏅'; sub = 'Domínio excepcional sobre saúde, saneamento e meio ambiente!'; }
    else if (score >= 650) { badge = 'Detetive Pleno 🕵️'; sub = 'Ótimo raciocínio na maioria dos casos investigados.'; }
    else if (score >= 350) { badge = 'Detetive Júnior 🔍'; sub = 'Bom começo! Reveja os casos para refinar suas decisões.'; }
    document.getElementById('resultIcon').textContent = lives <= 0 ? '🚨' : '🏅';
    document.getElementById('resultTitle').textContent = lives <= 0 ? 'As vidas se esgotaram!' : 'Investigação concluída!';
    document.getElementById('badgeBox').textContent = badge;
    document.getElementById('resultSub').textContent = sub;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalCases').textContent = Math.min(solved, order.length);
    document.getElementById('finalLives').textContent = lives;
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
        const res = await window.storage.get('bionova_detetive_ranking', true);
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
        const res = await window.storage.get('bionova_detetive_ranking', true).catch(() => null);
        let list = res ? JSON.parse(res.value) : [];
        list.push({ name, score: window._lastScore, date: new Date().toISOString() });
        list.sort((a, b) => b.score - a.score);
        list = list.slice(0, 30);
        await window.storage.set('bionova_detetive_ranking', JSON.stringify(list), true);
        document.getElementById('nameRow').style.display = 'none';
        loadLeaderboard(name);
    } catch (e) { console.error('Erro ao salvar pontuação', e); }
}

function escapeHtml(str) { const d = document.createElement('div'); d.textContent = str; return d.innerHTML; }