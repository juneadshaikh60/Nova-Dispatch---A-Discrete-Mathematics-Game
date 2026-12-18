import { describe, it, expect } from 'vitest';
import { advanceSimulationTick, processVertexArrival } from '../game/gameEngine';
import { createInitialSimulationState } from '../game/gameState';
import { CAMPAIGN_MISSIONS } from '../data/missions';
import { DroneVehicle, PackageItem } from '../types/game';

describe('Nova Dispatch Delivery System & Intermediate Waypoint Delivery', () => {
  it('correctly processes package deliveries at intermediate and final destinations (Scenario: TERRA -> NOVA_PRIME -> AURORA)', () => {
    // 1. Setup Mission 1 initial state
    const mission = CAMPAIGN_MISSIONS.find(m => m.id === 1)!;
    expect(mission).toBeDefined();

    const drone: DroneVehicle = {
      ...mission.availableDrones[0],
      currentLocation: 'terra',
      currentCargoWeight: 30, // 12kg + 18kg
      assignedPackageIds: ['pkg_med_01', 'pkg_elec_01'],
      status: 'in_transit',
      activePath: ['terra', 'nova_prime', 'aurora'],
      pathIndex: 0,
      routeProgress: 0,
      targetLocation: 'aurora'
    };

    const packages: PackageItem[] = [
      {
        ...mission.packages[0], // pkg_med_01: Neural Nanovaccines, weight 12, dest: 'nova_prime'
        droneId: drone.id,
        status: 'loaded'
      },
      {
        ...mission.packages[1], // pkg_elec_01: Quantum Logic Cores, weight 18, dest: 'aurora'
        droneId: drone.id,
        status: 'loaded'
      }
    ];

    expect(drone.currentCargoWeight).toBe(30);
    expect(packages[0].status).toBe('loaded');
    expect(packages[1].status).toBe('loaded');

    // 2. Test direct processVertexArrival at NOVA_PRIME (Intermediate Waypoint)
    const arrival1 = processVertexArrival(drone, 'nova_prime', packages, 15);
    expect(arrival1.deliveredAny).toBe(true);
    expect(arrival1.deliveredPackageIds).toContain('pkg_med_01');
    expect(packages[0].status).toBe('delivered_on_time');
    expect(drone.currentCargoWeight).toBe(18); // 30 - 12 = 18
    expect(drone.assignedPackageIds).toEqual(['pkg_elec_01']);
    expect(packages[1].status).toBe('loaded'); // Not yet at aurora

    // 3. Test direct processVertexArrival at AURORA (Final Waypoint)
    const arrival2 = processVertexArrival(drone, 'aurora', packages, 30);
    expect(arrival2.deliveredAny).toBe(true);
    expect(arrival2.deliveredPackageIds).toContain('pkg_elec_01');
    expect(packages[1].status).toBe('delivered_on_time');
    expect(drone.currentCargoWeight).toBe(0); // 18 - 18 = 0
    expect(drone.assignedPackageIds).toEqual([]);
  });

  it('runs complete multi-tick simulation: TERRA -> NOVA_PRIME -> AURORA with full delivery cycle', () => {
    let state = createInitialSimulationState(1);

    // Setup Aegis-1 at Terra loaded with both packages
    const aegis = state.drones.find(d => d.id === 'drone_aegis')!;
    aegis.assignedPackageIds = ['pkg_med_01', 'pkg_elec_01'];
    aegis.currentCargoWeight = 30;
    aegis.status = 'in_transit';
    aegis.activePath = ['terra', 'nova_prime', 'aurora'];
    aegis.pathIndex = 0;
    aegis.routeProgress = 0;
    aegis.targetLocation = 'aurora';

    // Packages loaded
    state.packages = state.packages.map(p => ({
      ...p,
      droneId: 'drone_aegis',
      status: 'loaded'
    }));

    let visitedNovaPrime = false;
    let finished = false;
    let finalResult = null;

    // Simulate loop until mission finished or 200 ticks
    for (let tick = 0; tick < 200; tick++) {
      const step = advanceSimulationTick(state);
      state = step.nextState;

      const currentDrone = state.drones.find(d => d.id === 'drone_aegis')!;
      const medPkg = state.packages.find(p => p.id === 'pkg_med_01')!;
      const elecPkg = state.packages.find(p => p.id === 'pkg_elec_01')!;

      // Check arrival at Nova Prime
      if (currentDrone.currentLocation === 'nova_prime' && !visitedNovaPrime) {
        visitedNovaPrime = true;
        // At Nova Prime: med package must be delivered, elec package still in transit/loaded
        expect(medPkg.status).toBe('delivered_on_time');
        expect(currentDrone.currentCargoWeight).toBe(18);
        expect(currentDrone.assignedPackageIds).toEqual(['pkg_elec_01']);
      }

      if (step.missionFinished) {
        finished = true;
        finalResult = step.result;
        break;
      }
    }

    expect(visitedNovaPrime).toBe(true);
    expect(finished).toBe(true);
    expect(finalResult).toBeDefined();
    expect(finalResult?.packagesDelivered).toBe(2);
    expect(finalResult?.packagesFailed).toBe(0);

    const finalMedPkg = state.packages.find(p => p.id === 'pkg_med_01')!;
    const finalElecPkg = state.packages.find(p => p.id === 'pkg_elec_01')!;
    const finalDrone = state.drones.find(d => d.id === 'drone_aegis')!;

    expect(finalMedPkg.status).toBe('delivered_on_time');
    expect(finalElecPkg.status).toBe('delivered_on_time');
    expect(finalDrone.currentCargoWeight).toBe(0);
    expect(finalDrone.assignedPackageIds).toHaveLength(0);
    expect(finalDrone.currentLocation).toBe('aurora');
    expect(finalDrone.status).toBe('idle');
  });
});

