const QUESTIONS = {
    saude: [
      {q:"Qual hábito simples é mais eficaz para prevenir a transmissão de diversas doenças infecciosas?", opts:["Lavar as mãos regularmente","Usar perfume forte","Evitar tomar água","Dormir com a luz acesa"], correct:0},
      {q:"Qual mosquito é o principal transmissor da dengue, zika e chikungunya no Brasil?", opts:["Aedes aegypti","Mosquito-palha","Mosquito-prego","Pernilongo comum"], correct:0},
      {q:"Qual é a função principal das vacinas?", opts:["Curar doenças já instaladas","Estimular o sistema imunológico contra doenças específicas","Aumentar o apetite","Eliminar a necessidade de higiene"], correct:1},
      {q:"Qual destes é um sintoma comum de doenças transmitidas por água contaminada?", opts:["Crescimento acelerado de cabelo","Visão colorida","Diarreia","Aumento de força muscular"], correct:2},
      {q:"Qual prática ajuda a prevenir a obesidade e doenças cardiovasculares?", opts:["Pular refeições por longos períodos","Alimentação equilibrada e atividade física regular","Consumir apenas alimentos ultraprocessados","Evitar qualquer tipo de exercício"], correct:1},
      {q:"O que é considerado saúde mental?", opts:["Apenas ausência de doenças físicas","Capacidade de levantar peso","Bem-estar emocional, psicológico e social do indivíduo","Quantidade de horas trabalhadas"], correct:2},
      {q:"Qual é uma forma eficaz de evitar a propagação de doenças respiratórias em ambientes fechados?", opts:["Fechar todas as janelas sempre","Manter os ambientes ventilados","Aumentar a aglomeração de pessoas","Reduzir a higienização das mãos"], correct:1},
      {q:"Por que a hidratação adequada é importante para a saúde?", opts:["Não tem nenhuma função relevante","Serve apenas para emagrecer","Ajuda no funcionamento de órgãos e regulação da temperatura corporal","Prejudica a digestão"], correct:2},
    ],
    saneamento: [
      {q:"O que é saneamento básico?", opts:["Apenas a limpeza de ruas","Conjunto de serviços de água potável, esgoto, drenagem e coleta de lixo","Construção de prédios públicos","Distribuição de energia elétrica"], correct:1},
      {q:"Qual é a principal consequência da falta de saneamento básico em uma comunidade?", opts:["Aumento de doenças infecciosas e contaminação da água","Redução do consumo de energia","Melhoria automática da qualidade do solo","Aumento da expectativa de vida"], correct:0},
      {q:"Qual etapa do tratamento de água remove impurezas por meio de areia e carvão?", opts:["Captação","Distribuição","Filtração","Fluoretação"], correct:2},
      {q:"Para onde deve ir o esgoto doméstico em áreas urbanas com saneamento adequado?", opts:["Direto para rios sem tratamento","Para estações de tratamento de esgoto","Para o solo sem qualquer destino","Para reservatórios de água potável"], correct:1},
      {q:"Qual destino é considerado adequado para o lixo orgânico doméstico?", opts:["Despejo em rios","Compostagem","Queima a céu aberto","Descarte junto com pilhas e baterias"], correct:1},
      {q:"O que pode causar entupimento de bueiros e contribuir para enchentes?", opts:["Descarte inadequado de lixo nas ruas","Excesso de árvores na cidade","Uso de coleta seletiva","Tratamento de esgoto eficiente"], correct:0},
      {q:"Qual destes materiais é reciclável e deve ser separado do lixo comum?", opts:["Restos de comida","Garrafas PET","Papel higiênico usado","Cinzas de cigarro"], correct:1},
      {q:"O que é coleta seletiva?", opts:["Coleta de lixo apenas uma vez por mês","Recolhimento de lixo exclusivamente eletrônico","Separação do lixo por tipo de material para facilitar a reciclagem","Queima controlada de resíduos"], correct:2},
    ],
    ambiente: [
      {q:"O que é uma fonte de energia renovável?", opts:["Energia solar","Carvão mineral","Petróleo","Gás natural"], correct:0},
      {q:"Qual é uma das principais causas do aquecimento global?", opts:["Aumento de áreas verdes","Emissão de gases de efeito estufa","Reciclagem de materiais","Uso de transporte público"], correct:1},
      {q:"Por que as abelhas e outros polinizadores são importantes para o meio ambiente?", opts:["Não têm função ecológica relevante","Servem apenas para produzir mel","Ajudam na reprodução de plantas e na produção de alimentos","Atrapalham a agricultura"], correct:2},
      {q:"O que caracteriza o desmatamento?", opts:["Remoção da vegetação nativa de uma área","Plantio de novas árvores","Criação de áreas de preservação","Aumento da biodiversidade local"], correct:0},
      {q:"Qual prática individual ajuda a reduzir o consumo de plástico descartável?", opts:["Comprar produtos com mais embalagens","Usar sacolas e garrafas reutilizáveis","Descartar plástico em rios","Evitar a reciclagem"], correct:1},
      {q:"O que é biodiversidade?", opts:["Quantidade de prédios em uma cidade","Número de fábricas em uma região","Variedade de espécies de seres vivos em um ecossistema","Quantidade de água potável disponível"], correct:2},
      {q:"Qual é o impacto da poluição do ar nas cidades?", opts:["Melhoria da qualidade do sono","Aumento de doenças respiratórias na população","Redução do trânsito","Aumento da biodiversidade"], correct:1},
      {q:"O que é reflorestamento?", opts:["Corte de árvores para uso comercial","Construção de estradas em florestas","Plantio de árvores em áreas que foram desmatadas","Queima controlada de matas"], correct:2},
    ]
  };
  const CAT_LABELS = {saude:"SAÚDE", saneamento:"SANEAMENTO", ambiente:"MEIO AMBIENTE", misto:"MISTO"};
  const QUESTION_TIME = 15;

  let chosenCat = null, quizQuestions = [], qIndex = 0, score = 0, lives = 3, streak = 0, bestStreak = 0, correctCount = 0;
  let timerInterval = null, timeLeft = QUESTION_TIME, locked = false;

  const screens = { start:document.getElementById('screen-start'), game:document.getElementById('screen-game'), end:document.getElementById('screen-end') };
  function showScreen(name){ Object.values(screens).forEach(s=>s.classList.remove('active')); screens[name].classList.add('active'); }

  document.querySelectorAll('.cat-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.cat-btn').forEach(b=>b.style.outline='none');
      btn.style.outline = '3px solid #F2C14E';
      chosenCat = btn.dataset.cat;
      const sBtn = document.getElementById('btnStart');
      sBtn.disabled = false;
      sBtn.textContent = 'Entrar no palco';
    });
  });

  document.getElementById('btnStart').addEventListener('click', startGame);
  document.getElementById('btnNext').addEventListener('click', nextQuestion);
  document.getElementById('btnPlayAgain').addEventListener('click', ()=>showScreen('start'));
  document.getElementById('btnSaveScore').addEventListener('click', saveScore);

  function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }

  function buildQuestionSet(){
    if(chosenCat==='misto'){
      const all = [...QUESTIONS.saude, ...QUESTIONS.saneamento, ...QUESTIONS.ambiente].map((q,_,arr)=>q);
      let combined = [];
      QUESTIONS.saude.forEach(q=>combined.push({...q, cat:'saude'}));
      QUESTIONS.saneamento.forEach(q=>combined.push({...q, cat:'saneamento'}));
      QUESTIONS.ambiente.forEach(q=>combined.push({...q, cat:'ambiente'}));
      return shuffle(combined).slice(0,10);
    }
    return shuffle(QUESTIONS[chosenCat].map(q=>({...q, cat:chosenCat})));
  }

  function startGame(){
    quizQuestions = buildQuestionSet();
    qIndex = 0; score = 0; lives = 3; streak = 0; bestStreak = 0; correctCount = 0;
    document.getElementById('qTotalVal').textContent = quizQuestions.length;
    document.getElementById('scoreVal').textContent = '0';
    document.getElementById('streakVal').textContent = '0';
    updateHearts();
    renderQuestion();
    showScreen('game');
  }

  function updateHearts(){
    document.getElementById('heartsVal').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3-lives);
  }

  function renderQuestion(){
    locked = false;
    clearInterval(timerInterval);
    const q = quizQuestions[qIndex];
    document.getElementById('qIndexVal').textContent = qIndex+1;
    document.getElementById('qCatLabel').textContent = CAT_LABELS[q.cat];
    document.getElementById('qText').textContent = q.q;
    const order = shuffle(q.opts.map((opt,i)=>({opt,isCorrect:i===q.correct})));
    const grid = document.getElementById('optsGrid');
    grid.innerHTML = '';
    order.forEach(item=>{
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.textContent = item.opt;
      btn.addEventListener('click', ()=>answer(item.isCorrect, btn));
      grid.appendChild(btn);
    });
    document.getElementById('feedbackLine').textContent = '';
    document.getElementById('nextWrap').style.display = 'none';
    timeLeft = QUESTION_TIME;
    document.getElementById('timerFill').style.transition = 'none';
    document.getElementById('timerFill').style.width = '100%';
    requestAnimationFrame(()=>{ document.getElementById('timerFill').style.transition = 'width 1s linear'; });
    timerInterval = setInterval(()=>{
      timeLeft--;
      document.getElementById('timerFill').style.width = Math.max(0,(timeLeft/QUESTION_TIME)*100) + '%';
      if(timeLeft<=0){
        clearInterval(timerInterval);
        answer(false, null);
      }
    },1000);
  }

  function answer(isCorrect, btnEl){
    if(locked) return;
    locked = true;
    clearInterval(timerInterval);
    document.querySelectorAll('.opt-btn').forEach(b=>b.classList.add('locked'));
    document.querySelectorAll('.opt-btn').forEach(b=>{
      const q = quizQuestions[qIndex];
      if(b.textContent === q.opts[q.correct]) b.classList.add('correct');
    });
    if(isCorrect){
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      correctCount++;
      const multiplier = streak>=6?2:(streak>=3?1.5:1);
      const points = Math.round((100 + timeLeft*5) * multiplier);
      score += points;
      document.getElementById('feedbackLine').style.color = '#4FBE7A';
      document.getElementById('feedbackLine').textContent = `✅ Correto! +${points} pontos${multiplier>1?` (combo x${multiplier})`:''}`;
    } else {
      streak = 0;
      lives--;
      updateHearts();
      if(btnEl) btnEl.classList.add('wrong');
      document.getElementById('feedbackLine').style.color = '#E0556B';
      document.getElementById('feedbackLine').textContent = '❌ Resposta incorreta.';
    }
    document.getElementById('scoreVal').textContent = score;
    document.getElementById('streakVal').textContent = streak;
    document.getElementById('nextWrap').style.display = 'block';
    document.getElementById('btnNext').textContent = (lives<=0 || qIndex>=quizQuestions.length-1) ? 'Ver resultado final →' : 'Próxima pergunta →';
  }

  function nextQuestion(){
    if(lives<=0){ endGame(); return; }
    qIndex++;
    if(qIndex >= quizQuestions.length){ endGame(); return; }
    renderQuestion();
  }

  function endGame(){
    let icon='🏆', title='Show concluído!', sub=`Você acertou ${correctCount} de ${quizQuestions.length} perguntas.`;
    if(lives<=0){ icon='🎙️'; title='O show foi interrompido!'; sub=`Suas vidas se esgotaram. Você acertou ${correctCount} de ${qIndex+1} perguntas.`; }
    document.getElementById('resultIcon').textContent = icon;
    document.getElementById('resultTitle').textContent = title;
    document.getElementById('resultSub').textContent = sub;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalCorrect').textContent = correctCount;
    document.getElementById('finalBestStreak').textContent = bestStreak;
    window._lastScore = score;
    document.getElementById('playerName').value='';
    document.getElementById('nameRow').style.display='flex';
    loadLeaderboard();
    showScreen('end');
  }

  async function loadLeaderboard(highlightName){
    const box = document.getElementById('leaderboardBox');
    box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:13px;">Carregando ranking...</p>';
    try{
      const res = await window.storage.get('bionova_quiz_ranking', true);
      let list = res ? JSON.parse(res.value) : [];
      list.sort((a,b)=>b.score-a.score);
      list = list.slice(0,10);
      if(list.length===0){ box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:13px;">Seja o primeiro a entrar no ranking!</p>'; return; }
      box.innerHTML = list.map((entry,i)=>`
        <div class="lb-row ${entry.name===highlightName?'me':''}">
          <div class="lb-rank">#${i+1}</div>
          <div class="lb-name">${escapeHtml(entry.name)}</div>
          <div class="lb-score">${entry.score} pts</div>
        </div>`).join('');
    }catch(e){
      box.innerHTML = '<p style="text-align:center; opacity:0.6; font-size:13px;">Ranking indisponível agora.</p>';
    }
  }

  async function saveScore(){
    const nameInput = document.getElementById('playerName');
    const name = nameInput.value.trim();
    if(!name){ nameInput.focus(); return; }
    try{
      const res = await window.storage.get('bionova_quiz_ranking', true).catch(()=>null);
      let list = res ? JSON.parse(res.value) : [];
      list.push({name, score: window._lastScore, date: new Date().toISOString()});
      list.sort((a,b)=>b.score-a.score);
      list = list.slice(0,30);
      await window.storage.set('bionova_quiz_ranking', JSON.stringify(list), true);
      document.getElementById('nameRow').style.display='none';
      loadLeaderboard(name);
    }catch(e){ console.error('Erro ao salvar pontuação', e); }
  }

  function escapeHtml(str){ const d=document.createElement('div'); d.textContent=str; return d.innerHTML; }