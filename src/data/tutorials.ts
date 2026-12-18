export interface TutorialProblem {
  id: string;
  question: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  gameContext: string;
  options: string[];
  correctOptionIndex: number;
  stepByStepSolution: string[];
  formula: string;
}

export interface TutorialModule {
  id: number;
  title: string;
  syllabusArea: string;
  description: string;
  problems: TutorialProblem[];
}

export const TUTORIAL_MODULES: TutorialModule[] = [
  {
    id: 1,
    title: 'Tutorial 1: Propositional Logic',
    syllabusArea: 'Problem solving based on propositional logic',
    description: 'Solve logical deductions regarding drone dispatch eligibility and package containment rules.',
    problems: [
      {
        id: 't1_p1',
        question: 'A drone flight controller enforces the rule: "If a drone carries Radioactive cargo (P), it MUST have Hazard Shielding (Q)". Drone Vanguard-X lacks hazard shielding (¬Q). What can be deduced by modus tollens?',
        difficulty: 'Easy',
        gameContext: 'Mission 1 Cargo Inspection',
        options: [
          'Vanguard-X cannot carry Radioactive cargo (¬P)',
          'Vanguard-X can carry any cargo without restriction',
          'Vanguard-X must carry Medical cargo',
          'No conclusion can be drawn'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Given implication: P → Q (Radioactive → Shielded).',
          'Given fact: ¬Q (Not shielded).',
          'By Modus Tollens: (P → Q) ∧ ¬Q ⊢ ¬P.',
          'Therefore, Vanguard-X cannot carry radioactive cargo.'
        ],
        formula: '(P → Q) ∧ ¬Q ⇒ ¬P'
      },
      {
        id: 't1_p2',
        question: 'Under what condition is the composite statement (P ∧ ¬Q) → R false?',
        difficulty: 'Medium',
        gameContext: 'Autonomous Dispatch Override Rules',
        options: [
          'When P is true, Q is false, and R is false',
          'When P is false, Q is true, and R is false',
          'When P is true, Q is true, and R is true',
          'When R is true regardless of P and Q'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'An implication A → B is false ONLY when the antecedent A is true AND the consequent B is false.',
          'Here, antecedent is (P ∧ ¬Q) and consequent is R.',
          'For antecedent to be true: P must be True and ¬Q must be True (which means Q is False).',
          'For consequent to be false: R must be False.',
          'Hence: P = True, Q = False, R = False.'
        ],
        formula: 'A → B ≡ ¬A ∨ B'
      }
    ]
  },
  {
    id: 2,
    title: 'Tutorial 2: Basic Set Theory',
    syllabusArea: 'Problem solving based on basic set theory',
    description: 'Calculate cargo category sets, power sets, and intersection constraints.',
    problems: [
      {
        id: 't2_p1',
        question: 'Let Drone Cargo C = {Med, Fragile, Elec} and Allowed Set A = {Med, Elec, Cryo, Std}. What is C \\ A (the set difference)?',
        difficulty: 'Easy',
        gameContext: 'Category Safety Validator',
        options: [
          '{Fragile}',
          '{Med, Elec}',
          '{Cryo, Std}',
          'Empty set ∅'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Set difference C \\ A consists of elements belonging to C but not to A.',
          'Med ∈ A (excluded).',
          'Fragile ∉ A (included).',
          'Elec ∈ A (excluded).',
          'Result: {Fragile}.'
        ],
        formula: 'C \\ A = {x | x ∈ C ∧ x ∉ A}'
      },
      {
        id: 't2_p2',
        question: 'If a logistics depot has 4 distinct priority packages, how many non-empty subsets of packages can be selected for dispatch?',
        difficulty: 'Medium',
        gameContext: 'Cargo Manifest Subsets',
        options: [
          '15',
          '16',
          '8',
          '14'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'For a set with n elements, the power set has 2^n total subsets.',
          'Here n = 4, so total subsets = 2^4 = 16.',
          'The problem asks for NON-EMPTY subsets: we subtract the empty set ∅.',
          'Non-empty subsets = 16 - 1 = 15.'
        ],
        formula: '|P(S)| = 2^n, non-empty = 2^n - 1'
      }
    ]
  },
  {
    id: 3,
    title: 'Tutorial 3: Relations and Functions',
    syllabusArea: 'Problem solving based on relations and functions',
    description: 'Verify equivalence relations, injective routing, and surjective drone allocations.',
    problems: [
      {
        id: 't3_p1',
        question: 'Let connectivity relation R on galaxy stations be defined by (a, b) ∈ R iff there is a bidirectional hyperspace corridor between a and b. If every station has a self-loop link, which type of relation is R?',
        difficulty: 'Easy',
        gameContext: 'Hyperspace Network Architecture',
        options: [
          'Equivalence relation (Reflexive, Symmetric, Transitive)',
          'Partial Order relation',
          'Anti-symmetric relation',
          'Strictly asymmetric relation'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Reflexive: every station links to itself (a, a) ∈ R.',
          'Symmetric: corridors are bidirectional, so (a, b) ∈ R ⇔ (b, a) ∈ R.',
          'Transitive: if route exists a to b and b to c, stations are mutually connected.',
          'Therefore, R is an equivalence relation.'
        ],
        formula: 'R is Equivalence ⇔ Reflexive ∧ Symmetric ∧ Transitive'
      },
      {
        id: 't3_p2',
        question: 'A dispatch function f maps 5 distinct packages to 5 distinct drone storage bays. If no two packages are placed into the same bay, what properties does f possess?',
        difficulty: 'Medium',
        gameContext: 'Payload Compartment Allocation',
        options: [
          'Bijective (both Injective and Surjective)',
          'Injective but not Surjective',
          'Surjective but not Injective',
          'Neither Injective nor Surjective'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'No two packages share a bay: distinct inputs map to distinct outputs, so f is Injective (1-to-1).',
          'Since |Domain| = |Codomain| = 5, an injective function between finite sets of equal cardinality is automatically Surjective (onto).',
          'Being both Injective and Surjective makes f Bijective.'
        ],
        formula: '|A| = |B| < ∞ : f injective ⇔ f surjective ⇔ f bijective'
      }
    ]
  },
  {
    id: 4,
    title: 'Tutorial 4: Basic Counting Principles',
    syllabusArea: 'Problem solving based on basic counting principles',
    description: 'Apply Sum and Product rules to fleet routes and package staging.',
    problems: [
      {
        id: 't4_p1',
        question: 'Nova Dispatch can reach Kepler via 3 northern hyperlanes OR 4 southern hyperlanes. Once at Kepler, there are 2 transit shuttles to Helios. How many total distinct paths exist from origin to Helios?',
        difficulty: 'Easy',
        gameContext: 'Multi-stage Route Planning',
        options: [
          '14',
          '24',
          '9',
          '7'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'By the Sum Rule: paths to Kepler = 3 + 4 = 7 mutually exclusive routes.',
          'By the Product Rule: from Kepler to Helios = 2 choices.',
          'Total routes = 7 × 2 = 14.'
        ],
        formula: 'Total = (n_1 + n_2) × m'
      },
      {
        id: 't4_p2',
        question: 'How many 4-digit drone access passcodes can be created using digits 0-9 if the first digit cannot be 0 and repetition of digits is prohibited?',
        difficulty: 'Medium',
        gameContext: 'Security Terminal Codes',
        options: [
          '4536',
          '5040',
          '9000',
          '3024'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'First digit: digits 1-9 (9 options).',
          'Second digit: remaining 9 digits including 0 (9 options).',
          'Third digit: remaining 8 digits (8 options).',
          'Fourth digit: remaining 7 digits (7 options).',
          'Total = 9 × 9 × 8 × 7 = 4,536.'
        ],
        formula: 'P = 9 × P(9, 3) = 9 × 504 = 4536'
      }
    ]
  },
  {
    id: 5,
    title: 'Tutorial 5: Properties of Binomial Coefficients',
    syllabusArea: 'Problem solving based on properties of binomial coefficients',
    description: 'Utilize Pascal identities and combinatorial sums.',
    problems: [
      {
        id: 't5_p1',
        question: 'What is the value of C(7, 3) + C(7, 4) according to Pascal\'s Identity?',
        difficulty: 'Easy',
        gameContext: 'Cargo Optimization Matrix',
        options: [
          'C(8, 4) = 70',
          'C(8, 3) = 56',
          'C(14, 7) = 3432',
          'C(7, 7) = 1'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Pascal\'s Identity states: C(n, k) + C(n, k + 1) = C(n + 1, k + 1).',
          'Here n = 7, k = 3.',
          'C(7, 3) + C(7, 4) = C(8, 4).',
          'C(8, 4) = (8 × 7 × 6 × 5) / (4 × 3 × 2 × 1) = 70.'
        ],
        formula: 'C(n, k) + C(n, k + 1) = C(n + 1, k + 1)'
      },
      {
        id: 't5_p2',
        question: 'Evaluate the alternating binomial sum: C(5, 0) - C(5, 1) + C(5, 2) - C(5, 3) + C(5, 4) - C(5, 5).',
        difficulty: 'Medium',
        gameContext: 'Quantum Parity Filter',
        options: [
          '0',
          '32',
          '1',
          '-1'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'By the Binomial Theorem: (1 - 1)^n = Σ_{k=0}^n (-1)^k C(n, k).',
          'Since n = 5 > 0, (1 - 1)^5 = 0^5 = 0.',
          'Explicitly: 1 - 5 + 10 - 10 + 5 - 1 = 0.'
        ],
        formula: 'Σ_{k=0}^n (-1)^k C(n, k) = (1 - 1)^n = 0'
      }
    ]
  },
  {
    id: 6,
    title: 'Tutorial 6: Permutations and Combinations',
    syllabusArea: 'Problem solving based on permutations and combinations',
    description: 'Solve selection and sequencing problems with and without repetition.',
    problems: [
      {
        id: 't6_p1',
        question: 'A delivery commander must select 3 packages from 8 available cargo units. How many different selections are possible?',
        difficulty: 'Easy',
        gameContext: 'Mission 2 Cargo Hold Selection',
        options: [
          '56',
          '336',
          '24',
          '512'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Selection order does not matter: use combinations C(n, k).',
          'C(8, 3) = 8! / (3! × 5!) = (8 × 7 × 6) / (3 × 2 × 1) = 56.'
        ],
        formula: 'C(n, k) = n! / (k!(n - k)!)'
      },
      {
        id: 't6_p2',
        question: 'How many ways can 10 indistinguishable fuel canisters be distributed among 3 distinct drones such that each drone receives at least 1 canister?',
        difficulty: 'Medium',
        gameContext: 'Fuel Resupply Distribution',
        options: [
          '36',
          '66',
          '45',
          '120'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'First give 1 canister to each of the 3 drones: 10 - 3 = 7 canisters remaining.',
          'Distribute 7 indistinguishable canisters into 3 distinct drones using Stars and Bars.',
          'Formula: C(k + r - 1, r) with r = 7 canisters and k = 3 drones.',
          'C(3 + 7 - 1, 7) = C(9, 7) = C(9, 2) = (9 × 8) / 2 = 36 ways.'
        ],
        formula: 'C(n - 1, k - 1) = C(10 - 1, 3 - 1) = C(9, 2) = 36'
      }
    ]
  },
  {
    id: 7,
    title: 'Tutorial 7: Combinatorial Proof Technique',
    syllabusArea: 'Problem solving based on combinatorial proof technique',
    description: 'Establish algebraic combinatorial identities via double counting arguments.',
    problems: [
      {
        id: 't7_p1',
        question: 'Which argument combinatorially proves the identity n × C(n - 1, k - 1) = k × C(n, k)?',
        difficulty: 'Medium',
        gameContext: 'Fleet Captain and Crew Selection',
        options: [
          'Counting ways to choose a committee of k members from n with 1 designated leader',
          'Expanding factorials algebraically on both sides',
          'Evaluating both sides at n = 10 and k = 3',
          'Applying mathematical induction on n'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Consider choosing a team of k drones from a fleet of n drones, and designating one as the Flagship leader.',
          'Method 1: Choose the team of k drones first (C(n, k) ways), then choose 1 leader among them (k ways). Total = k × C(n, k).',
          'Method 2: Choose the leader from all n drones first (n ways), then choose the remaining k - 1 team members from the other n - 1 drones (C(n - 1, k - 1) ways). Total = n × C(n - 1, k - 1).',
          'Both count the exact same configurations, proving the identity.'
        ],
        formula: 'k × C(n, k) = n × C(n - 1, k - 1)'
      },
      {
        id: 't7_p2',
        question: 'Prove combinatorially why Σ_{k=0}^n C(n, k) = 2^n.',
        difficulty: 'Easy',
        gameContext: 'All Possible Mission Package Groups',
        options: [
          'Each of the n items can either be included or excluded (2 choices per item)',
          'By calculating the derivative of (1 + x)^n',
          'Because 2 is the smallest prime number',
          'By dividing both sides by n'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'LHS counts the total number of subsets by summing subsets of size 0, 1, ..., n.',
          'RHS counts the total number of subsets by making a binary decision for each of the n elements: Include or Exclude (2 choices each).',
          'By Product Rule: 2 × 2 × ... × 2 (n times) = 2^n.',
          'Since both count the total number of subsets of an n-element set, LHS = RHS.'
        ],
        formula: 'Σ_{k=0}^n C(n, k) = 2^n'
      }
    ]
  },
  {
    id: 8,
    title: 'Tutorial 8: Double Counting',
    syllabusArea: 'Problem solving based on double counting',
    description: 'Count network incidence structures in two distinct manners.',
    problems: [
      {
        id: 't8_p1',
        question: 'A planetary transport network has 8 stations. If 4 stations have degree 3 and 4 stations have degree 4, how many transport corridors (|E|) exist?',
        difficulty: 'Easy',
        gameContext: 'Galaxy Corridor Infrastructure Audit',
        options: [
          '14',
          '28',
          '7',
          '12'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'By the Handshaking Lemma: Sum of vertex degrees = 2 × |E|.',
          'Sum of degrees = (4 × 3) + (4 × 4) = 12 + 16 = 28.',
          '2 × |E| = 28 ⇒ |E| = 14.'
        ],
        formula: 'Σ deg(v) = 2|E|'
      },
      {
        id: 't8_p2',
        question: 'Why is it impossible to construct a graph with exactly 7 vertices where every vertex has degree 3?',
        difficulty: 'Medium',
        gameContext: 'Topological Network Feasibility',
        options: [
          'Sum of degrees would be 7 × 3 = 21 (odd), but 2|E| must always be even',
          'Because 7 is a prime number',
          'Because degree 3 requires at least 8 vertices',
          'Planar graphs cannot have degree 3'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Sum of degrees would be 7 × 3 = 21.',
          'By double counting (Handshaking Lemma): Σ deg(v) = 2|E|.',
          'Since |E| is an integer, 2|E| must be an EVEN integer.',
          '21 is odd, which is impossible. Hence, no such graph exists.'
        ],
        formula: 'Σ deg(v) ≡ 0 (mod 2)'
      }
    ]
  },
  {
    id: 9,
    title: 'Tutorial 9: Pigeonhole Principle',
    syllabusArea: 'Problem solving based on pigeonhole principle',
    description: 'Guarantee collision bounds in limited storage bays and communication frequencies.',
    problems: [
      {
        id: 't9_p1',
        question: 'Nova Dispatch operates 13 cargo drones across 4 planetary delivery sectors. What is the guaranteed minimum number of drones operating in the busiest sector?',
        difficulty: 'Easy',
        gameContext: 'Sector Fleet Density Analysis',
        options: [
          '4',
          '3',
          '5',
          '2'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Apply the Generalized Pigeonhole Principle: items n = 13, containers k = 4.',
          'Min guaranteed load in at least one sector = ceil(n / k) = ceil(13 / 4) = ceil(3.25) = 4.'
        ],
        formula: 'k_max ≥ ⌈n / k⌉'
      },
      {
        id: 't9_p2',
        question: 'How many packages must be drawn from a storage container holding standard, fragile, and radioactive packages to guarantee picking at least 5 packages of the same category?',
        difficulty: 'Medium',
        gameContext: 'Warehouse Extraction Guarantee',
        options: [
          '13',
          '15',
          '12',
          '16'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Worst-case scenario: we draw 4 of each of the 3 categories without reaching 5 in any.',
          'Worst-case draws = 3 categories × 4 items = 12 items.',
          'The very next item (13th) must belong to one of the 3 categories, making 5 of that category.',
          'Required draws = 3 × (5 - 1) + 1 = 12 + 1 = 13.'
        ],
        formula: 'N = k × (m - 1) + 1'
      }
    ]
  },
  {
    id: 10,
    title: 'Tutorial 10: Inclusion-Exclusion Principle',
    syllabusArea: 'Problem solving based on inclusion-exclusion principle',
    description: 'Solve multi-constraint overlaps and union cardinalities.',
    problems: [
      {
        id: 't10_p1',
        question: 'In a fleet of 50 drones: 25 carry Medical certs, 20 carry Hazard certs, and 10 carry both. How many drones carry at least one certification?',
        difficulty: 'Easy',
        gameContext: 'Fleet Certification Audit',
        options: [
          '35',
          '45',
          '30',
          '40'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Principle of Inclusion-Exclusion for 2 sets:',
          '|M ∪ H| = |M| + |H| - |M ∩ H|.',
          '|M ∪ H| = 25 + 20 - 10 = 35.'
        ],
        formula: '|A ∪ B| = |A| + |B| - |A ∩ B|'
      },
      {
        id: 't10_p2',
        question: 'How many integers between 1 and 100 inclusive are divisible by neither 2, nor 3, nor 5?',
        difficulty: 'Hard',
        gameContext: 'Coprime Channel Frequency Filtering',
        options: [
          '26',
          '30',
          '24',
          '22'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Let A = div by 2 (50), B = div by 3 (33), C = div by 5 (20).',
          'Double intersections: |AB| = floor(100/6) = 16, |BC| = floor(100/15) = 6, |AC| = floor(100/10) = 10.',
          'Triple intersection: |ABC| = floor(100/30) = 3.',
          '|A ∪ B ∪ C| = (50 + 33 + 20) - (16 + 6 + 10) + 3 = 103 - 32 + 3 = 74.',
          'Neither = 100 - 74 = 26.'
        ],
        formula: '|A ∪ B ∪ C| = Σ|A| - Σ|AB| + |ABC|'
      }
    ]
  },
  {
    id: 11,
    title: 'Tutorial 11: Modular Arithmetic',
    syllabusArea: 'Problem solving based on modular arithmetic',
    description: 'Synchronize periodic gate congruences and calculate modular inverses.',
    problems: [
      {
        id: 't11_p1',
        question: 'Find the modular inverse of 7 modulo 26, i.e. 7x ≡ 1 (mod 26).',
        difficulty: 'Medium',
        gameContext: 'Relay Encryption Code Decryption',
        options: [
          '15',
          '11',
          '19',
          '3'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Apply Extended Euclidean Algorithm to 26 and 7:',
          '26 = 3 × 7 + 5',
          '7 = 1 × 5 + 2',
          '5 = 2 × 2 + 1',
          'Back-substitute: 1 = 5 - 2 × (7 - 1 × 5) = 3 × 5 - 2 × 7 = 3 × (26 - 3 × 7) - 2 × 7 = 3 × 26 - 11 × 7.',
          'Thus -11 × 7 ≡ 1 (mod 26).',
          '-11 mod 26 = 15. Check: (7 × 15) = 105 = 4 × 26 + 1 ≡ 1 (mod 26).'
        ],
        formula: 'ax + my = 1 ⇒ ax ≡ 1 (mod m)'
      },
      {
        id: 't11_p2',
        question: 'A gate opens when t ≡ 2 (mod 3) and t ≡ 3 (mod 5). What is the smallest positive integer time t?',
        difficulty: 'Medium',
        gameContext: 'Mission 4 Gate Synchronization',
        options: [
          '8',
          '11',
          '23',
          '14'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Test values satisfying t ≡ 3 (mod 5): 3, 8, 13, 18...',
          'Check modulo 3:',
          '3 mod 3 = 0',
          '8 mod 3 = 2 (MATCHES!)',
          'Smallest positive solution is t = 8 (with period 3 × 5 = 15).'
        ],
        formula: 't ≡ a (mod m), t ≡ b (mod n)'
      }
    ]
  },
  {
    id: 12,
    title: 'Tutorial 12: Recurrence Relations',
    syllabusArea: 'Problem solving based on recurrence relations',
    description: 'Solve homogeneous linear recurrences and verify characteristic roots.',
    problems: [
      {
        id: 't12_p1',
        question: 'Find the characteristic roots of the recurrence relation a_n = 5a_{n-1} - 6a_{n-2}.',
        difficulty: 'Easy',
        gameContext: 'Supply Demand Wave Forecasting',
        options: [
          'r = 2 and r = 3',
          'r = 1 and r = 6',
          'r = -2 and r = -3',
          'r = 5 and r = -6'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Write characteristic equation: r^2 - 5r + 6 = 0.',
          'Factor the quadratic: (r - 2)(r - 3) = 0.',
          'Roots: r_1 = 2, r_2 = 3.'
        ],
        formula: 'r^2 - c_1 r - c_2 = 0'
      },
      {
        id: 't12_p2',
        question: 'Given a_n = 2a_{n-1} with initial condition a_0 = 3, what is the closed-form solution for a_n?',
        difficulty: 'Easy',
        gameContext: 'Network Data Replication Rate',
        options: [
          'a_n = 3 × 2^n',
          'a_n = 2 × 3^n',
          'a_n = 3 + 2n',
          'a_n = 6^n'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'This is a first-order geometric recurrence: a_1 = 3 × 2, a_2 = 3 × 2^2, ..., a_n = 3 × 2^n.',
          'Hence, closed form is a_n = 3 × 2^n.'
        ],
        formula: 'a_n = a_0 × r^n'
      }
    ]
  },
  {
    id: 13,
    title: 'Tutorial 13: Generating Functions',
    syllabusArea: 'Problem solving based on generating functions',
    description: 'Extract coefficients and compute polynomial convolutions for cargo distributions.',
    problems: [
      {
        id: 't13_p1',
        question: 'What is the coefficient of x^3 in the expansion of (1 + x + x^2)^2?',
        difficulty: 'Medium',
        gameContext: 'Constrained Cargo Bay Packing',
        options: [
          '2',
          '3',
          '1',
          '4'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'Multiply: (1 + x + x^2)(1 + x + x^2).',
          'To get x^3 term: (x × x^2) + (x^2 × x) = x^3 + x^3 = 2x^3.',
          'The coefficient of x^3 is 2.'
        ],
        formula: '[x^k] A(x)B(x) = Σ a_i b_{k - i}'
      },
      {
        id: 't13_p2',
        question: 'What sequence is generated by the closed-form generating function 1 / (1 - x)?',
        difficulty: 'Easy',
        gameContext: 'Steady State Supply Inflow',
        options: [
          '1, 1, 1, 1, 1, ... (all ones)',
          '1, 2, 3, 4, 5, ...',
          '1, 2, 4, 8, 16, ...',
          '0, 1, 0, 1, 0, ...'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'By the geometric series expansion: 1 / (1 - x) = 1 + x + x^2 + x^3 + ... for |x| < 1.',
          'The sequence of coefficients is 1, 1, 1, 1, 1, ...'
        ],
        formula: '1 / (1 - x) = Σ_{n=0}^∞ x^n'
      }
    ]
  },
  {
    id: 14,
    title: 'Tutorial 14: Graphs and Their Properties',
    syllabusArea: 'Problem solving based on graphs and their properties',
    description: 'Analyze Euler trails, bipartite 2-colorings, and planarity bounds.',
    problems: [
      {
        id: 't14_p1',
        question: 'A connected simple graph has 6 vertices and 13 edges. Can it be planar?',
        difficulty: 'Medium',
        gameContext: 'Corridor Overlap Intersection Bounds',
        options: [
          'No, because Euler\'s bound requires E ≤ 3V - 6 = 12 for V = 6',
          'Yes, any graph with 6 vertices can be planar',
          'Yes, because 13 is less than 6! = 720',
          'No, because 13 is an odd number'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'For any connected simple planar graph with V ≥ 3: E ≤ 3V - 6.',
          'Here V = 6, so max planar edges = 3(6) - 6 = 18 - 6 = 12.',
          'The graph has 13 edges > 12, which violates Euler\'s planarity theorem.',
          'Therefore, it is impossible for the graph to be planar.'
        ],
        formula: 'E ≤ 3V - 6'
      },
      {
        id: 't14_p2',
        question: 'Which of the following conditions is necessary and sufficient for an undirected connected graph to have an Eulerian circuit?',
        difficulty: 'Easy',
        gameContext: 'Unbroken Patrol Route Verification',
        options: [
          'Every vertex has an even degree',
          'Exactly 2 vertices have an odd degree',
          'The graph is bipartite',
          'The graph contains no cycles'
        ],
        correctOptionIndex: 0,
        stepByStepSolution: [
          'By Euler\'s Theorem: A connected undirected graph has an Eulerian Circuit (starts and ends at the same vertex) if and only if EVERY vertex has EVEN degree.',
          'If exactly 2 vertices have odd degree, it has an Eulerian Trail (open path), not a circuit.'
        ],
        formula: 'Euler Circuit ⇔ Connected ∧ ∀v (deg(v) is even)'
      }
    ]
  }
];

