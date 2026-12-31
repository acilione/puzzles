// Only the last block changes during play. The main key holds that tail and
// the number of complete blocks, or the original save format for short games.
const blockSize = 128;
export class MoveStore {
    key;
    blocks = 0;
    cleanupEnd = 0;
    constructor(key) {
        this.key = key;
        // Another tab can replace the game or undo past a block boundary.
        // Rebuild our own prefix on the next save in that case.
        globalThis.addEventListener?.('storage', event => {
            if (event.key === null || event.key === key || event.key.startsWith(key + ':'))
                this.blocks = 0;
        });
    }
    read() {
        try {
            const saved = JSON.parse(localStorage.getItem(this.key) ?? 'null');
            if (!saved || !Object.hasOwn(saved, 'blocks'))
                return saved;
            const { blocks, moves, start } = saved;
            if (!Number.isSafeInteger(blocks) || blocks < 1 || blocks > localStorage.length ||
                !Array.isArray(moves) || moves.length > blockSize)
                return null;
            const all = [];
            for (let i = 0; i < blocks; i++) {
                const block = JSON.parse(localStorage.getItem(this.key + ':' + i) ?? 'null');
                if (!Array.isArray(block) || block.length !== blockSize)
                    return null;
                all.push(...block);
            }
            this.blocks = blocks;
            all.push(...moves);
            return start === undefined ? all : { start, moves: all };
        }
        catch {
            return null;
        }
    }
    // Call with the same game's stack after appending, undoing or clearing it.
    save(moves, start) {
        try {
            const blocks = Math.floor(moves.length / blockSize);
            // Undo invalidates whole blocks even if saving the shorter history fails.
            // Keep them on disk until the main key no longer references them.
            if (blocks < this.blocks) {
                this.cleanupEnd = Math.max(this.cleanupEnd, this.blocks);
                this.blocks = blocks;
            }
            // Remember each successful write even if a later one hits the quota.
            while (this.blocks < blocks) {
                const i = this.blocks;
                const block = moves.slice(i * blockSize, (i + 1) * blockSize);
                localStorage.setItem(this.key + ':' + i, JSON.stringify(block));
                this.blocks++;
            }
            const tail = moves.slice(blocks * blockSize);
            const saved = blocks ? { blocks, start, moves: tail } : start ? { start, moves: tail } : tail;
            localStorage.setItem(this.key, JSON.stringify(saved));
            for (let i = blocks; i < this.cleanupEnd; i++)
                localStorage.removeItem(this.key + ':' + i);
            this.cleanupEnd = 0;
        }
        catch { /* Continue in memory if storage is unavailable or full. */ }
    }
}
