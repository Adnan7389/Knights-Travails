# ♞ Knight’s Travails

A JavaScript implementation of the **Knight’s Travails** problem from [The Odin Project](https://www.theodinproject.com/lessons/javascript-knights-travails).

This project demonstrates how to use **graphs** and **breadth-first search (BFS)** to find the **shortest path** a knight can take between two positions on a standard chessboard.

---

## 🚀 Features

* Represents an 8×8 chessboard as an **implicit graph** (no explicit graph object needed).
* Calculates **all valid knight moves** without going off the board.
* Uses **BFS** to guarantee finding the shortest path.
* Tracks visited positions to prevent unnecessary revisits.
* Reconstructs and displays the full sequence of moves.
* Outputs the number of moves and the complete path.

---

## 📖 How It Works

* Each square (`[x, y]` with `0 ≤ x,y ≤ 7`) is treated as a **node**.
* Each valid knight move from a square is an **edge**.
* BFS explores moves **level by level** until the target square is reached.
* The first time the knight lands on the target → that’s the **shortest path**.

---

## 🧩 Example

```javascript
displayKnightMoves([3,3],[4,3]);
```

Output:

```
You made it in 3 moves! Here's your path:
[3,3]
[5,4]
[3,5]
[4,3]
```

---

## 📂 Project Structure

```txt
knights-travails/
├── knightsTravails.js   # Core implementation (BFS)
├── README.md            # Project documentation
```

---

## 🛠️ Tech Stack

* **JavaScript (ES6+)**
* Node.js (for running locally)

---

## ▶️ Usage

1. Clone this repo:

   ```bash
   git clone https://github.com/yourusername/knights-travails.git
   cd knights-travails
   ```

2. Run the script in Node:

   ```bash
   node knightsTravails.js
   ```

3. Try different test cases:

   ```javascript
   displayKnightMoves([0, 0], [7, 7]);
   displayKnightMoves([0, 0], [3, 3]);
   displayKnightMoves([3, 3], [0, 0]);
   ```

---

## 🎯 Learning Objectives

* Practice **graph theory** concepts (nodes, edges).
* Implement **BFS** for shortest path problems.
* Learn how to represent problems as **graphs** even without explicit graph objects.
* Gain experience with **queue data structures** and **visited sets**.

---

## 📌 Acknowledgments

* [The Odin Project](https://www.theodinproject.com/) for the project inspiration.
* BFS and graph traversal fundamentals.

---

Would you like me to also add a **diagram/ASCII chessboard visual example** in the README (to show knight moves step-by-step), or keep it text-based?

[Catch the Quantum Wave... Password: spinor](https://pulsr.co.uk/spinor.html)
