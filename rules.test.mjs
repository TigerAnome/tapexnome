import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyBoard, placeCard, result } from './rules.mjs';

const card = (owner, edges = [1, 1, 1, 1]) => ({ owner, edges });

test('flips directly adjacent opposing cards using facing edges', () => {
  const board = emptyBoard();
  for (const i of [1, 3, 5, 7]) board[i] = card('B');
  const next = placeCard(board, 4, 'A', [3, 3, 3, 3]);
  assert.equal(result(next).A, 5);
  assert.equal(result(board).B, 4);
});

test('equal values do not flip', () => {
  const board = emptyBoard();
  board[1] = card('B', [1, 1, 5, 1]);
  assert.equal(placeCard(board, 4, 'A', [5, 1, 1, 1])[1].owner, 'B');
});

test('no diagonal or cascading flips', () => {
  const board = emptyBoard();
  board[0] = card('B');
  board[1] = card('B', [1, 1, 1, 10]);
  const next = placeCard(board, 4, 'A', [2, 2, 2, 2]);
  assert.equal(next[1].owner, 'A');
  assert.equal(next[0].owner, 'B');
});

test('does not wrap across a row boundary', () => {
  const board = emptyBoard();
  board[3] = card('B');
  const next = placeCard(board, 2, 'A', [9, 9, 9, 9]);
  assert.equal(next[3].owner, 'B');
});

test('rejects occupied cells and invalid card values', () => {
  const board = emptyBoard();
  board[0] = card('B');
  assert.throws(() => placeCard(board, 0, 'A', [1, 1, 1, 1]));
  assert.throws(() => placeCard(board, 1, 'A', [1, 11, 1, 1]));
});

test('returns winner only on a full board', () => {
  const board = Array.from({length: 9}, (_, i) => card(i < 5 ? 'A' : 'B'));
  assert.deepEqual(result(board), { A: 5, B: 4, full: true, winner: 'A' });
  board[8] = null;
  assert.equal(result(board).winner, null);
});
