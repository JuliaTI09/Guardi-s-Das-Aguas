const bins = document.querySelectorAll('.bin');

const gameArea = document.getElementById('gameArea');

const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const levelDisplay = document.getElementById('level');

const victoryScreen = document.getElementById('victoryScreen');
const gameOver = document.getElementById('gameOver');

let score = 0;
let lives = 3;
let level = 1;

let correctItems = 0;
let difficulty = 'facil';

const trashData = [

  {
    id: 'papel',
    emoji: '📄 Papel'
  },

  {
    id: 'plastico',
    emoji: '🧴 Plástico'
  },

  {
    id: 'vidro',
    emoji: '🍾 Vidro'
  },

  {
    id: 'metal',
    emoji: '🥫 Metal'
  }

];

function startGame(mode) {

  difficulty = mode;

  document.getElementById('menu')
    .classList.add('hidden');

  document.getElementById('game')
    .classList.remove('hidden');

  if (difficulty === 'facil') {
    lives = 3;
  }

  if (difficulty === 'medio') {
    lives = 2;
  }

  if (difficulty === 'dificil') {
    lives = 1;
  }

  livesDisplay.textContent = lives;

  createTrash();

}

function createTrash() {

  gameArea.innerHTML = '';

  correctItems = 0;

  let amount = 4 + level;

  for (let i = 0; i < amount; i++) {

    const random =
      trashData[Math.floor(Math.random() * trashData.length)];

    const trash = document.createElement('div');

    trash.classList.add('trash');

    trash.setAttribute('draggable', true);

    trash.id = random.id + i;

    trash.dataset.type = random.id;

    trash.innerHTML = random.emoji;

    trash.addEventListener('dragstart', (e) => {

      e.dataTransfer.setData(
        'type',
        trash.dataset.type
      );

      e.dataTransfer.setData(
        'id',
        trash.id
      );

    });

    gameArea.appendChild(trash);

  }

}

bins.forEach(bin => {

  bin.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  bin.addEventListener('drop', (e) => {

    e.preventDefault();

    const trashType =
      e.dataTransfer.getData('type');

    const trashId =
      e.dataTransfer.getData('id');

    const binType =
      bin.dataset.type;

    if (trashType === binType) {

      score += 10;

      correctItems++;

      scoreDisplay.textContent = score;

      document.getElementById(trashId)
        .remove();

      let totalItems =
        4 + level;

      if (correctItems >= totalItems) {

        setTimeout(() => {

          victoryScreen
            .classList.remove('hidden');

        }, 500);

      }

    } else {

      lives--;

      livesDisplay.textContent = lives;

      alert('❌ Lixeira errada!');

      if (lives <= 0) {

        gameOver.classList.remove('hidden');

      }

    }

  });

});

function nextLevel() {

  level++;

  levelDisplay.textContent = level;

  victoryScreen.classList.add('hidden');

  createTrash();

}

function restartGame() {

  location.reload();

}

function backMenu() {

  location.reload();

}


