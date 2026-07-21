const wordDisplay = document.getElementById('wordDisplay');
const messageEl = document.getElementById('message');
const usedLettersEl = document.getElementById('usedLetters');
const wrongCountEl = document.getElementById('wrongCount');
const letterInput = document.getElementById('letterInput');
const guessButton = document.getElementById('guessButton');
const resetButton = document.getElementById('resetButton');
const hangmanParts = [
  document.querySelector('.head'),
  document.querySelector('.body'),
  document.querySelector('.left-arm'),
  document.querySelector('.right-arm'),
  document.querySelector('.left-leg'),
  document.querySelector('.right-leg'),
];

const words = ['javascript', 'hangman', 'puzzle', 'console', 'browser', 'development'];
let chosenWord = '';
let guessedLetters = new Set();
let wrongGuesses = 0;

function chooseWord() {
  chosenWord = words[Math.floor(Math.random() * words.length)];
}

function renderWord() {
  const letters = chosenWord.split('').map(letter => (guessedLetters.has(letter) ? letter : '_'));
  wordDisplay.textContent = letters.join(' ');
}

function updateUsedLetters() {
  const letters = [...guessedLetters].sort().join(', ') || 'None';
  usedLettersEl.textContent = letters;
}

function updateHangman() {
  hangmanParts.forEach((part, index) => {
    part.classList.toggle('visible', index < wrongGuesses);
  });
  wrongCountEl.textContent = wrongGuesses;
}

function setMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.color = isError ? '#dc2626' : '#1d4ed8';
}

function checkGameOver() {
  if (wrongGuesses >= hangmanParts.length) {
    setMessage(`You lost! The word was ${chosenWord}.`, true);
    return true;
  }

  const isComplete = chosenWord.split('').every(letter => guessedLetters.has(letter));
  if (isComplete) {
    setMessage('Great job! You guessed the word.');
    return true;
  }

  return false;
}

function resetGame() {
  guessedLetters.clear();
  wrongGuesses = 0;
  chooseWord();
  renderWord();
  updateUsedLetters();
  updateHangman();
  setMessage('Guess a letter to start.');
  letterInput.value = '';
  letterInput.disabled = false;
  guessButton.disabled = false;
}

function handleGuess() {
  const letter = letterInput.value.trim().toLowerCase();

  if (!letter || letter.length !== 1 || !letter.match(/[a-z]/i)) {
    setMessage('Please enter a single letter.', true);
    letterInput.value = '';
    return;
  }

  if (guessedLetters.has(letter)) {
    setMessage(`You already guessed "${letter}".`, true);
    letterInput.value = '';
    return;
  }

  guessedLetters.add(letter);
  if (!chosenWord.includes(letter)) {
    wrongGuesses += 1;
    setMessage(`Wrong guess: ${letter}`);
  } else {
    setMessage(`Good guess: ${letter}`);
  }

  renderWord();
  updateUsedLetters();
  updateHangman();
  letterInput.value = '';
  letterInput.focus();

  if (checkGameOver()) {
    letterInput.disabled = true;
    guessButton.disabled = true;
  }
}

guessButton.addEventListener('click', handleGuess);
resetButton.addEventListener('click', resetGame);
letterInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    handleGuess();
  }
});

resetGame();
