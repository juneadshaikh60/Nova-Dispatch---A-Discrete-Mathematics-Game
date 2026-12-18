import { LiveSimulationState } from './gameState';
import {
  MissionResultStats,
  DroneVehicle,
  PackageItem,
  EnergyEventRecord,
  DeliveryEventRecord,
  LocationId
} from '../types/game';
import { soundFX } from '../utils/audio';
import {
  calculateRouteEfficiency,
  calculateMissionScore,
  generateScoreAudit
} from './scoringEngine';

/**
 * Executes delivery processing for a drone arriving at a specific vertex.
 * Evaluates all packages assigned to this drone, checks destination matches,
 * updates status to 'delivered_on_time' or 'delivered_late', decrements drone cargo weight,
 * records delivery history and emits detailed telemetry logs.
 */
export function processVertexArrival(
  drone: DroneVehicle,
  vertexId: string,
  packages: PackageItem[],
  currentTick: number,
  deliveryHistory: DeliveryEventRecord[] = []
): { deliveredAny: boolean; deliveredPackageIds: string[] } {
  const normVertex = vertexId.trim().toLowerCase();
  console.log(`[Nova Dispatch Engine] Drone arrival at vertex: ${drone.name} (${drone.id}) arrived at [${normVertex.toUpperCase()}] at T+${currentTick}`);
  console.log(`[Nova Dispatch Engine] Current drone payload: ${drone.currentCargoWeight}/${drone.capacity} kg | Assigned package IDs: [${drone.assignedPackageIds.join(', ')}]`);

  let deliveredAny = false;
  const deliveredPackageIds: string[] = [];

  packages.forEach(pkg => {
    // Check if package is assigned to this drone
    const isAssigned = pkg.droneId === drone.id || drone.assignedPackageIds.includes(pkg.id);
    if (!isAssigned) return;

    // Idempotency: Ignore already delivered or failed packages
    const alreadyDelivered =
      pkg.status === 'delivered_on_time' ||
      pkg.status === 'delivered_late' ||
      pkg.status === 'delivered' ||
      pkg.status === 'delayed' ||
      pkg.status === 'failed';
    if (alreadyDelivered) return;

    // Must be in loaded or in_transit state
    const canDeliver =
      pkg.status === 'loaded' ||
      pkg.status === 'in_transit' ||
      pkg.status === 'pending' ||
      pkg.status === 'available';
    if (!canDeliver) return;

    const normDest = pkg.destination.trim().toLowerCase();
    console.log(`[Nova Dispatch Engine] Destination comparison for package "${pkg.name}" (${pkg.id}): Target=[${normDest.toUpperCase()}] vs Current=[${normVertex.toUpperCase()}]`);

    if (normDest === normVertex) {
      deliveredAny = true;
      deliveredPackageIds.push(pkg.id);

      const payloadBefore = drone.currentCargoWeight;
      const isOntime = currentTick <= pkg.deadline;
      const newStatus = isOntime ? 'delivered_on_time' : 'delivered_late';
      pkg.status = newStatus;
      pkg.deliveredAtTick = currentTick;

      // Update actual route and actual distance for package if tracked
      const finalActualRoute = drone.visitedNodes ? [...drone.visitedNodes] : [pkg.source, normVertex];
      pkg.actualRoute = finalActualRoute;
      pkg.actualDistance = pkg.actualDistance || drone.distanceTraveled || 0;

      // Remove package from drone's manifest & payload
      drone.assignedPackageIds = drone.assignedPackageIds.filter(id => id !== pkg.id);
      drone.currentCargoWeight = Math.max(0, drone.currentCargoWeight - pkg.weight);
      const payloadAfter = drone.currentCargoWeight;

      // Record in delivery history
      deliveryHistory.push({
        packageId: pkg.id,
        packageName: pkg.name,
        droneId: drone.id,
        droneName: drone.name,
        source: pkg.source,
        destination: pkg.destination,
        weight: pkg.weight,
        reward: pkg.reward,
        deadline: pkg.deadline,
        deliveredTick: currentTick,
        status: newStatus,
        actualRoute: finalActualRoute,
        actualDistance: pkg.actualDistance,
        optimalRoute: pkg.optimalRoute || [pkg.source, pkg.destination],
        optimalDistance: pkg.optimalDistance || 0
      });

      console.log(`[Nova Dispatch Engine] *** DELIVERY EVENT TRIGGERED ***`);
      console.log(`[Nova Dispatch Engine] Package: "${pkg.name}" (${pkg.id}) [${pkg.weight} kg] successfully delivered to ${normVertex.toUpperCase()}`);
      console.log(`[Nova Dispatch Engine] Status: ${newStatus.toUpperCase()} (Deadline: T+${pkg.deadline}, Arrival: T+${currentTick})`);
      console.log(`[Nova Dispatch Engine] Drone Payload updated: Before=${payloadBefore} kg ➔ After=${payloadAfter} kg`);

      soundFX.playVictory();
    }
  });

  return { deliveredAny, deliveredPackageIds };
}

/**
 * Builds the authoritative MissionResultStats object and performance audit.
 */
export function buildFinalMissionResult(
  state: LiveSimulationState,
  completionTick: number
): MissionResultStats {
  const { mission, drones, packages, totalEnergyUsed, energyLogs, deliveryHistory } = state;

  const onTimeCount = packages.filter(
    p => p.status === 'delivered_on_time' || (p.status === 'delivered' && (p.deliveredAtTick ?? 0) <= p.deadline)
  ).length;
  const delayedCount = packages.filter(
    p => p.status === 'delivered_late' || p.status === 'delayed'
  ).length;
  const deliveredCount = onTimeCount + delayedCount;
  const failedCount = packages.filter(
    p => p.status === 'failed' || p.status === 'pending' || p.status === 'loaded' || p.status === 'in_transit' || p.status === 'available'
  ).length;

  // Calculate actual vs optimal distance for Route Efficiency
  let optimalTotalDist = packages.reduce((sum, p) => sum + (p.optimalDistance || 0), 0);
  let actualTotalDist = packages.reduce((sum, p) => sum + (p.actualDistance || 0), 0);
  if (actualTotalDist === 0) {
    actualTotalDist = drones.reduce((sum, d) => sum + (d.distanceTraveled || 0), 0);
  }
  if (optimalTotalDist === 0) {
    optimalTotalDist = actualTotalDist;
  }

  const routeEfficiency = calculateRouteEfficiency(optimalTotalDist, actualTotalDist);

  // Authoritative Scoring
  const scores = calculateMissionScore({
    packages,
    timeLimit: mission.timeLimit,
    totalTime: completionTick,
    routeEfficiency
  });

  const finalScore = scores.finalScore;

  // Rating Thresholds
  let rating: 'Gold' | 'Silver' | 'Bronze' | 'Failed' = 'Failed';
  if (finalScore >= mission.scoringRubric.goldScore && failedCount === 0) {
    rating = 'Gold';
  } else if (finalScore >= mission.scoringRubric.silverScore && failedCount <= 1) {
    rating = 'Silver';
  } else if (finalScore >= mission.scoringRubric.bronzeScore) {
    rating = 'Bronze';
  }

  // Authoritative Achievements with clearly documented gameplay criteria
  const achievements: string[] = [];
  if (rating === 'Gold') {
    achievements.push('Grand Strategist: Gold Rank Mastered');
  }
  if (deliveredCount === packages.length && delayedCount === 0 && packages.length > 0) {
    achievements.push('Flawless Logistics: 100% On-Time Deliveries');
  }
  // Energy Conservationist: Fleet conserved >= 60% of original max energy
  const totalFleetMaxEnergy = drones.reduce((sum, d) => sum + d.maxEnergy, 0);
  const fleetEnergyRemainingRatio = totalFleetMaxEnergy > 0
    ? ((totalFleetMaxEnergy - totalEnergyUsed) / totalFleetMaxEnergy) * 100
    : 0;
  if (fleetEnergyRemainingRatio >= 60 && deliveredCount > 0) {
    achievements.push('Energy Conservationist: Conserved Over 60% Fleet Energy');
  }
  // Hyper-Speed Velocity: Completed in <= 70% of total mission time limit
  if (completionTick <= mission.timeLimit * 0.7 && deliveredCount === packages.length) {
    achievements.push('Hyper-Speed Velocity: Completed in Record Time');
  }

  // Generate Score Audit Report
  const auditReport = generateScoreAudit({
    mission,
    packages,
    drones,
    totalTime: completionTick,
    energyLogs,
    deliveryHistory,
    displayedScore: finalScore,
    displayedEfficiency: routeEfficiency,
    displayedEnergy: Math.round(totalEnergyUsed)
  });

  return {
    missionId: mission.id,
    packagesDelivered: deliveredCount,
    packagesDelayed: delayedCount,
    packagesFailed: failedCount,
    totalTime: completionTick,
    totalEnergyConsumed: Math.round(totalEnergyUsed),
    routeEfficiency,
    finalScore,
    rating,
    achievements,
    auditReport,
    energyLogs,
    deliveryHistory
  };
}

export function advanceSimulationTick(state: LiveSimulationState): {
  nextState: LiveSimulationState;
  missionFinished: boolean;
  result: MissionResultStats | null;
} {
  const t = state.currentTick + 1;
  const drones = [...state.drones];
  const packages = [...state.packages];
  const routes = [...state.routes];
  const events = [...state.events];
  const energyLogs = [...state.energyLogs];
  const deliveryHistory = [...state.deliveryHistory];
  let totalEnergyUsed = state.totalEnergyUsed;

  // 1. Update periodic time gates for all routes
  let gateJustOpened = false;
  routes.forEach(route => {
    if (route.gateSchedule) {
      const { modulus, remainder } = route.gateSchedule;
      const isOpen = t % modulus === remainder;
      const prevStatus = route.status;
      route.status = isOpen ? 'active' : 'closed';
      if (!isOpen && prevStatus === 'active') {
        // Gate just closed
      } else if (isOpen && prevStatus === 'closed') {
        gateJustOpened = true;
      }
    }
  });

  if (gateJustOpened) {
    soundFX.playGateOpen();
  }

  // 2. Generate deterministic dynamic events
  if (t === 25 && state.mission.id >= 2 && !events.some(e => e.id === 'evt_flare_25')) {
    events.unshift({
      id: 'evt_flare_25',
      type: 'comm_interference',
      title: 'Solar Flare Surge',
      message: 'Electromagnetic turbulence detected near Orion. Frequency channels fluctuating.',
      tick: t
    });
    soundFX.playWarning();
  }

  if (t === 50 && state.mission.id >= 4 && !events.some(e => e.id === 'evt_gate_50')) {
    events.unshift({
      id: 'evt_gate_50',
      type: 'gate_closed',
      title: 'Relativistic Gate Fluctuation',
      message: 'Gate Alpha (mod 3) and Beta (mod 5) undergoing harmonic cycle shift.',
      tick: t
    });
    soundFX.playWarning();
  }

  // 3. Update drones movement along active path
  drones.forEach(drone => {
    if (drone.status === 'in_transit' && drone.activePath.length > 1) {
      const currentLoc = drone.activePath[drone.pathIndex];
      const nextLoc = drone.activePath[drone.pathIndex + 1];

      // Find current connecting route edge
      const edge = routes.find(r =>
        (r.source === currentLoc && r.target === nextLoc) ||
        (!r.directed && r.source === nextLoc && r.target === currentLoc)
      );

      if (!edge || edge.status === 'closed' || edge.status === 'blocked') {
        // Route temporarily closed: drone must hold position at waypoint
        return;
      }

      // Check if drone has enough energy to traverse edge
      if (drone.currentEnergy < edge.energyCost && drone.routeProgress === 0) {
        // Insufficient energy to begin traversal
        console.warn(`[Nova Dispatch Engine] Drone ${drone.name} has insufficient energy (${drone.currentEnergy} MJ) for edge ${currentLoc} ➔ ${nextLoc} (${edge.energyCost} MJ)`);
        drone.status = 'idle';
        soundFX.playWarning();
        return;
      }

      // Advance progress
      const distance = edge.distance || 10;
      const step = (drone.speed * 2) / distance;
      drone.routeProgress = Math.min(1.0, drone.routeProgress + step);

      // Check arrival at waypoint (completed edge traversal)
      if (drone.routeProgress >= 1.0) {
        drone.routeProgress = 0;
        drone.pathIndex += 1;
        drone.currentLocation = nextLoc;

        // Deduct energy exactly once per completed edge traversal
        const energyBefore = drone.currentEnergy;
        const edgeEnergyCost = edge.energyCost;
        const energyAfter = Math.max(0, energyBefore - edgeEnergyCost);
        drone.currentEnergy = energyAfter;
        drone.totalEnergyUsed = (drone.totalEnergyUsed || 0) + edgeEnergyCost;
        totalEnergyUsed += edgeEnergyCost;

        // Record Energy Event Log
        energyLogs.push({
          droneId: drone.id,
          droneName: drone.name,
          from: currentLoc,
          to: nextLoc,
          energyCost: edgeEnergyCost,
          energyBefore,
          energyAfter,
          tick: t
        });

        // Record visited nodes and distance traveled
        drone.visitedNodes = drone.visitedNodes ? [...drone.visitedNodes, nextLoc] : [currentLoc, nextLoc];
        drone.distanceTraveled = (drone.distanceTraveled || 0) + distance;

        // Update carried packages' actual route & distance
        packages.forEach(pkg => {
          if (pkg.droneId === drone.id || drone.assignedPackageIds.includes(pkg.id)) {
            pkg.actualRoute = [...drone.visitedNodes!];
            pkg.actualDistance = (pkg.actualDistance || 0) + distance;
          }
        });

        soundFX.playDock();

        // Process vertex arrival & deliveries for this intermediate or final destination
        processVertexArrival(drone, nextLoc, packages, t, deliveryHistory);

        // Check if full path is completed
        if (drone.pathIndex >= drone.activePath.length - 1) {
          drone.status = 'idle';
          drone.activePath = [];
          drone.pathIndex = 0;
          drone.targetLocation = undefined;
        }
      }
    }
  });

  // 4. Update objective completion states
  const objectives = state.mission.objectives.map(obj => {
    if (obj.completed) return obj;

    if (obj.type === 'delivery') {
      const allDelivered = obj.requiredPackages.every(pkgId => {
        const pkg = packages.find(p => p.id === pkgId);
        return (
          pkg &&
          (pkg.status === 'delivered_on_time' ||
            pkg.status === 'delivered_late' ||
            pkg.status === 'delivered' ||
            pkg.status === 'delayed')
        );
      });
      return { ...obj, completed: allDelivered };
    }

    if (obj.type === 'gate_sync') {
      const gateActive = routes.some(r => r.gateSchedule && r.status === 'active' && r.currentDrones.length > 0);
      return { ...obj, completed: gateActive || obj.completed };
    }

    return obj;
  });

  // 5. Check Mission Win or Timeout
  const allDelivered = packages.every(
    p =>
      p.status === 'delivered_on_time' ||
      p.status === 'delivered_late' ||
      p.status === 'delivered' ||
      p.status === 'delayed'
  );
  const timedOut = t >= state.mission.timeLimit;
  const energyDepleted = drones.every(d => d.currentEnergy <= 0 && d.status === 'in_transit');

  let missionFinished = false;
  let result: MissionResultStats | null = null;

  const nextState: LiveSimulationState = {
    ...state,
    currentTick: t,
    drones,
    packages,
    routes,
    events,
    totalEnergyUsed,
    energyLogs,
    deliveryHistory,
    mission: {
      ...state.mission,
      objectives
    }
  };

  if (allDelivered || timedOut || energyDepleted) {
    missionFinished = true;
    result = buildFinalMissionResult(nextState, t);
  }

  return {
    nextState,
    missionFinished,
    result
  };
}
