// Public illustrative rules; no wallets, network requests, or financial logic.
export const emptyBoard = () => Array(9).fill(null);

const directions = [
  [-1, 0, 0, 2],
  [0, 1, 1, 3],
  [1, 0, 2, 0],
  [0, -1, 3, 1],
];

export function placeCard(board, cell, owner, edges) {
  if (!Array.isArray(board) || board.length !== 9) throw new Error('Invalid board');
  if (!Number.isInteger(cell) || cell < 0 || cell >= 9 || board[cell] !== null) {
    throw new Error('Cell must be empty and within the board');
  }
  if (!['A', 'B'].includes(owner)) throw new Error('Unknown player');
  if (!Array.isArray(edges) || edges.length !== 4 ||
      edges.some(v => !Number.isInteger(v) || v < 1 || v > 10)) {
    throw new Error('Four edge values between 1 and 10 required');
  }
  const next = board.map(card => card ? { owner: card.owner, edges: [...card.edges] } : null);
  next[cell] = { owner, edges: [...edges] };
  const row = Math.floor(cell / 3), col = cell % 3;
  for (const [dr, dc, ownEdge, opposingEdge] of directions) {
    const r = row + dr, c = col + dc;
    if (r < 0 || r >= 3 || c < 0 || c >= 3) continue;
    const adjacent = next[r * 3 + c];
    if (adjacent && adjacent.owner !== owner && edges[ownEdge] > adjacent.edges[opposingEdge]) {
      adjacent.owner = owner;
    }
  }
  return next;
}

export function result(board) {
  const A = board.filter(card => card?.owner === 'A').length;
  const B = board.filter(card => card?.owner === 'B').length;
  return { A, B, full: A + B === 9, winner: A + B === 9 ? (A > B ? 'A' : 'B') : null };
}
