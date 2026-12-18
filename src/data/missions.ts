import { CampaignMission } from '../types/game';
import { GALAXY_LOCATIONS } from './locations';
import { GALAXY_ROUTES } from './routes';
import { INITIAL_DRONES } from './drones';
import { MASTER_PACKAGES } from './packages';

export const CAMPAIGN_MISSIONS: CampaignMission[] = [
  {
    id: 1,
    title: 'First Contact',
    codename: 'OPERATION_INITIAL_LINK',
    subtitle: 'Unit 1: Logic, Sets, Relations, Functions & Basic Graphs',
    storyline: 'As the newly appointed Commander of Nova Dispatch, you must establish the initial transport conduit between Terra and Nova Prime. Verify drone cargo set memberships and propositional logic compatibility before launching your first delivery run.',
    briefing: [
      'Welcome to Command, Officer. The central orbital hub Terra requires critical medical nanovaccines transported directly to Citadel Nova Prime.',
      'Check your drone cargo set invariants: ensure payload weight <= drone capacity.',
      'Inspect the propositional logic requirements: Medical supplies must NOT be grouped with radioactive isotopes.',
      'Calculate the shortest path on the galaxy graph and execute the delivery.'
    ],
    syllabusUnitsCovered: [1, 6],
    syllabusConcepts: [
      'Basic Set Theory (Union, Intersection, Subsets)',
      'Relations (Drone-Package Compatibility)',
      'Functions (Package-Destination Mapping)',
      'Propositional Logic (Conditional Validation)',
      'Program Correctness (Loop Invariants)',
      'Graph Vertices & Edges (Connectivity)'
    ],
    locations: GALAXY_LOCATIONS,
    routes: GALAXY_ROUTES,
    availableDrones: [
      { ...INITIAL_DRONES[0], currentLocation: 'terra', currentEnergy: 120 }
    ],
    packages: [
      { ...MASTER_PACKAGES[0], status: 'pending' }, // Medical to Nova Prime
      { ...MASTER_PACKAGES[1], status: 'pending' }  // Electronic to Aurora
    ],
    objectives: [
      {
        id: 'obj_1_1',
        description: 'Assign and deliver Neural Nanovaccines (Medical) to Nova Prime',
        requiredPackages: ['pkg_med_01'],
        targetLocation: 'nova_prime',
        completed: false,
        type: 'delivery'
      },
      {
        id: 'obj_1_2',
        description: 'Verify cargo weight does not violate drone capacity invariant W <= 80kg',
        requiredPackages: ['pkg_med_01'],
        completed: false,
        type: 'delivery'
      }
    ],
    timeLimit: 120,
    scoringRubric: {
      goldScore: 900,
      silverScore: 650,
      bronzeScore: 400
    }
  },
  {
    id: 2,
    title: 'Cargo Crisis',
    codename: 'OPERATION_COMBINATORIAL_FLOW',
    subtitle: 'Unit 2: Permutations, Combinations & Balls in Bins',
    storyline: 'Mining strike at Vega! Multiple priority shipments of sensitive equipment and sensors must be partitioned efficiently among limited drone holds. Combinatorial optimization is mandatory to avoid catastrophic over-allocation.',
    briefing: [
      'Commander, five distinct cargo containers are waiting at Terra and Nova Prime, but our freighters have rigid slot and weight bounds.',
      'Apply combinations C(n, k) to determine valid load groupings.',
      'Plan the order of waypoint stops using delivery order permutations P(n, k).',
      'Distribute packages across available drone bins using Stirling partition principles.'
    ],
    syllabusUnitsCovered: [2, 6],
    syllabusConcepts: [
      'Basic Counting Principles',
      'Permutations of Delivery Stops',
      'Combinations of Package Selections: C(n, k)',
      'Balls and Bins Cargo Distribution Analysis',
      'Binomial Coefficients & Pascal Identity',
      'Double Counting Handshaking Lemma'
    ],
    locations: GALAXY_LOCATIONS,
    routes: GALAXY_ROUTES,
    availableDrones: [
      { ...INITIAL_DRONES[0], currentLocation: 'terra', currentEnergy: 120 },
      { ...INITIAL_DRONES[1], currentLocation: 'nova_prime', currentEnergy: 90 }
    ],
    packages: [
      { ...MASTER_PACKAGES[0], status: 'pending' }, // Med: Terra -> Nova Prime
      { ...MASTER_PACKAGES[1], status: 'pending' }, // Elec: Terra -> Aurora
      { ...MASTER_PACKAGES[4], status: 'pending' }, // Fragile: Nova Prime -> Vega
      { ...MASTER_PACKAGES[7], status: 'pending' }  // Med: Nova Prime -> Titan
    ],
    objectives: [
      {
        id: 'obj_2_1',
        description: 'Deliver Optic Prism Sensors to Vega Mining Outpost',
        requiredPackages: ['pkg_frag_01'],
        targetLocation: 'vega',
        completed: false,
        type: 'delivery'
      },
      {
        id: 'obj_2_2',
        description: 'Deliver Bio-Regenerative Gel to Titan Refineries',
        requiredPackages: ['pkg_med_02'],
        targetLocation: 'titan',
        completed: false,
        type: 'delivery'
      },
      {
        id: 'obj_2_3',
        description: 'Complete all deliveries within 140 ticks with zero dropped containers',
        requiredPackages: ['pkg_frag_01', 'pkg_med_02'],
        completed: false,
        type: 'delivery'
      }
    ],
    timeLimit: 140,
    scoringRubric: {
      goldScore: 1200,
      silverScore: 900,
      bronzeScore: 600
    }
  },
  {
    id: 3,
    title: 'Network Control',
    codename: 'OPERATION_BIPARTITE_MATCH',
    subtitle: 'Unit 3 & 6: Bipartite Matching, Graph Coloring & Pigeonhole',
    storyline: 'Dense interference storms across the Vega-Kepler expanse! Simultaneous drone signals will collide unless communication frequencies are partitioned using graph vertex coloring, and packages must be matched to compatible drones via Kuhn augmenting paths.',
    briefing: [
      'Multiple drone courier units need flight clearances across intersecting hyperlanes.',
      'Assign frequency bands such that adjacent conflicting nodes receive distinct colors (Graph Coloring).',
      'Utilize bipartite matching to assign packages to drones based on category compatibility.',
      'Calculate channel pigeonhole bounds: when drones exceed frequency bands, overlap is unavoidable.'
    ],
    syllabusUnitsCovered: [3, 6],
    syllabusConcepts: [
      'Bipartite Graph Verification (No Odd Cycles)',
      'Bipartite Maximum Matching (Augmenting Paths)',
      'Graph Coloring & Chromatic Number for Frequencies',
      'Pigeonhole Principle in Communication Channels',
      '2-Colorability Equivalence'
    ],
    locations: GALAXY_LOCATIONS,
    routes: GALAXY_ROUTES,
    availableDrones: [
      { ...INITIAL_DRONES[0], currentLocation: 'terra', currentEnergy: 120 },
      { ...INITIAL_DRONES[1], currentLocation: 'nova_prime', currentEnergy: 90 },
      { ...INITIAL_DRONES[2], currentLocation: 'terra', currentEnergy: 105 }
    ],
    packages: [
      { ...MASTER_PACKAGES[0], status: 'pending' }, // Med
      { ...MASTER_PACKAGES[1], status: 'pending' }, // Elec
      { ...MASTER_PACKAGES[2], status: 'pending' }, // Radioactive (Zephyr only!)
      { ...MASTER_PACKAGES[3], status: 'pending' }  // Cryo (Zephyr/Aegis)
    ],
    objectives: [
      {
        id: 'obj_3_1',
        description: 'Execute Bipartite Matching to assign Radioactive fuel pellets to Zephyr-III',
        requiredPackages: ['pkg_rad_01'],
        completed: false,
        type: 'bipartite_match'
      },
      {
        id: 'obj_3_2',
        description: 'Deliver Thorium Fuel Pellets to Helios Solar Station safely',
        requiredPackages: ['pkg_rad_01'],
        targetLocation: 'helios',
        completed: false,
        type: 'delivery'
      },
      {
        id: 'obj_3_3',
        description: 'Deliver Cryo-Stabilized Organoids from Titan to Kepler Biospheres',
        requiredPackages: ['pkg_cryo_01'],
        targetLocation: 'kepler',
        completed: false,
        type: 'delivery'
      }
    ],
    timeLimit: 160,
    scoringRubric: {
      goldScore: 1500,
      silverScore: 1100,
      bronzeScore: 750
    }
  },
  {
    id: 4,
    title: 'Time Gates',
    codename: 'OPERATION_CHINESE_REMAINDER',
    subtitle: 'Unit 5: Modular Arithmetic, Congruences & Chinese Remainder Theorem',
    storyline: 'The outer transport nexus is shielded by ancient periodic relativistic gates. Gate Alpha opens when t ≡ 2 (mod 3), Gate Beta when t ≡ 3 (mod 5), and Gate Gamma when t ≡ 2 (mod 7). Calculate the common synchronization tick using CRT to punch through!',
    briefing: [
      'Commander, the routes to Kepler and Helios are blocked by rotating magnetic flux barriers.',
      'Gate Alpha: t ≡ 2 (mod 3). Gate Beta: t ≡ 3 (mod 5). Gate Gamma: t ≡ 2 (mod 7).',
      'By the Chinese Remainder Theorem, the three gates align simultaneously at tick t = 23 (mod 105)!',
      'Time your drone dispatch precisely so it arrives when the gates are open, or risk total energy drain.'
    ],
    syllabusUnitsCovered: [5],
    syllabusConcepts: [
      'Divisibility and Division Algorithm: a = q·b + r',
      'Greatest Common Divisor & Euclidean Algorithm',
      'Extended Euclidean Algorithm & Modular Inverses',
      'Congruences: t ≡ r (mod m)',
      'Chinese Remainder Theorem (Coprime & Non-coprime systems)',
      'Fermat’s Little Theorem & Euler’s Phi Function'
    ],
    locations: GALAXY_LOCATIONS,
    routes: GALAXY_ROUTES,
    availableDrones: [
      { ...INITIAL_DRONES[1], currentLocation: 'nova_prime', currentEnergy: 90 },
      { ...INITIAL_DRONES[2], currentLocation: 'vega', currentEnergy: 105 }
    ],
    packages: [
      { ...MASTER_PACKAGES[2], status: 'pending' }, // Vega -> Helios (needs Gate Alpha & Gamma)
      { ...MASTER_PACKAGES[3], status: 'pending' }, // Titan -> Kepler (needs Gate Gamma & Beta)
      { ...MASTER_PACKAGES[6], status: 'pending' }  // Aurora -> Helios
    ],
    objectives: [
      {
        id: 'obj_4_1',
        description: 'Synchronize travel with Gate Alpha (t ≡ 2 mod 3) and Gate Beta (t ≡ 3 mod 5)',
        requiredPackages: ['pkg_rad_01'],
        completed: false,
        type: 'gate_sync'
      },
      {
        id: 'obj_4_2',
        description: 'Deliver Sub-space Comm Array to Helios Station via synchronized gate relay',
        requiredPackages: ['pkg_elec_02'],
        targetLocation: 'helios',
        completed: false,
        type: 'delivery'
      },
      {
        id: 'obj_4_3',
        description: 'Achieve zero gate-bounce penalties',
        requiredPackages: ['pkg_rad_01', 'pkg_elec_02'],
        completed: false,
        type: 'delivery'
      }
    ],
    timeLimit: 170,
    scoringRubric: {
      goldScore: 1600,
      silverScore: 1200,
      bronzeScore: 800
    }
  },
  {
    id: 5,
    title: 'Network Collapse',
    codename: 'OPERATION_EULER_DERANGEMENT',
    subtitle: 'Unit 4 & 6: Eulerian Trails, Hamiltonian Tours & Derangements',
    storyline: 'A catastrophic magnetic solar storm at Helios has severed multiple primary corridors! You must reroute drone supply paths along an exact Eulerian trail traversing every remaining active conduit once, and handle emergency package reassignments where no cargo returns to its original station (Derangements).',
    briefing: [
      'Station distress beacons are active across Aurora, Titan, and Kepler.',
      'Check Euler trail theorem: exactly 0 or 2 vertices with odd degree guarantee an unbroken survey trail.',
      'Solve the package reassignment puzzle using Derangements formula !n = (n - 1)(!(n-1) + !(n-2)).',
      'Compute alternative paths using Dijkstra shortest-path algorithms.'
    ],
    syllabusUnitsCovered: [4, 6],
    syllabusConcepts: [
      'Eulerian Paths and Tours (Degree parity criteria)',
      'Hamiltonian Paths (Visiting every vertex exactly once)',
      'Derangements Sequence: !n',
      'Dynamic Graph Re-routing & Dijkstra Algorithms',
      'Recurrence Relations & State Transitions'
    ],
    locations: GALAXY_LOCATIONS,
    routes: GALAXY_ROUTES,
    availableDrones: [
      { ...INITIAL_DRONES[0], currentLocation: 'nova_prime', currentEnergy: 120 },
      { ...INITIAL_DRONES[1], currentLocation: 'terra', currentEnergy: 90 }
    ],
    packages: [
      { ...MASTER_PACKAGES[1], status: 'pending' },
      { ...MASTER_PACKAGES[5], status: 'pending' },
      { ...MASTER_PACKAGES[7], status: 'pending' }
    ],
    objectives: [
      {
        id: 'obj_5_1',
        description: 'Complete an Eulerian patrol traversing all operational conduits',
        requiredPackages: [],
        completed: false,
        type: 'euler_tour'
      },
      {
        id: 'obj_5_2',
        description: 'Deliver Synthesized Hydro-Rations to Orion Outpost via secondary route',
        requiredPackages: ['pkg_std_01'],
        targetLocation: 'orion',
        completed: false,
        type: 'delivery'
      },
      {
        id: 'obj_5_3',
        description: 'Complete emergency derangement cargo swap between Aurora and Titan',
        requiredPackages: ['pkg_elec_01', 'pkg_med_02'],
        completed: false,
        type: 'delivery'
      }
    ],
    timeLimit: 180,
    scoringRubric: {
      goldScore: 1800,
      silverScore: 1350,
      bronzeScore: 900
    }
  },
  {
    id: 6,
    title: 'The Final Dispatch',
    codename: 'OPERATION_GRAND_SYNTHESIS',
    subtitle: 'Comprehensive Capstone: All 6 Discrete Mathematics Units',
    storyline: 'The ultimate fleet deployment. All eight planetary stations are interconnected under shifting time gates, extreme payload demands, and dynamic route disruptions. Coordinate your entire three-drone fleet, optimize bipartite matches, solve congruence alignments, and prove total mission correctness.',
    briefing: [
      'Commander, this is the grand test of Nova Dispatch.',
      'Deploy Aegis-1, Vanguard-X, and Zephyr-III simultaneously.',
      'Manage multiple concurrent package dispatches across the entire solar expanse.',
      'Synchronize all three relativistic gates, balance cargo sets, resolve channel conflicts, and deliver all payloads before system freeze!'
    ],
    syllabusUnitsCovered: [1, 2, 3, 4, 5, 6],
    syllabusConcepts: [
      'Sets, Relations, Functions & Propositional Logic (Unit 1)',
      'Permutations, Combinations & Balls in Bins (Unit 2)',
      'Pigeonhole Principle, Ramsey Bounds & Onto Mappings (Unit 3)',
      'Recurrence Relations, Catalan & Generating Functions (Unit 4)',
      'Modular Arithmetic & Chinese Remainder Theorem (Unit 5)',
      'Graph Representations, Bipartite Matching & Shortest Paths (Unit 6)'
    ],
    locations: GALAXY_LOCATIONS,
    routes: GALAXY_ROUTES,
    availableDrones: [
      { ...INITIAL_DRONES[0], currentLocation: 'terra', currentEnergy: 120 },
      { ...INITIAL_DRONES[1], currentLocation: 'nova_prime', currentEnergy: 90 },
      { ...INITIAL_DRONES[2], currentLocation: 'titan', currentEnergy: 105 }
    ],
    packages: [
      { ...MASTER_PACKAGES[0], status: 'pending' },
      { ...MASTER_PACKAGES[1], status: 'pending' },
      { ...MASTER_PACKAGES[2], status: 'pending' },
      { ...MASTER_PACKAGES[3], status: 'pending' },
      { ...MASTER_PACKAGES[4], status: 'pending' },
      { ...MASTER_PACKAGES[6], status: 'pending' }
    ],
    objectives: [
      {
        id: 'obj_6_1',
        description: 'Deliver all 6 priority packages across the 8 planetary hubs',
        requiredPackages: ['pkg_med_01', 'pkg_elec_01', 'pkg_rad_01', 'pkg_cryo_01', 'pkg_frag_01', 'pkg_elec_02'],
        completed: false,
        type: 'delivery'
      },
      {
        id: 'obj_6_2',
        description: 'Successfully transit Chinese Remainder Theorem synchronized time gates',
        requiredPackages: ['pkg_rad_01', 'pkg_cryo_01'],
        completed: false,
        type: 'gate_sync'
      },
      {
        id: 'obj_6_3',
        description: 'Complete mission with >80% fleet energy efficiency',
        requiredPackages: [],
        completed: false,
        type: 'delivery'
      }
    ],
    timeLimit: 220,
    scoringRubric: {
      goldScore: 2500,
      silverScore: 1900,
      bronzeScore: 1200
    }
  }
];

