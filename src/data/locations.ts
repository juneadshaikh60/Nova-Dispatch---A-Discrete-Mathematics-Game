import { LocationNode } from '../types/game';

export const GALAXY_LOCATIONS: LocationNode[] = [
  {
    id: 'terra',
    name: 'Terra',
    code: 'TER-01',
    description: 'The ancient cradle of civilization and primary logistics supply hub.',
    x: 140,
    y: 300,
    type: 'hub',
    color: '#38bdf8', // Neon Sky Blue
    dockingCapacity: 4
  },
  {
    id: 'nova_prime',
    name: 'Nova Prime',
    code: 'NP-00',
    description: 'The supreme command citadel and headquarters of Nova Dispatch.',
    x: 350,
    y: 180,
    type: 'citadel',
    color: '#818cf8', // Indigo Neon
    dockingCapacity: 5
  },
  {
    id: 'orion',
    name: 'Orion',
    code: 'ORN-03',
    description: 'Deep-space planetary outpost orbiting a turbulent methane gas giant.',
    x: 300,
    y: 440,
    type: 'outpost',
    color: '#fb923c', // Amber Neon
    dockingCapacity: 3
  },
  {
    id: 'vega',
    name: 'Vega',
    code: 'VEG-04',
    description: 'Asteroid mining colony rich in heavy isotopic metals and superconductors.',
    x: 540,
    y: 120,
    type: 'colony',
    color: '#f43f5e', // Rose Neon
    dockingCapacity: 3
  },
  {
    id: 'aurora',
    name: 'Aurora',
    code: 'AUR-05',
    description: 'Quantum research laboratory surrounded by shimmering plasma nebulae.',
    x: 520,
    y: 340,
    type: 'lab',
    color: '#c084fc', // Purple Neon
    dockingCapacity: 3
  },
  {
    id: 'titan',
    name: 'Titan',
    code: 'TTN-06',
    description: 'Frigid cryogenic moon hosting massive sub-zero hydrocarbon processing refineries.',
    x: 500,
    y: 500,
    type: 'refinery',
    color: '#2dd4bf', // Teal Neon
    dockingCapacity: 3
  },
  {
    id: 'kepler',
    name: 'Kepler',
    code: 'KEP-07',
    description: 'Lush orbital agricultural biosphere sustaining inner colony populations.',
    x: 720,
    y: 220,
    type: 'biosphere',
    color: '#4ade80', // Emerald Neon
    dockingCapacity: 4
  },
  {
    id: 'helios',
    name: 'Helios',
    code: 'HEL-08',
    description: 'Solar energy collection array located in high-intensity inner orbit.',
    x: 850,
    y: 420,
    type: 'station',
    color: '#facc15', // Gold Neon
    dockingCapacity: 3
  }
];

