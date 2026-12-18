// Unit 2: Basic Counting & Combinatorics for Nova Dispatch
// Exact algorithmic calculations for package selections, ordering permutations, and cargo distributions.

export class DiscreteCounting {
  // --- Factorial ---
  static factorial(n: number): number {
    if (n < 0) return 0;
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }

  // --- Permutations P(n, k) = n! / (n - k)! ---
  static permutations(n: number, k: number): number {
    if (k < 0 || k > n) return 0;
    let res = 1;
    for (let i = 0; i < k; i++) {
      res *= (n - i);
    }
    return res;
  }

  // --- Combinations C(n, k) = n! / (k! * (n - k)!) ---
  static combinations(n: number, k: number): number {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    if (k > n / 2) k = n - k;

    let res = 1;
    for (let i = 1; i <= k; i++) {
      res = (res * (n - i + 1)) / i;
    }
    return Math.round(res);
  }

  // --- Generalized Permutations with Repetition: n! / (n1! * n2! * ... * nk!) ---
  static multinomial(counts: number[]): number {
    const total = counts.reduce((a, b) => a + b, 0);
    let denominator = 1;
    for (const c of counts) {
      denominator *= this.factorial(c);
    }
    return Math.round(this.factorial(total) / denominator);
  }

  // --- Combinations with Repetition (Stars and Bars): C(n + k - 1, k) ---
  // Number of ways to select k items from n types with replacement
  static combinationsWithRepetition(n: number, k: number): number {
    if (n === 0 && k === 0) return 1;
    if (n <= 0) return 0;
    return this.combinations(n + k - 1, k);
  }

  // --- Pascal's Triangle Generation ---
  static generatePascalTriangle(rows: number): number[][] {
    const triangle: number[][] = [];
    for (let i = 0; i < rows; i++) {
      const row = new Array(i + 1).fill(1);
      for (let j = 1; j < i; j++) {
        row[j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
      }
      triangle.push(row);
    }
    return triangle;
  }

  // --- Stirling Numbers of the Second Kind: S(n, k) ---
  // Number of ways to partition n distinct objects into k non-empty indistinguishable bins
  static stirlingSecondKind(n: number, k: number): number {
    if (n === k) return 1;
    if (k <= 0 || k > n) return 0;
    if (k === 1) return 1;

    let sum = 0;
    for (let j = 0; j <= k; j++) {
      const term = Math.pow(-1, k - j) * this.combinations(k, j) * Math.pow(j, n);
      sum += term;
    }
    return Math.round(sum / this.factorial(k));
  }

  // --- Balls and Bins Distribution Analysis ---
  // Evaluates 4 classical combinations of distinguishable/indistinguishable balls & bins
  static analyzeBallsAndBins(balls: number, bins: number): {
    distBalls_distBins: number;       // k^n
    distBalls_indistBins: number;     // Sum_{j=1}^bins S(balls, j)
    indistBalls_distBins: number;     // C(bins + balls - 1, balls)
    indistBalls_indistBins: number;   // Integer partitions P(balls, bins)
    pigeonholeMaxLoad: number;        // ceil(balls / bins)
  } {
    // 1. Distinguishable balls, Distinguishable bins: bins^balls
    const distBalls_distBins = Math.pow(bins, balls);

    // 2. Distinguishable balls, Indistinguishable bins (at most bins non-empty parts)
    let distBalls_indistBins = 0;
    for (let j = 1; j <= Math.min(balls, bins); j++) {
      distBalls_indistBins += this.stirlingSecondKind(balls, j);
    }

    // 3. Indistinguishable balls, Distinguishable bins (Stars and bars)
    const indistBalls_distBins = this.combinations(bins + balls - 1, balls);

    // 4. Indistinguishable balls, Indistinguishable bins (Partitions of integer 'balls' into <= bins parts)
    const indistBalls_indistBins = this.integerPartitionsAtMostK(balls, bins);

    // Pigeonhole principle guaranteed maximum occupancy
    const pigeonholeMaxLoad = Math.ceil(balls / bins);

    return {
      distBalls_distBins,
      distBalls_indistBins,
      indistBalls_distBins,
      indistBalls_indistBins,
      pigeonholeMaxLoad
    };
  }

  // Helper: partitions of n into at most k parts
  static integerPartitionsAtMostK(n: number, k: number): number {
    const dp: number[][] = Array.from({ length: n + 1 }, () => Array(k + 1).fill(0));
    dp[0][0] = 1;

    for (let i = 0; i <= n; i++) {
      for (let j = 1; j <= k; j++) {
        dp[i][j] = dp[i][j - 1] + (i >= j ? dp[i - j][j] : 0);
      }
    }
    return dp[n][k];
  }

  // --- Double Counting Demonstration ---
  // Handshaking Lemma: Sum of degrees of vertices = 2 * |E|
  // Counts vertex-edge incidences in two ways
  static demonstrateDoubleCounting(vCount: number, edges: [number, number][]): {
    sumOfDegrees: number;
    twoTimesEdges: number;
    matches: boolean;
    explanation: string;
  } {
    const degrees = new Array(vCount).fill(0);
    for (const [u, v] of edges) {
      if (u >= 0 && u < vCount) degrees[u]++;
      if (v >= 0 && v < vCount) degrees[v]++;
    }

    const sumOfDegrees = degrees.reduce((a, b) => a + b, 0);
    const twoTimesEdges = 2 * edges.length;
    const matches = sumOfDegrees === twoTimesEdges;

    return {
      sumOfDegrees,
      twoTimesEdges,
      matches,
      explanation: `Double Counting Theorem (Handshaking Lemma): Sum of vertex degrees (${sumOfDegrees}) = 2 * Number of edges (2 * ${edges.length} = ${twoTimesEdges}). Both methods yield identical values.`
    };
  }

  // --- Combinatorial Proof Demonstration ---
  // Pascal's Identity: C(n, k) = C(n - 1, k - 1) + C(n - 1, k)
  static demonstratePascalCombinatorialProof(n: number, k: number): {
    totalWays: number;
    withSpecificItem: number;
    withoutSpecificItem: number;
    sumMatches: boolean;
    explanation: string;
  } {
    const totalWays = this.combinations(n, k);
    const withSpecificItem = this.combinations(n - 1, k - 1);
    const withoutSpecificItem = this.combinations(n - 1, k);
    const sumMatches = totalWays === (withSpecificItem + withoutSpecificItem);

    return {
      totalWays,
      withSpecificItem,
      withoutSpecificItem,
      sumMatches,
      explanation: `Combinatorial Proof: To choose ${k} packages from ${n}: Either a designated package X is selected (leaving C(${n - 1}, ${k - 1}) = ${withSpecificItem} ways to pick the rest), OR package X is NOT selected (leaving C(${n - 1}, ${k}) = ${withoutSpecificItem} ways). Sum = ${withSpecificItem} + ${withoutSpecificItem} = ${totalWays} = C(${n}, ${k}).`
    };
  }
}

