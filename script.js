const board = document.getElementById('board')
const statusText = document.getElementById('currentPlayer')
const resetBtn = document.getElementById('resetBtn')
const scoreX = document.getElementById('scoreX')
const scoreO = document.getElementById('scoreO')
const scoreDraw = document.getElementById('scoreDraw')

let cells = document.querySelectorAll('.cell')
let currentPlayer = 'X'
let gameState = ['', '', '', '', '', '', '', '', '']
let gameActive = true
let scores = { X: 0, O: 0, draw: 0 }

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

function handleCellClick(event) {
  const cell = event.target
  const index = parseInt(cell.getAttribute('data-index'))

  if (gameState[index] !== '' || !gameActive) return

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
  statusText.textContent = 'X'
  document.getElementById('status').innerHTML = 'Giliran: <span id="currentPlayer">X</span>'

  cells.forEach(cell => {
    cell.textContent = ''
    cell.className = 'cell'
  })
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick))
resetBtn.addEventListener('click', resetGame)
