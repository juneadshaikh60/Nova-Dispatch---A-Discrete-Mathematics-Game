// Unit 3: Advanced Combinatorial Techniques for Nova Dispatch
// Advanced mathematical theorems: Ramsey, Mantel, Turán, Erdős-Szekeres, Pigeonhole, Inclusion-Exclusion, Onto functions.

import { DiscreteCounting } from '../counting/combinatorics';

export class AdvancedCombinatorics {
  // --- Pigeonhole Principle & Generalized Pigeonhole Principle ---
  // If n items are put into k containers, at least one container contains at least ceil(n / k) items.
  static generalizedPigeonhole(items: number, containers: number): {
    minGuaranteedOccupancy: number;
    explanation: string;
  } {
    if (containers <= 0) throw new Error('Containers must be positive');
    const minGuaranteedOccupancy = Math.ceil(items / containers);

    return {
      minGuaranteedOccupancy,
      explanation: `By the Generalized Pigeonhole Principle: with ${items} drones assigned across ${containers} communication channels, at least one channel is guaranteed to host >= ceil(${items} / ${containers}) = ${minGuaranteedOccupancy} drones.`
    };
  }

  // --- Ramsey's Theorem ---
  // R(3, 3) = 6: Any 2-coloring (e.g. Red / Blue) of the edges of a complete graph K_6
  // must contain a monochromatic triangle (K_3 in Red or K_3 in Blue).
  static checkRamseyK6MonochromaticTriangle(edges: Map<string, 'red' | 'blue'>): {
    hasMonochromaticTriangle: boolean;
    triangle: [number, number, number] | null;
    color: 'red' | 'blue' | null;
    explanation: string;
  } {
    // 6 vertices: 0, 1, 2, 3, 4, 5
    for (let i = 0; i < 6; i++) {
      for (let j = i + 1; j < 6; j++) {
        for (let k = j + 1; k < 6; k++) {
          const c1 = edges.get(`${i}-${j}`) || edges.get(`${j}-${i}`);
          const c2 = edges.get(`${j}-${k}`) || edges.get(`${k}-${j}`);
          const c3 = edges.get(`${i}-${k}`) || edges.get(`${k}-${i}`);

          if (c1 && c1 === c2 && c2 === c3) {
            return {
              hasMonochromaticTriangle: true,
              triangle: [i, j, k],
              color: c1,
              explanation: `Ramsey's Theorem R(3,3)=6 demonstrated: Vertices {${i}, ${j}, ${k}} form a monochromatic ${c1.toUpperCase()} triangle!`
            };
          }
        }
      }
    }

    return {
      hasMonochromaticTriangle: false,
      triangle: null,
      color: null,
      explanation: 'No monochromatic triangle found (graph incomplete or edge coloring partial).'
    };
  }

  // --- Mantel's Theorem (1907) ---
  // The maximum number of edges in a triangle-free simple graph on n vertices is floor(n^2 / 4).
  // The unique extremal graph is the complete bipartite graph K_{floor(n/2), ceil(n/2)}.
  static mantelsTheorem(n: number): {
    maxEdges: number;
    extremalGraph: string;
    explanation: string;
  } {
    const maxEdges = Math.floor((n * n) / 4);
    const part1 = Math.floor(n / 2);
    const part2 = Math.ceil(n / 2);

    return {
      maxEdges,
      extremalGraph: `K_{${part1}, ${part2}}`,
      explanation: `Mantel's Theorem: A simple graph with ${n} vertices containing NO triangles can have at most floor(${n}^2 / 4) = ${maxEdges} edges. The extremal network configuration is the balanced complete bipartite graph K_{${part1}, ${part2}} with ${part1} × ${part2} = ${maxEdges} edges.`
    };
  }

  // --- Turán's Theorem (1941) ---
  // Generalization of Mantel's theorem: Max edges in an n-vertex graph avoiding complete subgraph K_{r + 1}.
  // Bound: (1 - 1 / r) * (n^2 / 2)
  static turansTheorem(n: number, r: number): {
    maxEdges: number;
    turansBound: number;
    explanation: string;
  } {
    if (r <= 0) throw new Error('r must be positive');
    // Turán graph T(n, r) partitions n vertices into r parts as equally as possible.
    const q = Math.floor(n / r);
    const rem = n % r;

    // (r - rem) parts of size q, rem parts of size (q + 1)
    let edges = 0;
    const parts = new Array(r).fill(q);
    for (let i = 0; i < rem; i++) parts[i]++;

    for (let i = 0; i < r; i++) {
      for (let j = i + 1; j < r; j++) {
        edges += parts[i] * parts[j];
      }
    }

    const theoreticalBound = (1 - 1 / r) * ((n * n) / 2);

    return {
      maxEdges: edges,
      turansBound: Math.floor(theoreticalBound),
      explanation: `Turán's Theorem: A graph on ${n} vertices with no complete subgraph K_${r + 1} can have at most ${edges} edges (Turán graph T(${n}, ${r})).`
    };
  }

  // --- Erdős–Szekeres Theorem (1935) ---
  // Any real sequence of length at least (r - 1)(s - 1) + 1 contains:
  // a monotonically increasing subsequence of length r, OR
  // a monotonically decreasing subsequence of length s.
  static erdosSzekeresTheorem(sequence: number[], r: number, s: number): {
    minRequiredLength: number;
    actualLength: number;
    hasGuaranteedSubsequence: boolean;
    longestIncreasing: number[];
    longestDecreasing: number[];
    explanation: string;
  } {
    const minRequiredLength = (r - 1) * (s - 1) + 1;
    const n = sequence.length;

    // Find Longest Increasing Subsequence (LIS)
    const incDP: number[][] = Array.from({ length: n }, (_, i) => [sequence[i]]);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < i; j++) {
        if (sequence[i] >= sequence[j] && incDP[j].length + 1 > incDP[i].length) {
          incDP[i] = [...incDP[j], sequence[i]];
        }
      }
    }
    const longestIncreasing = incDP.reduce((max, curr) => curr.length > max.length ? curr : max, []);

    // Find Longest Decreasing Subsequence (LDS)
    const decDP: number[][] = Array.from({ length: n }, (_, i) => [sequence[i]]);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < i; j++) {
        if (sequence[i] <= sequence[j] && decDP[j].length + 1 > decDP[i].length) {
          decDP[i] = [...decDP[j], sequence[i]];
        }
      }
    }
    const longestDecreasing = decDP.reduce((max, curr) => curr.length > max.length ? curr : max, []);

    const hasGuaranteedSubsequence = n >= minRequiredLength && (longestIncreasing.length >= r || longestDecreasing.length >= s);

    return {
      minRequiredLength,
      actualLength: n,
      hasGuaranteedSubsequence,
      longestIncreasing,
      longestDecreasing,
      explanation: `Erdős–Szekeres Theorem: Threshold length is (${r}-1)(${s}-1)+1 = ${minRequiredLength}. Sequence has length ${n}. Longest increasing subsequence length: ${longestIncreasing.length} (target ${r}); Longest decreasing length: ${longestDecreasing.length} (target ${s}).`
    };
  }

  // --- Inclusion-Exclusion Principle (2 and 3 sets with Venn Diagram terms) ---
  static inclusionExclusion3Sets(
    sizeA: number,
    sizeB: number,
    sizeC: number,
    sizeAB: number,
    sizeBC: number,
    sizeAC: number,
    sizeABC: number
  ): {
    unionCardinality: number;
    formula: string;
    vennRegions: {
      onlyA: number;
      onlyB: number;
      onlyC: number;
      onlyAB: number;
      onlyBC: number;
      onlyAC: number;
      centerABC: number;
    };
  } {
    // |A U B U C| = |A| + |B| + |C| - |A n B| - |B n C| - |A n C| + |A n B n C|
    const unionCardinality = sizeA + sizeB + sizeC - sizeAB - sizeBC - sizeAC + sizeABC;

    const centerABC = sizeABC;
    const onlyAB = sizeAB - sizeABC;
    const onlyBC = sizeBC - sizeABC;
    const onlyAC = sizeAC - sizeABC;
    const onlyA = sizeA - onlyAB - onlyAC - centerABC;
    const onlyB = sizeB - onlyAB - onlyBC - centerABC;
    const onlyC = sizeC - onlyAC - onlyBC - centerABC;

    return {
      unionCardinality,
      formula: `|A ∪ B ∪ C| = ${sizeA} + ${sizeB} + ${sizeC} - ${sizeAB} - ${sizeBC} - ${sizeAC} + ${sizeABC} = ${unionCardinality}`,
      vennRegions: {
        onlyA,
        onlyB,
        onlyC,
        onlyAB,
        onlyBC,
        onlyAC,
        centerABC
      }
    };
  }

  // --- Number of Onto (Surjective) Functions: k! * S(n, k) ---
  // Maps n distinct packages to k distinct target hubs such that every hub gets >= 1 package
  // Formula: Sum_{j=0}^k (-1)^{k - j} * C(k, j) * j^n
  static numberOfOntoFunctions(n: number, k: number): {
    ontoCount: number;
    formulaSteps: string[];
    explanation: string;
  } {
    if (k <= 0 || n < k) {
      return {
        ontoCount: 0,
        formulaSteps: ['Since packages (n) < hubs (k), onto functions are impossible.'],
        explanation: 'Zero onto functions (Pigeonhole principle implies at least one hub remains empty).'
      };
    }

    let sum = 0;
    const formulaSteps: string[] = [];

    for (let j = 0; j <= k; j++) {
      const sign = Math.pow(-1, k - j);
      const comb = DiscreteCounting.combinations(k, j);
      const term = sign * comb * Math.pow(j, n);
      sum += term;
      formulaSteps.push(
        `j=${j}: (${sign > 0 ? '+' : '-'}${comb} × ${j}^${n}) = ${term}`
      );
    }

    return {
      ontoCount: sum,
      formulaSteps,
      explanation: `Number of surjective mappings from ${n} packages to ${k} hubs = ${sum}. Derived via the Principle of Inclusion-Exclusion.`
    };
  }
}

