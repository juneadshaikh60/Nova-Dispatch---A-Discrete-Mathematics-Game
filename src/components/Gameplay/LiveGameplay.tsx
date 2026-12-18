import React, { useState, useEffect } from 'react';
import {
  LiveSimulationState,
  createInitialSimulationState
} from '../../game/gameState';
import { advanceSimulationTick, buildFinalMissionResult } from '../../game/gameEngine';
import { initializePackageOptimalRoutes } from '../../game/scoringEngine';
import { MissionResultStats, LocationId } from '../../types/game';
import { GalaxyMapCanvas } from '../GalaxyMap/GalaxyMapCanvas';
import { DiscreteGraph } from '../../algorithms';
import { soundFX } from '../../utils/audio';
import {
  Play,
  Pause,
  Clock,
  Zap,
  Package,
  AlertTriangle,
  Shield,
  CheckCircle,
  ArrowRight,
  Compass,
  Cpu,
  ChevronDown,
  ChevronUp,
  History,
  Flag,
  Award
} from 'lucide-react';

interface LiveGameplayProps {
  missionId: number;
  initialState?: LiveSimulationState;
  onMissionComplete: (result: MissionResultStats) => void;
  onAbortMission: () => void;
}

export const LiveGameplay: React.FC<LiveGameplayProps> = ({
  missionId,
  initialState,
  onMissionComplete,
  onAbortMission
}) => {
  const [simState, setSimState] = useState<LiveSimulationState>(() => {
    const base = initialState || createInitialSimulationState(missionId);
    // Initialize Dijkstra optimal routes for all packages
    const pkgsWithRoutes = initializePackageOptimalRoutes(base.packages, base.mission);
    return {
      ...base,
      packages: pkgsWithRoutes
    };
  });

  const [selectedDroneId, setSelectedDroneId] = useState<string>(
    simState.drones[0]?.id || ''
  );
  const [destinationTarget, setDestinationTarget] = useState<LocationId | null>(null);
  const [expandedDroneIds, setExpandedDroneIds] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    simState.drones.forEach(d => {
      init[d.id] = true; // Expanded by default
    });
    return init;
  });

  const selectedDrone = simState.drones.find(d => d.id === selectedDroneId) || simState.drones[0];

  // Graph instance for real-time Dijkstra calculations
  const graph = new DiscreteGraph();
  simState.mission.locations.forEach(l => graph.addNode(l.id, l.name));
  simState.routes.forEach(r => graph.addEdge(r.id, r.source, r.target, r.distance, r.directed));

  // Check if all assigned packages have reached delivered state
  const allDelivered = simState.packages.every(
    p =>
      p.status === 'delivered_on_time' ||
      p.status === 'delivered_late' ||
      p.status === 'delivered' ||
      p.status === 'delayed'
  );

  // --- Discrete Tick Simulation Loop ---
  useEffect(() => {
    if (simState.isPaused) return;

    const intervalTime = Math.max(100, Math.floor(600 / simState.simulationSpeed));
    const timer = setInterval(() => {
      setSimState(prev => {
        const { nextState, missionFinished, result } = advanceSimulationTick(prev);
        if (missionFinished && result) {
          clearInterval(timer);
          onMissionComplete(result);
        }
        return nextState;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [simState.isPaused, simState.simulationSpeed, onMissionComplete]);

  // --- Manual Finish Mission Handler ---
  const handleManualFinish = () => {
    soundFX.playVictory();
    const result = buildFinalMissionResult(simState, simState.currentTick);
    onMissionComplete(result);
  };

  // --- Abort Mission Handler with Failure Penalties ---
  const handleAbort = () => {
    soundFX.playWarning();
    // Classify undelivered packages as failed and compute final result
    const abortedPackages = simState.packages.map(p => {
      const delivered =
        p.status === 'delivered_on_time' ||
        p.status === 'delivered_late' ||
        p.status === 'delivered' ||
        p.status === 'delayed';
      return delivered ? p : { ...p, status: 'failed' as const };
    });
    const abortedState = {
      ...simState,
      packages: abortedPackages
    };
    const result = buildFinalMissionResult(abortedState, simState.currentTick);
    result.rating = 'Failed';
    onMissionComplete(result);
  };

  // --- Dispatch / Reroute Selected Drone to Target Location ---
  const handleDispatchDrone = (targetLoc: LocationId) => {
    if (!selectedDrone) return;
    soundFX.playLaunch();

    const shortest = graph.findShortestPath(selectedDrone.currentLocation, targetLoc);
    if (!shortest || shortest.path.length < 2) {
      soundFX.playWarning();
      return;
    }

    setSimState(prev => ({
      ...prev,
      drones: prev.drones.map(d =>
        d.id === selectedDrone.id
          ? {
              ...d,
              status: 'in_transit',
              activePath: shortest.path,
              pathIndex: 0,
              routeProgress: 0,
              targetLocation: targetLoc
            }
          : d
      ),
      // Mark assigned packages as in_transit if currently loaded
      packages: prev.packages.map(p =>
        (p.droneId === selectedDrone.id || selectedDrone.assignedPackageIds.includes(p.id)) &&
        (p.status === 'loaded' || p.status === 'pending' || p.status === 'available')
          ? { ...p, status: 'in_transit' }
          : p
      )
    }));

    setDestinationTarget(null);
  };

  const toggleDroneExpand = (droneId: string) => {
    setExpandedDroneIds(prev => ({
      ...prev,
      [droneId]: !prev[droneId]
    }));
  };

  // Planned path for currently hovered/selected destination
  let highlightedPath: string[] = [];
  if (selectedDrone && selectedDrone.status === 'in_transit') {
    highlightedPath = selectedDrone.activePath;
  } else if (selectedDrone && destinationTarget) {
    const planned = graph.findShortestPath(selectedDrone.currentLocation, destinationTarget);
    if (planned) highlightedPath = planned.path;
  }

  // Time remaining
  const remainingTicks = Math.max(0, simState.mission.timeLimit - simState.currentTick);

  // Delivered packages history
  const deliveredPackages = simState.packages.filter(
    p =>
      p.status === 'delivered_on_time' ||
      p.status === 'delivered_late' ||
      p.status === 'delivered' ||
      p.status === 'delayed'
  );

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 flex flex-col gap-5 max-w-7xl mx-auto select-none">
      {/* Top HUD: Mission Telemetry, Clock, Controls */}
      <div className="sci-card p-4 flex flex-wrap items-center justify-between gap-4 border-b border-cyan-500/30">
        {/* Mission Title & Status */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-500/50 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-orbitron font-extrabold text-base text-cyan-300">
                {simState.mission.title}
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                {simState.mission.codename}
              </span>
            </div>
            <div className="text-xs text-slate-400 font-mono mt-0.5">
              Deliveries: <strong className="text-emerald-400">{deliveredPackages.length}/{simState.packages.length}</strong> Completed
            </div>
          </div>
        </div>

        {/* Game Clock & Energy HUD */}
        <div className="flex items-center gap-6 font-mono text-xs">
          <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <Clock className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <div>
              <span className="text-slate-500 text-[10px] block">MISSION CLOCK</span>
              <span className="text-cyan-300 font-bold text-sm">T+{simState.currentTick}</span>
              <span className="text-slate-500 text-[10px] ml-1">({remainingTicks} left)</span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <Zap className="w-4 h-4 text-amber-400" />
            <div>
              <span className="text-slate-500 text-[10px] block">ENERGY CONSUMED</span>
              <span className="text-amber-300 font-bold text-sm">{Math.round(simState.totalEnergyUsed)} MJ</span>
            </div>
          </div>
        </div>

        {/* Simulation Playback Controls & Finish Button */}
        <div className="flex items-center gap-2">
          {allDelivered && (
            <button
              onClick={handleManualFinish}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 font-orbitron bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/30 animate-bounce"
            >
              <Award className="w-4 h-4" /> FINISH MISSION
            </button>
          )}

          <button
            onClick={() => {
              soundFX.playClick();
              setSimState(prev => ({ ...prev, isPaused: !prev.isPaused }));
            }}
            className="btn-sci-primary px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 font-orbitron"
          >
            {simState.isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" /> RESUME
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" /> PAUSE
              </>
            )}
          </button>

          <div className="flex items-center rounded-lg bg-slate-900 border border-slate-700 overflow-hidden text-xs font-mono">
            {[1, 2, 4].map(speed => (
              <button
                key={speed}
                onClick={() => {
                  soundFX.playClick();
                  setSimState(prev => ({ ...prev, simulationSpeed: speed }));
                }}
                className={`px-2.5 py-1.5 transition ${
                  simState.simulationSpeed === speed
                    ? 'bg-cyan-500/30 text-cyan-300 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>

          <button
            onClick={handleAbort}
            className="btn-sci-secondary px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-400 hover:text-rose-200"
          >
            Abort
          </button>
        </div>
      </div>

      {/* Main Gameplay Screen Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 cols: Interactive Galaxy Canvas Map */}
        <div className="lg:col-span-7 space-y-4">
          <GalaxyMapCanvas
            locations={simState.mission.locations}
            routes={simState.routes}
            drones={simState.drones}
            currentTick={simState.currentTick}
            selectedDroneId={selectedDroneId}
            selectedLocationId={destinationTarget}
            highlightedPath={highlightedPath}
            onSelectLocation={locId => {
              if (selectedDrone && selectedDrone.currentLocation !== locId) {
                setDestinationTarget(locId);
              }
            }}
          />

          {/* Destination Dispatch Bar */}
          {destinationTarget && selectedDrone && selectedDrone.status !== 'in_transit' && (
            <div className="p-3 bg-cyan-950/80 border border-cyan-500 rounded-lg flex items-center justify-between gap-4 font-mono text-xs shadow-lg animate-pulse">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>
                  Route planned for <strong className="text-cyan-300">{selectedDrone.name}</strong>: {selectedDrone.currentLocation.toUpperCase()} ➔ <strong className="text-amber-300">{destinationTarget.toUpperCase()}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDestinationTarget(null)}
                  className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDispatchDrone(destinationTarget)}
                  className="btn-sci-primary px-4 py-1 rounded font-bold font-orbitron"
                >
                  CONFIRM FLIGHT
                </button>
              </div>
            </div>
          )}

          {/* Chinese Remainder Theorem / Gate Alignment HUD */}
          {simState.crtGateSyncSolution !== null && (
            <div className="sci-card p-3 font-mono text-xs flex items-center justify-between gap-4 bg-slate-950/80 border-purple-500/40">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-purple-400" />
                <div>
                  <span className="text-purple-300 font-bold">CRT RELATIVISTIC TIME GATE SYNCHRONIZATION:</span>
                  <p className="text-[11px] text-slate-400">
                    Gates Alpha (mod 3), Beta (mod 5), Gamma (mod 7) align simultaneously at: <strong className="text-cyan-300">T = {simState.crtGateSyncSolution}</strong> (next: T={simState.crtGateSyncSolution + 105})
                  </p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                simState.currentTick % 3 === 2 && simState.currentTick % 5 === 3 && simState.currentTick % 7 === 2
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500'
                  : 'bg-slate-900 text-slate-400 border border-slate-700'
              }`}>
                {simState.currentTick % 3 === 2 && simState.currentTick % 5 === 3 && simState.currentTick % 7 === 2
                  ? 'GATES ALIGNED'
                  : 'SYNCHRONIZING'}
              </span>
            </div>
          )}

          {/* Active Dynamic Game Events Feed */}
          {simState.events.length > 0 && (
            <div className="space-y-1.5 font-mono text-xs">
              {simState.events.slice(0, 2).map(evt => (
                <div
                  key={evt.id}
                  className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/50 flex items-center gap-2 text-amber-200"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-bold text-amber-300">[T+{evt.tick}] {evt.title}:</span>
                  <span className="text-slate-300 text-[11px]">{evt.message}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right 5 cols: UNIFIED FLEET & CARGO TELEMETRY */}
        <div className="lg:col-span-5 space-y-4">
          <div className="sci-card p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-cyan-500/30 pb-2">
              <h3 className="font-orbitron font-extrabold text-sm text-cyan-300 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" /> FLEET & CARGO TELEMETRY
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                {simState.drones.length} Drones Active
              </span>
            </div>

            {/* Drone Cards */}
            <div className="space-y-3">
              {simState.drones.map(drone => {
                const isSelected = selectedDroneId === drone.id;
                const isExpanded = expandedDroneIds[drone.id] ?? true;

                // Active carried packages (not yet delivered or failed)
                const carriedPkgs = simState.packages.filter(
                  p =>
                    (p.droneId === drone.id || drone.assignedPackageIds.includes(p.id)) &&
                    p.status !== 'delivered_on_time' &&
                    p.status !== 'delivered_late' &&
                    p.status !== 'delivered' &&
                    p.status !== 'delayed' &&
                    p.status !== 'failed'
                );

                const energyConsumed = (drone.totalEnergyUsed || 0);
                const cargoBaysUsed = carriedPkgs.length;
                const maxBays = drone.maxPackageCount;

                return (
                  <div
                    key={drone.id}
                    className={`rounded-xl border transition overflow-hidden ${
                      isSelected
                        ? 'sci-card-glow border-cyan-400 bg-slate-950/90'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Drone Card Header */}
                    <div
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedDroneId(drone.id);
                      }}
                      className="p-3.5 cursor-pointer flex flex-col gap-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full shadow-sm"
                            style={{ backgroundColor: drone.color }}
                          />
                          <div>
                            <span className="font-orbitron font-bold text-sm text-slate-100">
                              {drone.name}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400 ml-2">
                              [{drone.model}]
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[9px] px-2 py-0.5 rounded uppercase font-bold font-mono ${
                              drone.status === 'in_transit'
                                ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 animate-pulse'
                                : drone.status === 'idle'
                                ? 'bg-slate-900 text-slate-400 border border-slate-700'
                                : 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                            }`}
                          >
                            {drone.status.replace('_', ' ')}
                          </span>

                          <button
                            onClick={e => {
                              e.stopPropagation();
                              toggleDroneExpand(drone.id);
                            }}
                            className="p-1 rounded text-slate-400 hover:text-white"
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {/* 11 Drone Telemetry Attributes Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-mono bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                        <div>
                          <span className="text-slate-500 block text-[9px]">LOCATION</span>
                          <span className="text-cyan-300 font-bold">{drone.currentLocation.toUpperCase()}</span>
                          {drone.targetLocation && (
                            <span className="text-amber-400 block text-[10px]">➔ {drone.targetLocation.toUpperCase()}</span>
                          )}
                        </div>

                        <div>
                          <span className="text-slate-500 block text-[9px]">ENERGY REMAINING</span>
                          <span className="text-amber-300 font-bold">
                            {Math.round(drone.currentEnergy)} / {drone.maxEnergy} MJ
                          </span>
                          <span className="text-slate-500 block text-[9px]">
                            Consumed: {Math.round(energyConsumed)} MJ
                          </span>
                        </div>

                        <div>
                          <span className="text-slate-500 block text-[9px]">PAYLOAD & BAYS</span>
                          <span className="text-sky-300 font-bold">
                            {drone.currentCargoWeight} / {drone.capacity} kg
                          </span>
                          <span className="text-slate-500 block text-[9px]">
                            Bays: {cargoBaysUsed} / {maxBays}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Carried Packages Section (Expandable) */}
                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-1 border-t border-slate-800/80 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-slate-400 font-bold flex items-center gap-1.5">
                            <Package className="w-3.5 h-3.5 text-cyan-400" />
                            CARRIED PACKAGES ({carriedPkgs.length}):
                          </span>
                          <span className="text-[10px] text-slate-500">
                            Payload Load: {drone.currentCargoWeight} kg
                          </span>
                        </div>

                        {carriedPkgs.length === 0 ? (
                          <div className="text-[11px] font-mono text-slate-500 italic p-3 bg-slate-900/30 rounded border border-slate-800/50 text-center">
                            No cargo currently loaded in this drone's cargo bay.
                          </div>
                        ) : (
                          carriedPkgs.map((pkg, idx) => {
                            const optRouteStr = pkg.optimalRoute
                              ? pkg.optimalRoute.map(n => n.toUpperCase()).join(' ➔ ')
                              : `${pkg.source.toUpperCase()} ➔ ${pkg.destination.toUpperCase()}`;
                            const actRouteStr = pkg.actualRoute && pkg.actualRoute.length > 0
                              ? pkg.actualRoute.map(n => n.toUpperCase()).join(' ➔ ')
                              : `${drone.currentLocation.toUpperCase()}`;

                            const statusLabel =
                              pkg.status === 'in_transit'
                                ? 'IN TRANSIT'
                                : pkg.status === 'loaded'
                                ? 'LOADED'
                                : pkg.status.toUpperCase().replace('_', ' ');

                            return (
                              <div
                                key={pkg.id}
                                className="p-3 bg-slate-900/80 rounded-lg border border-cyan-500/20 text-xs font-mono space-y-2 shadow-sm"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-slate-100">
                                      Package {idx + 1}: {pkg.name}
                                    </span>
                                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                                      {pkg.category}
                                    </span>
                                  </div>

                                  <span className="text-[9px] px-2 py-0.5 rounded font-bold uppercase bg-sky-950 text-sky-300 border border-sky-800">
                                    {statusLabel}
                                  </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300 pt-1 border-t border-slate-800">
                                  <div>
                                    <span className="text-slate-500">Weight:</span> <strong className="text-cyan-300">{pkg.weight} kg</strong>
                                  </div>
                                  <div>
                                    <span className="text-slate-500">Reward:</span> <strong className="text-amber-300">{pkg.reward} pts</strong>
                                  </div>
                                  <div>
                                    <span className="text-slate-500">Source:</span> <strong className="text-slate-200">{pkg.source.toUpperCase()}</strong>
                                  </div>
                                  <div>
                                    <span className="text-slate-500">Destination:</span> <strong className="text-slate-200">{pkg.destination.toUpperCase()}</strong>
                                  </div>
                                  <div>
                                    <span className="text-slate-500">Deadline:</span> <strong className="text-rose-300">T+{pkg.deadline}</strong>
                                  </div>
                                  <div>
                                    <span className="text-slate-500">Optimal Dist:</span> <strong className="text-emerald-300">{pkg.optimalDistance || 0} AU</strong>
                                  </div>
                                </div>

                                {/* Optimal Route vs Actual Route */}
                                <div className="space-y-1 text-[10px] bg-slate-950/70 p-2 rounded border border-slate-800/80">
                                  <div>
                                    <span className="text-emerald-400 font-bold block">A. OPTIMAL ROUTE (DIJKSTRA):</span>
                                    <span className="text-slate-300 font-mono">{optRouteStr} ({pkg.optimalDistance || 0} AU)</span>
                                  </div>
                                  <div>
                                    <span className="text-cyan-400 font-bold block">B. ACTUAL ROUTE TRAVELLED:</span>
                                    <span className="text-slate-300 font-mono">{actRouteStr} ({pkg.actualDistance || 0} AU)</span>
                                  </div>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Completed Deliveries History Section */}
            {deliveredPackages.length > 0 && (
              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <h4 className="font-orbitron font-bold text-xs text-emerald-400 flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5" />
                  DELIVERY HISTORY ({deliveredPackages.length} COMPLETED)
                </h4>

                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {deliveredPackages.map(pkg => (
                    <div
                      key={pkg.id}
                      className="p-2 bg-slate-950/80 rounded border border-emerald-500/30 text-[11px] font-mono flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="font-bold text-slate-200">{pkg.name}</span>
                          <span className="text-[9px] text-slate-400">({pkg.weight} kg)</span>
                        </div>
                        <div className="text-[10px] text-slate-400 ml-5">
                          Delivered to <strong className="text-emerald-300">{pkg.destination.toUpperCase()}</strong> at T+{pkg.deliveredAtTick} • +{pkg.reward} pts
                        </div>
                      </div>

                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                          pkg.status === 'delivered_on_time' || (pkg.status === 'delivered' && (pkg.deliveredAtTick ?? 0) <= pkg.deadline)
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                            : 'bg-amber-950 text-amber-300 border border-amber-700'
                        }`}
                      >
                        {pkg.status === 'delivered_on_time' || (pkg.status === 'delivered' && (pkg.deliveredAtTick ?? 0) <= pkg.deadline)
                          ? 'ON TIME'
                          : 'LATE'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
