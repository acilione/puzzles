// The sliding puzzles return a new board for each legal move. Keep those
// boards indexed by move number so seeking and undo never have to replay.
export class MoveHistory<Board, Move> {
  private readonly positions: Board[];
  private readonly stack: Move[] = [];
  private readonly apply: (board: Board, move: Move) => Board | null;

  constructor(start: Board, apply: (board: Board, move: Move) => Board | null) {
    this.positions = [start];
    this.apply = apply;
  }

  get start() { return this.positions[0]; }
  get moves(): readonly Move[] { return this.stack; }
  get board() { return this.positions[this.stack.length]; }

  position(step: number | null): Board {
    return step === null ? this.board : this.positions[step];
  }

  play(move: Move): boolean {
    const next = this.apply(this.board, move);
    if (next === null) return false;
    this.stack.push(move);
    this.positions.push(next);
    return true;
  }

  undo(): Move | undefined {
    if (!this.stack.length) return;
    this.positions.pop();
    return this.stack.pop();
  }

  clear() {
    this.positions.length = 1;
    this.stack.length = 0;
  }
}
