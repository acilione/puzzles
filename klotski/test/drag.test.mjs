import assert from 'node:assert/strict';
import test from 'node:test';
import { DragPath } from '../dist/drag.js';
import { initial } from '../dist/game.js';

function drag(id, points) {
  const path = new DragPath(initial(), id);
  for (const [x, y] of points) path.track(x, y);
  return path.finish();
}

test('the B4 soldier can turn at B5 in one drag, including a fast diagonal swipe', () => {
  const expected = [{id:6, dir:'down', steps:1}, {id:6, dir:'right', steps:1}];
  assert.deepEqual(drag(6, [[1, 3.4], [1, 4], [1.5, 4], [2, 4]]), expected);
  assert.deepEqual(drag(6, [[2, 4]]), expected);
  assert.deepEqual(drag(6, [[1.7, 3.65]]), expected);
});

test('a straight two-cell slide is one move and stops at the next block', () => {
  assert.deepEqual(drag(8, [[0.8, 4], [1, 4], [5, 4]]), [{id:8, dir:'right', steps:2}]);
});

test('repeated B4–C5 round trips count only the path left at release', () => {
  const roundTrips = [[2, 4], [1, 3], [2, 4], [1, 3]];
  assert.deepEqual(drag(6, roundTrips), []);
  assert.deepEqual(drag(6, [...roundTrips, [2, 4]]), [
    {id:6, dir:'down', steps:1}, {id:6, dir:'right', steps:1}
  ]);
  assert.deepEqual(drag(6, [...roundTrips, [2, 4], [1, 4]]), [{id:6, dir:'down', steps:1}]);
});

test('backtracking shortens a straight slide, including the final snap', () => {
  assert.deepEqual(drag(8, [[2, 4], [1.4, 4]]), [{id:8, dir:'right', steps:1}]);
  assert.deepEqual(drag(8, [[2, 4], [0.35, 4]]), []);
  assert.deepEqual(drag(8, [[2, 4], [0, 4], [0.35, 4]]), []);
});

test('the goal can be pulled back from the exit before release', () => {
  const state = initial();
  state[1] = {x:1, y:2};
  state[4] = {x:1, y:0};
  state[6] = {x:1, y:1};
  state[7] = {x:2, y:1};
  const path = new DragPath(state, 1);
  assert.deepEqual(path.track(1, 3), {x:1, y:3});
  assert.deepEqual(path.track(1, 2), {x:1, y:2});
  assert.deepEqual(path.finish(), []);
});

test('taps, jitter and blocked moves leave the history empty', () => {
  assert.deepEqual(drag(6, [[1, 3]]), []);
  assert.deepEqual(drag(6, [[1.03, 3.1]]), []);
  assert.deepEqual(drag(6, [[2, 3]]), []);
  assert.deepEqual(drag(1, [[3, 5]]), []);
});

test('short swipes advance one cell and longer slides round to the nearest cell', () => {
  assert.deepEqual(drag(8, [[0.3, 4]]), [{id:8, dir:'right', steps:1}]);
  assert.deepEqual(drag(8, [[1.4, 4]]), [{id:8, dir:'right', steps:1}]);
  assert.deepEqual(drag(8, [[1.6, 4]]), [{id:8, dir:'right', steps:2}]);
});
