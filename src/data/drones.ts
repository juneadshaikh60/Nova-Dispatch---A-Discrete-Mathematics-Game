import { DroneVehicle } from '../types/game';

export const INITIAL_DRONES: DroneVehicle[] = [
  {
    id: 'drone_aegis',
    name: 'Aegis-1',
    model: 'Heavy Bulk Freighter',
    capacity: 80, // kg
    currentCargoWeight: 0,
    maxPackageCount: 4,
    speed: 1.0,
    maxEnergy: 120,
    currentEnergy: 120,
    status: 'idle',
    allowedCategories: ['Standard', 'Fragile', 'Electronic', 'Medical'],
    color: '#38bdf8', // Cyan
    currentLocation: 'terra',
    routeProgress: 0,
    activePath: [],
    pathIndex: 0,
    assignedPackageIds: []
  },
  {
    id: 'drone_vanguard',
    name: 'Vanguard-X',
    model: 'Rapid Hyper-Interceptor',
    capacity: 40, // kg
    currentCargoWeight: 0,
    maxPackageCount: 2,
    speed: 1.8,
    maxEnergy: 90,
    currentEnergy: 90,
    status: 'idle',
    allowedCategories: ['Medical', 'Electronic', 'Fragile', 'Standard'],
    color: '#a855f7', // Purple
    currentLocation: 'nova_prime',
    routeProgress: 0,
    activePath: [],
    pathIndex: 0,
    assignedPackageIds: []
  },
  {
    id: 'drone_zephyr',
    name: 'Zephyr-III',
    model: 'Hazard Shielded Courier',
    capacity: 55, // kg
    currentCargoWeight: 0,
    maxPackageCount: 3,
    speed: 1.2,
    maxEnergy: 105,
    currentEnergy: 105,
    status: 'idle',
    allowedCategories: ['Radioactive', 'Frozen', 'Standard', 'Electronic'],
    color: '#10b981', // Emerald
    currentLocation: 'terra',
    routeProgress: 0,
    activePath: [],
    pathIndex: 0,
    assignedPackageIds: []
  }
];

