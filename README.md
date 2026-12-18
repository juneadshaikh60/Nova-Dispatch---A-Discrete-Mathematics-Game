# NOVA DISPATCH — A Discrete Mathematics Game

![Nova Dispatch](https://img.shields.io/badge/Nova%20Dispatch-Discrete%20Mathematics-00f3ff?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Fully%20Playable-10b981?style=for-the-badge)
![Syllabus Coverage](https://img.shields.io/badge/Syllabus%20Coverage-100%25-f59e0b?style=for-the-badge)
![Build](https://img.shields.io/badge/Build-Passing-emerald?style=for-the-badge)

> **Academic Course Project**: Computer Engineering — Discrete Mathematics  
> **Architecture**: React 18, TypeScript, Vite, SVG Graph Simulation Engine, Web Audio API Synthesizer, Vitest

---

## 🚀 Overview

**Nova Dispatch** is a commercial-quality, browser-based futuristic interplanetary logistics strategy game designed specifically to demonstrate and apply every core concept of the university **Discrete Mathematics** syllabus.

Rather than presenting isolated quizzes or static slides, Nova Dispatch integrates discrete mathematical structures directly into its core gameplay mechanics:
- **Planetary Networks as Graphs $G = (V, E)$**: 8 primary planetary stations (Terra, Nova Prime, Orion, Vega, Aurora, Titan, Kepler, Helios) connected via directed hyperlanes and bidirectional corridors.
- **Payload Sets & Propositional Logic Constraints**: Drones enforce cargo weight bounds $\sum w_i \le C_{\text{drone}}$ and propositional safety invariants (e.g., $\text{Radioactive} \land (\text{Medical} \lor \text{Fragile}) \to \text{False}$).
- **Combinatorics & Balls in Bins**: Calculates combinations $\binom{n}{k}$, route permutations $P(n, k)$, and distributions of distinguishable cargo into distinct drone bins using Stirling numbers $S(n, k)$.
- **Relativistic Periodic Time Gates & Modular Arithmetic**: Transport routes open periodically based on modular schedules ($t \equiv r \pmod m$). Multi-gate relay paths require solving systems of congruences via the **Chinese Remainder Theorem** ($t \equiv 2 \pmod 3, t \equiv 3 \pmod 5, t \equiv 2 \pmod 7 \implies t = 23 \pmod{105}$).
- **Augmenting Path Bipartite Matching**: Automatically pairs couriers with compatible shipments using Kuhn's augmenting path algorithm.
- **Dynamic Graph Rerouting**: Real-time route interruptions, solar storms, and congestion require on-the-fly re-routing via Dijkstra's shortest path algorithm.

---

## 🎮 Complete Game Screens

1. **Screen 1 — Main Menu**:
   - Cinematic space background with orbital pathways and warp particles.
   - Narrative briefing introducing the Commander of Nova Dispatch.
   - Start New Game, Continue Game (auto-saved to LocalStorage), Mission Selection, Math Atlas, Advanced Lab, Syllabus Tracker, Tutorials, Academic Info, and Settings.

2. **Screen 2 — Galaxy Map**:
   - Fully interactive vector canvas displaying all 8 planetary stations and transit lanes.
   - Station telemetry and corridor capacity inspector.
   - **Topology Inspector**: Displays real-time **Adjacency Matrix**, **Incidence Matrix**, **Adjacency List**, vertex degrees ($\text{in-deg}, \text{out-deg}$), connected components, Eulerian/Hamiltonian path validation, and Euler planarity bounds ($E \le 3V - 6$).

3. **Screen 3 — Mission Preparation**:
   - Drone hangar: **Aegis-1** (Heavy Bulk Freighter), **Vanguard-X** (Hyper-Interceptor), **Zephyr-III** (Hazard Shielded Courier).
   - Cargo bay management with real-time constraint validation and detailed mathematical violation warnings.
   - Combinatorics summary panel and **Bipartite Auto-Match** (Kuhn's algorithm).
   - Dijkstra route preview and AU distance estimation.

4. **Screen 4 — Live Gameplay**:
   - Tick-based simulation engine with accurate game clock ($T$).
   - Real moving delivery drones between vertices along graph edges.
   - Dynamic route events (solar flares, route congestion, gate frequency shifts).
   - Chinese Remainder Theorem synchronization HUD with live gate alignment countdowns.
   - Simulation playback speed controls (Pause, 1x, 2x, 4x).

5. **Screen 5 — Mission Results**:
   - Breakdown of delivered, delayed, and failed payloads.
   - Objective score algorithm factoring base rewards, on-time bonuses, speed bonuses, energy efficiency, and delay penalties.
   - Bronze, Silver, Gold rank badges and unlockable achievements with victory confetti.

---

## 📚 Complete Syllabus Integration (All 6 Units)

### Unit 1: Logic and Proofs
- **Basic Set Theory**: Union, intersection, difference, subsets, power set, Cartesian products.
- **Relations**: Binary compatibility relation $R \subseteq \text{Drone} \times \text{Package}$ with reflexivity, symmetry, and transitivity checks.
- **Functions**: Mapping packages to destinations; verifying injectivity, surjectivity, and bijectivity.
- **Propositional Logic**: Boolean expressions enforcing hazard safety invariants.
- **Proof Techniques**: Direct proof, Contraposition, Contradiction, and Counterexamples in Advanced Lab #23.
- **Mathematical Induction & Strong Induction**: Step-by-step inductive demonstrations.
- **Program Correctness**: Loop invariants, pre-conditions, and post-conditions verified in dispatch algorithms.

### Unit 2: Basic Counting
- **Counting Principles**: Sum rule and product rule for dispatch choices.
- **Permutations & Combinations**: $P(n, k)$ delivery waypoints and $C(n, k)$ package selections.
- **Generalized Permutations/Combinations**: Repetition with replacement, multinomial coefficients $\frac{n!}{n_1! n_2! \dots n_k!}$, stars and bars $\binom{n+k-1}{k}$.
- **Balls and Bins**: The 4 classical distributions analyzed using Stirling numbers of the second kind $S(n, k)$ and integer partitions.
- **Binomial Coefficients**: Pascal's Triangle generation up to row 10 and combinatorial identity demonstrations.
- **Double Counting**: Handshaking Lemma $\sum \deg(v) = 2|E|$ verified dynamically.

### Unit 3: Advanced Combinatorial Techniques
- **Pigeonhole Principle & Generalized PHP**: Minimum channel overlap guarantees $\lceil n / k \rceil$.
- **Ramsey's Theorem $R(3, 3) = 6$**: Interactive complete graph $K_6$ edge coloring demonstrating unavoidable monochromatic $K_3$ triangles.
- **Mantel's Theorem**: Maximum triangle-free edges $\lfloor n^2 / 4 \rfloor$ and extremal bipartite graph $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$.
- **Turán's Theorem**: Edge bounds for graphs avoiding complete subgraphs $K_{r+1}$.
- **Erdős–Szekeres Theorem**: Guaranteed monotonic subsequences of length $r$ or $s$ in sequences of length $(r-1)(s-1)+1$.
- **Inclusion-Exclusion & Venn Diagrams**: 3-set cardinalities and disjoint region calculations.
- **Derangements**: Arrangement puzzle where no item remains in place ($!n$).
- **Primes up to $n$**: Prime counting function $\pi(n)$ via Sieve of Eratosthenes.
- **Onto Functions**: Surjective assignments calculated via Inclusion-Exclusion.
- **Euler's Phi Function**: $\phi(n) = n \prod (1 - 1/p)$ and coprime residue generation.

### Unit 4: Recurrences & Generating Functions
- **Recurrence Relations**: Demand modeling and battery decay state transitions.
- **Fibonacci & Catalan Numbers**: $C_n = \frac{1}{n+1} \binom{2n}{n}$ for valid routing paths and binary trees.
- **Tower of Hanoi**: Optimal recursive move sequence generation ($2^n - 1$ moves).
- **Integer Partitions**: Calculation of $p(n)$ via generating dynamic programming.
- **Linear Recurrences**: Characteristic roots ($r_1, r_2$) and closed-form equations for homogeneous and non-homogeneous recurrences.
- **Generating Functions**: Polynomial multiplication and constrained cargo distributions.

### Unit 5: Modular Arithmetic
- **Division Algorithm**: $a = q \cdot b + r$ with $0 \le r < |b|$.
- **Euclidean & Extended Euclidean Algorithm**: Step-by-step GCD trace and Bézout coefficients $ax + by = \gcd(a, b)$.
- **Modular Inverses**: Finding $x$ such that $ax \equiv 1 \pmod m$.
- **Fundamental Theorem of Arithmetic**: Unique prime factorization $n = \prod p_i^{a_i}$.
- **Fermat's Little Theorem**: $a^{p-1} \equiv 1 \pmod p$ verification.
- **Chinese Remainder Theorem (CRT)**: Solves systems of periodic time gates ($t \equiv r_i \pmod{m_i}$) for both coprime and non-coprime moduli, detecting incompatible systems.

### Unit 6: Graph Theory
- **Graph Representations**: Adjacency list, Adjacency matrix, Incidence matrix.
- **Degrees & Components**: Vertex degrees, in-degree, out-degree, and connected components.
- **Shortest Paths**: Dijkstra's algorithm with path reconstruction.
- **Eulerian & Hamiltonian Tours**: Degree parity validation for trails and circuits; backtracking search for Hamiltonian paths.
- **Bipartite Graphs & Odd Cycles**: Standard theorem: A graph is bipartite $\iff$ it contains NO odd-length cycle $\iff$ it is 2-colorable.
- **Maximum Bipartite Matching**: Kuhn's augmenting path algorithm.
- **Graph Coloring**: Welsh-Powell greedy coloring allocating communication frequencies with chromatic number $\chi(G)$.
- **Planar Graph Edge Bounds**: $E \le 3V - 6$ Euler planarity theorem.

---

## 🎯 Campaign Missions

1. **Mission 1 — First Contact** (Units 1 & 6): Establish initial conduit from Terra to Nova Prime; enforce set invariants and propositional logic.
2. **Mission 2 — Cargo Crisis** (Units 2 & 6): Partition volatile mining shipments using combinations $C(n, k)$ and route permutations $P(n, k)$.
3. **Mission 3 — Network Control** (Units 3 & 6): Match drones to shipments via Kuhn's algorithm and color conflicting communication nodes.
4. **Mission 4 — Time Gates** (Unit 5): Synchronize relativistic flux gates using the Chinese Remainder Theorem ($t \equiv 2 \pmod 3, t \equiv 3 \pmod 5, t \equiv 2 \pmod 7 \implies t = 23$).
5. **Mission 5 — Network Collapse** (Units 4 & 6): Re-route supply lines along an Eulerian trail and perform emergency package derangements ($!n$).
6. **Mission 6 — The Final Dispatch** (Capstone — Units 1-6): Deploy the entire 3-drone fleet simultaneously across 8 planetary hubs with shifting time gates, dynamic route events, and strict deadlines.

---

## 🛠️ Installation & Running Instructions

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Installation
Clone or navigate to the project directory:
```bash
cd E:\Nova-Dispatch
npm install
```

### Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### Automated Testing
Run the complete suite of Vitest mathematical unit tests:
```bash
npm test
```

### Production Build
Build the optimized production bundle:
```bash
npm run build
```

---

## 🧪 Automated Test Verification

All mathematical algorithms are verified through automated unit tests (`src/tests/algorithms.test.ts`):
- ✅ Graph construction, adjacency and incidence matrices
- ✅ Dijkstra shortest path and degree calculations
- ✅ Bipartite odd-cycle detection ($C_4$ vs $C_3$)
- ✅ Kuhn's maximum bipartite matching
- ✅ Eulerian trail and circuit degree parity
- ✅ Division algorithm, GCD trace, and Extended Euclidean algorithm
- ✅ Modular inverse existence and computation
- ✅ Chinese Remainder Theorem ($t \equiv 2 \pmod 3, t \equiv 3 \pmod 5, t \equiv 2 \pmod 7 \implies t = 23$)
- ✅ Incompatible congruence systems detection
- ✅ Permutations $P(n, k)$, Combinations $C(8, 3) = 56$, multinomial coefficients
- ✅ Balls and bins distributions and Stirling numbers
- ✅ Fibonacci sequence, Catalan numbers $C_0 \dots C_4$, Derangements $!0 \dots !5$
- ✅ Tower of Hanoi move sequence generation ($2^n - 1$)
- ✅ Polynomial multiplication for generating functions
- ✅ Generalized Pigeonhole Principle $\lceil n / k \rceil$
- ✅ Mantel's and Turán's extremal graph bounds
- ✅ Inclusion-Exclusion 3-set cardinalities and onto functions count

---

## 🏆 Summary

Nova Dispatch provides a comprehensive, engaging, and mathematically rigorous educational gaming experience demonstrating 100% of the university Discrete Mathematics curriculum.

