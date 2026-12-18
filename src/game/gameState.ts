import {
  ScreenType,
  CampaignMission,
  DroneVehicle,
  PackageItem,
  RouteEdge,
  DynamicGameEvent,
  MissionResultStats,
  EnergyEventRecord,
  DeliveryEventRecord
} from '../types/game';
import { CAMPAIGN_MISSIONS } from '../data/missions';
import { soundFX } from '../utils/audio';
import { DiscreteNumberTheory } from '../algorithms';

export interface PlayerSaveData {
  highestUnlockedMission: number;
  missionHighScores: Record<number, number>;
  missionRatings: Record<number, 'Gold' | 'Silver' | 'Bronze' | 'Failed'>;
  achievements: string[];
  soundEnabled: boolean;
  soundVolume: number;
}

const STORAGE_KEY = 'nova_dispatch_player_save_v1';

export function loadSaveData(): PlayerSaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {}

  return {
    highestUnlockedMission: 1,
    missionHighScores: {},
    missionRatings: {},
    achievements: [],
    soundEnabled: true,
    soundVolume: 0.5
  };
}

export function writeSaveData(data: PlayerSaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export interface LiveSimulationState {
  mission: CampaignMission;
  currentTick: number;
  isPaused: boolean;
  simulationSpeed: number; // 1x, 2x, 4x
  drones: DroneVehicle[];
  packages: PackageItem[];
  routes: RouteEdge[];
  events: DynamicGameEvent[];
  selectedDroneId: string | null;
  selectedLocationId: string | null;
  totalEnergyUsed: number;
  crtGateSyncSolution: number | null;
  energyLogs: EnergyEventRecord[];
  deliveryHistory: DeliveryEventRecord[];
}

export function createInitialSimulationState(missionId: number): LiveSimulationState {
  const mission = CAMPAIGN_MISSIONS.find(m => m.id === missionId) || CAMPAIGN_MISSIONS[0];

  // Deep clone data so mutations do not taint original templates
  const drones: DroneVehicle[] = JSON.parse(JSON.stringify(mission.availableDrones)).map((d: DroneVehicle) => ({
    ...d,
    totalEnergyUsed: 0,
    visitedNodes: [d.currentLocation],
    distanceTraveled: 0
  }));
  const packages: PackageItem[] = JSON.parse(JSON.stringify(mission.packages)).map((p: PackageItem) => ({
    ...p,
    status: p.status || 'available'
  }));
  const routes: RouteEdge[] = JSON.parse(JSON.stringify(mission.routes));

  // Compute CRT synchronization solution if gates are present
  const gatedRoutes = routes.filter(r => r.gateSchedule);
  let crtGateSyncSolution: number | null = null;
  if (gatedRoutes.length > 0) {
    const congruences = gatedRoutes.map(r => ({
      remainder: r.gateSchedule!.remainder,
      modulus: r.gateSchedule!.modulus
    }));
    const res = DiscreteNumberTheory.solveChineseRemainderTheorem(congruences);
    if (res.solvable) {
      crtGateSyncSolution = res.solution;
    }
  }

  return {
    mission,
    currentTick: 0,
    isPaused: true,
    simulationSpeed: 1,
    drones,
    packages,
    routes,
    events: [],
    selectedDroneId: drones[0]?.id || null,
    selectedLocationId: null,
    totalEnergyUsed: 0,
    crtGateSyncSolution,
    energyLogs: [],
    deliveryHistory: []
  };
}

