export const size = 7;
export const center = 24;
export const holes = Array.from({ length: size * size }, (_, i) => i).filter(i => {
  const row = Math.floor(i / size), col = i % size;
  return (row >= 2 && row <= 4) || (col >= 2 && col <= 4);
});

export interface Jump { from: number; to: number }
export interface Game { pegs: ReadonlySet<number>; history: readonly Jump[] }

export function newGame(): Game {
  return { pegs: new Set(holes.filter(i => i !== center)), history: [] };
}

export function neighbour(from: number, dx: number, dy: number): number | undefined {
  const col = from % size + dx;
  const next = from + dx + dy * size;
  return col >= 0 && col < size && holes.includes(next) ? next : undefined;
}

const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];

export function destinations(pegs: ReadonlySet<number>, from: number): number[] {
  if (!pegs.has(from)) return [];
  const result: number[] = [];
  for (const [dx, dy] of directions) {
    const over = neighbour(from, dx, dy);
    if (over === undefined || !pegs.has(over)) continue;
    const to = neighbour(over, dx, dy);
    if (to !== undefined && !pegs.has(to)) result.push(to);
  }
  return result;
}

export function jump(game: Game, from: number, to: number): Game | null {
  if (!destinations(game.pegs, from).includes(to)) return null;
  const pegs = new Set(game.pegs);
  pegs.delete(from);
  pegs.delete((from + to) / 2);
  pegs.add(to);
  return { pegs, history: [...game.history, { from, to }] };
}

export function undo(game: Game): Game {
  const last = game.history.at(-1);
  if (!last) return game;
  const pegs = new Set(game.pegs);
  pegs.delete(last.to);
  pegs.add((last.from + last.to) / 2);
  pegs.add(last.from);
  return { pegs, history: game.history.slice(0, -1) };
}

export function outcome(pegs: ReadonlySet<number>): 'playing' | 'won' | 'stuck' {
  if (pegs.size === 1) return pegs.has(center) ? 'won' : 'stuck';
  return holes.some(from => destinations(pegs, from).length > 0) ? 'playing' : 'stuck';
}

// Replaying legal jumps restores the board and its undo history together.
export function restore(history: unknown): Game | null {
  if (!Array.isArray(history) || history.length > holes.length - 2) return null;
  let game = newGame();
  for (const move of history) {
    if (!move || !Number.isInteger(move.from) || !Number.isInteger(move.to)) return null;
    const next = jump(game, move.from, move.to);
    if (!next) return null;
    game = next;
  }
  return game;
}
