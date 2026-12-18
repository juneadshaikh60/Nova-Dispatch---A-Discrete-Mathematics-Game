import React from 'react';
import {
  FileText,
  BookOpen,
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Code2
} from 'lucide-react';

export const AcademicProjectInfo: React.FC = () => {
  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 max-w-5xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-sky-400" />
          <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-200 to-indigo-400">
            ACADEMIC PROJECT REPORT
          </h1>
        </div>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Formal academic documentation for the Computer Engineering Discrete Mathematics subject.
        </p>
      </div>

      {/* Main Paper Content */}
      <div className="sci-card p-6 sm:p-8 rounded-2xl border border-sky-500/30 space-y-6 text-slate-300 font-sans text-xs sm:text-sm leading-relaxed">
        {/* Title & Metadata Header */}
        <div className="text-center border-b border-slate-800 pb-6 space-y-2">
          <h2 className="font-orbitron font-black text-2xl sm:text-3xl text-cyan-300">
            NOVA DISPATCH
          </h2>
          <div className="font-orbitron text-sm text-purple-300 tracking-wider">
            A Discrete Mathematics Strategy Simulator
          </div>
          <p className="text-xs font-mono text-slate-400 mt-2">
            Subject: Discrete Mathematics • Department of Computer Engineering
          </p>
        </div>

        {/* 1. Abstract */}
        <section className="space-y-2">
          <h3 className="font-orbitron font-bold text-base text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            1. Abstract
          </h3>
          <p className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 italic text-slate-200 font-serif">
            Discrete Mathematics is foundational to computer science, providing theoretical frameworks for graph networks, algorithm design, formal verification, and cryptography. However, students frequently encounter difficulties bridging abstract mathematical theorems with concrete algorithmic applications. <strong>Nova Dispatch</strong> addresses this pedagogical challenge by implementing a complete, browser-based interplanetary logistics strategy game where discrete mathematics is not merely decorative, but the fundamental governing engine of network topologies, cargo constraints, periodic gate synchronizations, and resource optimizations across all six curriculum units.
          </p>
        </section>

        {/* 2. Problem Statement */}
        <section className="space-y-2">
          <h3 className="font-orbitron font-bold text-base text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            2. Problem Statement
          </h3>
          <p>
            Traditional academic evaluations in Discrete Mathematics often rely on pencil-and-paper proofs and isolated formula evaluations that fail to illustrate real-time dynamic computational trade-offs. The problem is to design, develop, and deliver a fully functional, high-fidelity browser strategy simulator where university Discrete Mathematics concepts directly control drone payloads (Set Theory & Propositional Logic), routing corridors (Graph Theory & Dijkstra Algorithms), delivery sequences (Permutations & Combinations), communication frequencies (Graph Coloring & Pigeonhole Principle), periodic relativistic barriers (Modular Arithmetic & Chinese Remainder Theorem), and recursive demands (Recurrences & Generating Functions).
          </p>
        </section>

        {/* 3. Motivation & Objectives */}
        <section className="space-y-2">
          <h3 className="font-orbitron font-bold text-base text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            3. Motivation & Objectives
          </h3>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
            <li><strong>Authentic Gamification:</strong> Deliver commercial-grade strategy gameplay featuring interactive planetary graphs, moving drone couriers, and dynamic space events.</li>
            <li><strong>Strict Syllabus Fidelity:</strong> Exhaustively cover all six units and fourteen tutorial areas without omitting theoretical topics like Ramsey's theorem, Mantel's theorem, or non-homogeneous recurrences.</li>
            <li><strong>Independent Algorithm Architecture:</strong> Maintain a clean TypeScript library separating mathematical algorithms from UI rendering.</li>
            <li><strong>Verifiable Correctness:</strong> Integrate automated unit tests validating graph traversals, Chinese Remainder Theorem synchronization, and combinatorial counts.</li>
          </ul>
        </section>

        {/* 4. Software Architecture & Technology Stack */}
        <section className="space-y-2">
          <h3 className="font-orbitron font-bold text-base text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            4. Software Architecture & Technology Stack
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800">
              <strong className="text-cyan-400 block mb-1">Frontend Layer</strong>
              <div>React 18 + TypeScript</div>
              <div>Vite Fast Module Bundler</div>
              <div>Tailwind CSS + Custom Sci-Fi Theme</div>
              <div>Lucide React Icons</div>
            </div>
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800">
              <strong className="text-purple-400 block mb-1">Simulation & Graphics Layer</strong>
              <div>SVG Dynamic Vector Graph Engine</div>
              <div>Web Audio API Procedural Synthesizer</div>
              <div>Deterministic Tick Simulation Loop</div>
              <div>LocalStorage Persistence Engine</div>
            </div>
          </div>
        </section>

        {/* 5. Mathematical Foundations & Algorithm Mapping */}
        <section className="space-y-3">
          <h3 className="font-orbitron font-bold text-base text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            5. Mathematical Foundations & Algorithm Mapping
          </h3>

          <div className="space-y-2 font-mono text-xs">
            <div className="p-3 bg-slate-950/70 rounded-lg border border-slate-800">
              <span className="text-cyan-300 font-bold block mb-1">Unit 1 — Logic and Proofs</span>
              <p className="text-slate-300 font-sans">
                Set operations (union, intersection, difference, subsets) validate package compatibilities. Binary relations verify reflexivity, symmetry, and transitivity. Propositional logic checks safety invariants (e.g., radioactive cargo cannot co-exist with biological vaccines).
              </p>
            </div>

            <div className="p-3 bg-slate-950/70 rounded-lg border border-slate-800">
              <span className="text-purple-300 font-bold block mb-1">Unit 2 — Basic Counting</span>
              <p className="text-slate-300 font-sans">
                Calculates package selection combinations C(n, k), route ordering permutations P(n, k), and analyzes the four classical distributions of balls into bins using Stirling numbers of the second kind S(n, k).
              </p>
            </div>

            <div className="p-3 bg-slate-950/70 rounded-lg border border-slate-800">
              <span className="text-amber-300 font-bold block mb-1">Unit 3 — Advanced Combinatorial Techniques</span>
              <p className="text-slate-300 font-sans">
                Pigeonhole and Generalized Pigeonhole Principles guarantee minimum communication channel and docking bay overlap bounds. Ramsey's theorem R(3,3)=6, Mantel's theorem, Turán's theorem, and Erdős-Szekeres monotonic subsequences are explored through interactive workstations.
              </p>
            </div>

            <div className="p-3 bg-slate-950/70 rounded-lg border border-slate-800">
              <span className="text-emerald-300 font-bold block mb-1">Unit 4 — Recurrences & Generating Functions</span>
              <p className="text-slate-300 font-sans">
                Models demand surges through Fibonacci sequences, Catalan route numbers, and Derangements !n. Second-order homogeneous linear recurrences are solved via characteristic roots, and generating functions perform constrained cargo partition counts via polynomial convolution.
              </p>
            </div>

            <div className="p-3 bg-slate-950/70 rounded-lg border border-slate-800">
              <span className="text-sky-300 font-bold block mb-1">Unit 5 — Modular Arithmetic</span>
              <p className="text-slate-300 font-sans">
                Powers the periodic relativistic time gates. Euclidean algorithm computes GCDs, Extended Euclidean finds modular inverses, and the generalized Chinese Remainder Theorem calculates simultaneous gate alignment times (e.g., t ≡ 2 mod 3, t ≡ 3 mod 5, t ≡ 2 mod 7 yields t = 23 mod 105).
              </p>
            </div>

            <div className="p-3 bg-slate-950/70 rounded-lg border border-slate-800">
              <span className="text-indigo-300 font-bold block mb-1">Unit 6 — Graph Theory</span>
              <p className="text-slate-300 font-sans">
                The core backbone of the galaxy map. Provides interactive Adjacency Matrix, Incidence Matrix, and Adjacency List inspection. Traverses networks via Dijkstra's shortest path, checks Eulerian degree parity, identifies Hamiltonian paths, verifies bipartiteness with odd-cycle detection, and computes maximum bipartite matching via Kuhn's augmenting paths.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Testing Methodology */}
        <section className="space-y-2">
          <h3 className="font-orbitron font-bold text-base text-cyan-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            6. Testing Methodology & Verification
          </h3>
          <p>
            Mathematical correctness was verified using automated unit tests implemented with Vitest. Test suites independently validate graph representations, Dijkstra shortest path distances, bipartite odd-cycle detection, Kuhn's maximum bipartite matching, Chinese Remainder Theorem solutions for both coprime and non-coprime systems, Catalan numbers, Derangements, and Turán graph bounds.
          </p>
        </section>
      </div>
    </div>
  );
};

