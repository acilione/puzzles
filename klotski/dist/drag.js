import { directions, slide } from './game.js';
// Distances are measured in cells so touch and mouse use the same snap points.
const dragSlop = 0.07;
const snapDistance = 0.78;
const cornerDistance = 0.55;
const shortSwipe = 0.27;
export class DragPath {
    hasTravelled = false;
    steps = [];
    id;
    state;
    axis = null;
    pending = null;
    constructor(state, id) {
        this.id = id;
        this.state = state;
    }
    nextState(dir) {
        const { x, y } = this.state[this.id];
        const { dx, dy } = directions[dir];
        // Reuse a visited position so even a preview at the exit can be retraced.
        const visited = this.steps.find(({ from }) => from[this.id].x === x + dx && from[this.id].y === y + dy);
        return visited?.from ?? slide(this.state, { id: this.id, dir, steps: 1 });
    }
    advance(dir, next) {
        const index = this.steps.findIndex(({ from }) => from === next);
        if (index >= 0)
            this.steps.length = index;
        else
            this.steps.push({ from: this.state, dir });
        this.state = next;
        this.hasTravelled = true;
        this.axis = null;
    }
    // Follow the pointer one legal cell at a time, including turns between samples.
    track(x, y) {
        this.pending = null;
        while (true) {
            const cell = this.state[this.id];
            const dx = x - cell.x, dy = y - cell.y;
            const horizontal = dx < 0 ? 'left' : 'right';
            const vertical = dy < 0 ? 'up' : 'down';
            const nextX = dx ? this.nextState(horizontal) : null;
            const nextY = dy ? this.nextState(vertical) : null;
            const ax = nextX ? Math.abs(dx) : 0;
            const ay = nextY ? Math.abs(dy) : 0;
            // Keep the lane stable mid-cell. Near its centre the pointer can choose either lane.
            if ((this.axis === 'x' && ax < shortSwipe) || (this.axis === 'y' && ay < shortSwipe))
                this.axis = null;
            if (Math.max(ax, ay) < dragSlop)
                return cell;
            this.axis ??= ax >= ay ? 'x' : 'y';
            const dir = this.axis === 'x' ? horizontal : vertical;
            const next = this.axis === 'x' ? nextX : nextY;
            if (!next)
                return cell;
            const distance = this.axis === 'x' ? ax : ay;
            // When the pointer is inside a diagonal neighbour, snap into the corner
            // early so a rounded turn works even with an off-centre grip.
            const cuttingCorner = Math.min(Math.abs(dx), Math.abs(dy)) > cornerDistance;
            if (distance < snapDistance && !cuttingCorner) {
                this.pending = { dir, distance, next };
                return { x: cell.x + directions[dir].dx * distance, y: cell.y + directions[dir].dy * distance };
            }
            this.advance(dir, next);
        }
    }
    finish() {
        if (this.pending) {
            const { dir, distance, next } = this.pending;
            // A short swipe can start a move. Once travelling, settle on the nearest cell.
            const threshold = this.hasTravelled ? 0.5 : shortSwipe;
            if (distance >= threshold)
                this.advance(dir, next);
            this.pending = null;
        }
        const moves = [];
        for (const { dir } of this.steps) {
            const last = moves.at(-1);
            if (last?.dir === dir)
                moves[moves.length - 1] = { ...last, steps: last.steps + 1 };
            else
                moves.push({ id: this.id, dir, steps: 1 });
        }
        return moves;
    }
}
