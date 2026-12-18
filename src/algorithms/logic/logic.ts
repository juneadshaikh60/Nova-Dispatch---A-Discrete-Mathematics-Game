// Unit 1: Logic, Sets, Relations, Functions & Proofs
// Mathematical implementations for package compatibility, relations, invariants and truth verification.

export class DiscreteLogic {
  // --- Set Operations ---
  static union<T>(setA: Set<T>, setB: Set<T>): Set<T> {
    const result = new Set<T>(setA);
    for (const item of setB) result.add(item);
    return result;
  }

  static intersection<T>(setA: Set<T>, setB: Set<T>): Set<T> {
    const result = new Set<T>();
    for (const item of setA) {
      if (setB.has(item)) result.add(item);
    }
    return result;
  }

  static difference<T>(setA: Set<T>, setB: Set<T>): Set<T> {
    const result = new Set<T>();
    for (const item of setA) {
      if (!setB.has(item)) result.add(item);
    }
    return result;
  }

  static isSubset<T>(subset: Set<T>, superset: Set<T>): boolean {
    for (const item of subset) {
      if (!superset.has(item)) return false;
    }
    return true;
  }

  static powerSet<T>(arr: T[]): T[][] {
    const result: T[][] = [[]];
    for (const elem of arr) {
      const len = result.length;
      for (let i = 0; i < len; i++) {
        result.push([...result[i], elem]);
      }
    }
    return result;
  }

  static cartesianProduct<A, B>(setA: A[], setB: B[]): [A, B][] {
    const result: [A, B][] = [];
    for (const a of setA) {
      for (const b of setB) {
        result.push([a, b]);
      }
    }
    return result;
  }

  // --- Relations ---
  static checkRelationProperties<T>(domain: T[], relation: [T, T][]): {
    isReflexive: boolean;
    isSymmetric: boolean;
    isTransitive: boolean;
    isEquivalence: boolean;
    explanation: string;
  } {
    const pairSet = new Set(relation.map(([a, b]) => `${a}->${b}`));

    // Reflexive: for all a in domain, (a,a) in R
    let isReflexive = true;
    for (const a of domain) {
      if (!pairSet.has(`${a}->${a}`)) {
        isReflexive = false;
        break;
      }
    }

    // Symmetric: if (a,b) in R then (b,a) in R
    let isSymmetric = true;
    for (const [a, b] of relation) {
      if (!pairSet.has(`${b}->${a}`)) {
        isSymmetric = false;
        break;
      }
    }

    // Transitive: if (a,b) in R and (b,c) in R then (a,c) in R
    let isTransitive = true;
    for (const [a, b] of relation) {
      for (const [x, y] of relation) {
        if (b === x && !pairSet.has(`${a}->${y}`)) {
          isTransitive = false;
          break;
        }
      }
      if (!isTransitive) break;
    }

    const isEquivalence = isReflexive && isSymmetric && isTransitive;

    return {
      isReflexive,
      isSymmetric,
      isTransitive,
      isEquivalence,
      explanation: isEquivalence 
        ? 'Relation is an Equivalence Relation (Reflexive, Symmetric, and Transitive).'
        : `Reflexive: ${isReflexive}, Symmetric: ${isSymmetric}, Transitive: ${isTransitive}.`
    };
  }

  // --- Functions ---
  static checkFunctionProperties<D, C>(domain: D[], codomain: C[], mapping: Map<D, C>): {
    isFunction: boolean;
    isInjective: boolean;  // One-to-one
    isSurjective: boolean; // Onto
    isBijective: boolean;  // One-to-one and onto
    explanation: string;
  } {
    // Must map every element of domain to exactly one element
    for (const d of domain) {
      if (!mapping.has(d)) {
        return {
          isFunction: false,
          isInjective: false,
          isSurjective: false,
          isBijective: false,
          explanation: `Not a function: domain element ${d} is not mapped.`
        };
      }
    }

    // Injective: distinct inputs map to distinct outputs
    const seenValues = new Set<C>();
    let isInjective = true;
    for (const d of domain) {
      const val = mapping.get(d)!;
      if (seenValues.has(val)) {
        isInjective = false;
        break;
      }
      seenValues.add(val);
    }

    // Surjective: every element in codomain is mapped to
    const codomainSet = new Set(codomain);
    const mappedValues = new Set(Array.from(mapping.values()));
    const isSurjective = codomain.every(c => mappedValues.has(c));

    const isBijective = isInjective && isSurjective;

    return {
      isFunction: true,
      isInjective,
      isSurjective,
      isBijective,
      explanation: isBijective
        ? 'Bijective function (both Injective and Surjective: perfect 1-to-1 correspondence).'
        : `Injective (1-to-1): ${isInjective}, Surjective (Onto): ${isSurjective}.`
    };
  }

  // --- Propositional Logic ---
  static evaluateProposition(
    p: boolean, 
    q: boolean, 
    operator: 'AND' | 'OR' | 'NOT_P' | 'IMPLIES' | 'IFF'
  ): boolean {
    switch (operator) {
      case 'AND': return p && q;
      case 'OR': return p || q;
      case 'NOT_P': return !p;
      case 'IMPLIES': return !p || q; // P -> Q is false only when P is true and Q is false
      case 'IFF': return p === q;
    }
  }

  static generateTruthTable(): { p: boolean; q: boolean; and: boolean; or: boolean; implies: boolean; iff: boolean }[] {
    const states = [
      { p: true, q: true },
      { p: true, q: false },
      { p: false, q: true },
      { p: false, q: false }
    ];

    return states.map(({ p, q }) => ({
      p,
      q,
      and: p && q,
      or: p || q,
      implies: !p || q,
      iff: p === q
    }));
  }

  // --- Proof Techniques Demonstration ---
  // Direct Proof, Contraposition (not Q -> not P), Contradiction (P and not Q -> False), Counterexample
  static demonstrateProofTechniques(): {
    technique: string;
    theorem: string;
    steps: string[];
    valid: boolean;
  }[] {
    return [
      {
        technique: 'Direct Proof',
        theorem: 'If n is even, then n^2 is even.',
        steps: [
          'Assume n is even: n = 2k for some integer k.',
          'Square both sides: n^2 = (2k)^2 = 4k^2 = 2(2k^2).',
          'Let m = 2k^2, which is an integer. Then n^2 = 2m.',
          'Therefore, n^2 is even by definition. (Q.E.D.)'
        ],
        valid: true
      },
      {
        technique: 'Proof by Contraposition',
        theorem: 'For delivery efficiency: If total route energy E <= 50, then max edge weight w <= 25.',
        steps: [
          'State original proposition: P -> Q.',
          'Contrapositive: ~Q -> ~P (If max edge weight w > 25, then total energy E > 50 in a 2-hop path).',
          'Assume w > 25 for at least one hop and the return hop is at least w.',
          'Then total energy E = w1 + w2 > 25 + 25 = 50.',
          'Since ~Q -> ~P is established, the original statement P -> Q is true by contraposition.'
        ],
        valid: true
      },
      {
        technique: 'Proof by Contradiction',
        theorem: 'A bipartite graph cannot contain an odd-length cycle.',
        steps: [
          'Assume for contradiction that a graph G is bipartite AND contains an odd cycle C of length 2k + 1.',
          'Since G is bipartite, V(G) can be partitioned into sets V1 and V2 such that every edge connects V1 and V2.',
          'Tracing vertices v_0, v_1, ..., v_{2k} along the cycle alternates between V1 and V2.',
          'v_0 is in V1, v_1 in V2, v_2 in V1, ..., v_{2k} must be in V1 (even index).',
          'The final edge connects v_{2k} (in V1) back to v_0 (in V1), placing an edge between two vertices in the same partition.',
          'This contradicts the definition of a bipartite graph! Hence, no odd cycles can exist.'
        ],
        valid: true
      },
      {
        technique: 'Counterexample',
        theorem: 'Claim: All graphs with even degrees have a Hamiltonian cycle.',
        steps: [
          'Examine the claim: for all G, (all vertices even degree) -> G has Hamiltonian cycle.',
          'Counterexample graph: Two disjoint triangles K3 connected at a single shared vertex (a bowtie / figure-8 graph).',
          'Degrees: The shared vertex has degree 4 (even); all other 4 vertices have degree 2 (even).',
          'Every Hamiltonian cycle must visit the shared vertex exactly once, but doing so leaves the second triangle unvisited or requires visiting the hub twice.',
          'Thus no Hamiltonian cycle exists. The claim is FALSE by counterexample.'
        ],
        valid: true
      }
    ];
  }

  // --- Program Invariant & Correctness ---
  static verifyDeliveryInvariant(
    droneCapacity: number,
    cargoWeights: number[]
  ): { holds: boolean; currentWeight: number; maxAllowed: number; explanation: string } {
    const totalWeight = cargoWeights.reduce((a, b) => a + b, 0);
    const holds = totalWeight <= droneCapacity;

    return {
      holds,
      currentWeight: totalWeight,
      maxAllowed: droneCapacity,
      explanation: holds
        ? `Loop Invariant Preserved: Total cargo weight (${totalWeight}kg) <= Drone Capacity (${droneCapacity}kg).`
        : `Invariant Violated! Total cargo weight (${totalWeight}kg) exceeds Drone Capacity (${droneCapacity}kg).`
    };
  }
}

