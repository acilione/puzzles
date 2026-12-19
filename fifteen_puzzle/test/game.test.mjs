import assert from 'node:assert/strict';
import test from 'node:test';
import { isSolved, neighbours, restore, shuffle, slide, solvedBoard } from '../dist/game.js';

test('only an orthogonally adjacent tile can enter the empty square', () => {
  const board = slide(solvedBoard(), 12);
  assert.deepEqual(neighbours(11), [7, 15, 10]);
  assert.equal(slide(board, 13), null); // Next row, across the edge.
  assert.equal(slide(board, 15), null); // Diagonal.
  assert.equal(slide(board, 0), null);
  assert.equal(slide(board, 16), null);
  assert.ok(isSolved(slide(board, 12)));
  assert.equal(board[11], 0);
});

test('shuffled boards contain every tile, are solvable and start unfinished', () => {
  let seed = 314;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  for (let i = 0; i < 250; i++) {
    const board = shuffle(random);
    assert.deepEqual([...board].sort((a,b) => a-b), Array.from({length:16}, (_, n) => n));
    assert.equal(isSolved(board), false);
    assert.ok(restore({start:board, moves:[]}));
  }
});

test('a saved game replays to the same position, including the winning move', () => {
  const start = slide(solvedBoard(), 15);
  const game = restore({start, moves:[14, 14, 15]});
  assert.deepEqual(game.start, start);
  assert.deepEqual(game.moves, [14, 14, 15]);
  assert.deepEqual(game.board, solvedBoard());
  assert.deepEqual(game.position(1), slide(start, 14));
  assert.equal(game.undo(), 15);
  assert.deepEqual(game.board, start);
  assert.deepEqual(game.moves, [14, 14]);
  assert.equal(restore({start, moves:[1]}), null);
  assert.equal(restore({start, moves:[15, 14]}), null);
});

test('invalid and unreachable saved boards are rejected', () => {
  const unreachable = [...solvedBoard()];
  [unreachable[13], unreachable[14]] = [unreachable[14], unreachable[13]];
  for (const start of [unreachable, [1, 2], Array(16).fill(0), solvedBoard()]) {
    assert.equal(restore({ start, moves:[] }), null);
  }
  assert.equal(restore(null), null);
});
