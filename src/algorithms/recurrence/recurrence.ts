// Unit 4: Recurrence Relations and Generating Functions for Nova Dispatch
// Algorithmic models for demand scaling, Fibonacci, Catalan sequences, Hanoi puzzles, and generating functions.

export class DiscreteRecurrence {
  // --- Fibonacci Sequence ---
  static fibonacciSequence(n: number): number[] {
    if (n <= 0) return [];
    if (n === 1) return [0];
    const seq = [0, 1];
    for (let i = 2; i < n; i++) {
      seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq;
  }

  // --- Catalan Numbers: C_n = (1 / (n + 1)) * C(2n, n) ---
  // Represents valid nested movement paths, binary routing trees, polygon triangulations
  static catalanNumber(n: number): number {
    if (n < 0) return 0;
    if (n === 0 || n === 1) return 1;

    let res = 1;
    for (let i = 1; i <= n; i++) {
      res = (res * (4 * i - 2)) / (i + 1);
    }
    return Math.round(res);
  }

  static catalanSequence(count: number): number[] {
    const seq: number[] = [];
    for (let i = 0; i < count; i++) {
      seq.push(this.catalanNumber(i));
    }
    return seq;
  }

  // --- Derangements Sequence: D_n = (n - 1) * (D_{n - 1} + D_{n - 2}) ---
  // Number of permutations where no element remains in its original position
  static derangements(n: number): number {
    if (n <= 0) return 1;
    if (n === 1) return 0;
    if (n === 2) return 1;

    let prev2 = 1; // D(0)
    let prev1 = 0; // D(1)
    let current = 0;

    for (let i = 2; i <= n; i++) {
      current = (i - 1) * (prev1 + prev2);
      prev2 = prev1;
      prev1 = current;
    }
    return current;
  }

  static derangementSequence(count: number): number[] {
    const seq: number[] = [];
    for (let i = 0; i < count; i++) {
      seq.push(this.derangements(i));
    }
    return seq;
  }

  // --- Tower of Hanoi ---
  // T(n) = 2 * T(n - 1) + 1 = 2^n - 1
  static solveTowerOfHanoi(disks: number): {
    totalMoves: number;
    moves: { disk: number; from: string; to: string }[];
  } {
    const moves: { disk: number; from: string; to: string }[] = [];

    const hanoi = (n: number, source: string, target: string, auxiliary: string) => {
      if (n === 0) return;
      hanoi(n - 1, source, auxiliary, target);
      moves.push({ disk: n, from: source, to: target });
      hanoi(n - 1, auxiliary, target, source);
    };

    hanoi(disks, 'Platform A', 'Platform C', 'Platform B');
    return {
      totalMoves: Math.pow(2, disks) - 1,
      moves
    };
  }

  // --- Integer Partitions p(n) ---
  // Number of ways to write integer n as a sum of positive integers
  static integerPartitions(n: number): number {
    if (n < 0) return 0;
    if (n === 0) return 1;

    const partitions = new Array(n + 1).fill(0);
    partitions[0] = 1;

    for (let i = 1; i <= n; i++) {
      for (let j = i; j <= n; j++) {
        partitions[j] += partitions[j - i];
      }
    }
    return partitions[n];
  }

  // --- Second-Order Homogeneous Linear Recurrence Solver ---
  // Solves: a_n = c1 * a_{n - 1} + c2 * a_{n - 2}
  // Characteristic equation: r^2 - c1 * r - c2 = 0
  static solveHomogeneousRecurrence(
    c1: number,
    c2: number,
    a0: number,
    a1: number,
    termsToCompute: number = 8
  ): {
    characteristicRoots: { r1: number; r2: number; type: 'distinct' | 'repeated' | 'complex' };
    generalFormula: string;
    computedTerms: number[];
  } {
    // Discriminant: Delta = c1^2 + 4 * c2
    const delta = c1 * c1 + 4 * c2;
    const computedTerms = [a0, a1];

    for (let i = 2; i < termsToCompute; i++) {
      const nextTerm = c1 * computedTerms[i - 1] + c2 * computedTerms[i - 2];
      computedTerms.push(nextTerm);
    }

    if (delta > 0) {
      const r1 = (c1 + Math.sqrt(delta)) / 2;
      const r2 = (c1 - Math.sqrt(delta)) / 2;
      // Solve A * r1^0 + B * r2^0 = a0 => A + B = a0
      // A * r1 + B * r2 = a1
      const B = (a1 - a0 * r1) / (r2 - r1);
      const A = a0 - B;

      return {
        characteristicRoots: { r1, r2, type: 'distinct' },
        generalFormula: `a_n = (${A.toFixed(2)}) × (${r1.toFixed(2)})^n + (${B.toFixed(2)}) × (${r2.toFixed(2)})^n`,
        computedTerms
      };
    } else if (delta === 0) {
      const r = c1 / 2;
      // a_n = (A + B * n) * r^n
      // a0 = A => A = a0
      // a1 = (A + B) * r => B = (a1 / r) - a0
      const A = a0;
      const B = r !== 0 ? (a1 / r) - a0 : 0;

      return {
        characteristicRoots: { r1: r, r2: r, type: 'repeated' },
        generalFormula: `a_n = (${A.toFixed(2)} + ${B.toFixed(2)} n) × (${r.toFixed(2)})^n`,
        computedTerms
      };
    } else {
      return {
        characteristicRoots: { r1: c1 / 2, r2: Math.sqrt(-delta) / 2, type: 'complex' },
        generalFormula: `Complex conjugate roots: r = ${(c1 / 2).toFixed(2)} ± i ${(Math.sqrt(-delta) / 2).toFixed(2)}`,
        computedTerms
      };
    }
  }

  // --- Non-Homogeneous Linear Recurrence Evaluation ---
  // Evaluates a_n = c1 * a_{n - 1} + c2 * a_{n - 2} + f(n)
  static evaluateNonHomogeneousRecurrence(
    c1: number,
    c2: number,
    f: (n: number) => number,
    a0: number,
    a1: number,
    steps: number = 8
  ): number[] {
    const terms = [a0, a1];
    for (let n = 2; n < steps; n++) {
      const nextVal = c1 * terms[n - 1] + c2 * terms[n - 2] + f(n);
      terms.push(nextVal);
    }
    return terms;
  }

  // --- Generating Functions for Discrete Counting ---
  // Multiplies two polynomial generating functions: A(x) * B(x)
  static multiplyPolynomials(polyA: number[], polyB: number[]): number[] {
    const result = new Array(polyA.length + polyB.length - 1).fill(0);
    for (let i = 0; i < polyA.length; i++) {
      for (let j = 0; j < polyB.length; j++) {
        result[i + j] += polyA[i] * polyB[j];
      }
    }
    return result;
  }

  // Applications of Generating Functions:
  // Find the number of ways to distribute 'target' items among 'bins' where each bin has restrictions.
  // e.g. Bin 1 allows 0..max1 items, Bin 2 allows 0..max2 items, etc.
  static countSelectionsUsingGeneratingFunction(capacities: number[], target: number): {
    ways: number;
    polynomialCoefficients: number[];
    explanation: string;
  } {
    // Each bin i has polynomial (1 + x + x^2 + ... + x^(capacities[i]))
    let currentPoly = [1];

    for (const cap of capacities) {
      const factor = new Array(cap + 1).fill(1);
      currentPoly = this.multiplyPolynomials(currentPoly, factor);
    }

    const ways = target < currentPoly.length ? currentPoly[target] : 0;

    return {
      ways,
      polynomialCoefficients: currentPoly,
      explanation: `The generating function expansion produces coefficient of x^${target} equal to ${ways}. Hence there are exactly ${ways} valid package configurations.`
    };
  }
}

