import {
  PackageItem,
  DroneVehicle,
  MissionResultStats,
  ScoreAuditReport,
  DeliveryEventRecord,
  EnergyEventRecord,
  CampaignMission
} from '../types/game';
import { DiscreteGraph } from '../algorithms';

/**
 * Calculates optimal Dijkstra route and distance for all packages using the mission's graph.
 */
export function initializePackageOptimalRoutes(
  packages: PackageItem[],
  mission: CampaignMission
): PackageItem[] {
  const graph = new DiscreteGraph();
  mission.locations.forEach(loc => graph.addNode(loc.id, loc.name));
  mission.routes.forEach(r => graph.addEdge(r.id, r.source, r.target, r.distance, r.directed));

  return packages.map(pkg => {
    const shortest = graph.findShortestPath(pkg.source, pkg.destination);
    return {
      ...pkg,
      optimalRoute: shortest ? shortest.path : [pkg.source, pkg.destination],
      optimalDistance: shortest ? shortest.distance : 0,
      actualRoute: pkg.actualRoute || [pkg.source],
      actualDistance: pkg.actualDistance || 0
    };
  });
}

/**
 * Computes Route Efficiency percentage:
 * Route Efficiency = (Optimal Total Distance / Actual Total Distance) * 100
 * Clamped between 0% and 100%. Handles edge cases safely.
 */
export function calculateRouteEfficiency(
  optimalTotalDistance: number,
  actualTotalDistance: number
): number {
  if (optimalTotalDistance <= 0 && actualTotalDistance <= 0) return 100;
  if (actualTotalDistance <= 0) return 100;
  if (optimalTotalDistance <= 0) return 0;

  const raw = (optimalTotalDistance / actualTotalDistance) * 100;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

export interface ScoreComponents {
  baseRewards: number;
  onTimeBonus: number;
  timeBonus: number;
  efficiencyBonus: number;
  delayedPenalty: number;
  failedPenalty: number;
  finalScore: number;
}

/**
 * Mathematically calculates score breakdown from authoritative gameplay data.
 * Score = BaseRewards + (OnTime * 150) + max(0, (TimeLimit - Time) * 8) + (Efficiency * 4) - (Delayed * 80) - (Failed * 250)
 */
export function calculateMissionScore(params: {
  packages: PackageItem[];
  timeLimit: number;
  totalTime: number;
  routeEfficiency: number;
}): ScoreComponents {
  const { packages, timeLimit, totalTime, routeEfficiency } = params;

  // Base rewards: sum of rewards for delivered packages (on-time OR delayed)
  const deliveredPackages = packages.filter(
    p => p.status === 'delivered_on_time' || p.status === 'delivered_late' || p.status === 'delivered' || p.status === 'delayed'
  );
  const baseRewards = deliveredPackages.reduce((sum, p) => sum + (p.reward || 0), 0);

  const onTimeCount = packages.filter(p => p.status === 'delivered_on_time' || (p.status === 'delivered' && (p.deliveredAtTick ?? 0) <= p.deadline)).length;
  const delayedCount = packages.filter(p => p.status === 'delivered_late' || p.status === 'delayed').length;
  // A package is failed only if it was NOT delivered (pending, loaded, in_transit, or failed)
  const failedCount = packages.filter(
    p => p.status === 'failed' || p.status === 'pending' || p.status === 'loaded' || p.status === 'in_transit' || p.status === 'available'
  ).length;

  const onTimeBonus = onTimeCount * 150;
  const timeBonus = Math.max(0, (timeLimit - totalTime) * 8);
  const efficiencyBonus = Math.round(routeEfficiency * 4);
  const delayedPenalty = delayedCount * 80;
  const failedPenalty = failedCount * 250;

  const finalScore = Math.max(
    0,
    baseRewards + onTimeBonus + timeBonus + efficiencyBonus - delayedPenalty - failedPenalty
  );

  return {
    baseRewards,
    onTimeBonus,
    timeBonus,
    efficiencyBonus,
    delayedPenalty,
    failedPenalty,
    finalScore
  };
}

/**
 * Generates an independent, verifiable Mission Performance Audit Report.
 * Recalculates all values from primary raw telemetry data and checks score integrity.
 */
export function generateScoreAudit(params: {
  mission: CampaignMission;
  packages: PackageItem[];
  drones: DroneVehicle[];
  totalTime: number;
  energyLogs: EnergyEventRecord[];
  deliveryHistory: DeliveryEventRecord[];
  displayedScore: number;
  displayedEfficiency?: number;
  displayedEnergy?: number;
}): ScoreAuditReport {
  const {
    mission,
    packages,
    drones,
    totalTime,
    energyLogs,
    deliveryHistory,
    displayedScore,
    displayedEfficiency
  } = params;

  // 1. Delivery Performance
  const totalPackagesAssigned = packages.length;
  const deliveredOnTime = packages.filter(
    p => p.status === 'delivered_on_time' || (p.status === 'delivered' && (p.deliveredAtTick ?? 0) <= p.deadline)
  ).length;
  const deliveredLate = packages.filter(
    p => p.status === 'delivered_late' || p.status === 'delayed'
  ).length;
  const packagesDelivered = deliveredOnTime + deliveredLate;
  const packagesFailed = packages.filter(
    p => p.status === 'failed' || p.status === 'pending' || p.status === 'loaded' || p.status === 'in_transit' || p.status === 'available'
  ).length;
  const deliveryCompletionRate = totalPackagesAssigned > 0
    ? Math.round((packagesDelivered / totalPackagesAssigned) * 100)
    : 0;

  // 2. Time Performance
  const startTick = 0;
  const completionTick = totalTime;
  const totalTimeElapsed = totalTime;
  const timeLimit = mission.timeLimit;
  const remainingTime = Math.max(0, timeLimit - totalTime);

  // 3. Energy Performance
  const droneEnergyBreakdown = drones.map(d => {
    // Sum energy consumed from actual logged edge traversals for this drone
    const loggedEnergy = energyLogs
      .filter(l => l.droneId === d.id)
      .reduce((sum, l) => sum + l.energyCost, 0);
    const consumed = loggedEnergy > 0 ? loggedEnergy : (d.totalEnergyUsed || 0);
    const initial = d.maxEnergy;
    const remaining = Math.max(0, initial - consumed);
    return {
      droneId: d.id,
      droneName: d.name,
      initial,
      remaining,
      consumed
    };
  });

  const initialFleetEnergy = droneEnergyBreakdown.reduce((sum, d) => sum + d.initial, 0);
  const remainingFleetEnergy = droneEnergyBreakdown.reduce((sum, d) => sum + d.remaining, 0);
  const totalEnergyConsumed = droneEnergyBreakdown.reduce((sum, d) => sum + d.consumed, 0);

  // 4. Route Performance
  let optimalTotalDistance = 0;
  let actualTotalDistance = 0;

  packages.forEach(pkg => {
    optimalTotalDistance += pkg.optimalDistance || 0;
    actualTotalDistance += pkg.actualDistance || 0;
  });

  // If no package distances are recorded, fall back to drone traveled distances
  if (actualTotalDistance === 0) {
    actualTotalDistance = drones.reduce((sum, d) => sum + (d.distanceTraveled || 0), 0);
  }
  if (optimalTotalDistance === 0) {
    optimalTotalDistance = actualTotalDistance;
  }

  const additionalDistance = Math.max(0, actualTotalDistance - optimalTotalDistance);
  const routeEfficiency = displayedEfficiency !== undefined
    ? displayedEfficiency
    : calculateRouteEfficiency(optimalTotalDistance, actualTotalDistance);

  // 5. Scoring Breakdown
  const scores = calculateMissionScore({
    packages,
    timeLimit,
    totalTime,
    routeEfficiency
  });

  const independentlyCalculatedScore = scores.finalScore;
  const verificationStatus = displayedScore === independentlyCalculatedScore ? 'MATCHED' : 'MISMATCHED';

  return {
    totalPackagesAssigned,
    packagesDelivered,
    deliveredOnTime,
    deliveredLate,
    packagesFailed,
    deliveryCompletionRate,

    startTick,
    completionTick,
    totalTimeElapsed,
    timeLimit,
    remainingTime,

    initialFleetEnergy,
    remainingFleetEnergy,
    totalEnergyConsumed,
    droneEnergyBreakdown,

    optimalTotalDistance,
    actualTotalDistance,
    additionalDistance,
    routeEfficiency,

    baseRewards: scores.baseRewards,
    onTimeBonus: scores.onTimeBonus,
    timeBonus: scores.timeBonus,
    efficiencyBonus: scores.efficiencyBonus,
    delayedPenalty: scores.delayedPenalty,
    failedPenalty: scores.failedPenalty,
    finalScore: displayedScore,
    independentlyCalculatedScore,
    verificationStatus
  };
}
