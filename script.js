/* =========================================
   SECTION 1: Constants, Piece Values & PSTs
   ========================================= */
const PIECE_ICONS = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
const DISPLAY_VALUES = { P: 1, N: 3, B: 3, R: 5, Q: 9 };
const FILES = "abcdefgh";

const PST = {
  P: [
    [ 0,  0,  0,  0,  0,  0,  0,  0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [ 5,  5, 10, 25, 25, 10,  5,  5],
    [ 0,  0,  0, 22, 22,  0,  0,  0],
    [ 5, -5,-10,  0,  0,-10, -5,  5],
    [ 5, 10, 10,-20,-20, 10, 10,  5],
    [ 0,  0,  0,  0,  0,  0,  0,  0]
  ],
  N: [
    [-50,-40,-30,-30,-30,-30,-40,-50],
    [-40,-20,  0,  0,  0,  0,-20,-40],
    [-30,  0, 10, 15, 15, 10,  0,-30],
    [-30,  5, 15, 20, 20, 15,  5,-30],
    [-30,  0, 15, 20, 20, 15,  0,-30],
    [-30,  5, 10, 15, 15, 10,  5,-30],
    [-40,-20,  0,  5,  5,  0,-20,-40],
    [-50,-40,-30,-30,-30,-30,-40,-50]
  ],
  B: [
    [-20,-10,-10,-10,-10,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  8, 10, 10,  8,  0,-10],
    [-10,  5,  8, 10, 10,  8,  5,-10],
    [-10,  0, 10, 10, 10, 10,  0,-10],
    [-10, 10, 10, 10, 10, 10, 10,-10],
    [-10,  5,  0,  0,  0,  0,  5,-10],
    [-20,-10,-10,-10,-10,-10,-10,-20]
  ],
  R: [
    [ 0,  0,  0,  0,  0,  0,  0,  0],
    [ 5, 10, 10, 10, 10, 10, 10,  5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [ 0,  0,  0,  5,  5,  0,  0,  0]
  ],
  Q: [
    [-20,-10,-10, -5, -5,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  5,  5,  5,  5,  0,-10],
    [ -5,  0,  5,  5,  5,  5,  0, -5],
    [  0,  0,  5,  5,  5,  5,  0, -5],
    [-10,  5,  5,  5,  5,  5,  0,-10],
    [-10,  0,  5,  0,  0,  0,  0,-10],
    [-20,-10,-10, -5, -5,-10,-10,-20]
  ],
  K: [
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-20,-30,-30,-40,-40,-30,-30,-20],
    [-10,-20,-20,-20,-20,-20,-20,-10],
    [ 20, 20,  0,  0,  0,  0, 20, 20],
    [ 20, 30, 10,  0,  0, 10, 30, 20]
  ]
};

const KNIGHT_DIRS = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const KING_DIRS   = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const ROOK_DIRS   = [[-1,0],[1,0],[0,-1],[0,1]];
const BISHOP_DIRS = [[-1,-1],[-1,1],[1,-1],[1,1]];

/* =========================================
   SECTION 2: DOM Elements & Game State
   ========================================= */
const boardEl = document.getElementById("board");
const topPlayerEl = document.getElementById("top-player");
const bottomPlayerEl = document.getElementById("bottom-player");
const statusBanner = document.getElementById("status-banner");
const diffGroup = document.getElementById("difficulty-group");
const modeButtons = document.querySelectorAll(".seg-btn");
const diffButtons = document.querySelectorAll(".diff-btn");
const timeButtons = document.querySelectorAll(".time-btn");
const moveListEl = document.getElementById("move-list");
const moveCountEl = document.getElementById("move-count");
const flipBtn = document.getElementById("flip-btn");
const undoBtn = document.getElementById("undo-btn");
const actionBtn = document.getElementById("action-btn");
const themeToggleBtn = document.getElementById("theme-toggle");
const soundToggleBtn = document.getElementById("sound-toggle");
const promoModal = document.getElementById("promo-modal");
const promoChoices = document.getElementById("promo-choices");
const resultOverlay = document.getElementById("result-overlay");
const resultCard = document.getElementById("result-card");
const resultIcon = document.getElementById("result-icon");
const resultTitle = document.getElementById("result-title");
const resultSubtitle = document.getElementById("result-subtitle");
const resultPlayBtn = document.getElementById("result-play-btn");
const resultDismissBtn = document.getElementById("result-dismiss-btn");
const rootElement = document.documentElement;

let state = null;
let history = [];
let moveLog = [];
let selectedSq = null;
let legalMovesForSelected = [];
let lastMove = null;
let currentMode = "bot";
let currentDiff = "medium";
let selectedTimeSec = 600; // Default: 10 minutes
let clocks = { w: 600000, b: 600000 };
let clockInterval = null;
let lastTickTime = null;
let hasClockStarted = false;
let isFlipped = false;
let isGameOver = false;
let isBotThinking = false;
let pendingPromo = null;
let isSoundOn = true;
let botTimer = null;

/* =========================================
   SECTION 3: Theme & Web Audio Engine
   ========================================= */
function applyTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  localStorage.setItem("chess-arena-theme", theme);
  themeToggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
}

themeToggleBtn.addEventListener("click", () => {
  applyTheme(rootElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});
applyTheme(localStorage.getItem("chess-arena-theme") || "light");

let audioCtx = null;

function playTone(freq, duration, type = "sine", delay = 0) {
  if (!isSoundOn) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);

  gain.gain.setValueAtTime(0.1, audioCtx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + delay);
  osc.stop(audioCtx.currentTime + delay + duration);
}

function playSound(type) {
  if (type === "move")    playTone(290, 0.06, "triangle");
  if (type === "capture") playTone(175, 0.09, "sawtooth");
  if (type === "check") {
    playTone(540, 0.08, "sine", 0);
    playTone(420, 0.1, "sine", 0.08);
  }
  if (type === "gameover") {
    playTone(440, 0.12, "sine", 0);
    playTone(554, 0.12, "sine", 0.11);
    playTone(659, 0.24, "sine", 0.22);
  }
}

soundToggleBtn.addEventListener("click", () => {
  isSoundOn = !isSoundOn;
  soundToggleBtn.textContent = isSoundOn ? "🔊" : "🔇";
});

/* =========================================
   SECTION 4: Chess Rules & Move Generator
   ========================================= */
function createInitialState() {
  const backRank = ["R", "N", "B", "Q", "K", "B", "N", "R"];
  const board = Array.from({ length: 8 }, () => Array(8).fill(null));
  for (let c = 0; c < 8; c++) {
    board[0][c] = "b" + backRank[c];
    board[1][c] = "bP";
    board[6][c] = "wP";
    board[7][c] = "w" + backRank[c];
  }
  return {
    board,
    turn: "w",
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassant: null,
    captured: { w: [], b: [] }
  };
}

const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
const opponent = (color) => (color === "w" ? "b" : "w");

function findKing(board, color) {
  const target = color + "K";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === target) return { r, c };
    }
  }
  return null;
}

function isSquareAttacked(board, r, c, byColor) {
  const pawnRow = byColor === "w" ? r + 1 : r - 1;
  for (const dc of [-1, 1]) {
    if (inBounds(pawnRow, c + dc) && board[pawnRow][c + dc] === byColor + "P") return true;
  }
  for (const [dr, dc] of KNIGHT_DIRS) {
    const nr = r + dr, nc = c + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + "N") return true;
  }
  for (const [dr, dc] of KING_DIRS) {
    const nr = r + dr, nc = c + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + "K") return true;
  }
  for (const [dr, dc] of ROOK_DIRS) {
    let nr = r + dr, nc = c + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) { if (p === byColor + "R" || p === byColor + "Q") return true; break; }
      nr += dr; nc += dc;
    }
  }
  for (const [dr, dc] of BISHOP_DIRS) {
    let nr = r + dr, nc = c + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) { if (p === byColor + "B" || p === byColor + "Q") return true; break; }
      nr += dr; nc += dc;
    }
  }
  return false;
}

function isInCheck(board, color) {
  const king = findKing(board, color);
  return king ? isSquareAttacked(board, king.r, king.c, opponent(color)) : false;
}

function applyMove(st, move) {
  const board = st.board.map((row) => row.slice());
  const castling = { ...st.castling };
  const captured = { w: [...st.captured.w], b: [...st.captured.b] };
  const piece = board[move.fromR][move.fromC];
  const color = piece[0];
  const type = piece[1];

  if (move.enPassant) {
    captured[color].push("P");
    board[move.fromR][move.toC] = null;
  } else if (board[move.toR][move.toC]) {
    captured[color].push(board[move.toR][move.toC][1]);
  }

  board[move.fromR][move.fromC] = null;
  board[move.toR][move.toC] = move.promotion ? color + move.promotion : piece;

  if (move.castle === "K") {
    board[move.toR][5] = board[move.toR][7];
    board[move.toR][7] = null;
  } else if (move.castle === "Q") {
    board[move.toR][3] = board[move.toR][0];
    board[move.toR][0] = null;
  }

  if (type === "K") { castling[color + "K"] = false; castling[color + "Q"] = false; }
  if ((move.fromR === 7 && move.fromC === 0) || (move.toR === 7 && move.toC === 0)) castling.wQ = false;
  if ((move.fromR === 7 && move.fromC === 7) || (move.toR === 7 && move.toC === 7)) castling.wK = false;
  if ((move.fromR === 0 && move.fromC === 0) || (move.toR === 0 && move.toC === 0)) castling.bQ = false;
  if ((move.fromR === 0 && move.fromC === 7) || (move.toR === 0 && move.toC === 7)) castling.bK = false;

  let enPassant = null;
  if (type === "P" && Math.abs(move.toR - move.fromR) === 2) {
    enPassant = { r: (move.fromR + move.toR) / 2, c: move.fromC };
  }

  return { board, turn: opponent(color), castling, enPassant, captured };
}

function generateLegalMoves(st, color = st.turn) {
  const pseudoMoves = [];
  const { board, castling, enPassant } = st;
  const enemy = opponent(color);

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece || piece[0] !== color) continue;
      const type = piece[1];

      if (type === "P") {
        const dir = color === "w" ? -1 : 1;
        const startRow = color === "w" ? 6 : 1;
        const promoRow = color === "w" ? 0 : 7;

        const addPawnMove = (toR, toC, extras = {}) => {
          if (toR === promoRow) {
            for (const p of ["Q", "R", "B", "N"]) {
              pseudoMoves.push({ fromR: r, fromC: c, toR, toC, promotion: p, ...extras });
            }
          } else {
            pseudoMoves.push({ fromR: r, fromC: c, toR, toC, ...extras });
          }
        };

        if (inBounds(r + dir, c) && !board[r + dir][c]) {
          addPawnMove(r + dir, c);
          if (r === startRow && !board[r + 2 * dir][c]) {
            pseudoMoves.push({ fromR: r, fromC: c, toR: r + 2 * dir, toC: c });
          }
        }
        for (const dc of [-1, 1]) {
          const nr = r + dir, nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          if (board[nr][nc] && board[nr][nc][0] === enemy) {
            addPawnMove(nr, nc, { capture: true });
          } else if (enPassant && enPassant.r === nr && enPassant.c === nc) {
            pseudoMoves.push({ fromR: r, fromC: c, toR: nr, toC: nc, enPassant: true, capture: true });
          }
        }
      } else if (type === "N" || type === "K") {
        const dirs = type === "N" ? KNIGHT_DIRS : KING_DIRS;
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (!target || target[0] === enemy) {
            pseudoMoves.push({ fromR: r, fromC: c, toR: nr, toC: nc, capture: Boolean(target) });
          }
        }
        if (type === "K" && !isSquareAttacked(board, r, c, enemy)) {
          const row = color === "w" ? 7 : 0;
          if (castling[color + "K"] && !board[row][5] && !board[row][6] &&
              !isSquareAttacked(board, row, 5, enemy) && !isSquareAttacked(board, row, 6, enemy)) {
            pseudoMoves.push({ fromR: row, fromC: 4, toR: row, toC: 6, castle: "K" });
          }
          if (castling[color + "Q"] && !board[row][1] && !board[row][2] && !board[row][3] &&
              !isSquareAttacked(board, row, 3, enemy) && !isSquareAttacked(board, row, 2, enemy)) {
            pseudoMoves.push({ fromR: row, fromC: 4, toR: row, toC: 2, castle: "Q" });
          }
        }
      } else {
        const dirs = type === "R" ? ROOK_DIRS : type === "B" ? BISHOP_DIRS : [...ROOK_DIRS, ...BISHOP_DIRS];
        for (const [dr, dc] of dirs) {
          let nr = r + dr, nc = c + dc;
          while (inBounds(nr, nc)) {
            const target = board[nr][nc];
            if (!target) {
              pseudoMoves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
            } else {
              if (target[0] === enemy) pseudoMoves.push({ fromR: r, fromC: c, toR: nr, toC: nc, capture: true });
              break;
            }
            nr += dr; nc += dc;
          }
        }
      }
    }
  }
  return pseudoMoves.filter((move) => !isInCheck(applyMove(st, move).board, color));
}

function isInsufficientMaterial(board) {
  const pieces = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] && board[r][c][1] !== "K") pieces.push(board[r][c][1]);
    }
  }
  return pieces.length === 0 || (pieces.length === 1 && (pieces[0] === "B" || pieces[0] === "N"));
}

function formatMoveNotation(stBefore, move, inCheckAfter, isMateAfter) {
  let note = "";
  if (move.castle === "K") {
    note = "O-O";
  } else if (move.castle === "Q") {
    note = "O-O-O";
  } else {
    const pieceType = stBefore.board[move.fromR][move.fromC][1];
    const dest = FILES[move.toC] + (8 - move.toR);
    if (pieceType === "P") {
      note = (move.capture ? FILES[move.fromC] + "x" : "") + dest;
    } else {
      note = pieceType + (move.capture ? "x" : "") + dest;
    }
    if (move.promotion) note += "=" + move.promotion;
  }
  if (isMateAfter) note += "#";
  else if (inCheckAfter) note += "+";
  return note;
}

/* =========================================
   SECTION 5: 4-Level Bot AI (Alpha-Beta)
   ========================================= */
function evaluateBoard(board) {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const color = p[0], type = p[1];
      const positional = color === "w" ? PST[type][r][c] : PST[type][7 - r][c];
      const total = PIECE_VALUES[type] + positional;
      score += color === "b" ? total : -total;
    }
  }
  return score;
}

function orderMoves(board, moves) {
  return moves.sort((a, b) => {
    const scoreOf = (m) => {
      let s = 0;
      if (m.capture) {
        const victim = board[m.toR][m.toC];
        const attacker = board[m.fromR][m.fromC];
        s += 10 * (victim ? PIECE_VALUES[victim[1]] : 100) - (attacker ? PIECE_VALUES[attacker[1]] : 100);
      }
      if (m.promotion) s += PIECE_VALUES[m.promotion];
      return s;
    };
    return scoreOf(b) - scoreOf(a);
  });
}

let searchDeadline = 0;
let searchTimedOut = false;

function quiescence(st, alpha, beta, maximizing, qDepth) {
  if (performance.now() > searchDeadline) { searchTimedOut = true; return 0; }
  const standPat = evaluateBoard(st.board);
  if (qDepth === 0) return standPat;

  if (maximizing) {
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
  } else {
    if (standPat <= alpha) return alpha;
    if (standPat < beta) beta = standPat;
  }

  const captures = orderMoves(
    st.board,
    generateLegalMoves(st).filter((m) => m.capture || m.promotion === "Q")
  );

  for (const move of captures) {
    const score = quiescence(applyMove(st, move), alpha, beta, !maximizing, qDepth - 1);
    if (searchTimedOut) return 0;
    if (maximizing) {
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    } else {
      if (score <= alpha) return alpha;
      if (score < beta) beta = score;
    }
  }
  return maximizing ? alpha : beta;
}

function alphaBeta(st, depth, alpha, beta, maximizing, useQuiescence) {
  if (performance.now() > searchDeadline) { searchTimedOut = true; return 0; }
  const moves = generateLegalMoves(st);
  if (moves.length === 0) {
    if (isInCheck(st.board, st.turn)) return maximizing ? -50000 - depth : 50000 + depth;
    return 0;
  }
  if (depth === 0) {
    return useQuiescence ? quiescence(st, alpha, beta, maximizing, 3) : evaluateBoard(st.board);
  }

  orderMoves(st.board, moves);
  if (maximizing) {
    let best = -Infinity;
    for (const move of moves) {
      const val = alphaBeta(applyMove(st, move), depth - 1, alpha, beta, false, useQuiescence);
      if (searchTimedOut) return 0;
      if (val > best) best = val;
      if (best > alpha) alpha = best;
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of moves) {
      const val = alphaBeta(applyMove(st, move), depth - 1, alpha, beta, true, useQuiescence);
      if (searchTimedOut) return 0;
      if (val < best) best = val;
      if (best < beta) beta = best;
      if (beta <= alpha) break;
    }
    return best;
  }
}

function chooseBotMove(st, difficulty) {
  const moves = generateLegalMoves(st);
  if (moves.length === 0) return null;

  if (difficulty === "easy") {
    const captures = moves.filter((m) => m.capture);
    if (captures.length && Math.random() < 0.35) {
      return captures[Math.floor(Math.random() * captures.length)];
    }
    return moves[Math.floor(Math.random() * moves.length)];
  }

  const settings = {
    medium: { maxDepth: 2, timeMs: 400,  noise: 28, quiescence: false },
    hard:   { maxDepth: 3, timeMs: 800,  noise: 4,  quiescence: false },
    expert: { maxDepth: 4, timeMs: 1300, noise: 0,  quiescence: true }
  }[difficulty];

  orderMoves(st.board, moves);
  let bestMove = moves[0];
  searchDeadline = performance.now() + settings.timeMs;

  for (let depth = 1; depth <= settings.maxDepth; depth++) {
    searchTimedOut = false;
    let currentBestMove = moves[0];
    let currentBestScore = -Infinity;

    for (const move of moves) {
      const score =
        alphaBeta(applyMove(st, move), depth - 1, -Infinity, Infinity, false, settings.quiescence) +
        (settings.noise ? (Math.random() - 0.5) * settings.noise : 0);

      if (searchTimedOut) break;
      if (score > currentBestScore) {
        currentBestScore = score;
        currentBestMove = move;
      }
    }
    if (!searchTimedOut || depth === 1) bestMove = currentBestMove;
    else break;
  }
  return bestMove;
}

/* =========================================
   SECTION 6: Chess Clock & Result Overlay
   ========================================= */
function formatClock(ms) {
  const clamped = Math.max(0, ms);

  // At or under 20 seconds: display SS.mmm (seconds + milliseconds)
  if (clamped <= 20000) {
    const secs = Math.floor(clamped / 1000);
    const millis = Math.floor(clamped % 1000);
    return `${String(secs).padStart(2, "0")}.${String(millis).padStart(3, "0")}`;
  }

  // Above 20 seconds: display MM:SS
  const totalSec = Math.ceil(clamped / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateClockDisplays() {
  const topColor = isFlipped ? "w" : "b";
  const bottomColor = isFlipped ? "b" : "w";

  const applyClock = (el, color) => {
    const clockEl = el.querySelector(".player-clock");
    if (!clockEl) return;

    const isDisabled = selectedTimeSec === 0;
    clockEl.classList.toggle("hidden", isDisabled);
    if (isDisabled) return;

    clockEl.textContent = formatClock(clocks[color]);
    clockEl.classList.toggle("active-clock", hasClockStarted && !isGameOver && state.turn === color);
    clockEl.classList.toggle("low-time", clocks[color] <= 20000);
  };

  applyClock(topPlayerEl, topColor);
  applyClock(bottomPlayerEl, bottomColor);
}

function stopClock() {
  if (clockInterval) {
    clearInterval(clockInterval);
    clockInterval = null;
  }
  lastTickTime = null;
}

function startClock() {
  if (selectedTimeSec === 0 || isGameOver) return;
  lastTickTime = performance.now();
  if (!clockInterval) {
    clockInterval = setInterval(tickClock, 30);
  }
}

function tickClock() {
  if (selectedTimeSec === 0 || !hasClockStarted || isGameOver || lastTickTime === null) return;

  const now = performance.now();
  const elapsed = now - lastTickTime;
  lastTickTime = now;

  clocks[state.turn] -= elapsed;
  if (clocks[state.turn] <= 0) {
    clocks[state.turn] = 0;
    updateClockDisplays();
    handleTimeout(state.turn);
    return;
  }
  updateClockDisplays();
}

function showResultOverlay(title, subtitle, icon, outcome) {
  resultIcon.textContent = icon;
  resultTitle.textContent = title;
  resultSubtitle.textContent = subtitle;
  resultCard.classList.remove("win", "loss", "draw");
  resultCard.classList.add(outcome);
  resultOverlay.classList.remove("hidden");
}

function hideResultOverlay() {
  resultOverlay.classList.add("hidden");
}

function handleTimeout(flaggedColor) {
  stopClock();
  clearTimeout(botTimer);
  isBotThinking = false;
  isGameOver = true;
  pendingPromo = null;
  promoModal.classList.add("hidden");
  selectedSq = null;
  legalMovesForSelected = [];

  playSound("gameover");
  setStatus("Game Over");
  actionBtn.textContent = "Play Again";
  actionBtn.classList.add("play-again");

  if (currentMode === "bot") {
    if (flaggedColor === "w") {
      showResultOverlay("You Lost", "Out of Time", "⏱️", "loss");
    } else {
      showResultOverlay("You Won!", "Bot Out of Time", "🏆", "win");
    }
  } else {
    const winner = flaggedColor === "w" ? "Black" : "White";
    showResultOverlay(`${winner} Wins!`, "on Time", "⏱️", "win");
  }

  renderBoard();
}

/* =========================================
   SECTION 7: UI Rendering (Board, Bars, Ledger)
   ========================================= */
function renderBoard() {
  boardEl.innerHTML = "";
  const inCheckNow = isInCheck(state.board, state.turn);
  const kingPos = inCheckNow ? findKing(state.board, state.turn) : null;

  for (let vr = 0; vr < 8; vr++) {
    for (let vc = 0; vc < 8; vc++) {
      const r = isFlipped ? 7 - vr : vr;
      const c = isFlipped ? 7 - vc : vc;

      const sq = document.createElement("div");
      sq.className = `square ${(r + c) % 2 === 0 ? "light" : "dark"}`;

      if (vc === 0) {
        const rankLabel = document.createElement("span");
        rankLabel.className = "coord coord-rank";
        rankLabel.textContent = 8 - r;
        sq.appendChild(rankLabel);
      }
      if (vr === 7) {
        const fileLabel = document.createElement("span");
        fileLabel.className = "coord coord-file";
        fileLabel.textContent = FILES[c];
        sq.appendChild(fileLabel);
      }

      if (lastMove && ((lastMove.fromR === r && lastMove.fromC === c) || (lastMove.toR === r && lastMove.toC === c))) {
        sq.classList.add("last-move");
      }
      if (selectedSq && selectedSq.r === r && selectedSq.c === c) {
        sq.classList.add("selected");
      }
      if (kingPos && kingPos.r === r && kingPos.c === c) {
        sq.classList.add("in-check");
      }

      const matchingMove = legalMovesForSelected.find((m) => m.toR === r && m.toC === c);
      if (matchingMove) {
        sq.classList.add(matchingMove.capture ? "hint-capture" : "hint");
      }

      const piece = state.board[r][c];
      if (piece) {
        const span = document.createElement("span");
        span.className = `piece ${piece[0] === "w" ? "white" : "black"}`;
        span.textContent = PIECE_ICONS[piece[1]];
        sq.appendChild(span);
      }

      sq.addEventListener("click", () => handleSquareClick(r, c));
      boardEl.appendChild(sq);
    }
  }
  renderPlayerBars();
}

function getMaterialBalance(board) {
  let w = 0, b = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p[1] === "K") continue;
      if (p[0] === "w") w += DISPLAY_VALUES[p[1]];
      else b += DISPLAY_VALUES[p[1]];
    }
  }
  return w - b;
}

function renderPlayerBars() {
  const diffLabel = currentDiff.charAt(0).toUpperCase() + currentDiff.slice(1);
  const topColor = isFlipped ? "w" : "b";
  const bottomColor = isFlipped ? "b" : "w";
  const balance = getMaterialBalance(state.board);

  const fillBar = (el, color) => {
    const isBot = currentMode === "bot" && color === "b";
    el.querySelector(".player-avatar").textContent = isBot ? "🤖" : color === "w" ? "♔" : "♚";
    el.querySelector(".player-name").textContent = isBot
      ? `Bot · ${diffLabel}`
      : color === "w" ? "White" : "Black";

    el.classList.toggle("active-turn", !isGameOver && state.turn === color);

    const capRow = el.querySelector(".captured-row");
    const sorted = [...state.captured[color]].sort((a, b) => DISPLAY_VALUES[b] - DISPLAY_VALUES[a]);
    capRow.innerHTML = sorted.map((t) => `<span>${PIECE_ICONS[t]}</span>`).join("");

    const adv = color === "w" ? balance : -balance;
    if (adv > 0) {
      capRow.innerHTML += `<span class="adv-badge">+${adv}</span>`;
    }
  };

  fillBar(topPlayerEl, topColor);
  fillBar(bottomPlayerEl, bottomColor);
  updateClockDisplays();
}

function renderMoveHistory() {
  moveCountEl.textContent = `${moveLog.length} ${moveLog.length === 1 ? "move" : "moves"}`;

  if (moveLog.length === 0) {
    moveListEl.innerHTML = `<p class="empty-history">Make a move to start the game.</p>`;
    return;
  }

  let html = "";
  for (let i = 0; i < moveLog.length; i += 2) {
    const num = Math.floor(i / 2) + 1;
    const whiteMove = moveLog[i] || "";
    const blackMove = moveLog[i + 1] || "";
    html += `
      <div class="move-row">
        <span class="move-num">${num}.</span>
        <span>${whiteMove}</span>
        <span>${blackMove}</span>
      </div>`;
  }
  moveListEl.innerHTML = html;
  moveListEl.scrollTop = moveListEl.scrollHeight;
}

function setStatus(text, isAlert = false) {
  statusBanner.textContent = text;
  statusBanner.classList.toggle("alert", isAlert);
}

/* =========================================
   SECTION 8: Gameplay & Control Events
   ========================================= */
function handleSquareClick(r, c) {
  if (isGameOver || isBotThinking || pendingPromo) return;
  if (currentMode === "bot" && state.turn === "b") return;

  const matchingMoves = legalMovesForSelected.filter((m) => m.toR === r && m.toC === c);
  if (matchingMoves.length > 0) {
    if (matchingMoves.length > 1) openPromotionModal(matchingMoves);
    else commitMove(matchingMoves[0]);
    return;
  }

  const piece = state.board[r][c];
  if (piece && piece[0] === state.turn) {
    selectedSq = { r, c };
    legalMovesForSelected = generateLegalMoves(state).filter((m) => m.fromR === r && m.fromC === c);
  } else {
    selectedSq = null;
    legalMovesForSelected = [];
  }
  renderBoard();
}

function openPromotionModal(promoMoves) {
  pendingPromo = promoMoves;
  promoChoices.innerHTML = "";
  const colorClass = state.turn === "w" ? "white" : "black";

  for (const move of promoMoves) {
    const btn = document.createElement("button");
    btn.className = "promo-btn";
    btn.innerHTML = `<span class="piece ${colorClass}">${PIECE_ICONS[move.promotion]}</span>`;
    btn.addEventListener("click", () => {
      promoModal.classList.add("hidden");
      pendingPromo = null;
      commitMove(move);
    });
    promoChoices.appendChild(btn);
  }
  promoModal.classList.remove("hidden");
}

function commitMove(move) {
  if (selectedTimeSec > 0 && hasClockStarted) {
    tickClock();
    if (isGameOver) return;
  }

  const prevState = state;
  history.push({ state, lastMove, clocks: { ...clocks } });
  state = applyMove(state, move);
  lastMove = move;
  selectedSq = null;
  legalMovesForSelected = [];

  const nextMoves = generateLegalMoves(state);
  const check = isInCheck(state.board, state.turn);
  const isMate = nextMoves.length === 0 && check;

  moveLog.push(formatMoveNotation(prevState, move, check, isMate));
  renderMoveHistory();

  if (nextMoves.length === 0) {
    isGameOver = true;
    stopClock();
    playSound("gameover");
    setStatus("Game Over");
    if (check) {
      if (currentMode === "bot") {
        if (state.turn === "w") {
          showResultOverlay("You Lost", "by Checkmate", "♚", "loss");
        } else {
          showResultOverlay("You Won!", "by Checkmate", "🏆", "win");
        }
      } else {
        const winner = state.turn === "w" ? "Black" : "White";
        showResultOverlay(`${winner} Wins!`, "by Checkmate", "🏆", "win");
      }
    } else {
      showResultOverlay("Draw", "by Stalemate", "🤝", "draw");
    }
    actionBtn.textContent = "Play Again";
    actionBtn.classList.add("play-again");
  } else if (isInsufficientMaterial(state.board)) {
    isGameOver = true;
    stopClock();
    playSound("gameover");
    setStatus("Game Over");
    showResultOverlay("Draw", "Insufficient Material", "🤝", "draw");
    actionBtn.textContent = "Play Again";
    actionBtn.classList.add("play-again");
  } else {
    if (selectedTimeSec > 0) {
      hasClockStarted = true;
      startClock();
    }
    playSound(check ? "check" : move.capture ? "capture" : "move");
    const turnName = state.turn === "w" ? "White" : (currentMode === "bot" ? "Bot" : "Black");
    setStatus(check ? `${turnName} is in Check!` : `${turnName}'s Turn`, check);
  }

  renderBoard();

  if (!isGameOver && currentMode === "bot" && state.turn === "b") {
    isBotThinking = true;
    const diffLabel = currentDiff.charAt(0).toUpperCase() + currentDiff.slice(1);
    setStatus(`Bot (${diffLabel}) thinking...`);

    botTimer = setTimeout(() => {
      const botMove = chooseBotMove(state, currentDiff);
      isBotThinking = false;
      if (selectedTimeSec > 0 && hasClockStarted && !isGameOver) {
        tickClock();
      }
      if (botMove && !isGameOver) commitMove(botMove);
    }, 120);
  }
}

function undoMove() {
  if (isBotThinking || history.length === 0) return;

  const steps = currentMode === "bot" && state.turn === "w" && history.length >= 2 ? 2 : 1;
  for (let i = 0; i < steps; i++) {
    const prev = history.pop();
    state = prev.state;
    lastMove = prev.lastMove;
    clocks = { ...prev.clocks };
    moveLog.pop();
  }

  isGameOver = false;
  hideResultOverlay();
  selectedSq = null;
  legalMovesForSelected = [];
  actionBtn.textContent = "Retry";
  actionBtn.classList.remove("play-again");
  setStatus(`${state.turn === "w" ? "White" : "Black"}'s Turn`);

  if (moveLog.length === 0 || selectedTimeSec === 0) {
    stopClock();
    hasClockStarted = false;
  } else {
    hasClockStarted = true;
    startClock();
  }

  renderMoveHistory();
  renderBoard();
}

function resetGame() {
  clearTimeout(botTimer);
  stopClock();
  isBotThinking = false;
  pendingPromo = null;
  promoModal.classList.add("hidden");
  hideResultOverlay();

  state = createInitialState();
  history = [];
  moveLog = [];
  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = null;
  isGameOver = false;
  hasClockStarted = false;
  clocks = { w: selectedTimeSec * 1000, b: selectedTimeSec * 1000 };

  diffGroup.classList.toggle("disabled", currentMode === "pvp");
  actionBtn.textContent = "Retry";
  actionBtn.classList.remove("play-again");
  setStatus("White's Turn");
  renderMoveHistory();
  renderBoard();
}

// Mode segmented switch listeners
modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;
    resetGame();
  });
});

// Difficulty chip listeners
diffButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    diffButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentDiff = btn.dataset.diff;
    resetGame();
  });
});

// Time control chip listeners
timeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    timeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTimeSec = Number(btn.dataset.time);
    resetGame();
  });
});

flipBtn.addEventListener("click", () => {
  isFlipped = !isFlipped;
  renderBoard();
});

undoBtn.addEventListener("click", undoMove);
actionBtn.addEventListener("click", resetGame);
resultPlayBtn.addEventListener("click", resetGame);
resultDismissBtn.addEventListener("click", hideResultOverlay);

resetGame();
