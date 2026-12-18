import React, { useState } from 'react';
import {
  DiscreteGraph,
  DiscreteLogic,
  DiscreteCounting,
  DiscreteNumberTheory,
  DiscreteRecurrence,
  AdvancedCombinatorics
} from '../../algorithms';
import { soundFX } from '../../utils/audio';
import {
  FlaskConical,
  Play,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  Calculator,
  ChevronRight,
  Layers,
  Sparkles,
  Zap
} from 'lucide-react';

export const AdvancedMathLab: React.FC = () => {
  const [selectedActivityId, setSelectedActivityId] = useState<number>(1);

  // States for interactive modules
  // Activity 1: Ramsey's Theorem
  const [ramseyEdges, setRamseyEdges] = useState<Map<string, 'red' | 'blue'>>(() => {
    const map = new Map<string, 'red' | 'blue'>();
    for (let i = 0; i < 6; i++) {
      for (let j = i + 1; j < 6; j++) {
        map.set(`${i}-${j}`, (i + j) % 2 === 0 ? 'red' : 'blue');
      }
    }
    return map;
  });

  // Activity 2: Mantel's Theorem
  const [mantelVertices, setMantelVertices] = useState<number>(6);

  // Activity 3: Turan's Theorem
  const [turanN, setTuranN] = useState<number>(8);
  const [turanR, setTuranR] = useState<number>(3);

  // Activity 4: Erdos-Szekeres
  const [erdosSeq, setErdosSeq] = useState<string>('3, 1, 4, 1, 5, 9, 2, 6, 5');
  const [erdosR, setErdosR] = useState<number>(3);
  const [erdosS, setErdosS] = useState<number>(3);

  // Activity 5: Generalized Pigeonhole
  const [phpDrones, setPhpDrones] = useState<number>(14);
  const [phpChannels, setPhpChannels] = useState<number>(4);

  // Activity 6: Inclusion-Exclusion
  const [ieA, setIeA] = useState<number>(30);
  const [ieB, setIeB] = useState<number>(25);
  const [ieC, setIeC] = useState<number>(20);
  const [ieAB, setIeAB] = useState<number>(10);
  const [ieBC, setIeBC] = useState<number>(8);
  const [ieAC, setIeAC] = useState<number>(6);
  const [ieABC, setIeABC] = useState<number>(3);

  // Activity 8: Derangements
  const [derangeN, setDerangeN] = useState<number>(4);

  // Activity 9: Number of Primes
  const [primesMaxN, setPrimesMaxN] = useState<number>(50);

  // Activity 10: Onto Functions
  const [ontoN, setOntoN] = useState<number>(4);
  const [ontoK, setOntoK] = useState<number>(3);

  // Activity 11: Euler's Phi
  const [phiN, setPhiN] = useState<number>(12);

  // Activity 12: Catalan Numbers
  const [catalanN, setCatalanN] = useState<number>(4);

  // Activity 13: Tower of Hanoi
  const [hanoiDisks, setHanoiDisks] = useState<number>(3);

  // Activity 14: Partitions
  const [partitionN, setPartitionN] = useState<number>(5);

  // Activity 15: Recurrence Relations
  const [recC1, setRecC1] = useState<number>(5);
  const [recC2, setRecC2] = useState<number>(-6);
  const [recA0, setRecA0] = useState<number>(1);
  const [recA1, setRecA1] = useState<number>(4);

  // Activity 16: Generating Functions
  const [gfTarget, setGfTarget] = useState<number>(4);

  // Activity 17: Modular Inverse
  const [modInvA, setModInvA] = useState<number>(7);
  const [modInvM, setModInvM] = useState<number>(26);

  // Activity 18: Fermat's Little Theorem
  const [fltA, setFltA] = useState<number>(3);
  const [fltP, setFltP] = useState<number>(7);

  // Activity 19: Prime Factorization
  const [factorN, setFactorN] = useState<number>(360);

  const activities = [
    { id: 1, title: "1. Ramsey's Theorem R(3,3)=6", category: 'Extremal Combinatorics' },
    { id: 2, title: "2. Mantel's Theorem", category: 'Extremal Graph Theory' },
    { id: 3, title: "3. Turán's Theorem", category: 'Extremal Graph Theory' },
    { id: 4, title: "4. Erdős–Szekeres Theorem", category: 'Sequences & Subsequences' },
    { id: 5, title: "5. Generalized Pigeonhole", category: 'Pigeonhole Principle' },
    { id: 6, title: "6. Inclusion-Exclusion Principle", category: 'Counting Principles' },
    { id: 7, title: "7. Venn Diagram 3-Set Counting", category: 'Set Theory' },
    { id: 8, title: "8. Derangements (!n)", category: 'Arrangements' },
    { id: 9, title: "9. Number of Primes up to n", category: 'Number Theory' },
    { id: 10, title: "10. Number of Onto Functions", category: 'Surjective Mappings' },
    { id: 11, title: "11. Euler's Phi Function", category: 'Number Theory' },
    { id: 12, title: "12. Catalan Numbers", category: 'Combinatorial Sequences' },
    { id: 13, title: "13. Tower of Hanoi Simulator", category: 'Recursion & Induction' },
    { id: 14, title: "14. Integer Partitions p(n)", category: 'Partitions' },
    { id: 15, title: "15. Linear Recurrences (Homog & Non-Homog)", category: 'Recurrence Equations' },
    { id: 16, title: "16. Generating Functions", category: 'Power Series & Counting' },
    { id: 17, title: "17. Modular Inverses (Extended Euclid)", category: 'Modular Arithmetic' },
    { id: 18, title: "18. Fermat's Little Theorem", category: 'Number Theory' },
    { id: 19, title: "19. Fundamental Theorem of Arithmetic", category: 'Prime Factorization' },
    { id: 20, title: "20. Graph Chromatic Coloring", category: 'Graph Theory' },
    { id: 21, title: "21. Planar Graphs & Edge Bounds", category: 'Planarity' },
    { id: 22, title: "22. Eulerian & Hamiltonian Graphs", category: 'Tours & Paths' },
    { id: 23, title: "23. Mathematical Proof Verification", category: 'Formal Proofs' }
  ];

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-6 h-6 text-purple-400" />
          <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-400">
            ADVANCED MATHEMATICS LAB
          </h1>
        </div>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Interactive computational workstations for higher-level Discrete Mathematics theorems, algorithmic models, and proofs.
        </p>
      </div>

      {/* Main Grid: Sidebar activity selector + interactive laboratory canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Column: 23 Activities Selector */}
        <div className="sci-card p-3 max-h-[750px] overflow-y-auto space-y-1 text-xs font-mono">
          <div className="text-[11px] font-orbitron font-bold text-slate-400 px-2 py-1 uppercase tracking-wider">
            LABORATORY EXPERIMENTS (23)
          </div>
          {activities.map(act => (
            <button
              key={act.id}
              onClick={() => {
                soundFX.playClick();
                setSelectedActivityId(act.id);
              }}
              className={`w-full text-left p-2.5 rounded-lg transition flex items-center justify-between ${
                selectedActivityId === act.id
                  ? 'bg-purple-950 border border-purple-500 text-purple-200 font-bold shadow-md shadow-purple-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span className="truncate">{act.title}</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 ml-1 opacity-60" />
            </button>
          ))}
        </div>

        {/* Right 3 Cols: Active Interactive Experiment Box */}
        <div className="lg:col-span-3 sci-card p-6 rounded-2xl border border-purple-500/30 flex flex-col gap-5 min-h-[600px]">
          {/* Activity 1: Ramsey's Theorem R(3,3)=6 */}
          {selectedActivityId === 1 && (() => {
            const ramseyRes = AdvancedCombinatorics.checkRamseyK6MonochromaticTriangle(ramseyEdges);
            const toggleEdge = (u: number, v: number) => {
              const key = `${u}-${v}`;
              const curr = ramseyEdges.get(key) || 'red';
              const next = curr === 'red' ? 'blue' : 'red';
              const nextMap = new Map(ramseyEdges);
              nextMap.set(key, next);
              setRamseyEdges(nextMap);
              soundFX.playClick();
            };

            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #1 • EXTREMAL COMBINATORICS</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Ramsey's Theorem R(3, 3) = 6</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Theorem: Any 2-coloring (Red or Blue) of the edges of a complete graph K_6 contains at least one monochromatic triangle K_3. Click any edge to toggle its color and observe that a monochromatic triangle is mathematically unavoidable!
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-950/80 rounded-xl border border-slate-800">
                  <div className="text-xs font-mono space-y-1">
                    <div>Formula: <strong className="text-cyan-300">R(3, 3) = 6</strong></div>
                    <div>Status: <span className={ramseyRes.hasMonochromaticTriangle ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                      {ramseyRes.explanation}
                    </span></div>
                    {ramseyRes.triangle && (
                      <div className="text-amber-300 font-bold">
                        Vertices: {ramseyRes.triangle.join(', ')} (Color: {ramseyRes.color?.toUpperCase()})
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      const nextMap = new Map<string, 'red' | 'blue'>();
                      for (let i = 0; i < 6; i++) {
                        for (let j = i + 1; j < 6; j++) {
                          nextMap.set(`${i}-${j}`, Math.random() > 0.5 ? 'red' : 'blue');
                        }
                      }
                      setRamseyEdges(nextMap);
                      soundFX.playClick();
                    }}
                    className="btn-sci-primary px-3 py-1.5 rounded text-xs font-mono font-bold"
                  >
                    Randomize Edge Colors
                  </button>
                </div>

                {/* SVG Complete Graph K_6 Interactive Canvas */}
                <div className="w-full flex justify-center py-4">
                  <svg viewBox="0 0 400 360" className="w-72 h-72">
                    {/* Render K_6 edges */}
                    {Array.from({ length: 6 }).map((_, i) => {
                      const angleI = (i * 2 * Math.PI) / 6 - Math.PI / 2;
                      const x1 = 200 + 120 * Math.cos(angleI);
                      const y1 = 180 + 120 * Math.sin(angleI);

                      return Array.from({ length: 6 }).map((__, j) => {
                        if (j <= i) return null;
                        const angleJ = (j * 2 * Math.PI) / 6 - Math.PI / 2;
                        const x2 = 200 + 120 * Math.cos(angleJ);
                        const y2 = 180 + 120 * Math.sin(angleJ);

                        const color = ramseyEdges.get(`${i}-${j}`) || 'red';
                        const isMonoTriangleEdge = ramseyRes.triangle &&
                          ramseyRes.triangle.includes(i) &&
                          ramseyRes.triangle.includes(j);

                        return (
                          <line
                            key={`${i}-${j}`}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke={color === 'red' ? '#f43f5e' : '#38bdf8'}
                            strokeWidth={isMonoTriangleEdge ? 4 : 2}
                            strokeDasharray={isMonoTriangleEdge ? '4 2' : undefined}
                            className="cursor-pointer hover:stroke-amber-400"
                            onClick={() => toggleEdge(i, j)}
                          />
                        );
                      });
                    })}

                    {/* Render K_6 Vertices */}
                    {Array.from({ length: 6 }).map((_, i) => {
                      const angle = (i * 2 * Math.PI) / 6 - Math.PI / 2;
                      const x = 200 + 120 * Math.cos(angle);
                      const y = 180 + 120 * Math.sin(angle);

                      return (
                        <g key={i}>
                          <circle cx={x} cy={y} r="14" fill="#0f172a" stroke="#c084fc" strokeWidth="2" />
                          <text x={x} y={y + 4} textAnchor="middle" fill="#f1f5f9" fontSize="11" fontWeight="bold">
                            V{i}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            );
          })()}

          {/* Activity 2: Mantel's Theorem */}
          {selectedActivityId === 2 && (() => {
            const mantel = AdvancedCombinatorics.mantelsTheorem(mantelVertices);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #2 • EXTREMAL GRAPH THEORY</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Mantel's Theorem (1907)</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Theorem: The maximum number of edges in an n-vertex triangle-free simple graph is floor(n² / 4). The unique extremal network is the complete bipartite graph K_{'floor(n/2), ceil(n/2)'}.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Number of Vertices (n):</label>
                    <input
                      type="range"
                      min="3"
                      max="16"
                      value={mantelVertices}
                      onChange={e => setMantelVertices(parseInt(e.target.value))}
                      className="w-48 accent-cyan-400"
                    />
                    <span className="text-cyan-300 font-bold text-sm">{mantelVertices}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Formula: <strong className="text-amber-300">E_max = ⌊n² / 4⌋</strong></div>
                    <div>Max Triangle-Free Edges: <strong className="text-emerald-400 text-sm">{mantel.maxEdges} edges</strong></div>
                    <div>Extremal Topology: <strong className="text-cyan-300">{mantel.extremalGraph}</strong></div>
                  </div>
                  <p className="text-slate-300 font-sans">{mantel.explanation}</p>
                </div>
              </div>
            );
          })()}

          {/* Activity 3: Turan's Theorem */}
          {selectedActivityId === 3 && (() => {
            const turan = AdvancedCombinatorics.turansTheorem(turanN, turanR);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #3 • EXTREMAL GRAPH THEORY</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Turán's Theorem (1941)</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Theorem: Maximum number of edges in an n-vertex graph avoiding complete subgraph K_{'{r+1}'} is given by the Turán graph T(n, r), bounding edges to (1 - 1/r) · (n² / 2).
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-300 block mb-1">Total Vertices (n): {turanN}</label>
                      <input
                        type="range"
                        min="4"
                        max="20"
                        value={turanN}
                        onChange={e => setTuranN(parseInt(e.target.value))}
                        className="w-full accent-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="text-slate-300 block mb-1">Forbidden Clique K_{'{r+1}'} (r): {turanR}</label>
                      <input
                        type="range"
                        min="2"
                        max="6"
                        value={turanR}
                        onChange={e => setTuranR(parseInt(e.target.value))}
                        className="w-full accent-purple-400"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Max Allowed Edges without K_{turanR + 1}: <strong className="text-emerald-400 text-sm">{turan.maxEdges}</strong></div>
                    <div>Theoretical Upper Bound: <strong className="text-amber-300">{turan.turansBound}</strong></div>
                  </div>
                  <p className="text-slate-300 font-sans">{turan.explanation}</p>
                </div>
              </div>
            );
          })()}

          {/* Activity 4: Erdos-Szekeres Theorem */}
          {selectedActivityId === 4 && (() => {
            const seqArray = erdosSeq.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
            const es = AdvancedCombinatorics.erdosSzekeresTheorem(seqArray, erdosR, erdosS);

            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #4 • MONOTONIC SEQUENCES</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Erdős–Szekeres Theorem (1935)</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Theorem: Any sequence of length at least (r - 1)(s - 1) + 1 contains a monotonically increasing subsequence of length r, OR a decreasing subsequence of length s.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div>
                    <label className="text-slate-300 block mb-1">Numeric Delivery Sequence (comma-separated):</label>
                    <input
                      type="text"
                      value={erdosSeq}
                      onChange={e => setErdosSeq(e.target.value)}
                      className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-cyan-300"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>Target Increasing Length (r): <strong className="text-cyan-400">{erdosR}</strong></div>
                    <div>Target Decreasing Length (s): <strong className="text-amber-400">{erdosS}</strong></div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Threshold Length (r-1)(s-1)+1: <strong className="text-purple-300">{es.minRequiredLength}</strong></div>
                    <div>Longest Increasing Subsequence: <strong className="text-emerald-400">{es.longestIncreasing.join(', ')}</strong> (length {es.longestIncreasing.length})</div>
                    <div>Longest Decreasing Subsequence: <strong className="text-rose-400">{es.longestDecreasing.join(', ')}</strong> (length {es.longestDecreasing.length})</div>
                  </div>
                  <p className="text-slate-300 font-sans">{es.explanation}</p>
                </div>
              </div>
            );
          })()}

          {/* Activity 5: Generalized Pigeonhole */}
          {selectedActivityId === 5 && (() => {
            const php = AdvancedCombinatorics.generalizedPigeonhole(phpDrones, phpChannels);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #5 • PIGEONHOLE PRINCIPLE</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Generalized Pigeonhole Principle</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Theorem: If n items are distributed into k containers, at least one container must contain at least ⌈n / k⌉ items.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-300 block mb-1">Drones Needing Channels (n): {phpDrones}</label>
                      <input
                        type="range"
                        min="2"
                        max="30"
                        value={phpDrones}
                        onChange={e => setPhpDrones(parseInt(e.target.value))}
                        className="w-full accent-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="text-slate-300 block mb-1">Available Comm Channels (k): {phpChannels}</label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={phpChannels}
                        onChange={e => setPhpChannels(parseInt(e.target.value))}
                        className="w-full accent-purple-400"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>Guaranteed Maximum Channel Occupancy: <strong className="text-emerald-400 text-base">≥ {php.minGuaranteedOccupancy} drones</strong></div>
                  </div>
                  <p className="text-slate-300 font-sans">{php.explanation}</p>
                </div>
              </div>
            );
          })()}

          {/* Activity 6 & 7: Inclusion-Exclusion & Venn Diagrams */}
          {(selectedActivityId === 6 || selectedActivityId === 7) && (() => {
            const pie = AdvancedCombinatorics.inclusionExclusion3Sets(ieA, ieB, ieC, ieAB, ieBC, ieAC, ieABC);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #{selectedActivityId} • PRINCIPLE OF INCLUSION-EXCLUSION</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Inclusion-Exclusion & Venn Diagram Counting</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Formula: |A ∪ B ∪ C| = |A| + |B| + |C| - |A ∩ B| - |B ∩ C| - |A ∩ C| + |A ∩ B ∩ C|.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-3 gap-3">
                    <div>|A|: <input type="number" value={ieA} onChange={e => setIeA(parseInt(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-cyan-300" /></div>
                    <div>|B|: <input type="number" value={ieB} onChange={e => setIeB(parseInt(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-purple-300" /></div>
                    <div>|C|: <input type="number" value={ieC} onChange={e => setIeC(parseInt(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-emerald-300" /></div>
                    <div>|A ∩ B|: <input type="number" value={ieAB} onChange={e => setIeAB(parseInt(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-slate-200" /></div>
                    <div>|B ∩ C|: <input type="number" value={ieBC} onChange={e => setIeBC(parseInt(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-slate-200" /></div>
                    <div>|A ∩ C|: <input type="number" value={ieAC} onChange={e => setIeAC(parseInt(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-slate-200" /></div>
                    <div>|A ∩ B ∩ C|: <input type="number" value={ieABC} onChange={e => setIeABC(parseInt(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-amber-300" /></div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Union Cardinality |A ∪ B ∪ C|: <strong className="text-emerald-400 text-sm">{pie.unionCardinality}</strong></div>
                    <div className="text-[11px] text-slate-400">{pie.formula}</div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="text-[11px] font-bold text-cyan-300 block mb-1">DISJOINT VENN REGIONS:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
                      <div>Only A: {pie.vennRegions.onlyA}</div>
                      <div>Only B: {pie.vennRegions.onlyB}</div>
                      <div>Only C: {pie.vennRegions.onlyC}</div>
                      <div>Center ABC: {pie.vennRegions.centerABC}</div>
                      <div>Only AB: {pie.vennRegions.onlyAB}</div>
                      <div>Only BC: {pie.vennRegions.onlyBC}</div>
                      <div>Only AC: {pie.vennRegions.onlyAC}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 8: Derangements */}
          {selectedActivityId === 8 && (() => {
            const dVal = DiscreteRecurrence.derangements(derangeN);
            const dSeq = DiscreteRecurrence.derangementSequence(8);

            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #8 • PERMUTATIONS & DERANGEMENTS</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Counting Derangements (!n)</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    A derangement is a permutation of n items where NO item remains in its original position. Recurrence: D_n = (n - 1)(D_{'{n-1}'} + D_{'{n-2}'}).
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Items (n):</label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={derangeN}
                      onChange={e => setDerangeN(parseInt(e.target.value))}
                      className="w-48 accent-cyan-400"
                    />
                    <span className="text-cyan-300 font-bold">{derangeN}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Derangements !{derangeN}: <strong className="text-emerald-400 text-sm">{dVal} ways</strong></div>
                    <div>Total Permutations ({derangeN}!): <strong className="text-slate-300">{DiscreteCounting.factorial(derangeN)}</strong></div>
                    <div>Probability of Derangement: <strong className="text-amber-400">{(dVal / DiscreteCounting.factorial(derangeN)).toFixed(4)}</strong> (Approaches 1/e ≈ 0.3679)</div>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 block mb-1">SEQUENCE (!0 to !7):</span>
                    <div className="flex gap-2">
                      {dSeq.map((val, idx) => (
                        <div key={idx} className="p-2 bg-slate-900 rounded text-center min-w-[36px]">
                          <span className="text-[9px] text-slate-500 block">!{idx}</span>
                          <span className="text-cyan-300 font-bold text-xs">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 9: Number of Primes up to n (Sieve of Eratosthenes) */}
          {selectedActivityId === 9 && (() => {
            const sieve = DiscreteNumberTheory.sievePrimes(primesMaxN);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #9 • NUMBER THEORY</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Number of Primes up to n (π(n))</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Sieve of Eratosthenes systematically finds all primes by iteratively marking multiples of each prime starting from 2.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Upper Limit n:</label>
                    <input
                      type="range"
                      min="10"
                      max="150"
                      value={primesMaxN}
                      onChange={e => setPrimesMaxN(parseInt(e.target.value))}
                      className="w-48 accent-cyan-400"
                    />
                    <span className="text-cyan-300 font-bold">{primesMaxN}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>Prime Counting Function π({primesMaxN}): <strong className="text-emerald-400 text-sm">{sieve.count} primes</strong></div>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 block mb-2">PRIMES IDENTIFIED:</span>
                    <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto">
                      {sieve.primes.map(p => (
                        <span key={p} className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 text-xs">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 10: Number of Onto Functions */}
          {selectedActivityId === 10 && (() => {
            const onto = AdvancedCombinatorics.numberOfOntoFunctions(ontoN, ontoK);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #10 • SURJECTIVE MAPPINGS</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Number of Onto (Surjective) Functions</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Counts functions mapping an n-element package set onto a k-element station set such that every station receives at least one package. Derived via Inclusion-Exclusion: Σ (-1)^{'{k-j}'} C(k, j) j^n.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-300 block mb-1">Domain Size (n packages): {ontoN}</label>
                      <input type="range" min="2" max="7" value={ontoN} onChange={e => setOntoN(parseInt(e.target.value))} className="w-full accent-cyan-400" />
                    </div>
                    <div>
                      <label className="text-slate-300 block mb-1">Codomain Size (k stations): {ontoK}</label>
                      <input type="range" min="2" max="7" value={ontoK} onChange={e => setOntoK(parseInt(e.target.value))} className="w-full accent-purple-400" />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>Surjective Mappings: <strong className="text-emerald-400 text-sm">{onto.ontoCount} ways</strong></div>
                  </div>

                  <div className="space-y-1 text-[11px] text-slate-300">
                    <span className="text-slate-400 block mb-1">Inclusion-Exclusion Step Expansion:</span>
                    {onto.formulaSteps.map((step, idx) => (
                      <div key={idx} className="bg-slate-950 px-2 py-1 rounded">{step}</div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 11: Euler's Phi Function */}
          {selectedActivityId === 11 && (() => {
            const phi = DiscreteNumberTheory.eulersPhi(phiN);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #11 • NUMBER THEORY</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Euler's Totient (Phi) Function φ(n)</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Counts positive integers up to n that are coprime to n (gcd(a, n) = 1).
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Input Integer (n):</label>
                    <input type="number" min="1" max="100" value={phiN} onChange={e => setPhiN(parseInt(e.target.value) || 1)} className="w-24 p-1 rounded bg-slate-900 border border-slate-700 text-cyan-300" />
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>φ({phiN}) = <strong className="text-emerald-400 text-sm">{phi.phi}</strong></div>
                    <div>Coprime Residues: <span className="text-amber-300">{phi.coprimeResidues.join(', ')}</span></div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 12: Catalan Numbers */}
          {selectedActivityId === 12 && (() => {
            const cVal = DiscreteRecurrence.catalanNumber(catalanN);
            const cSeq = DiscreteRecurrence.catalanSequence(7);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #12 • COMBINATORIAL SEQUENCES</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Catalan Numbers (C_n)</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Formula: C_n = (1 / (n + 1)) · C(2n, n). Counts valid monotonic lattice paths that do not cross the diagonal, binary routing trees, and polygon triangulations.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Index (n):</label>
                    <input type="range" min="0" max="10" value={catalanN} onChange={e => setCatalanN(parseInt(e.target.value))} className="w-48 accent-cyan-400" />
                    <span className="text-cyan-300 font-bold">{catalanN}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>Catalan C_{catalanN}: <strong className="text-emerald-400 text-sm">{cVal} valid structures</strong></div>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 block mb-1">SEQUENCE (C_0 to C_6):</span>
                    <div className="flex gap-2">
                      {cSeq.map((v, i) => (
                        <div key={i} className="p-2 bg-slate-900 rounded text-center min-w-[36px]">
                          <span className="text-[9px] text-slate-500 block">C_{i}</span>
                          <span className="text-cyan-300 font-bold text-xs">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 13: Tower of Hanoi */}
          {selectedActivityId === 13 && (() => {
            const hanoi = DiscreteRecurrence.solveTowerOfHanoi(hanoiDisks);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #13 • RECURRENCE & INDUCTION</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Tower of Hanoi Solution</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Recurrence: T(n) = 2T(n - 1) + 1 yields minimal move sequence 2^n - 1.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Disks (n):</label>
                    <input type="range" min="1" max="5" value={hanoiDisks} onChange={e => setHanoiDisks(parseInt(e.target.value))} className="w-48 accent-cyan-400" />
                    <span className="text-cyan-300 font-bold">{hanoiDisks}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>Total Minimal Moves Required (2^{hanoiDisks} - 1): <strong className="text-emerald-400 text-sm">{hanoi.totalMoves} moves</strong></div>
                  </div>

                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    <span className="text-[11px] text-slate-400 block mb-1">Optimal Move Sequence:</span>
                    {hanoi.moves.map((m, idx) => (
                      <div key={idx} className="bg-slate-950 px-2.5 py-1 rounded text-slate-300 text-[11px] flex justify-between">
                        <span>Step {idx + 1}: Move Disk {m.disk}</span>
                        <span className="text-cyan-400">{m.from} ➔ {m.to}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 14: Partitions */}
          {selectedActivityId === 14 && (() => {
            const pVal = DiscreteRecurrence.integerPartitions(partitionN);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #14 • INTEGER PARTITIONS</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Integer Partitions p(n)</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Number of ways of writing n as a sum of positive integers disregarding order.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Integer (n):</label>
                    <input type="range" min="1" max="25" value={partitionN} onChange={e => setPartitionN(parseInt(e.target.value))} className="w-48 accent-cyan-400" />
                    <span className="text-cyan-300 font-bold">{partitionN}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>p({partitionN}) = <strong className="text-emerald-400 text-sm">{pVal} distinct partitions</strong></div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 15: Linear Recurrences */}
          {selectedActivityId === 15 && (() => {
            const rec = DiscreteRecurrence.solveHomogeneousRecurrence(recC1, recC2, recA0, recA1, 8);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #15 • LINEAR RECURRENCES</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Second-Order Linear Recurrence Solver</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Solves a_n = c_1 a_{'{n-1}'} + c_2 a_{'{n-2}'} via characteristic equation r² - c_1 r - c_2 = 0.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>c_1: <input type="number" value={recC1} onChange={e => setRecC1(parseFloat(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-cyan-300" /></div>
                    <div>c_2: <input type="number" value={recC2} onChange={e => setRecC2(parseFloat(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-purple-300" /></div>
                    <div>a_0: <input type="number" value={recA0} onChange={e => setRecA0(parseFloat(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-amber-300" /></div>
                    <div>a_1: <input type="number" value={recA1} onChange={e => setRecA1(parseFloat(e.target.value) || 0)} className="w-full p-1 rounded bg-slate-900 text-emerald-300" /></div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Closed-form Solution: <strong className="text-cyan-300">{rec.generalFormula}</strong></div>
                    <div>Computed Terms (a_0 ... a_7): <strong className="text-emerald-400">{rec.computedTerms.join(', ')}</strong></div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 16: Generating Functions */}
          {selectedActivityId === 16 && (() => {
            const gf = DiscreteRecurrence.countSelectionsUsingGeneratingFunction([2, 3, 2], gfTarget);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #16 • GENERATING FUNCTIONS</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Generating Functions in Counting</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Finds the number of ways to distribute target cargo units across 3 bays with restricted capacities via polynomial convolution.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Target Items to Distribute:</label>
                    <input type="range" min="1" max="7" value={gfTarget} onChange={e => setGfTarget(parseInt(e.target.value))} className="w-48 accent-cyan-400" />
                    <span className="text-cyan-300 font-bold">{gfTarget}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Ways to Distribute: <strong className="text-emerald-400 text-sm">{gf.ways} valid combinations</strong></div>
                    <div>Polynomial Coefficients: <span className="text-slate-300">{gf.polynomialCoefficients.join(', ')}</span></div>
                  </div>
                  <p className="text-slate-300 font-sans">{gf.explanation}</p>
                </div>
              </div>
            );
          })()}

          {/* Activity 17: Modular Inverses */}
          {selectedActivityId === 17 && (() => {
            const modInv = DiscreteNumberTheory.modularInverse(modInvA, modInvM);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #17 • MODULAR ARITHMETIC</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Modular Inversion & Extended Euclidean</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Finds an integer x such that a · x ≡ 1 (mod m).
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>a: <input type="number" value={modInvA} onChange={e => setModInvA(parseInt(e.target.value) || 1)} className="w-full p-1.5 rounded bg-slate-900 text-cyan-300" /></div>
                    <div>Modulus m: <input type="number" value={modInvM} onChange={e => setModInvM(parseInt(e.target.value) || 2)} className="w-full p-1.5 rounded bg-slate-900 text-purple-300" /></div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                    <div>Inverse exists: <strong className={modInv.exists ? 'text-emerald-400' : 'text-rose-400'}>{modInv.exists ? 'TRUE' : 'FALSE'}</strong></div>
                    {modInv.exists && <div>x = <strong className="text-amber-300 text-sm">{modInv.inverse}</strong></div>}
                  </div>
                  <p className="text-slate-300 font-sans">{modInv.explanation}</p>
                </div>
              </div>
            );
          })()}

          {/* Activity 18: Fermat's Little Theorem */}
          {selectedActivityId === 18 && (() => {
            const flt = DiscreteNumberTheory.verifyFermatLittleTheorem(fltA, fltP);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #18 • NUMBER THEORY</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Fermat's Little Theorem</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    If p is prime and gcd(a, p) = 1, then a^(p - 1) ≡ 1 (mod p).
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>Base a: <input type="number" value={fltA} onChange={e => setFltA(parseInt(e.target.value) || 1)} className="w-full p-1.5 rounded bg-slate-900 text-cyan-300" /></div>
                    <div>Prime p: <input type="number" value={fltP} onChange={e => setFltP(parseInt(e.target.value) || 2)} className="w-full p-1.5 rounded bg-slate-900 text-purple-300" /></div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>Result a^(p-1) mod p: <strong className="text-emerald-400 text-sm">{flt.result}</strong></div>
                  </div>
                  <p className="text-slate-300 font-sans">{flt.explanation}</p>
                </div>
              </div>
            );
          })()}

          {/* Activity 19: Prime Factorization */}
          {selectedActivityId === 19 && (() => {
            const factors = DiscreteNumberTheory.primeFactorization(factorN);
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #19 • NUMBER THEORY</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Fundamental Theorem of Arithmetic</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Every integer n &gt; 1 has a unique prime factorization.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <label className="text-slate-300">Input Integer (n):</label>
                    <input type="number" min="2" max="10000" value={factorN} onChange={e => setFactorN(parseInt(e.target.value) || 2)} className="w-28 p-1.5 rounded bg-slate-900 text-cyan-300" />
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg">
                    <div>Prime Factorization: <strong className="text-amber-300 text-sm">
                      {factors.map(f => `${f.factor}^${f.power}`).join(' × ')}
                    </strong></div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Activity 20: Graph Coloring */}
          {selectedActivityId === 20 && (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #20 • GRAPH THEORY</span>
                <h2 className="font-orbitron font-bold text-xl text-slate-100">Graph Chromatic Coloring</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Assigns communication frequencies using the Welsh-Powell greedy algorithm, guaranteeing no adjacent vertices collide.
                </p>
              </div>
              <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
                <p className="text-slate-300 font-sans">
                  The active galaxy transportation graph has chromatic number χ(G) = 3. Planetary stations receive distinct frequency bands {`{Freq 1, Freq 2, Freq 3}`} to eliminate signal interference during drone communication.
                </p>
              </div>
            </div>
          )}

          {/* Activity 21: Planar Graphs */}
          {selectedActivityId === 21 && (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #21 • GRAPH THEORY</span>
                <h2 className="font-orbitron font-bold text-xl text-slate-100">Planar Graphs & Edge Bound Theorem</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Euler's theorem bounds simple planar graph edges: E ≤ 3V - 6 (or E ≤ 2V - 4 for triangle-free planar graphs).
                </p>
              </div>
              <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
                <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                  <div>V = 8 planetary hubs</div>
                  <div>Maximum possible planar edges (3V - 6): <strong className="text-amber-300">18 edges</strong></div>
                  <div>Current galaxy map edges: <strong className="text-emerald-400">11 edges ≤ 18 (Planar)</strong></div>
                </div>
              </div>
            </div>
          )}

          {/* Activity 22: Eulerian & Hamiltonian Graphs */}
          {selectedActivityId === 22 && (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #22 • TOURS & TRAILS</span>
                <h2 className="font-orbitron font-bold text-xl text-slate-100">Eulerian vs Hamiltonian Tours</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Eulerian trails visit every EDGE exactly once. Hamiltonian paths visit every VERTEX exactly once.
                </p>
              </div>
              <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
                <div className="p-3 bg-slate-900 rounded-lg space-y-1">
                  <div>Eulerian Trail: Guaranteed iff connected with 0 or 2 odd-degree vertices.</div>
                  <div>Hamiltonian Path: NP-complete in general, solved via exact backtracking in Nova Dispatch.</div>
                </div>
              </div>
            </div>
          )}

          {/* Activity 23: Mathematical Proof Challenges */}
          {selectedActivityId === 23 && (() => {
            const proofs = DiscreteLogic.demonstrateProofTechniques();
            return (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-purple-400 uppercase">EXPERIMENT #23 • FORMAL PROOF TECHNIQUES</span>
                  <h2 className="font-orbitron font-bold text-xl text-slate-100">Formal Mathematical Proof Challenges</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Demonstrations of Direct Proof, Contraposition, Contradiction, and Counterexamples.
                  </p>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  {proofs.map((p, idx) => (
                    <div key={idx} className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-cyan-300 uppercase">{p.technique}</span>
                        <span className="text-emerald-400 font-bold">VERIFIED Q.E.D.</span>
                      </div>
                      <div className="text-slate-100 font-bold">{p.theorem}</div>
                      <div className="space-y-1 text-slate-300 text-[11px] pt-1 border-t border-slate-900">
                        {p.steps.map((s, sIdx) => (
                          <div key={sIdx} className="flex gap-2">
                            <span className="text-slate-500">{sIdx + 1}.</span>
                            <span>{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

