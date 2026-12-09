export const size = 4;
const cellCount = size * size;
export type Board = readonly number[];

export function solvedBoard(): Board {
  return Array.from({ length: cellCount }, (_, index) => (index + 1) % cellCount);
}

export function isSolved(board: Board): boolean {
  return board.every((tile, index) => tile === (index + 1) % cellCount);
}

export function neighbours(index: number): number[] {
  const result: number[] = [];
  if (index >= size) result.push(index - size);
  if (index % size < size - 1) result.push(index + 1);
  if (index < cellCount - size) result.push(index + size);
  if (index % size > 0) result.push(index - 1);
  return result;
}

export function slide(board: Board, tile: number): Board | null {
  const empty = board.indexOf(0);
  const from = board.indexOf(tile);
  if (!neighbours(empty).includes(from)) return null;
  const next = [...board];
  next[empty] = tile;
  next[from] = 0;
  return next;
}

export function shuffle(random = Math.random): Board {
  let board = solvedBoard();
  let previousEmpty = -1;
  for (let i = 0; i < 96; i++) {
    const empty = board.indexOf(0);
    const choices = neighbours(empty).filter(index => index !== previousEmpty);
    const index = choices[Math.floor(random() * choices.length)];
    previousEmpty = empty;
    board = slide(board, board[index])!;
  }
  return isSolved(board) ? slide(board, 15)! : board;
}

function isPlayableBoard(value: unknown): value is Board {
  if (!Array.isArray(value) || value.length !== cellCount || new Set(value).size !== cellCount) return false;
  if (!value.every(tile => Number.isInteger(tile) && tile >= 0 && tile < cellCount)) return false;
  // On an even-width board the parity of inversions plus the empty row from the bottom is invariant.
  let parity = size - Math.floor(value.indexOf(0) / size);
  for (let i = 0; i < cellCount; i++) {
    for (let j = i + 1; j < cellCount; j++) {
      if (value[j] !== 0 && value[i] > value[j]) parity++;
    }
  }
  return parity % 2 === 1;
}

export interface Game {
  start: Board;
  board: Board;
  moves: number[];
}

export function newGame(): Game {
  const start = shuffle();
  return { start, board: start, moves: [] };
}

export function restore(value: unknown): Game | null {
  if (!value || typeof value !== 'object' || !('start' in value) || !('moves' in value)) return null;
  const { start, moves } = value;
  if (!isPlayableBoard(start) || isSolved(start) || !Array.isArray(moves)) return null;
  let board = start;
  for (const tile of moves) {
    if (isSolved(board)) return null;
    const next = slide(board, tile);
    if (!next) return null;
    board = next;
  }
  return { start, board, moves: [...moves] };
}
