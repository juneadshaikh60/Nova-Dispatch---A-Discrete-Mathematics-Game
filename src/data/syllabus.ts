export type ImplementationStatus =
  | 'Implemented in Core Gameplay'
  | 'Implemented in Advanced Mathematics Lab'
  | 'Demonstrated in Discrete Math Atlas'
  | 'Implemented in Tutorial Practice'
  | 'Used in Algorithm Verification'
  | 'Not Yet Implemented';

export interface SyllabusTopic {
  id: string;
  unit: number;
  unitName: string;
  topicName: string;
  status: ImplementationStatus;
  location: string;
  algorithmModule: string;
  exampleOrTestCase: string;
  description: string;
}

export const SYLLABUS_DATA: SyllabusTopic[] = [
  // --- UNIT 1: LOGIC AND PROOFS ---
  {
    id: 'u1_sets',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Basic Set Theory',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Preparation & Live Gameplay',
    algorithmModule: 'src/algorithms/logic/logic.ts (union, intersection, difference, subsets)',
    exampleOrTestCase: 'Validates package cargo combinations: union of package types, subset of drone categories.',
    description: 'Cargo items, drone types, and destination nodes modeled as mathematical sets with set operations.'
  },
  {
    id: 'u1_relations',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Relations',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Prep (Drone-Cargo Matrix)',
    algorithmModule: 'src/algorithms/logic/logic.ts (checkRelationProperties)',
    exampleOrTestCase: 'Tests reflexivity, symmetry, transitivity on compatibility relation R ⊆ Drone × Package.',
    description: 'Binary relations representing drone-to-package compatibility and hub connectivity.'
  },
  {
    id: 'u1_functions',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Functions',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Prep & Dispatch Engine',
    algorithmModule: 'src/algorithms/logic/logic.ts (checkFunctionProperties)',
    exampleOrTestCase: 'Validates package-to-drone assignment function: injective (at most capacity) and surjective when all active.',
    description: 'Mappings from packages to destinations and drones to delivery slots, validating injectivity/surjectivity.'
  },
  {
    id: 'u1_logic',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Logic (Propositional Logic)',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Preparation & Route Checker',
    algorithmModule: 'src/algorithms/logic/logic.ts (evaluateProposition, generateTruthTable)',
    exampleOrTestCase: 'Medical ∧ Radioactive → False; GateOpen ∧ HasEnergy → LaunchAllowed.',
    description: 'Boolean propositional logic operators (AND, OR, NOT, IMPLIES, IFF) enforcing cargo safety constraints.'
  },
  {
    id: 'u1_direct_proof',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Direct Proof',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #23 & Math Atlas Unit 1',
    algorithmModule: 'src/algorithms/logic/logic.ts (demonstrateProofTechniques)',
    exampleOrTestCase: 'Proof: If n is even, n² is even. Formally verified via algebraic substitution n = 2k.',
    description: 'Step-by-step deductive reasoning starting from premises to derive conclusion directly.'
  },
  {
    id: 'u1_contraposition',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Proof by Contraposition',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #23 & Math Atlas Unit 1',
    algorithmModule: 'src/algorithms/logic/logic.ts (demonstrateProofTechniques)',
    exampleOrTestCase: 'P → Q proven by showing ¬Q → ¬P for route energy and edge weights.',
    description: 'Proving conditional statements by establishing the truth of their logical contrapositives.'
  },
  {
    id: 'u1_contradiction',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Proof by Contradiction',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #23 & Math Atlas Unit 1',
    algorithmModule: 'src/algorithms/logic/logic.ts (demonstrateProofTechniques)',
    exampleOrTestCase: 'Assumes bipartite graph contains odd cycle of length 2k+1, yielding contradictory edge in same partition.',
    description: 'Proof method assuming the negation of theorem and demonstrating that an impossible contradiction arises.'
  },
  {
    id: 'u1_counterexamples',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Counterexamples',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #23 & Math Atlas Unit 1',
    algorithmModule: 'src/algorithms/logic/logic.ts (demonstrateProofTechniques)',
    exampleOrTestCase: 'Disproves "All even degree graphs have Hamiltonian cycles" using bowtie graph counterexample.',
    description: 'Finding single concrete instances that falsify universally quantified statements.'
  },
  {
    id: 'u1_induction',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Principle of Mathematical Induction',
    status: 'Demonstrated in Discrete Math Atlas',
    location: 'Math Atlas Unit 1 & Advanced Lab #23',
    algorithmModule: 'src/algorithms/logic/logic.ts (induction verification)',
    exampleOrTestCase: 'Base case P(1) and inductive step P(k) → P(k+1) for sum of route delays Σ i = n(n+1)/2.',
    description: 'Proving statements true for all natural numbers via base case and inductive step.'
  },
  {
    id: 'u1_strong_induction',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Strong Induction',
    status: 'Demonstrated in Discrete Math Atlas',
    location: 'Math Atlas Unit 1 & Advanced Lab #23',
    algorithmModule: 'src/algorithms/logic/logic.ts (strong induction verification)',
    exampleOrTestCase: 'Proves every integer n >= 2 can be factored into a product of primes using P(2)...P(k) → P(k+1).',
    description: 'Induction where inductive step assumes proposition holds for all preceding values.'
  },
  {
    id: 'u1_correctness',
    unit: 1,
    unitName: 'Logic and Proofs',
    topicName: 'Proving Correctness of Programs',
    status: 'Used in Algorithm Verification',
    location: 'Gameplay Engine & Math Atlas Unit 1',
    algorithmModule: 'src/algorithms/logic/logic.ts (verifyDeliveryInvariant)',
    exampleOrTestCase: 'Precondition: cargo <= cap. Loop Invariant: currentWeight <= cap. Postcondition: delivered safely.',
    description: 'Verifying pre-conditions, loop invariants, and post-conditions in dispatch algorithms.'
  },

  // --- UNIT 2: BASIC COUNTING ---
  {
    id: 'u2_principles',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Basic Counting Principles',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Prep (Combinatorics Panel)',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts',
    exampleOrTestCase: 'Sum Rule (independent route choices) and Product Rule (|Drones| × |Packages| dispatch combinations).',
    description: 'Sum Rule (disjoint choices) and Product Rule (independent sequential decisions).'
  },
  {
    id: 'u2_permutations',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Permutations',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 2 & Gameplay Route Sequencer',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (permutations)',
    exampleOrTestCase: 'P(5, 3) = 60 possible ordering sequences for delivering 3 packages to distinct waypoints.',
    description: 'Ordered arrangements of k distinct objects chosen from a set of n elements.'
  },
  {
    id: 'u2_combinations',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Combinations',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 2 & Mission Prep',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (combinations)',
    exampleOrTestCase: 'C(8, 3) = 56 ways to select 3 packages from 8 available warehouse payloads.',
    description: 'Unordered selections of k items from n available choices without repetition.'
  },
  {
    id: 'u2_generalized_perm_comb',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Generalized Permutations and Combinations',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Prep & Math Atlas Unit 2',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (multinomial, combinationsWithRepetition)',
    exampleOrTestCase: 'Multinomial 5! / (2! 2! 1!) = 30 ways to sort 5 shipments into 3 cargo categories.',
    description: 'Counting permutations of sets with repeated items and combinations with replacement.'
  },
  {
    id: 'u2_with_without_repetition',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'With Repetition and Without Repetition',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Prep (Cargo Calculator)',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts',
    exampleOrTestCase: 'Without repetition: C(n, k); With repetition (Stars & Bars): C(n + k - 1, k).',
    description: 'Formulas and trade-offs between sampling with replacement versus without replacement.'
  },
  {
    id: 'u2_distinguishable_indistinguishable',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Distinguishable and Indistinguishable Objects',
    status: 'Implemented in Core Gameplay',
    location: 'Mission Prep & Advanced Lab #8',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (analyzeBallsAndBins)',
    exampleOrTestCase: 'Standard rations (indistinguishable) vs Quantum cores (distinguishable IDs) cargo allocation.',
    description: 'Analysis of distinguishable labeled objects versus identical interchangeable items.'
  },
  {
    id: 'u2_balls_and_bins',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Balls and Bins',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 2 & Mission Prep',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (analyzeBallsAndBins, stirlingSecondKind)',
    exampleOrTestCase: '4 distinguishable packages into 3 drone holds: 3^4 = 81 total distributions.',
    description: 'The 4 classical configurations of distributing balls into bins (distinguishable/indistinguishable).'
  },
  {
    id: 'u2_binomial_coefficients',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Binomial Coefficients and Identities',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 2 & Math Atlas Unit 2',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (generatePascalTriangle)',
    exampleOrTestCase: 'Pascal Triangle generator up to row 10; verifies C(n, k) = C(n-1, k-1) + C(n-1, k).',
    description: 'Coefficients of binomial expansions and combinatorial identities such as Pascal\'s rule.'
  },
  {
    id: 'u2_double_counting',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Double Counting',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab & Math Atlas Unit 2',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (demonstrateDoubleCounting)',
    exampleOrTestCase: 'Handshaking Lemma: Σ deg(v) = 2|E| verified dynamically across galaxy transport networks.',
    description: 'Proof technique that counts the size of a set in two different ways to establish identity.'
  },
  {
    id: 'u2_combinatorial_proof',
    unit: 2,
    unitName: 'Basic Counting',
    topicName: 'Combinatorial Proof Technique',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab & Math Atlas Unit 2',
    algorithmModule: 'src/algorithms/counting/combinatorics.ts (demonstratePascalCombinatorialProof)',
    exampleOrTestCase: 'Proves C(n, k) = C(n-1, k-1) + C(n-1, k) by conditioning on whether item X is selected.',
    description: 'Proving algebraic identities by showing both sides count the same combinatorial collection.'
  },

  // --- UNIT 3: ADVANCED COMBINATORIAL TECHNIQUES ---
  {
    id: 'u3_pigeonhole',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Pigeonhole Principle',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 3 & Gameplay Comm Frequency Allocator',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts',
    exampleOrTestCase: 'If 4 drones require comm frequencies but only 3 channels exist, at least 2 drones must share a channel.',
    description: 'Basic principle stating that placing n+1 items into n bins guarantees at least one bin has >= 2 items.'
  },
  {
    id: 'u3_gen_pigeonhole',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Generalized Pigeonhole Principle',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 3 & Advanced Lab #5',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (generalizedPigeonhole)',
    exampleOrTestCase: 'Assigning 10 couriers across 3 docking bays guarantees at least ceil(10/3) = 4 couriers in one bay.',
    description: 'Placing n items into k boxes guarantees at least one box contains >= ceil(n / k) items.'
  },
  {
    id: 'u3_ramsey',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Ramsey\'s Theorem',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #1 (Interactive Graph Coloring)',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (checkRamseyK6MonochromaticTriangle)',
    exampleOrTestCase: 'R(3,3)=6: Any 2-coloring of K6 edges is algorithmically scanned to identify unavoidable monochromatic K3.',
    description: 'Theorem on unavoidable monochromatic complete subgraphs in edge-colored complete graphs.'
  },
  {
    id: 'u3_mantel',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Mantel\'s Theorem',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #2',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (mantelsTheorem)',
    exampleOrTestCase: 'For n = 6 vertices, max triangle-free edges is floor(6²/4) = 9 (balanced bipartite K_{3,3}).',
    description: 'Extremal graph theorem bounding maximum edges in simple triangle-free graphs to floor(n²/4).'
  },
  {
    id: 'u3_turan',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Turán\'s Theorem',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #3',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (turansTheorem)',
    exampleOrTestCase: 'Max edges in n-vertex graph with no K_{r+1} computed using Turán graph T(n, r).',
    description: 'Generalization of Mantel\'s theorem for graphs forbidding complete subgraphs K_{r+1}.'
  },
  {
    id: 'u3_erdos_szekeres',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Erdős–Szekeres Theorem',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #4 (Subsequence Explorer)',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (erdosSzekeresTheorem)',
    exampleOrTestCase: 'A delivery sequence of length (r-1)(s-1)+1 is guaranteed to contain increasing len r or decreasing len s.',
    description: 'Guaranteed existence of monotonic subsequences in sufficiently long numeric sequences.'
  },
  {
    id: 'u3_inclusion_exclusion',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Inclusion-Exclusion Principle',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 5 & Advanced Lab #6',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (inclusionExclusion3Sets)',
    exampleOrTestCase: '|A ∪ B ∪ C| = |A| + |B| + |C| - |AB| - |BC| - |AC| + |ABC| for overlapping cargo restrictions.',
    description: 'Formula for counting the cardinality of the union of multiple overlapping finite sets.'
  },
  {
    id: 'u3_venn_diagrams',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Counting with Venn Diagrams',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #7 (Interactive 3-Set Venn Diagram)',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (inclusionExclusion3Sets)',
    exampleOrTestCase: 'Calculates all 7 disjoint regions of 3 overlapping package constraints visually.',
    description: 'Geometric diagrammatic representation of set intersections and complements.'
  },
  {
    id: 'u3_derangements',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Counting Derangements',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 5 (Emergency Reassignment) & Lab #8',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (derangements)',
    exampleOrTestCase: '!4 = 9 ways to reassign 4 cargo pods such that no pod returns to its original station.',
    description: 'Permutations of n items such that none appears in its original starting position.'
  },
  {
    id: 'u3_primes_up_to_n',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Number of Primes up to n',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #9 (Sieve of Eratosthenes Explorer)',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (sievePrimes)',
    exampleOrTestCase: 'Computes prime counting function π(100) = 25 using Sieve of Eratosthenes.',
    description: 'Determining and counting all prime numbers up to n via Sieve of Eratosthenes.'
  },
  {
    id: 'u3_onto_functions',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Number of Onto Functions',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #10',
    algorithmModule: 'src/algorithms/advanced/advancedCombinatorics.ts (numberOfOntoFunctions)',
    exampleOrTestCase: 'Calculates surjective mappings from 5 packages to 3 drones = 150 ways using PIE.',
    description: 'Counting surjective functions from an n-element domain onto a k-element codomain.'
  },
  {
    id: 'u3_eulers_phi',
    unit: 3,
    unitName: 'Advanced Combinatorial Techniques',
    topicName: 'Euler\'s Phi Function',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #11',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (eulersPhi)',
    exampleOrTestCase: 'φ(12) = 12 × (1 - 1/2) × (1 - 1/3) = 4 coprime residues: {1, 5, 7, 11}.',
    description: 'Euler\'s totient function counting positive integers coprime to n up to n.'
  },

  // --- UNIT 4: RECURRENCE RELATIONS AND GENERATING FUNCTIONS ---
  {
    id: 'u4_recurrence_relations',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Recurrence Relations',
    status: 'Implemented in Core Gameplay',
    location: 'Gameplay Simulation Engine & Atlas Unit 4',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts',
    exampleOrTestCase: 'Demand scaling recurrence D_t = D_{t-1} + 2·D_{t-2} for wave arrival rates.',
    description: 'Equations defining sequence terms as functions of preceding terms.'
  },
  {
    id: 'u4_modelling_recurrence',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Modelling Using Recurrence Relations',
    status: 'Implemented in Core Gameplay',
    location: 'Gameplay Simulation & Atlas Unit 4',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts',
    exampleOrTestCase: 'Models drone battery decay and multi-stage fuel consumption across warp steps.',
    description: 'Translating real-world progression problems into recursive equations.'
  },
  {
    id: 'u4_fibonacci',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Fibonacci Numbers',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab & Math Atlas Unit 4',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (fibonacciSequence)',
    exampleOrTestCase: 'F(n) = F(n-1) + F(n-2) with F(0)=0, F(1)=1: [0, 1, 1, 2, 3, 5, 8, 13, 21...].',
    description: 'Canonical second-order linear recurrence sequence with widespread combinatorial applications.'
  },
  {
    id: 'u4_catalan',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Catalan Numbers',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #12 (Catalan Sequence Generator)',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (catalanNumber)',
    exampleOrTestCase: 'C(3) = 5 valid route dyck paths / binary routing tree topologies.',
    description: 'Sequence C_n = (1/(n+1))·C(2n, n) counting balanced parentheses, paths, and binary trees.'
  },
  {
    id: 'u4_derangements_rec',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Derangements',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 5 & Advanced Lab #8',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (derangements)',
    exampleOrTestCase: 'D_n = (n - 1)(D_{n-1} + D_{n-2}) evaluated up to n = 6 (!6 = 265).',
    description: 'Recursive characterization and evaluation of derangement sequences.'
  },
  {
    id: 'u4_tower_of_hanoi',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Tower of Hanoi',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #13 (Interactive Hanoi Simulator)',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (solveTowerOfHanoi)',
    exampleOrTestCase: 'Solves 3-platform cargo transfer in 2³ - 1 = 7 legal moves with full move sequence.',
    description: 'Classic recursive puzzle where T(n) = 2T(n-1) + 1 yields minimal move solution 2^n - 1.'
  },
  {
    id: 'u4_partitions',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Partitions',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #14 (Integer Partition Calculator)',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (integerPartitions)',
    exampleOrTestCase: 'p(5) = 7 distinct integer partitions (5, 4+1, 3+2, 3+1+1, 2+2+1, 2+1+1+1, 1+1+1+1+1).',
    description: 'Number of ways of writing an integer n as a sum of positive integers.'
  },
  {
    id: 'u4_linear_recurrence',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Solution of Linear Recurrence Relations with Constant Coefficients',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #15',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (solveHomogeneousRecurrence)',
    exampleOrTestCase: 'Finds closed-form a_n = A·r1^n + B·r2^n via roots of characteristic polynomial.',
    description: 'Method for finding explicit closed-form solutions to linear recurrences.'
  },
  {
    id: 'u4_homogeneous',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Homogeneous Recurrence Relations',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #15',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (solveHomogeneousRecurrence)',
    exampleOrTestCase: 'Solves a_n = 5a_{n-1} - 6a_{n-2} with roots r1=2, r2=3 and given initial terms.',
    description: 'Linear recurrences where the relation equals zero with no extraneous driving function.'
  },
  {
    id: 'u4_non_homogeneous',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Non-Homogeneous Recurrence Relations',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #15',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (evaluateNonHomogeneousRecurrence)',
    exampleOrTestCase: 'Solves a_n = 2a_{n-1} + 3^n with particular solution matching driving function.',
    description: 'Linear recurrences with a non-zero driving term f(n).'
  },
  {
    id: 'u4_generating_functions',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Generating Functions',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #16 (Polynomial Convolution & Series)',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (multiplyPolynomials)',
    exampleOrTestCase: 'Formal power series A(x) = Σ a_n x^n manipulated via polynomial convolution.',
    description: 'Representing discrete sequences as coefficients of formal power series.'
  },
  {
    id: 'u4_gf_applications_counting',
    unit: 4,
    unitName: 'Recurrence Relations & Generating Functions',
    topicName: 'Applications of Generating Functions in Counting',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #16',
    algorithmModule: 'src/algorithms/recurrence/recurrence.ts (countSelectionsUsingGeneratingFunction)',
    exampleOrTestCase: 'Determines ways to distribute 6 payload units across 3 cargo bays with restricted capacities.',
    description: 'Extracting coefficients from product polynomials to solve constrained counting problems.'
  },

  // --- UNIT 5: MODULAR ARITHMETIC ---
  {
    id: 'u5_divisibility_modular',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Divisibility and Modular Arithmetic',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 4 & Live Gameplay (Time Gates)',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts',
    exampleOrTestCase: 'Evaluates current clock tick t mod m to determine active gate states.',
    description: 'Theory of divisibility, congruences, and residue classes in cyclic systems.'
  },
  {
    id: 'u5_division_algorithm',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Division Algorithm',
    status: 'Implemented in Core Gameplay',
    location: 'Gameplay Engine & Lab #17',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (divisionAlgorithm)',
    exampleOrTestCase: '25 = (3 × 7) + 4: computes unique quotient and non-negative remainder.',
    description: 'Theorem stating for any integers a and b≠0, unique integers q and r exist with a=qb+r.'
  },
  {
    id: 'u5_primes',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Prime Numbers',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #9 & #19',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (sievePrimes)',
    exampleOrTestCase: 'Identifies prime security keys: {2, 3, 5, 7, 11, 13, 17, 19, 23...}.',
    description: 'Integers greater than 1 with no positive divisors other than 1 and themselves.'
  },
  {
    id: 'u5_gcd',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Greatest Common Divisor',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 4 (Gate Synchronization)',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (gcd)',
    exampleOrTestCase: 'gcd(1071, 462) = 21; verifies gate cycle compatibility.',
    description: 'The largest positive integer that divides each of the given integers.'
  },
  {
    id: 'u5_euclid',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Euclid\'s Algorithm',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 4 & Math Atlas Unit 5',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (gcdWithTrace)',
    exampleOrTestCase: 'Traces Euclidean division steps algorithmically until remainder reaches 0.',
    description: 'Efficient algorithm for computing the greatest common divisor of two integers.'
  },
  {
    id: 'u5_extended_euclid',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Extended Euclid\'s Algorithm',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 4 & Lab #17',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (extendedGcd)',
    exampleOrTestCase: 'Finds Bezout coefficients x, y such that 35x + 15y = 5.',
    description: 'Computes integers x and y satisfying Bezout\'s identity ax + by = gcd(a, b).'
  },
  {
    id: 'u5_modular_inversion',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Modular Inversion',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 4 & Lab #17',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (modularInverse)',
    exampleOrTestCase: 'Solves 3x ≡ 1 (mod 11) => x = 4; rejects non-coprime cases.',
    description: 'Finding an integer x such that ax ≡ 1 (mod m), existing if and only if gcd(a, m) = 1.'
  },
  {
    id: 'u5_fta',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Fundamental Theorem of Arithmetic',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #19 (Prime Factorization)',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (primeFactorization)',
    exampleOrTestCase: 'Decomposes 360 into prime powers: 2³ × 3² × 5¹.',
    description: 'Every integer greater than 1 has a unique prime factorization up to order of factors.'
  },
  {
    id: 'u5_congruences',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Congruences',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 4 & Live Gameplay',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts',
    exampleOrTestCase: 'Gate opening condition: t ≡ 2 (mod 3).',
    description: 'Equivalence relation a ≡ b (mod m) expressing that m divides (a - b).'
  },
  {
    id: 'u5_fermat_little',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Fermat\'s Little Theorem',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #18',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (verifyFermatLittleTheorem)',
    exampleOrTestCase: 'For prime p = 7 and a = 3: 3^6 = 729 ≡ 1 (mod 7).',
    description: 'If p is prime and gcd(a, p) = 1, then a^(p-1) ≡ 1 (mod p).'
  },
  {
    id: 'u5_phi_mod',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Euler\'s Phi Function',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #11 & Atlas Unit 5',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (eulersPhi)',
    exampleOrTestCase: 'φ(n) applied to Euler\'s generalization: a^φ(m) ≡ 1 (mod m).',
    description: 'Totient function utilized in modular reductions and Euler\'s theorem.'
  },
  {
    id: 'u5_crt',
    unit: 5,
    unitName: 'Modular Arithmetic',
    topicName: 'Chinese Remainder Theorem',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 4, Mission 6 & Live Gameplay',
    algorithmModule: 'src/algorithms/modularArithmetic/numberTheory.ts (solveChineseRemainderTheorem)',
    exampleOrTestCase: 't ≡ 2 (mod 3), t ≡ 3 (mod 5), t ≡ 2 (mod 7) yields smallest positive solution t = 23 (mod 105).',
    description: 'Theorem guaranteeing a unique solution modulo the product of pairwise coprime moduli.'
  },

  // --- UNIT 6: GRAPH THEORY ---
  {
    id: 'u6_graphs',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Graphs',
    status: 'Implemented in Core Gameplay',
    location: 'Galaxy Map & Live Gameplay',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (DiscreteGraph)',
    exampleOrTestCase: 'Complete galaxy transport network of 8 planet stations and 11 transport links.',
    description: 'Mathematical structures G = (V, E) modeling network locations and connections.'
  },
  {
    id: 'u6_graph_rep',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Different Graph Representations',
    status: 'Implemented in Core Gameplay',
    location: 'Galaxy Map (Graph Inspector Modal)',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (getAdjacencyMatrix, getIncidenceMatrix, adjacencyList)',
    exampleOrTestCase: 'Inspects Adjacency Matrix, Incidence Matrix, and Adjacency List for the active galaxy map.',
    description: 'Alternative data structures for representing graphs computationally and algebraically.'
  },
  {
    id: 'u6_incidence_matrix',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Properties of Incidence Matrices',
    status: 'Implemented in Core Gameplay',
    location: 'Galaxy Map (Graph Inspector Modal)',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (getIncidenceMatrix)',
    exampleOrTestCase: 'V × E matrix with +1 for source and -1 for target (directed) or 1 for endpoints (undirected).',
    description: 'Matrix showing relationships between vertices and edges, each column summing to 2 (or 0 for directed).'
  },
  {
    id: 'u6_adjacency_matrix',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Properties of Adjacency Matrices',
    status: 'Implemented in Core Gameplay',
    location: 'Galaxy Map (Graph Inspector Modal)',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (getAdjacencyMatrix)',
    exampleOrTestCase: '8 × 8 symmetric square matrix with zeros on diagonal for simple undirected lanes.',
    description: 'V × V matrix recording edge counts between vertex pairs, symmetric for undirected graphs.'
  },
  {
    id: 'u6_directed_undirected',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Directed and Undirected Graphs',
    status: 'Implemented in Core Gameplay',
    location: 'Galaxy Map & Live Gameplay',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts',
    exampleOrTestCase: 'Terra -> Orion is a one-way directed hyperlane; Terra <-> Nova Prime is two-way undirected.',
    description: 'Distinguishing asymmetric one-way connections from symmetric bidirectional transport corridors.'
  },
  {
    id: 'u6_connected_components',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Connected Components',
    status: 'Implemented in Core Gameplay',
    location: 'Galaxy Map & Mission 5 (Network Severed)',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (getConnectedComponents)',
    exampleOrTestCase: 'BFS partitions stations into reachable communication clusters when corridors are blocked.',
    description: 'Maximal connected subgraphs wherein any two vertices are connected by paths.'
  },
  {
    id: 'u6_vertex_degree',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Degree of a Vertex',
    status: 'Implemented in Core Gameplay',
    location: 'Galaxy Map & Graph Inspector',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (getDegree)',
    exampleOrTestCase: 'Calculates in-degree, out-degree, and total degree for all 8 planetary stations.',
    description: 'Number of incident edges on a vertex, split into in-degree and out-degree for directed graphs.'
  },
  {
    id: 'u6_paths_cycles',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Paths and Cycles',
    status: 'Implemented in Core Gameplay',
    location: 'Live Gameplay (Dijkstra Shortest Path & Route Selector)',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (findShortestPath)',
    exampleOrTestCase: 'Computes optimal delivery route sequence and detects cyclic routes.',
    description: 'Sequences of vertices connected by edges with cycle detection.'
  },
  {
    id: 'u6_euler_tours',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Euler and Hamiltonian Tours/Graphs',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 5 (Network Patrol Objective) & Lab #22',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (checkEulerian, findHamiltonianPath)',
    exampleOrTestCase: 'Euler condition verified: 0 or 2 odd-degree vertices. Hamiltonian path found visiting each hub once.',
    description: 'Eulerian trail visits every edge once; Hamiltonian path visits every vertex once.'
  },
  {
    id: 'u6_trees',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Trees',
    status: 'Demonstrated in Discrete Math Atlas',
    location: 'Math Atlas Unit 6 & Tutorial #14',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts',
    exampleOrTestCase: 'Verifies tree properties: connected, acyclic, and |E| = |V| - 1 (7 edges for 8 hubs).',
    description: 'Connected undirected graphs without simple cycles.'
  },
  {
    id: 'u6_bipartite',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Bipartite Graphs',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 3 & Mission Prep (Bipartite Matcher)',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (checkBipartite)',
    exampleOrTestCase: 'Bipartite partition of Drones (set A) and Packages (set B) based on category compatibility.',
    description: 'Graphs whose vertices can be divided into two disjoint independent sets.'
  },
  {
    id: 'u6_odd_cycles',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Graphs with Odd Cycles',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 3 & Advanced Lab #20',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (checkBipartite)',
    exampleOrTestCase: 'Standard theorem: A graph is bipartite if and only if it contains NO odd-length cycle.',
    description: 'The fundamental mathematical characterization linking odd cycles and non-bipartiteness.'
  },
  {
    id: 'u6_2_colorable',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: '2-Colorable Graphs',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 3 & Math Atlas Unit 6',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (checkBipartite)',
    exampleOrTestCase: 'BFS 2-coloring assigns 0 or 1 to every vertex with zero conflicting adjacent colors.',
    description: 'Equivalence between bipartite graphs and graphs with chromatic number <= 2.'
  },
  {
    id: 'u6_planar',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Planar Graphs',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #21 (Planar Layout Challenge)',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (checkPlanarBounds)',
    exampleOrTestCase: 'Verifies non-crossing edge layout and checks Euler formula V - E + F = 2.',
    description: 'Graphs that can be embedded in the plane such that no edges intersect except at endpoints.'
  },
  {
    id: 'u6_edge_bounds',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Theorem on Bound on Number of Edges',
    status: 'Implemented in Advanced Mathematics Lab',
    location: 'Advanced Lab #21',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (checkPlanarBounds)',
    exampleOrTestCase: 'For V >= 3, planar graph edges must satisfy E <= 3V - 6 (for V=8, E <= 18).',
    description: 'Euler\'s planarity edge bounds for simple planar graphs and triangle-free planar graphs.'
  },
  {
    id: 'u6_graph_coloring',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Graph Colorings',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 3 (Frequency Channel Allocator) & Lab #20',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (colorGraph)',
    exampleOrTestCase: 'Welsh-Powell greedy coloring partitions conflicting hubs into distinct frequency colors.',
    description: 'Assigning labels (colors) to elements subject to constraints (no adjacent vertices share color).'
  },
  {
    id: 'u6_bipartite_matching',
    unit: 6,
    unitName: 'Graph Theory',
    topicName: 'Matching in Bipartite Graphs',
    status: 'Implemented in Core Gameplay',
    location: 'Mission 3, Mission 6 & Mission Prep',
    algorithmModule: 'src/algorithms/graphTheory/graph.ts (findMaximumBipartiteMatching)',
    exampleOrTestCase: 'Kuhn\'s augmenting path algorithm finds maximum matching between couriers and shipments.',
    description: 'Finding an independent set of edges without common vertices in bipartite networks.'
  }
];

