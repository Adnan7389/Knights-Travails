
  // All possible knight moves (relative positions)
const moves = [
  [2, 1], [2, -1], [-2, 1], [-2, -1],
  [1, 2], [1, -2], [-1, 2], [-1, -2]
];

// ✅ Check if a position is inside the chessboard
function isValidPosition(x, y) {
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

// ✅ BFS algorithm to find shortest knight path
function knightMoves(start, end) {
  // Queue: each element = [currentPosition, pathSoFar]
  const queue = [[start, [start]]];
  const visited = new Set([start.toString()]);

  while (queue.length > 0) {
    const [currentPos, path] = queue.shift();
    const [cx, cy] = currentPos;

    // 🎯 If we've reached the destination → return path
    if (cx === end[0] && cy === end[1]) {
      return path;
    }

    // Explore all knight moves
    for (const [dx, dy] of moves) {
      const nx = cx + dx, ny = cy + dy;
      const newPos = [nx, ny];

      if (isValidPosition(nx, ny) && !visited.has(newPos.toString())) {
        visited.add(newPos.toString());
        queue.push([newPos, [...path, newPos]]);
      }
    }
  }

  return null; // Should never happen on a valid chessboard
}

// ✅ Nicely display result
function displayKnightMoves(start, end) {
  const path = knightMoves(start, end);
  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
  path.forEach(pos => console.log(pos));
  return path;
}

// --- 🔍 Test Cases ---
displayKnightMoves([0, 0], [1, 2]);
console.log('---');
displayKnightMoves([0, 0], [3, 3]);
console.log('---');
displayKnightMoves([3, 3], [0, 0]);
console.log('---');
displayKnightMoves([0, 0], [7, 7]);

// --- 🔍 Test Cases ---
displayKnightMoves([0, 0], [1, 2]);
console.log('---');
displayKnightMoves([0, 0], [3, 3]);
console.log('---');
displayKnightMoves([3, 3], [4, 3]);
console.log('---');
displayKnightMoves([0, 0], [7, 7]);
