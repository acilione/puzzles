// The sliding puzzles return a new board for each legal move. Keep those
// boards indexed by move number so seeking and undo never have to replay.
export class MoveHistory {
    positions;
    stack = [];
    apply;
    constructor(start, apply) {
        this.positions = [start];
        this.apply = apply;
    }
    get start() { return this.positions[0]; }
    get moves() { return this.stack; }
    get board() { return this.positions[this.stack.length]; }
    position(step) {
        return step === null ? this.board : this.positions[step];
    }
    play(move) {
        const next = this.apply(this.board, move);
        if (next === null)
            return false;
        this.stack.push(move);
        this.positions.push(next);
        return true;
    }
    undo() {
        if (!this.stack.length)
            return;
        this.positions.pop();
        return this.stack.pop();
    }
    clear() {
        this.positions.length = 1;
        this.stack.length = 0;
    }
}
