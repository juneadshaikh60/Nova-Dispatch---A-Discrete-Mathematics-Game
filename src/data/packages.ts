import { PackageItem } from '../types/game';

export const MASTER_PACKAGES: PackageItem[] = [
  {
    id: 'pkg_med_01',
    name: 'Neural Nanovaccines',
    source: 'terra',
    destination: 'nova_prime',
    weight: 12,
    category: 'Medical',
    deadline: 60,
    energyRequirement: 5,
    incompatibleWith: ['Radioactive'],
    reward: 250,
    status: 'pending'
  },
  {
    id: 'pkg_elec_01',
    name: 'Quantum Logic Cores',
    source: 'terra',
    destination: 'aurora',
    weight: 18,
    category: 'Electronic',
    deadline: 80,
    energyRequirement: 8,
    incompatibleWith: ['Frozen'],
    reward: 320,
    status: 'pending'
  },
  {
    id: 'pkg_rad_01',
    name: 'Thorium Fuel Pellets',
    source: 'vega',
    destination: 'helios',
    weight: 30,
    category: 'Radioactive',
    deadline: 120,
    energyRequirement: 12,
    incompatibleWith: ['Medical', 'Fragile'],
    reward: 480,
    status: 'pending'
  },
  {
    id: 'pkg_cryo_01',
    name: 'Cryo-Stabilized Organoids',
    source: 'titan',
    destination: 'kepler',
    weight: 22,
    category: 'Frozen',
    deadline: 90,
    energyRequirement: 10,
    incompatibleWith: ['Electronic', 'Radioactive'],
    reward: 360,
    status: 'pending'
  },
  {
    id: 'pkg_frag_01',
    name: 'Optic Prism Sensors',
    source: 'nova_prime',
    destination: 'vega',
    weight: 15,
    category: 'Fragile',
    deadline: 70,
    energyRequirement: 6,
    incompatibleWith: ['Radioactive'],
    reward: 280,
    status: 'pending'
  },
  {
    id: 'pkg_std_01',
    name: 'Synthesized Hydro-Rations',
    source: 'kepler',
    destination: 'orion',
    weight: 25,
    category: 'Standard',
    deadline: 100,
    energyRequirement: 4,
    incompatibleWith: [],
    reward: 200,
    status: 'pending'
  },
  {
    id: 'pkg_elec_02',
    name: 'Sub-space Comm Array',
    source: 'aurora',
    destination: 'helios',
    weight: 16,
    category: 'Electronic',
    deadline: 85,
    energyRequirement: 7,
    incompatibleWith: ['Frozen'],
    reward: 340,
    status: 'pending'
  },
  {
    id: 'pkg_med_02',
    name: 'Bio-Regenerative Gel',
    source: 'nova_prime',
    destination: 'titan',
    weight: 14,
    category: 'Medical',
    deadline: 75,
    energyRequirement: 6,
    incompatibleWith: ['Radioactive'],
    reward: 290,
    status: 'pending'
  }
];

