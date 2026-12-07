<h1 align="center">Advanced Data Structures, interactive</h1>

<p align="center">
  An interactive companion to York University's <b>EECS 4101/5101 Advanced Data Structures</b>, taught by Prof. Andy Mirzaian.
  <br>
  Step through every algorithm, play against the adversaries, and drill the proofs and exercises the exams are built from.
</p>

<p align="center">
  <a href="https://danielchahine0.github.io/ads-course/"><b>Open the course &rarr;</b></a>
</p>

<p align="center">
  <img src="screenshots/home.png" alt="The course home page, with every chapter and its progress" width="900">
</p>

## What's inside

- **17 chapters and 146 lessons so far**, following the lecture slides deck by deck, with the professor's notation and pseudocode.
- **Step-through visualizers** for every algorithm, with the pseudocode line, the invariants and the potential function tracked at each step.
- **Proofs in layers**: the idea first, then the full argument, with each step linked back to the slide it comes from.
- **Every exercise from the decks**, with hints and worked (unofficial) solutions.
- **Quizzes, spaced-repetition flashcards and a cheat sheet** for each chapter.
- **A code playground** where you implement the data structures in TypeScript against a test suite.
- **The original slides** one click away from every lesson.
- Progress is saved in your browser and can be exported as JSON.

<p align="center">
  <img src="screenshots/fibonacci.png" alt="Stepping through DeleteMin and Consolidate on a Fibonacci heap" width="820">
  <br>
  <sub>DeleteMin and Consolidate on a Fibonacci heap, step by step, with the slide's amortized accounting filled in as it runs</sub>
</p>

<p align="center">
  <img src="screenshots/ackermann.png" alt="Unfolding Ackermann's function and computing its inverse" width="820">
  <br>
  <sub>Unfolding Ackermann's function and computing &alpha;(m, n) straight from its definition</sub>
</p>

## Chapters

### Phase I · Data structures

| | Chapter | Deck | Lessons |
|--:|---|--:|--:|
| 1 | [Amortization, Self-Adjustment, Competitiveness](https://danielchahine0.github.io/ads-course/ch/amortization) | 1 | 11 |
| 2 | [Self-Adjusting Lists: Move-to-Front](https://danielchahine0.github.io/ads-course/ch/move-to-front) | 2 | 7 |
| 3 | [Binary Trees, BSTs and Multi-way Search Trees](https://danielchahine0.github.io/ads-course/ch/search-trees) | 3 | 10 |
| 4 | [B-trees and 2-3-4 Trees](https://danielchahine0.github.io/ads-course/ch/b-trees) | 4 | 9 |
| 5 | [Red-Black Trees](https://danielchahine0.github.io/ads-course/ch/red-black) | 5 | 7 |
| 6 | [Splay Trees](https://danielchahine0.github.io/ads-course/ch/splay) | 6 | 7 |
| 7 | [Augmenting Data Structures](https://danielchahine0.github.io/ads-course/ch/augmentation) | 7 | 7 |
| 8A | [Priority Queues I: Heaps and Leftist Heaps](https://danielchahine0.github.io/ads-course/ch/leftist-heaps) | 8 | 9 |
| 8B | [Priority Queues II: Skew Heaps](https://danielchahine0.github.io/ads-course/ch/skew-heaps) | 8 | 5 |
| 8C | [Priority Queues III: Binomial Heaps](https://danielchahine0.github.io/ads-course/ch/binomial-heaps) | 8 | 7 |
| 8D | [Priority Queues IV: Fibonacci Heaps](https://danielchahine0.github.io/ads-course/ch/fibonacci-heaps) | 8 | 10 |
| 9 | [Disjoint Set Union](https://danielchahine0.github.io/ads-course/ch/union-find) | 9 | 11 |

### Phase II · Algorithmics

| | Chapter | Deck | Lessons |
|--:|---|--:|--:|
| 10 | [Computational Geometry Foundations](https://danielchahine0.github.io/ads-course/ch/geometry-foundations) | 10 | 9 |
| 11 | [Segment Intersection and Linear Programming](https://danielchahine0.github.io/ads-course/ch/intersection-lp) | 11 | 9 |
| 12 | [Polygon Triangulation](https://danielchahine0.github.io/ads-course/ch/triangulation) | 12 | 8 |
| 13 | [Convex Hull](https://danielchahine0.github.io/ads-course/ch/convex-hull) | 13 | 13 |
| 14 | [Closest Pair, Nearest Neighbours and Delaunay](https://danielchahine0.github.io/ads-course/ch/proximity) | 14 | 7 |
| 15A | Approximation I: Foundations | 15 | coming soon |
| 15B | Approximation II: Covering by Pricing | 15 | coming soon |
| 15C | Approximation III: The Travelling Salesman | 15 | coming soon |
| 15D | Approximation IV: k-Cluster | 15 | coming soon |
| 15E | Approximation V: 0/1 Knapsack | 15 | coming soon |

## About

This is an unofficial study resource, not affiliated with or endorsed by York University or Prof. Mirzaian.
The slide images and the wording of the exercises come from the course material; the lessons, visualizers and solutions are new.
The solutions are unofficial, so check them against the lectures.

Built with React, TypeScript, MDX and KaTeX.
This repository holds only the built site; it is replaced on every deploy.

<sub>Last deployed December 7, 2026.</sub>
