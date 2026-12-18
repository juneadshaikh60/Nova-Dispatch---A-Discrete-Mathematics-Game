import { describe, it, expect } from 'vitest';
import {
  DiscreteGraph,
  DiscreteLogic,
  DiscreteCounting,
  DiscreteNumberTheory,
  DiscreteRecurrence,
  AdvancedCombinatorics
} from '../algorithms';

describe('Unit 6: Graph Theory Algorithms', () => {
  it('creates graph and generates correct adjacency and incidence matrices', () => {
    const g = new DiscreteGraph();
    g.addEdge('e1', 'A', 'B', 10, false);
    g.addEdge('e2', 'B', 'C', 15, false);

    const adj = g.getAdjacencyMatrix();
    expect(adj.labels).toEqual(['A', 'B', 'C']);
    expect(adj.matrix[0][1]).toBe(1);
    expect(adj.matrix[1][0]).toBe(1);
    expect(adj.matrix[1][2]).toBe(1);

    const inc = g.getIncidenceMatrix();
    expect(inc.nodeLabels).toEqual(['A', 'B', 'C']);
    expect(inc.edgeLabels).toEqual(['e1', 'e2']);
  });

  it('calculates vertex degrees and Dijkstra shortest path', () => {
    const g = new DiscreteGraph();
    g.addEdge('e1', 'Terra', 'Nova', 5, false);
    g.addEdge('e2', 'Nova', 'Orion', 10, false);
    g.addEdge('e3', 'Terra', 'Orion', 20, false);

    const degNova = g.getDegree('Nova');
    expect(degNova.total).toBe(2);

    const shortest = g.findShortestPath('Terra', 'Orion');
    expect(shortest).not.toBeNull();
    expect(shortest?.distance).toBe(15);
    expect(shortest?.path).toEqual(['Terra', 'Nova', 'Orion']);
  });

  it('detects bipartite graphs and odd cycles correctly', () => {
    // Bipartite graph (Square C4 - even cycle)
    const gBipartite = new DiscreteGraph();
    gBipartite.addEdge('e1', 'A', 'B', 1, false);
    gBipartite.addEdge('e2', 'B', 'C', 1, false);
    gBipartite.addEdge('e3', 'C', 'D', 1, false);
    gBipartite.addEdge('e4', 'D', 'A', 1, false);

    const resBip = gBipartite.checkBipartite();
    expect(resBip.isBipartite).toBe(true);
    expect(resBip.oddCycle).toBeNull();

    // Non-bipartite graph (Triangle C3 - odd cycle)
    const gTriangle = new DiscreteGraph();
    gTriangle.addEdge('e1', 'A', 'B', 1, false);
    gTriangle.addEdge('e2', 'B', 'C', 1, false);
    gTriangle.addEdge('e3', 'C', 'A', 1, false);

    const resTri = gTriangle.checkBipartite();
    expect(resTri.isBipartite).toBe(false);
    expect(resTri.oddCycle).not.toBeNull();
  });

  it('performs maximum bipartite matching with augmenting paths', () => {
    const g = new DiscreteGraph();
    const drones = ['D1', 'D2', 'D3'];
    const packages = ['P1', 'P2', 'P3'];

    // Compatibility: D1->P1, D1->P2, D2->P2, D3->P3
    const compat = (d: string, p: string) => {
      if (d === 'D1') return p === 'P1' || p === 'P2';
      if (d === 'D2') return p === 'P2';
      if (d === 'D3') return p === 'P3';
      return false;
    };

    const match = g.findMaximumBipartiteMatching(drones, packages, compat);
    expect(match.size).toBe(3);
    expect(match.unmatchedLeft.length).toBe(0);
  });

  it('checks Eulerian trail and Euler circuit properties', () => {
    const g = new DiscreteGraph();
    // Path of length 3: odd degree at endpoints
    g.addEdge('e1', 'A', 'B', 1, false);
    g.addEdge('e2', 'B', 'C', 1, false);

    const res = g.checkEulerian();
    expect(res.hasTrail).toBe(true);
    expect(res.hasTour).toBe(false);
    expect(res.oddDegreeVertices.length).toBe(2);
  });
});

describe('Unit 5: Modular Arithmetic & Number Theory', () => {
  it('computes division algorithm, GCD and extended Euclidean algorithm', () => {
    const div = DiscreteNumberTheory.divisionAlgorithm(25, 7);
    expect(div.quotient).toBe(3);
    expect(div.remainder).toBe(4);

    const gcdRes = DiscreteNumberTheory.gcd(1071, 462);
    expect(gcdRes).toBe(21);

    const ext = DiscreteNumberTheory.extendedGcd(35, 15);
    expect(ext.gcd).toBe(5);
    expect(35 * ext.x + 15 * ext.y).toBe(5);
  });

  it('computes modular inverse correctly', () => {
    // 3 * x ≡ 1 (mod 11) => x = 4
    const inv = DiscreteNumberTheory.modularInverse(3, 11);
    expect(inv.exists).toBe(true);
    expect(inv.inverse).toBe(4);
    expect((3 * 4) % 11).toBe(1);
  });

  it('solves the specified Chinese Remainder Theorem example exactly', () => {
    // Prompt specification example:
    // t ≡ 2 (mod 3), t ≡ 3 (mod 5), t ≡ 2 (mod 7) => smallest positive solution is t = 23
    const crt = DiscreteNumberTheory.solveChineseRemainderTheorem([
      { remainder: 2, modulus: 3 },
      { remainder: 3, modulus: 5 },
      { remainder: 2, modulus: 7 }
    ]);

    expect(crt.solvable).toBe(true);
    expect(crt.solution).toBe(23);
    expect(crt.combinedModulus).toBe(105);
    expect(23 % 3).toBe(2);
    expect(23 % 5).toBe(3);
    expect(23 % 7).toBe(2);
  });

  it('detects incompatible congruence systems', () => {
    // x ≡ 1 (mod 4) and x ≡ 2 (mod 6): impossible since gcd(4,6)=2 and 2-1=1 is not div by 2
    const crt = DiscreteNumberTheory.solveChineseRemainderTheorem([
      { remainder: 1, modulus: 4 },
      { remainder: 2, modulus: 6 }
    ]);
    expect(crt.solvable).toBe(false);
    expect(crt.solution).toBeNull();
  });
});

describe('Unit 2: Counting & Combinatorics', () => {
  it('calculates permutations and combinations accurately', () => {
    // C(8, 3) = 56 from prompt
    expect(DiscreteCounting.combinations(8, 3)).toBe(56);
    expect(DiscreteCounting.permutations(5, 3)).toBe(60);
    expect(DiscreteCounting.multinomial([2, 1, 1])).toBe(12);
  });

  it('analyzes balls and bins distributions', () => {
    const analysis = DiscreteCounting.analyzeBallsAndBins(4, 3);
    expect(analysis.distBalls_distBins).toBe(81); // 3^4 = 81
    expect(analysis.pigeonholeMaxLoad).toBe(2); // ceil(4 / 3) = 2
  });
});

describe('Unit 4: Recurrences & Generating Functions', () => {
  it('computes Fibonacci and Catalan sequences', () => {
    const fib = DiscreteRecurrence.fibonacciSequence(8);
    expect(fib).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);

    // Catalan: C0=1, C1=1, C2=2, C3=5, C4=14
    expect(DiscreteRecurrence.catalanNumber(0)).toBe(1);
    expect(DiscreteRecurrence.catalanNumber(1)).toBe(1);
    expect(DiscreteRecurrence.catalanNumber(2)).toBe(2);
    expect(DiscreteRecurrence.catalanNumber(3)).toBe(5);
    expect(DiscreteRecurrence.catalanNumber(4)).toBe(14);
  });

  it('computes Derangements sequence', () => {
    // !0=1, !1=0, !2=1, !3=2, !4=9, !5=44
    expect(DiscreteRecurrence.derangements(0)).toBe(1);
    expect(DiscreteRecurrence.derangements(1)).toBe(0);
    expect(DiscreteRecurrence.derangements(2)).toBe(1);
    expect(DiscreteRecurrence.derangements(3)).toBe(2);
    expect(DiscreteRecurrence.derangements(4)).toBe(9);
    expect(DiscreteRecurrence.derangements(5)).toBe(44);
  });

  it('solves Tower of Hanoi', () => {
    const hanoi = DiscreteRecurrence.solveTowerOfHanoi(3);
    expect(hanoi.totalMoves).toBe(7);
    expect(hanoi.moves.length).toBe(7);
  });

  it('solves polynomial multiplication for generating functions', () => {
    // (1 + x) * (1 + x) = 1 + 2x + x^2
    const poly = DiscreteRecurrence.multiplyPolynomials([1, 1], [1, 1]);
    expect(poly).toEqual([1, 2, 1]);

    const gf = DiscreteRecurrence.countSelectionsUsingGeneratingFunction([1, 2], 2);
    expect(gf.ways).toBe(2); // x=0+2 or 1+1
  });
});

describe('Unit 3: Advanced Combinatorial Techniques', () => {
  it('demonstrates Generalized Pigeonhole Principle', () => {
    const php = AdvancedCombinatorics.generalizedPigeonhole(10, 3);
    expect(php.minGuaranteedOccupancy).toBe(4); // ceil(10 / 3) = 4
  });

  it('evaluates Mantel theorem and Turán theorem bounds', () => {
    // Mantel for n=6: floor(36 / 4) = 9
    const mantel = AdvancedCombinatorics.mantelsTheorem(6);
    expect(mantel.maxEdges).toBe(9);

    // Turan for n=6, r=2: T(6,2) is K_{3,3} = 9 edges
    const turan = AdvancedCombinatorics.turansTheorem(6, 2);
    expect(turan.maxEdges).toBe(9);
  });

  it('computes 3-set Inclusion-Exclusion and onto functions', () => {
    const ie = AdvancedCombinatorics.inclusionExclusion3Sets(10, 10, 10, 3, 3, 3, 1);
    // 10 + 10 + 10 - 3 - 3 - 3 + 1 = 22
    expect(ie.unionCardinality).toBe(22);

    // Onto functions from 3 elements to 2 elements: 2! * S(3, 2) = 2 * 3 = 6
    const onto = AdvancedCombinatorics.numberOfOntoFunctions(3, 2);
    expect(onto.ontoCount).toBe(6);
  });
});

