import assert from 'node:assert/strict';
import test from 'node:test';
import { initial, slide } from '../dist/game.js';
import { MoveHistory } from '../dist/shared/move-history.js';
import { MoveStore } from '../dist/shared/move-store.js';

const down = { id: 6, dir: 'down', steps: 1 };
const up = { ...down, dir: 'up' };
const right = { ...down, dir: 'right' };

test('review and undo use stored positions, including each stretch of a drag', () => {
  let calls = 0;
  const game = new MoveHistory(initial(), (board, move) => {
    calls++;
    return slide(board, move);
  });
  assert.equal(game.undo(), undefined);
  assert.equal(game.play(up), false);
  for (let i = 0; i < 5000; i++) game.play(i % 2 ? up : down);
  game.play(down);
  game.play(right);
  const live = game.board;
  assert.deepEqual(game.position(0), initial());
  assert.deepEqual(game.position(1), slide(initial(), down));
  assert.equal(game.position(null), live);
  assert.equal(game.moves.length, 5002);
  assert.deepEqual(game.undo(), right);
  assert.deepEqual(game.board[6], { x: 1, y: 4 });
  assert.equal(calls, 5003);
  game.play(up);
  assert.deepEqual(game.board, initial());
  game.clear();
  assert.equal(game.moves.length, 0);
  assert.equal(game.board, game.start);
});

function memoryStorage() {
  const data = new Map(), writes = [], blocked = new Set();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      get length() { return data.size; },
      getItem: key => data.get(key) ?? null,
      setItem(key, value) {
        if (blocked.has(key)) throw new Error('Storage full');
        writes.push(value.length);
        data.set(key, value);
      },
      removeItem: key => data.delete(key)
    }
  });
  return { data, writes, blocked };
}

test('legacy saves migrate once, then writes stay bounded across undo, branching and restart', () => {
  const { data, writes } = memoryStorage();
  const moves = Array.from({ length: 10000 }, (_, i) => i % 2 ? up : down);
  data.set('game', JSON.stringify(moves));
  const store = new MoveStore('game');
  assert.deepEqual(store.read(), moves);
  store.save(moves);
  assert.ok(data.size > 1);
  for (let i = 0; i < 300; i++) {
    moves.pop();
    writes.length = 0;
    store.save(moves);
    assert.equal(writes.length, 1);
    assert.ok(writes[0] < 5000);
  }
  assert.deepEqual(new MoveStore('game').read(), moves);
  for (let i = 0; i < 300; i++) {
    moves.push({ id: 8, dir: i % 2 ? 'left' : 'right', steps: 2 });
    writes.length = 0;
    store.save(moves);
    assert.ok(writes.length <= 2 && Math.max(...writes) < 5000);
  }
  assert.deepEqual(new MoveStore('game').read(), moves);
  store.save([]);
  assert.deepEqual([...data], [['game', '[]']]);
});

test('a shuffled start survives a long save and missing blocks are rejected', () => {
  const { data } = memoryStorage();
  const start = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,0,15];
  const moves = Array(512).fill(14);
  const store = new MoveStore('tiles');
  store.save(moves, start);
  assert.deepEqual(new MoveStore('tiles').read(), { start, moves });
  data.delete('tiles:0');
  assert.equal(new MoveStore('tiles').read(), null);
});

test('a failed migration keeps the old save and only retries unfinished blocks', () => {
  const { data, writes, blocked } = memoryStorage();
  const moves = Array.from({ length: 1024 }, (_, i) => i % 2 ? up : down);
  data.set('game', JSON.stringify(moves));
  const store = new MoveStore('game');
  blocked.add('game:5');
  store.save(moves);
  assert.deepEqual(new MoveStore('game').read(), moves);
  writes.length = 0;
  store.save([...moves, down]);
  assert.equal(writes.length, 0);
  blocked.clear();
  store.save([...moves, down]);
  assert.deepEqual(new MoveStore('game').read(), [...moves, down]);
});

test('branching after a failed undo save rewrites only the changed block and tail', () => {
  const { writes, blocked } = memoryStorage();
  const moves = Array.from({ length: 256 }, (_, i) => i % 2 ? up : down);
  const store = new MoveStore('game');
  store.save(moves);

  blocked.add('game');
  moves.pop();
  store.save(moves);
  assert.deepEqual(new MoveStore('game').read(), [...moves, up]);

  blocked.clear();
  writes.length = 0;
  moves.push(right);
  store.save(moves);
  assert.deepEqual(new MoveStore('game').read(), moves);
  assert.equal(writes.length, 2);
});

test('undo across uncommitted blocks discards stale moves and cleans up after recovery', () => {
  const { data, blocked } = memoryStorage();
  const moves = Array.from({ length: 256 }, (_, i) => i % 2 ? up : down);
  data.set('game', JSON.stringify(moves));
  const store = new MoveStore('game');
  blocked.add('game');
  store.save(moves);
  while (moves.length > 127) {
    moves.pop();
    store.save(moves);
  }
  assert.ok(data.has('game:1'));

  blocked.clear();
  moves.push(right);
  store.save(moves);
  assert.deepEqual(new MoveStore('game').read(), moves);
  assert.ok(!data.has('game:1'));
});

test('blocked storage does not prevent play', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, get() { throw new Error('Storage disabled'); }
  });
  const store = new MoveStore('blocked');
  assert.equal(store.read(), null);
  assert.doesNotThrow(() => store.save([down]));
});
