(function () {
  'use strict';

  const ROWS = 6;
  const COLS = 7;
  const EMPTY = 0;
  const RED = 1;
  const YELLOW = 2;

  let board = [];
  let currentPlayer = RED;
  let gameOver = false;
  let moveCount = 0;

  const boardEl = document.getElementById('board');
  const statusEl = document.getElementById('status');
  const turnDot = document.getElementById('turnDot');
  const turnText = document.getElementById('turnText');
  const resetBtn = document.getElementById('resetBtn');

  // --- Board Logic ---

  function createEmptyBoard() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY));
  }

  function getAvailableRow(col) {
    for (let row = ROWS - 1; row >= 0; row--) {
      if (board[row][col] === EMPTY) return row;
    }
    return -1;
  }

  function dropPiece(col) {
    if (gameOver) return false;
    const row = getAvailableRow(col);
    if (row === -1) return false;

    board[row][col] = currentPlayer;
    moveCount++;
    return { row, col };
  }

  function checkWin(row, col, player) {
    const directions = [
      [0, 1],   // horizontal
      [1, 0],   // vertical
      [1, 1],   // diagonal \
      [1, -1],  // diagonal /
    ];

    for (const [dr, dc] of directions) {
      let count = 1;

      for (let i = 1; i < 4; i++) {
        const r = row + dr * i;
        const c = col + dc * i;
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) break;
        if (board[r][c] !== player) break;
        count++;
      }

      for (let i = 1; i < 4; i++) {
        const r = row - dr * i;
        const c = col - dc * i;
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) break;
        if (board[r][c] !== player) break;
        count++;
      }

      if (count >= 4) return true;
    }
    return false;
  }

  // --- UI ---

  function renderBoard(winningCells = []) {
    boardEl.innerHTML = '';
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.col = col;
        cell.dataset.row = row;

        const val = board[row][col];
        if (val === RED) {
          cell.classList.add('disc-red');
        } else if (val === YELLOW) {
          cell.classList.add('disc-yellow');
        }

        if (
          val !== EMPTY &&
          winningCells.some(([wr, wc]) => wr === row && wc === col)
        ) {
          cell.classList.add('winner');
        }

        boardEl.appendChild(cell);
      }
    }
  }

  function updateTurnIndicator() {
    if (gameOver) return;
    if (currentPlayer === RED) {
      turnDot.className = 'turn-dot red-dot';
      turnText.textContent = 'Red';
    } else {
      turnDot.className = 'turn-dot yellow-dot';
      turnText.textContent = 'Yellow';
    }
  }

  function setStatus(msg) {
    statusEl.textContent = msg;
  }

  function showGameOver(winner) {
    gameOver = true;
    if (winner === RED) {
      setStatus('Red wins! 🎉');
      turnDot.className = 'turn-dot red-dot';
      turnText.textContent = 'Red';
    } else if (winner === YELLOW) {
      setStatus('Yellow wins! 🎉');
      turnDot.className = 'turn-dot yellow-dot';
      turnText.textContent = 'Yellow';
    } else {
      setStatus("It's a draw! 🤝");
    }
  }

  function getWinningCells(row, col, player) {
    const directions = [
      [0, 1],
      [1, 0],
      [1, 1],
      [1, -1],
    ];

    for (const [dr, dc] of directions) {
      const cells = [[row, col]];

      for (let i = 1; i < 4; i++) {
        const r = row + dr * i;
        const c = col + dc * i;
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) break;
        if (board[r][c] !== player) break;
        cells.push([r, c]);
      }

      for (let i = 1; i < 4; i++) {
        const r = row - dr * i;
        const c = col - dc * i;
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) break;
        if (board[r][c] !== player) break;
        cells.push([r, c]);
      }

      if (cells.length >= 4) return cells;
    }
    return [];
  }

  function handleColumnClick(col) {
    if (gameOver) return;

    const result = dropPiece(col);
    if (!result) return;

    const { row } = result;

    if (checkWin(row, col, currentPlayer)) {
      const winningCells = getWinningCells(row, col, currentPlayer);
      renderBoard(winningCells);
      showGameOver(currentPlayer);
      return;
    }

    if (moveCount === ROWS * COLS) {
      renderBoard();
      showGameOver(null);
      return;
    }

    currentPlayer = currentPlayer === RED ? YELLOW : RED;
    renderBoard();
    updateTurnIndicator();
    setStatus('');
  }

  function handleBoardClick(e) {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const col = parseInt(cell.dataset.col, 10);
    handleColumnClick(col);
  }

  function handleKeyboard(e) {
    const key = parseInt(e.key, 10);
    if (key >= 1 && key <= 7) {
      handleColumnClick(key - 1);
    }
  }

  function resetGame() {
    board = createEmptyBoard();
    currentPlayer = RED;
    gameOver = false;
    moveCount = 0;
    renderBoard();
    updateTurnIndicator();
    setStatus('');
  }

  // --- Init ---

  boardEl.addEventListener('click', handleBoardClick);
  document.addEventListener('keydown', handleKeyboard);
  resetBtn.addEventListener('click', resetGame);

  resetGame();
})();
