# Daily DSA Practice

A structured, interview-focused repository of **Data Structures & Algorithms** solutions written in modern **JavaScript (Node.js)**, maintained daily with clean code standards, complexity analysis, and automated unit tests.

![Language](https://img.shields.io/badge/Language-JavaScript%20(ES2024)-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Runtime](https://img.shields.io/badge/Runtime-Node.js%2024+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Solved](https://img.shields.io/badge/Solved-2%20%2F%2060-0A66C2?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-Passing-2EA44F?style=flat-square)

---

## 📊 Progress Dashboard

| Metric | Value |
| :--- | :--- |
| **Total Solved** | 2 / 60 |
| **Easy** | 2 |
| **Medium** | 0 |
| **Hard** | 0 |
| **Current Focus** | Arrays & Hashing |
| **Last Updated** | 2026-12-28 |

### Topic Breakdown

| # | Topic | Solved | Total | Status |
| :---: | :--- | :---: | :---: | :---: |
| 01 | Arrays & Hashing | 2 | 8 | 🟡 In Progress |
| 02 | Two Pointers | 0 | 5 | ⚪ Upcoming |
| 03 | Sliding Window | 0 | 5 | ⚪ Upcoming |
| 04 | Stack | 0 | 5 | ⚪ Upcoming |
| 05 | Binary Search | 0 | 5 | ⚪ Upcoming |
| 06 | Linked List | 0 | 6 | ⚪ Upcoming |
| 07 | Trees | 0 | 8 | ⚪ Upcoming |
| 08 | Heap / Priority Queue | 0 | 3 | ⚪ Upcoming |
| 09 | Backtracking | 0 | 4 | ⚪ Upcoming |
| 10 | Graphs | 0 | 5 | ⚪ Upcoming |
| 11 | Dynamic Programming | 0 | 6 | ⚪ Upcoming |

---

## ✅ Solved Problems Log

| Day | # | Problem | Topic | Difficulty | Time | Space | Solution |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | 001 | Two Sum | Arrays & Hashing | Easy | `O(n)` | `O(n)` | [Code](./solutions/01-arrays-and-hashing/001-two-sum/solution.js) · [Tests](./solutions/01-arrays-and-hashing/001-two-sum/solution.test.js) |
| 2 | 002 | Contains Duplicate | Arrays & Hashing | Easy | `O(n)` | `O(n)` | [Code](./solutions/01-arrays-and-hashing/002-contains-duplicate/solution.js) · [Tests](./solutions/01-arrays-and-hashing/002-contains-duplicate/solution.test.js) |

---

## 🗂️ Repository Structure

```text
daily-dsa/
├── README.md                 # Progress dashboard & solved problems log
├── ROADMAP.md                # Curated 60-problem interview roadmap
├── progress.json             # Structured tracker for daily updates
├── package.json              # Zero-dependency Node.js test runner setup
└── solutions/
    └── 01-arrays-and-hashing/
        └── 001-two-sum/
            ├── solution.js       # Clean solution with approach & complexity docs
            └── solution.test.js  # Unit tests covering standard & edge cases
```

---

## 🧪 Standards & Verification

Every solution committed to this repository follows these engineering standards:
- **Zero external dependencies** — pure modern JavaScript (ES modules).
- **Documented approach** — clear problem summary, intuition, time complexity, and space complexity.
- **Automated unit tests** — verified with Node's built-in `node:test` and `node:assert/strict` before every push.
- **Edge-case coverage** — duplicates, empty/single inputs, negative values, and boundary conditions.

Run all tests locally:

```bash
npm test
```

Run a single problem's tests:

```bash
node --test solutions/01-arrays-and-hashing/001-two-sum/solution.test.js
```
