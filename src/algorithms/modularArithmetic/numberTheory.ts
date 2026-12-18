// Unit 5: Modular Arithmetic & Number Theory for Nova Dispatch
// Exact algorithms for periodic gate scheduling, Chinese Remainder Theorem synchronization, and cryptographic access.

export interface EuclideanStep {
  step: number;
  a: number;
  b: number;
  quotient: number;
  remainder: number;
  equation: string;
}

export class DiscreteNumberTheory {
  // --- Division Algorithm: a = q * b + r with 0 <= r < |b| ---
  static divisionAlgorithm(a: number, b: number): { quotient: number; remainder: number; formula: string } {
    if (b === 0) throw new Error('Division by zero');
    const quotient = Math.floor(a / b);
    let remainder = a % b;
    if (remainder < 0) {
      remainder += Math.abs(b);
    }
    return {
      quotient,
      remainder,
      formula: `${a} = (${quotient} × ${b}) + ${remainder}`
    };
  }

  // --- Euclidean Algorithm for GCD with step-by-step trace ---
  static gcdWithTrace(a: number, b: number): { gcd: number; steps: EuclideanStep[] } {
    let r0 = Math.abs(a);
    let r1 = Math.abs(b);
    const steps: EuclideanStep[] = [];
    let stepCount = 1;

    while (r1 !== 0) {
      const q = Math.floor(r0 / r1);
      const r = r0 % r1;
      steps.push({
        step: stepCount++,
        a: r0,
        b: r1,
        quotient: q,
        remainder: r,
        equation: `${r0} = (${q} × ${r1}) + ${r}`
      });
      r0 = r1;
      r1 = r;
    }

    return { gcd: r0, steps };
  }

  static gcd(a: number, b: number): number {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  // --- Extended Euclidean Algorithm ---
  // Finds integers x, y such that a * x + b * y = gcd(a, b)
  static extendedGcd(a: number, b: number): { gcd: number; x: number; y: number } {
    if (b === 0) {
      return { gcd: a, x: 1, y: 0 };
    }
    const { gcd, x: x1, y: y1 } = this.extendedGcd(b, a % b);
    const x = y1;
    const y = x1 - Math.floor(a / b) * y1;
    return { gcd, x, y };
  }

  // --- Modular Inversion: a * x ≡ 1 (mod m) ---
  static modularInverse(a: number, m: number): { inverse: number | null; exists: boolean; explanation: string } {
    a = ((a % m) + m) % m;
    const { gcd, x } = this.extendedGcd(a, m);

    if (gcd !== 1) {
      return {
        inverse: null,
        exists: false,
        explanation: `No modular inverse exists because gcd(${a}, ${m}) = ${gcd} ≠ 1 (numbers are not coprime).`
      };
    }

    const inverse = ((x % m) + m) % m;
    return {
      inverse,
      exists: true,
      explanation: `Modular inverse found: ${a} × ${inverse} ≡ 1 (mod ${m}) since (${a} × ${inverse}) mod ${m} = ${(a * inverse) % m}.`
    };
  }

  // --- Modular Exponentiation: (base^exp) mod mod ---
  static modularExponentiation(base: number, exp: number, mod: number): number {
    if (mod === 1) return 0;
    let res = 1;
    base = ((base % mod) + mod) % mod;
    while (exp > 0) {
      if (exp % 2 === 1) res = (res * base) % mod;
      base = (base * base) % mod;
      exp = Math.floor(exp / 2);
    }
    return res;
  }

  // --- Prime Generation & Counting via Sieve of Eratosthenes ---
  static sievePrimes(maxN: number): { primes: number[]; count: number; isPrime: boolean[] } {
    if (maxN < 2) return { primes: [], count: 0, isPrime: [false, false] };

    const isPrime = new Array(maxN + 1).fill(true);
    isPrime[0] = false;
    isPrime[1] = false;

    for (let p = 2; p * p <= maxN; p++) {
      if (isPrime[p]) {
        for (let i = p * p; i <= maxN; i += p) {
          isPrime[i] = false;
        }
      }
    }

    const primes: number[] = [];
    for (let i = 2; i <= maxN; i++) {
      if (isPrime[i]) primes.push(i);
    }

    return { primes, count: primes.length, isPrime };
  }

  // --- Fundamental Theorem of Arithmetic (Prime Factorization) ---
  static primeFactorization(n: number): { factor: number; power: number }[] {
    const factors: { factor: number; power: number }[] = [];
    let d = 2;
    let temp = Math.abs(n);

    while (d * d <= temp) {
      if (temp % d === 0) {
        let count = 0;
        while (temp % d === 0) {
          count++;
          temp = Math.floor(temp / d);
        }
        factors.push({ factor: d, power: count });
      }
      d = d === 2 ? 3 : d + 2;
    }

    if (temp > 1) {
      factors.push({ factor: temp, power: 1 });
    }

    return factors;
  }

  // --- Euler's Totient (Phi) Function: phi(n) = n * Product(1 - 1/p) ---
  static eulersPhi(n: number): { phi: number; coprimeResidues: number[] } {
    if (n <= 0) return { phi: 0, coprimeResidues: [] };
    if (n === 1) return { phi: 1, coprimeResidues: [1] };

    const factors = this.primeFactorization(n);
    let result = n;
    for (const { factor } of factors) {
      result = Math.floor(result * (1 - 1 / factor));
    }

    const coprimeResidues: number[] = [];
    for (let i = 1; i < n; i++) {
      if (this.gcd(i, n) === 1) {
        coprimeResidues.push(i);
      }
    }

    return { phi: result, coprimeResidues };
  }

  // --- Fermat's Little Theorem Validator ---
  // If p is prime and gcd(a, p) = 1, then a^(p - 1) ≡ 1 (mod p)
  static verifyFermatLittleTheorem(a: number, p: number): {
    isValid: boolean;
    result: number;
    explanation: string;
  } {
    const factors = this.primeFactorization(p);
    const isPrime = factors.length === 1 && factors[0].power === 1;

    if (!isPrime) {
      return {
        isValid: false,
        result: -1,
        explanation: `${p} is not prime. Fermat's Little Theorem requires a prime modulus.`
      };
    }

    if (a % p === 0) {
      return {
        isValid: false,
        result: 0,
        explanation: `${a} is divisible by ${p}. Fermat's Little Theorem applies when gcd(a, p) = 1.`
      };
    }

    const result = this.modularExponentiation(a, p - 1, p);
    const isValid = result === 1;

    return {
      isValid,
      result,
      explanation: `${a}^(${p} - 1) = ${a}^${p - 1} ≡ ${result} (mod ${p}). Fermat's condition is satisfied!`
    };
  }

  // --- Generalized Chinese Remainder Theorem ---
  // Solves system of congruences: x ≡ r_i (mod m_i)
  // Handles non-coprime moduli or detects incompatible systems.
  static solveChineseRemainderTheorem(congruences: { remainder: number; modulus: number }[]): {
    solution: number | null;
    combinedModulus: number;
    solvable: boolean;
    explanation: string;
    stepDetails: string[];
  } {
    if (congruences.length === 0) {
      return {
        solution: null,
        combinedModulus: 0,
        solvable: false,
        explanation: 'No congruences provided.',
        stepDetails: []
      };
    }

    let x0 = ((congruences[0].remainder % congruences[0].modulus) + congruences[0].modulus) % congruences[0].modulus;
    let m0 = congruences[0].modulus;
    const stepDetails: string[] = [`Initial gate: t ≡ ${x0} (mod ${m0})`];

    for (let i = 1; i < congruences.length; i++) {
      const { remainder: r1Raw, modulus: m1 } = congruences[i];
      const r1 = ((r1Raw % m1) + m1) % m1;

      // We need x ≡ x0 (mod m0) and x ≡ r1 (mod m1)
      // x = x0 + k * m0  =>  x0 + k * m0 ≡ r1 (mod m1)
      // k * m0 ≡ (r1 - x0) (mod m1)
      const diff = r1 - x0;
      const { gcd, x: inv } = this.extendedGcd(m0, m1);

      if (diff % gcd !== 0) {
        return {
          solution: null,
          combinedModulus: 0,
          solvable: false,
          explanation: `System is INCOMPATIBLE! gcd(${m0}, ${m1}) = ${gcd}, but remainder difference (${r1} - ${x0} = ${diff}) is not divisible by ${gcd}. No common opening time exists!`,
          stepDetails
        };
      }

      // Reduced equation: (m0 / gcd) * k ≡ (diff / gcd) (mod (m1 / gcd))
      const m0_reduced = Math.floor(m0 / gcd);
      const m1_reduced = Math.floor(m1 / gcd);
      const diff_reduced = Math.floor(diff / gcd);

      const { inverse } = this.modularInverse(m0_reduced, m1_reduced);
      if (inverse === null) {
        return {
          solution: null,
          combinedModulus: 0,
          solvable: false,
          explanation: 'Unexpected modular inverse failure.',
          stepDetails
        };
      }

      const k = (((diff_reduced * inverse) % m1_reduced) + m1_reduced) % m1_reduced;
      x0 = x0 + k * m0;
      m0 = (m0 * m1) / gcd; // LCM of m0 and m1
      x0 = ((x0 % m0) + m0) % m0;

      stepDetails.push(
        `Synchronized with gate ${i + 1} (t ≡ ${r1} mod ${m1}): combined solution t ≡ ${x0} (mod ${m0})`
      );
    }

    return {
      solution: x0,
      combinedModulus: m0,
      solvable: true,
      explanation: `System synchronized successfully! Smallest positive opening time: t = ${x0}. Repeated openings every ${m0} ticks (t = ${x0}, ${x0 + m0}, ${x0 + 2 * m0}, ...).`,
      stepDetails
    };
  }
}

