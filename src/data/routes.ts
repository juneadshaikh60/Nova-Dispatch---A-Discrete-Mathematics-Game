import { RouteEdge } from '../types/game';

export const GALAXY_ROUTES: RouteEdge[] = [
  // 1. Terra <-> Nova Prime (Primary command corridor - 2-way)
  {
    id: 'r_terra_np',
    source: 'terra',
    target: 'nova_prime',
    distance: 12,
    energyCost: 15,
    capacity: 3,
    directed: false,
    status: 'active',
    currentDrones: []
  },
  // 2. Terra -> Orion (Directed gravitation sling corridor)
  {
    id: 'r_terra_orion',
    source: 'terra',
    target: 'orion',
    distance: 10,
    energyCost: 12,
    capacity: 2,
    directed: true,
    status: 'active',
    currentDrones: []
  },
  // 3. Orion -> Nova Prime (Return ascent corridor)
  {
    id: 'r_orion_np',
    source: 'orion',
    target: 'nova_prime',
    distance: 14,
    energyCost: 18,
    capacity: 2,
    directed: true,
    status: 'active',
    currentDrones: []
  },
  // 4. Nova Prime <-> Vega (Mining trade lane)
  {
    id: 'r_np_vega',
    source: 'nova_prime',
    target: 'vega',
    distance: 15,
    energyCost: 20,
    capacity: 2,
    directed: false,
    status: 'active',
    currentDrones: []
  },
  // 5. Nova Prime <-> Aurora (Science arterial link)
  {
    id: 'r_np_aurora',
    source: 'nova_prime',
    target: 'aurora',
    distance: 11,
    energyCost: 14,
    capacity: 2,
    directed: false,
    status: 'active',
    currentDrones: []
  },
  // 6. Orion <-> Titan (Outer cold rim corridor)
  {
    id: 'r_orion_titan',
    source: 'orion',
    target: 'titan',
    distance: 13,
    energyCost: 16,
    capacity: 2,
    directed: false,
    status: 'active',
    currentDrones: []
  },
  // 7. Vega <-> Kepler (Time Gate Alpha: t ≡ 2 mod 3)
  {
    id: 'r_vega_kepler',
    source: 'vega',
    target: 'kepler',
    distance: 14,
    energyCost: 18,
    capacity: 1,
    directed: false,
    gateSchedule: {
      modulus: 3,
      remainder: 2,
      description: 'Alpha Gate: Opens when t ≡ 2 (mod 3)'
    },
    status: 'active',
    currentDrones: []
  },
  // 8. Aurora <-> Kepler (Time Gate Beta: t ≡ 3 mod 5)
  {
    id: 'r_aurora_kepler',
    source: 'aurora',
    target: 'kepler',
    distance: 12,
    energyCost: 15,
    capacity: 1,
    directed: false,
    gateSchedule: {
      modulus: 5,
      remainder: 3,
      description: 'Beta Gate: Opens when t ≡ 3 (mod 5)'
    },
    status: 'active',
    currentDrones: []
  },
  // 9. Aurora <-> Titan (Inter-facility pipeline)
  {
    id: 'r_aurora_titan',
    source: 'aurora',
    target: 'titan',
    distance: 10,
    energyCost: 12,
    capacity: 2,
    directed: false,
    status: 'active',
    currentDrones: []
  },
  // 10. Titan <-> Helios (Time Gate Gamma: t ≡ 2 mod 7)
  {
    id: 'r_titan_helios',
    source: 'titan',
    target: 'helios',
    distance: 18,
    energyCost: 24,
    capacity: 1,
    directed: false,
    gateSchedule: {
      modulus: 7,
      remainder: 2,
      description: 'Gamma Gate: Opens when t ≡ 2 (mod 7)'
    },
    status: 'active',
    currentDrones: []
  },
  // 11. Kepler <-> Helios (Inner perimeter power conduit)
  {
    id: 'r_kepler_helios',
    source: 'kepler',
    target: 'helios',
    distance: 16,
    energyCost: 20,
    capacity: 2,
    directed: false,
    status: 'active',
    currentDrones: []
  }
];

