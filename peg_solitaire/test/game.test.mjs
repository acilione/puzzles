import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { center, destinations, holes, jump, newGame, outcome, restore, undo } from '../dist/game.js';

test('the 33-hole cross starts with four jumps into its empty center', () => {
  const game = newGame();
  assert.equal(holes.length, 33);
  assert.equal(game.pegs.size, 32);
  assert.equal(game.pegs.has(center), false);
  const moves = holes.flatMap(from => destinations(game.pegs, from).map(to => [from, to]));
  assert.deepEqual(moves, [[10, center], [22, center], [26, center], [38, center]]);
});

test('a jump removes the middle peg and undo restores the entire position', () => {
  const start = newGame();
  const moved = jump(start, 10, center);
  assert.equal(moved.pegs.size, 31);
  assert.equal(moved.pegs.has(10), false);
  assert.equal(moved.pegs.has(17), false);
  assert.equal(moved.pegs.has(center), true);
  assert.deepEqual(moved.history, [{ from: 10, to: center }]);
  assert.deepEqual(undo(moved), start);
  assert.deepEqual(restore(moved.history), moved);
});

test('jumps require a straight line, an occupied midpoint and an empty playable landing', () => {
  const game = newGame();
  for (const [from, to] of [[8, 24], [17, 24], [3, 24], [2, 4], [24, 10]]) {
    assert.equal(jump(game, from, to), null);
  }
  assert.equal(jump(jump(game, 10, center), center, 10), null);
  assert.deepEqual(destinations(new Set([19, 20]), 19), []); // Would wrap onto the next row.
  assert.deepEqual(destinations(new Set([16, 9]), 9), [23]);
  assert.deepEqual(destinations(new Set([22, 15]), 22), []); // Would land in a missing corner.
});

test('a full solution wins, survives a reload, and can be undone all the way back', () => {
  const jumps = [
    [10,24], [15,17], [2,16], [4,2], [17,15], [14,16], [18,4], [20,18],
    [23,9], [2,16], [21,23], [23,9], [25,11], [4,18], [27,25], [25,11],
    [37,23], [28,30], [30,16], [9,23], [23,25], [32,18], [11,25], [34,32],
    [31,33], [46,32], [25,39], [44,46], [46,32], [33,31], [38,24]
  ];
  let game = restore(jumps.map(([from, to]) => ({ from, to })));
  assert.deepEqual([...game.pegs], [center]);
  assert.equal(outcome(game.pegs), 'won');
  for (let i = 0; i < jumps.length; i++) {
    game = undo(game);
    assert.equal(outcome(game.pegs), 'playing');
  }
  assert.deepEqual(game, newGame());
});

test('the final two pegs can finish in the center or at the edge, with different outcomes', () => {
  const game = { pegs: new Set([31, 38]), history: [] };
  assert.equal(outcome(jump(game, 38, center).pegs), 'won');
  const offCenter = jump(game, 31, 45);
  assert.equal(outcome(offCenter.pegs), 'stuck');
  assert.deepEqual(undo(offCenter), game);
});

test('isolated pegs leave the game stuck even when one is in the center', () => {
  assert.equal(outcome(new Set([2, center])), 'stuck');
});

test('corrupt, oversized and impossible saved histories are rejected', () => {
  const first = { from: 10, to: center };
  for (const bad of [null, {}, [null], [{ from: '10', to: center }], [first, first], Array(32).fill(first)]) {
    assert.equal(restore(bad), null);
  }
  assert.deepEqual(restore([]), newGame());
});
