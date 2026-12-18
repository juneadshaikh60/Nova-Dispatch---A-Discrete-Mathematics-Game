import { describe, it, expect } from 'vitest';
import {
  calculateRouteEfficiency,
  calculateMissionScore,
  generateScoreAudit,
  initializePackageOptimalRoutes
} from '../game/scoringEngine';
import { advanceSimulationTick } from '../game/gameEngine';
import { createInitialSimulationState } from '../game/gameState';
import { CAMPAIGN_MISSIONS } from '../data/missions';
import { PackageItem, DroneVehicle } from '../types/game';

describe('Nova Dispatch Comprehensive Verification Suite', () => {
  // TEST 1: ENERGY ACCOUNTING
  it('TEST 1: Energy Accounting - Terra -> Nova Prime (15 MJ) -> Aurora (14 MJ) = 29 MJ consumed, 91 MJ remaining', () => {
    let state = createInitialSimulationState(1);
    const drone = state.drones[0];
    drone.currentEnergy = 120;
    drone.maxEnergy = 120;
    drone.currentLocation = 'terra';
    drone.activePath = ['terra', 'nova_prime', 'aurora'];
    drone.pathIndex = 0;
    drone.routeProgress = 0;
    drone.status = 'in_transit';

    // Simulate flight
    for (let i = 0; i < 200; i++) {
      const step = advanceSimulationTick(state);
      state = step.nextState;
      if (state.drones[0].status === 'idle') break;
    }

    const finalDrone = state.drones[0];
    expect(finalDrone.currentLocation).toBe('aurora');
    // Edge terra->nova_prime has energyCost 15, nova_prime->aurora has 14
    // Total energy cost = 15 + 14 = 29 MJ
    expect(state.totalEnergyUsed).toBe(29);
    expect(finalDrone.currentEnergy).toBe(91); // 120 - 29 = 91
    expect(finalDrone.totalEnergyUsed).toBe(29);

    // Verify energy logs recorded both edge traversals
    expect(state.energyLogs).toHaveLength(2);
    expect(state.energyLogs[0].from).toBe('terra');
    expect(state.energyLogs[0].to).toBe('nova_prime');
    expect(state.energyLogs[0].energyCost).toBe(15);
    expect(state.energyLogs[0].energyBefore).toBe(120);
    expect(state.energyLogs[0].energyAfter).toBe(105);

    expect(state.energyLogs[1].from).toBe('nova_prime');
    expect(state.energyLogs[1].to).toBe('aurora');
    expect(state.energyLogs[1].energyCost).toBe(14);
    expect(state.energyLogs[1].energyBefore).toBe(105);
    expect(state.energyLogs[1].energyAfter).toBe(91);
  });

  // TEST 2: PACKAGE DELIVERY
  it('TEST 2: Package Delivery - 12 kg package delivered from 30 kg cargo -> payload becomes 18 kg, count updates, reward credited', () => {
    let state = createInitialSimulationState(1);
    const drone = state.drones[0];
    drone.currentLocation = 'terra';
    drone.currentCargoWeight = 30;
    drone.assignedPackageIds = ['pkg_med_01', 'pkg_elec_01'];
    drone.status = 'in_transit';
    drone.activePath = ['terra', 'nova_prime', 'aurora'];

    state.packages[0].status = 'in_transit';
    state.packages[1].status = 'in_transit';

    // Advance until reaching Nova Prime
    for (let i = 0; i < 200; i++) {
      const step = advanceSimulationTick(state);
      state = step.nextState;
      if (state.drones[0].currentLocation === 'nova_prime') break;
    }

    const currentDrone = state.drones[0];
    const deliveredPkg = state.packages.find(p => p.id === 'pkg_med_01')!;
    expect(deliveredPkg.status).toBe('delivered_on_time');
    expect(currentDrone.currentCargoWeight).toBe(18); // 30 - 12 = 18
    expect(currentDrone.assignedPackageIds).toEqual(['pkg_elec_01']);
  });

  // TEST 3: ROUTE EFFICIENCY
  it('TEST 3: Route Efficiency - optimal 48 AU, actual 50 AU -> 96%', () => {
    const eff = calculateRouteEfficiency(48, 50);
    expect(eff).toBe(96);
  });

  // TEST 4: BASE REWARD
  it('TEST 4: Base Rewards - Mission 2 all 4 packages (250 + 320 + 280 + 290 = 1,140)', () => {
    const testPkgs: PackageItem[] = [
      { id: '1', name: 'Neural Nanovaccines', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Medical', deadline: 100, reward: 250, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '2', name: 'Quantum Logic Cores', source: 'terra', destination: 'aurora', weight: 10, category: 'Electronic', deadline: 100, reward: 320, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '3', name: 'Optic Prism Sensors', source: 'nova_prime', destination: 'vega', weight: 10, category: 'Electronic', deadline: 100, reward: 280, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '4', name: 'Bio-Regenerative Gel', source: 'aurora', destination: 'kepler', weight: 10, category: 'Medical', deadline: 100, reward: 290, incompatibleWith: [], status: 'delivered_on_time' }
    ];

    const score = calculateMissionScore({
      packages: testPkgs,
      timeLimit: 140,
      totalTime: 40,
      routeEfficiency: 96
    });

    expect(score.baseRewards).toBe(1140);
  });

  // TEST 5: ON-TIME BONUS
  it('TEST 5: On-Time Bonus - 4 packages on-time -> 4 * 150 = 600', () => {
    const testPkgs: PackageItem[] = [
      { id: '1', name: 'P1', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Standard', deadline: 100, reward: 100, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '2', name: 'P2', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Standard', deadline: 100, reward: 100, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '3', name: 'P3', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Standard', deadline: 100, reward: 100, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '4', name: 'P4', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Standard', deadline: 100, reward: 100, incompatibleWith: [], status: 'delivered_on_time' }
    ];

    const score = calculateMissionScore({
      packages: testPkgs,
      timeLimit: 140,
      totalTime: 40,
      routeEfficiency: 96
    });

    expect(score.onTimeBonus).toBe(600);
  });

  // TEST 6: TIME BONUS
  it('TEST 6: Time Bonus - TimeLimit = 140, Time = 40 -> (140 - 40) * 8 = 800', () => {
    const score = calculateMissionScore({
      packages: [],
      timeLimit: 140,
      totalTime: 40,
      routeEfficiency: 96
    });

    expect(score.timeBonus).toBe(800);
  });

  // TEST 7: EFFICIENCY BONUS
  it('TEST 7: Efficiency Bonus - Efficiency = 96% -> 96 * 4 = 384', () => {
    const score = calculateMissionScore({
      packages: [],
      timeLimit: 140,
      totalTime: 40,
      routeEfficiency: 96
    });

    expect(score.efficiencyBonus).toBe(384);
  });

  // TEST 8: PENALTIES
  it('TEST 8: Penalties - Delayed = -80, Failed = -250 (mutually exclusive)', () => {
    const delayedPkg: PackageItem[] = [
      { id: '1', name: 'P1', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Standard', deadline: 20, reward: 200, incompatibleWith: [], status: 'delivered_late' }
    ];
    const scoreDelayed = calculateMissionScore({
      packages: delayedPkg,
      timeLimit: 100,
      totalTime: 50,
      routeEfficiency: 100
    });
    expect(scoreDelayed.delayedPenalty).toBe(80);
    expect(scoreDelayed.failedPenalty).toBe(0);

    const failedPkg: PackageItem[] = [
      { id: '2', name: 'P2', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Standard', deadline: 20, reward: 200, incompatibleWith: [], status: 'failed' }
    ];
    const scoreFailed = calculateMissionScore({
      packages: failedPkg,
      timeLimit: 100,
      totalTime: 50,
      routeEfficiency: 100
    });
    expect(scoreFailed.failedPenalty).toBe(250);
    expect(scoreFailed.delayedPenalty).toBe(0);
  });

  // TEST 9: COMPLETE SCORE VERIFICATION
  it('TEST 9: Complete Score Verification - 1140 + 600 + 800 + 384 = 2924 points', () => {
    const testPkgs: PackageItem[] = [
      { id: '1', name: 'Neural Nanovaccines', source: 'terra', destination: 'nova_prime', weight: 10, category: 'Medical', deadline: 100, reward: 250, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '2', name: 'Quantum Logic Cores', source: 'terra', destination: 'aurora', weight: 10, category: 'Electronic', deadline: 100, reward: 320, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '3', name: 'Optic Prism Sensors', source: 'nova_prime', destination: 'vega', weight: 10, category: 'Electronic', deadline: 100, reward: 280, incompatibleWith: [], status: 'delivered_on_time' },
      { id: '4', name: 'Bio-Regenerative Gel', source: 'aurora', destination: 'kepler', weight: 10, category: 'Medical', deadline: 100, reward: 290, incompatibleWith: [], status: 'delivered_on_time' }
    ];

    const score = calculateMissionScore({
      packages: testPkgs,
      timeLimit: 140,
      totalTime: 40,
      routeEfficiency: 96
    });

    expect(score.finalScore).toBe(2924);

    // Independent Audit Report Check
    const mission = CAMPAIGN_MISSIONS.find(m => m.id === 2)!;
    const audit = generateScoreAudit({
      mission: { ...mission, timeLimit: 140 },
      packages: testPkgs,
      drones: mission.availableDrones,
      totalTime: 40,
      energyLogs: [],
      deliveryHistory: [],
      displayedScore: 2924,
      displayedEfficiency: 96,
      displayedEnergy: 50
    });

    expect(audit.finalScore).toBe(2924);
    expect(audit.independentlyCalculatedScore).toBe(2924);
    expect(audit.verificationStatus).toBe('MATCHED');
  });

  // TEST 10: RESET AND RETRY
  it('TEST 10: Reset and Retry - initial simulation state is clean and unmutated', () => {
    const state = createInitialSimulationState(1);
    expect(state.currentTick).toBe(0);
    expect(state.totalEnergyUsed).toBe(0);
    expect(state.energyLogs).toHaveLength(0);
    expect(state.deliveryHistory).toHaveLength(0);
    expect(state.drones[0].currentEnergy).toBe(120);
    expect(state.drones[0].currentCargoWeight).toBe(0);
    expect(state.packages.every(p => p.status === 'pending' || p.status === 'available')).toBe(true);
  });

  // TEST 11: MULTIPLE DRONES INDEPENDENCE
  it('TEST 11: Multiple Drones - independent energy and payloads on Mission 2', () => {
    let state = createInitialSimulationState(2);
    expect(state.drones.length).toBeGreaterThanOrEqual(2);

    const d1 = state.drones[0];
    const d2 = state.drones[1];

    d1.currentEnergy = 120;
    d2.currentEnergy = 90;
    d1.currentCargoWeight = 20;
    d2.currentCargoWeight = 35;

    expect(d1.currentEnergy).not.toBe(d2.currentEnergy);
    expect(d1.currentCargoWeight).not.toBe(d2.currentCargoWeight);
  });

  // TEST 12: OPTIMAL DIJKSTRA PATH CALCULATION
  it('TEST 12: Dijkstra Shortest Path - packages initialized with verified optimal route and AU distance', () => {
    const mission = CAMPAIGN_MISSIONS.find(m => m.id === 1)!;
    const pkgsWithRoutes = initializePackageOptimalRoutes(mission.packages, mission);

    // pkg_med_01: terra -> nova_prime (direct edge distance = 12)
    const med = pkgsWithRoutes.find(p => p.id === 'pkg_med_01')!;
    expect(med.optimalRoute).toEqual(['terra', 'nova_prime']);
    expect(med.optimalDistance).toBe(12);

    // pkg_elec_01: terra -> aurora (terra -> nova_prime (12) + nova_prime -> aurora (11) = 23 AU)
    const elec = pkgsWithRoutes.find(p => p.id === 'pkg_elec_01')!;
    expect(elec.optimalRoute).toEqual(['terra', 'nova_prime', 'aurora']);
    expect(elec.optimalDistance).toBe(23);
  });
});

