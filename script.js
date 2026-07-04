const board = document.getElementById('board')
const statusText = document.getElementById('currentPlayer')
const resetBtn = document.getElementById('resetBtn')
const scoreX = document.getElementById('scoreX')
const scoreO = document.getElementById('scoreO')
const scoreDraw = document.getElementById('scoreDraw')
const modeBtns = document.querySelectorAll('.mode-btn')

let cells = document.querySelectorAll('.cell')
let currentPlayer = 'X'
let gameState = ['', '', '', '', '', '', '', '', '']
let gameActive = true
let scores = { X: 0, O: 0, draw: 0 }
let gameMode = 'pvp'
let aiThinking = false

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

function handleCellClick(event) {
  const cell = event.target
  const index = parseInt(cell.getAttribute('data-index'))

  if (gameState[index] !== '' || !gameActive || aiThinking) return

  gameState[index] = currentPlayer
  cell.textContent = currentPlayer
  cell.classList.add(currentPlayer.toLowerCase())

  checkResult()
}

function checkResult() {
  let roundWon = false
  let winningCells = []

  for (const line of winningLines) {
    const [a, b, c] = line
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      roundWon = true
      winningCells = [a, b, c]
      break
    }
  }

  if (roundWon) {
    statusText.textContent = currentPlayer
    document.getElementById('status').innerHTML = 'Pemenang: <span id="currentPlayer">' + currentPlayer + '</span>'
    gameActive = false
    scores[currentPlayer]++
    updateScoreboard()
    highlightWin(winningCells)
    return
  }

  if (!gameState.includes('')) {
    document.getElementById('status').innerHTML = 'Seri! 🤝'
    gameActive = false
    scores.draw++
    updateScoreboard()
    return
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X'
  statusText.textContent = currentPlayer

  if (gameMode === 'ai' && currentPlayer === 'O' && gameActive) {
    aiThinking = true
    setTimeout(aiMove, 400)
  }
}

function aiMove() {
  if (!gameActive) {
    aiThinking = false
    return
  }

  const index = getBestMove()
  const cell = document.querySelector(`[data-index="${index}"]`)

  gameState[index] = 'O'
  cell.textContent = 'O'
  cell.classList.add('o')

  aiThinking = false
  checkResult()
}

function getBestMove() {
  for (const line of winningLines) {
    const [a, b, c] = line
    if (gameState[a] === 'O' && gameState[b] === 'O' && gameState[c] === '') return c
    if (gameState[a] === 'O' && gameState[c] === 'O' && gameState[b] === '') return b
    if (gameState[b] === 'O' && gameState[c] === 'O' && gameState[a] === '') return a
  }

  for (const line of winningLines) {
    const [a, b, c] = line
    if (gameState[a] === 'X' && gameState[b] === 'X' && gameState[c] === '') return c
    if (gameState[a] === 'X' && gameState[c] === 'X' && gameState[b] === '') return b
    if (gameState[b] === 'X' && gameState[c] === 'X' && gameState[a] === '') return a
  }

  if (gameState[4] === '') return 4

  const corners = [0, 2, 6, 8]
  const emptyCorners = corners.filter(i => gameState[i] === '')
  if (emptyCorners.length > 0) {
    return emptyCorners[Math.floor(Math.random() * emptyCorners.length)]
  }

  const emptyCells = gameState
    .map((val, i) => val === '' ? i : null)
    .filter(i => i !== null)
  return emptyCells[Math.floor(Math.random() * emptyCells.length)]
}

function highlightWin(cells) {
  cells.forEach(index => {
    document.querySelector(`[data-index="${index}"]`).classList.add('win')
  })
}

function updateScoreboard() {
  scoreX.textContent = scores.X
  scoreO.textContent = scores.O
  scoreDraw.textContent = scores.draw
}

function resetGame() {
  currentPlayer = 'X'
  gameState = ['', '', '', '', '', '', '', '', '']
  gameActive = true
  aiThinking = false
  statusText.textContent = 'X'
  document.getElementById('status').innerHTML = 'Giliran: <span id="currentPlayer">X</span>'

  cells.forEach(cell => {
    cell.textContent = ''
    cell.className = 'cell'
  })
}

function switchMode(event) {
  const mode = event.target.getAttribute('data-mode')
  if (mode === gameMode) return

  gameMode = mode
  modeBtns.forEach(btn => btn.classList.remove('active'))
  event.target.classList.add('active')
  resetGame()
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick))
resetBtn.addEventListener('click', resetGame)
modeBtns.forEach(btn => btn.addEventListener('click', switchMode))
