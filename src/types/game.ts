// Core type definitions for Nova Dispatch

export type LocationId = string;

export interface LocationNode {
  id: LocationId;
  name: string;
  code: string;
  description: string;
  x: number; // SVG coordinate 0-1000
  y: number; // SVG coordinate 0-600
  type: 'hub' | 'citadel' | 'outpost' | 'colony' | 'lab' | 'refinery' | 'biosphere' | 'station';
  color: string;
  orbitRadius?: number;
  dockingCapacity: number;
}

export interface GateSchedule {
  modulus: number;   // Opening period (e.g. opens every 3 ticks)
  remainder: number; // Opens when t % modulus === remainder
  description?: string;
}

export type RouteStatus = 'active' | 'closed' | 'blocked' | 'congested';

export interface RouteEdge {
  id: string;
  source: LocationId;
  target: LocationId;
  distance: number;       // Light-AU or travel time in ticks
  energyCost: number;     // Energy required to traverse
  capacity: number;       // Simultaneous drone limit
  directed: boolean;      // Directed (one-way) or undirected (two-way)
  gateSchedule?: GateSchedule; // Periodic time gate condition: t ≡ remainder (mod modulus)
  status: RouteStatus;
  currentDrones: string[];
}

export type PackageCategory = 
  | 'Medical' 
  | 'Fragile' 
  | 'Radioactive' 
  | 'Frozen' 
  | 'Electronic' 
  | 'Standard';

export type PackageStatus = 
  | 'available' 
  | 'loaded' 
  | 'in_transit' 
  | 'delivered_on_time' 
  | 'delivered_late' 
  | 'failed'
  // Backward compatibility alias:
  | 'pending'
  | 'delivered'
  | 'delayed';

export interface PackageItem {
  id: string;
  name: string;
  source: LocationId;
  destination: LocationId;
  weight: number; // kg
  category: PackageCategory;
  deadline: number; // game clock tick
  energyRequirement?: number;
  incompatibleWith: PackageCategory[];
  reward: number; // credits/score
  droneId?: string; // assigned drone
  status: PackageStatus;
  optimalRoute?: LocationId[];
  optimalDistance?: number;
  actualRoute?: LocationId[];
  actualDistance?: number;
  deliveredAtTick?: number;
}

export type DroneStatus = 'idle' | 'loading' | 'in_transit' | 'docked' | 'charging';

export interface DroneVehicle {
  id: string;
  name: string;
  model: string;
  capacity: number;         // Max payload kg
  currentCargoWeight: number;
  maxPackageCount: number;
  speed: number;            // Graph units per tick (e.g. 1.0)
  maxEnergy: number;
  currentEnergy: number;
  totalEnergyUsed?: number;
  status: DroneStatus;
  allowedCategories: PackageCategory[];
  color: string;
  currentLocation: LocationId;
  targetLocation?: LocationId;
  routeProgress: number;     // 0.0 to 1.0 along current edge
  activePath: LocationId[];  // Sequence of vertices: [start, next, ..., end]
  pathIndex: number;
  assignedPackageIds: string[];
  visitedNodes?: LocationId[];
  distanceTraveled?: number;
}

export interface EnergyEventRecord {
  droneId: string;
  droneName: string;
  from: LocationId;
  to: LocationId;
  energyCost: number;
  energyBefore: number;
  energyAfter: number;
  tick: number;
}

export interface DeliveryEventRecord {
  packageId: string;
  packageName: string;
  droneId: string;
  droneName: string;
  source: LocationId;
  destination: LocationId;
  weight: number;
  reward: number;
  deadline: number;
  deliveredTick: number;
  status: 'delivered_on_time' | 'delivered_late';
  actualRoute: LocationId[];
  actualDistance: number;
  optimalRoute: LocationId[];
  optimalDistance: number;
}

export interface DynamicGameEvent {
  id: string;
  type: 'route_blocked' | 'gate_closed' | 'energy_surge' | 'comm_interference' | 'deadline_warning' | 'congestion';
  title: string;
  message: string;
  affectedRouteId?: string;
  affectedLocationId?: string;
  tick: number;
  duration?: number;
  resolved?: boolean;
}

export interface MissionObjective {
  id: string;
  description: string;
  requiredPackages: string[];
  targetLocation?: LocationId;
  completed: boolean;
  type: 'delivery' | 'euler_tour' | 'hamilton_path' | 'gate_sync' | 'bipartite_match';
}

export interface CampaignMission {
  id: number;
  title: string;
  codename: string;
  subtitle: string;
  storyline: string;
  briefing: string[];
  syllabusUnitsCovered: number[];
  syllabusConcepts: string[];
  locations: LocationNode[];
  routes: RouteEdge[];
  availableDrones: DroneVehicle[];
  packages: PackageItem[];
  objectives: MissionObjective[];
  timeLimit: number; // maximum ticks before mission timeout
  scoringRubric: {
    goldScore: number;
    silverScore: number;
    bronzeScore: number;
  };
}

export interface ScoreAuditReport {
  // Delivery Performance
  totalPackagesAssigned: number;
  packagesDelivered: number;
  deliveredOnTime: number;
  deliveredLate: number;
  packagesFailed: number;
  deliveryCompletionRate: number; // percentage

  // Time Performance
  startTick: number;
  completionTick: number;
  totalTimeElapsed: number;
  timeLimit: number;
  remainingTime: number;

  // Energy Performance
  initialFleetEnergy: number;
  remainingFleetEnergy: number;
  totalEnergyConsumed: number;
  droneEnergyBreakdown: { droneId: string; droneName: string; initial: number; remaining: number; consumed: number }[];

  // Route Performance
  optimalTotalDistance: number;
  actualTotalDistance: number;
  additionalDistance: number;
  routeEfficiency: number; // percentage

  // Scoring Breakdown
  baseRewards: number;
  onTimeBonus: number;
  timeBonus: number;
  efficiencyBonus: number;
  delayedPenalty: number;
  failedPenalty: number;
  finalScore: number;
  independentlyCalculatedScore: number;
  verificationStatus: 'MATCHED' | 'MISMATCHED';
}

export interface MissionResultStats {
  missionId: number;
  packagesDelivered: number;
  packagesDelayed: number;
  packagesFailed: number;
  totalTime: number;
  totalEnergyConsumed: number;
  routeEfficiency: number; // percentage
  finalScore: number;
  rating: 'Gold' | 'Silver' | 'Bronze' | 'Failed';
  achievements: string[];
  auditReport?: ScoreAuditReport;
  energyLogs?: EnergyEventRecord[];
  deliveryHistory?: DeliveryEventRecord[];
}

export type ScreenType = 
  | 'main_menu'
  | 'galaxy_map'
  | 'mission_prep'
  | 'gameplay'
  | 'mission_results'
  | 'mission_select'
  | 'syllabus_tracker'
  | 'academic_info'
  | 'how_to_play'
  | 'settings';

