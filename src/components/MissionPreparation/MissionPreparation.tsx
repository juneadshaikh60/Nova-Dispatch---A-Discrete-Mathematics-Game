import React, { useState } from 'react';
import { CampaignMission, DroneVehicle, PackageItem } from '../../types/game';
import { DiscreteGraph, DiscreteLogic, DiscreteCounting } from '../../algorithms';
import { soundFX } from '../../utils/audio';
import {
  Rocket,
  Package,
  Weight,
  Clock,
  Zap,
  ShieldAlert,
  CheckCircle,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface MissionPreparationProps {
  mission: CampaignMission;
  onLaunchMission: (drones: DroneVehicle[], packages: PackageItem[]) => void;
  onBackToMissions: () => void;
}

export const MissionPreparation: React.FC<MissionPreparationProps> = ({
  mission,
  onLaunchMission,
  onBackToMissions
}) => {
  // Local state for mutable drones and packages during preparation
  const [drones, setDrones] = useState<DroneVehicle[]>(() =>
    JSON.parse(JSON.stringify(mission.availableDrones))
  );
  const [packages, setPackages] = useState<PackageItem[]>(() =>
    JSON.parse(JSON.stringify(mission.packages))
  );
  const [selectedDroneId, setSelectedDroneId] = useState<string>(
    mission.availableDrones[0]?.id || ''
  );
  const [constraintError, setConstraintError] = useState<string | null>(null);

  const activeDrone = drones.find(d => d.id === selectedDroneId) || drones[0];

  // Build graph for shortest route estimation
  const graph = new DiscreteGraph();
  mission.locations.forEach(l => graph.addNode(l.id, l.name));
  mission.routes.forEach(r => graph.addEdge(r.id, r.source, r.target, r.distance, r.directed));

  // --- Assign Package to Drone with Strict Mathematical & Logical Validation ---
  const handleAssignPackage = (pkg: PackageItem) => {
    soundFX.playClick();
    setConstraintError(null);

    if (!activeDrone) {
      setConstraintError('No active drone selected.');
      soundFX.playWarning();
      return;
    }

    // 1. Capacity check: sum of weights
    const newWeight = activeDrone.currentCargoWeight + pkg.weight;
    if (newWeight > activeDrone.capacity) {
      setConstraintError(
        `CAPACITY CONSTRAINT VIOLATION: Adding ${pkg.name} (${pkg.weight}kg) exceeds ${activeDrone.name}'s max capacity (${activeDrone.capacity}kg). Current: ${activeDrone.currentCargoWeight}kg.`
      );
      soundFX.playWarning();
      return;
    }

    // 2. Max package count check
    if (activeDrone.assignedPackageIds.length >= activeDrone.maxPackageCount) {
      setConstraintError(
        `SLOT CONSTRAINT VIOLATION: ${activeDrone.name} has only ${activeDrone.maxPackageCount} cargo bays (all currently occupied).`
      );
      soundFX.playWarning();
      return;
    }

    // 3. Drone Allowed Categories check
    if (!activeDrone.allowedCategories.includes(pkg.category)) {
      setConstraintError(
        `DRONE COMPATIBILITY FAILURE: ${activeDrone.name} is not certified to transport ${pkg.category} cargo. Certified for: [${activeDrone.allowedCategories.join(', ')}].`
      );
      soundFX.playWarning();
      return;
    }

    // 4. Propositional Logic Incompatibility with currently loaded packages
    const currentlyLoaded = packages.filter(p => activeDrone.assignedPackageIds.includes(p.id));
    for (const loaded of currentlyLoaded) {
      // Rule 1: Radioactive vs Medical / Fragile
      if (
        (pkg.category === 'Radioactive' && (loaded.category === 'Medical' || loaded.category === 'Fragile')) ||
        (loaded.category === 'Radioactive' && (pkg.category === 'Medical' || pkg.category === 'Fragile'))
      ) {
        setConstraintError(
          `LOGICAL INCOMPATIBILITY PROHIBITION: Proposition (Radioactive ∧ (Medical ∨ Fragile)) evaluates to TRUE. Ionizing radiation causes catastrophic biological denaturing and sensor degradation!`
        );
        soundFX.playWarning();
        return;
      }

      // Rule 2: Frozen vs Electronic
      if (
        (pkg.category === 'Frozen' && loaded.category === 'Electronic') ||
        (loaded.category === 'Frozen' && pkg.category === 'Electronic')
      ) {
        setConstraintError(
          `LOGICAL INCOMPATIBILITY PROHIBITION: Proposition (Cryo-Frozen ∧ Quantum-Electronic) evaluates to TRUE. Sub-zero condensation short-circuits cryogenic quantum substrates!`
        );
        soundFX.playWarning();
        return;
      }
    }

    // Validation passed! Update drone and package
    setDrones(prevDrones =>
      prevDrones.map(d =>
        d.id === activeDrone.id
          ? {
              ...d,
              assignedPackageIds: [...d.assignedPackageIds, pkg.id],
              currentCargoWeight: d.currentCargoWeight + pkg.weight
            }
          : d
      )
    );

    setPackages(prevPkgs =>
      prevPkgs.map(p =>
        p.id === pkg.id
          ? { ...p, droneId: activeDrone.id, status: 'loaded' }
          : p
      )
    );
  };

  // --- Remove Package from Drone ---
  const handleRemovePackage = (pkgId: string) => {
    soundFX.playClick();
    setConstraintError(null);

    const pkg = packages.find(p => p.id === pkgId);
    if (!pkg) return;

    setDrones(prevDrones =>
      prevDrones.map(d =>
        d.id === pkg.droneId
          ? {
              ...d,
              assignedPackageIds: d.assignedPackageIds.filter(id => id !== pkgId),
              currentCargoWeight: Math.max(0, d.currentCargoWeight - pkg.weight)
            }
          : d
      )
    );

    setPackages(prevPkgs =>
      prevPkgs.map(p =>
        p.id === pkgId ? { ...p, droneId: undefined, status: 'pending' } : p
      )
    );
  };

  // --- Auto-Solver via Bipartite Maximum Matching (Kuhn's Augmenting Path) ---
  const handleAutoMatch = () => {
    soundFX.playClick();
    setConstraintError(null);

    const droneIds = drones.map(d => d.id);
    const pkgIds = packages.map(p => p.id);

    const compatibility = (dId: string, pId: string) => {
      const drone = drones.find(d => d.id === dId)!;
      const pkg = packages.find(p => p.id === pId)!;
      return drone.allowedCategories.includes(pkg.category) && pkg.weight <= drone.capacity;
    };

    const matchResult = graph.findMaximumBipartiteMatching(droneIds, pkgIds, compatibility);

    if (matchResult.matching.length === 0) {
      setConstraintError('No valid bipartite matching configurations found for current packages.');
      return;
    }

    // Apply matched pairs
    const newDrones = JSON.parse(JSON.stringify(mission.availableDrones)) as DroneVehicle[];
    const newPkgs = JSON.parse(JSON.stringify(mission.packages)) as PackageItem[];

    matchResult.matching.forEach(({ left: dId, right: pId }) => {
      const drone = newDrones.find(d => d.id === dId);
      const pkg = newPkgs.find(p => p.id === pId);
      if (drone && pkg) {
        drone.assignedPackageIds.push(pkg.id);
        drone.currentCargoWeight += pkg.weight;
        pkg.droneId = drone.id;
        pkg.status = 'loaded';
      }
    });

    setDrones(newDrones);
    setPackages(newPkgs);
    soundFX.playVictory();
  };

  // Reset all assignments
  const handleReset = () => {
    soundFX.playClick();
    setConstraintError(null);
    setDrones(JSON.parse(JSON.stringify(mission.availableDrones)));
    setPackages(JSON.parse(JSON.stringify(mission.packages)));
  };

  // Calculate Combinatorics Statistics
  const totalPackages = packages.length;
  const assignedCount = packages.filter(p => p.status === 'loaded').length;
  const totalWeightAssigned = activeDrone ? activeDrone.currentCargoWeight : 0;
  const combValue = DiscreteCounting.combinations(totalPackages, Math.min(assignedCount, totalPackages));
  const permValue = DiscreteCounting.permutations(assignedCount, assignedCount);

  // Pre-calculate shortest path for active drone's loaded packages
  const activeLoadedPkgs = packages.filter(p => activeDrone && activeDrone.assignedPackageIds.includes(p.id));
  let estimatedPath: string[] = [activeDrone ? activeDrone.currentLocation : 'terra'];
  let totalEstimatedDistance = 0;

  activeLoadedPkgs.forEach(pkg => {
    const currentEndpoint = estimatedPath[estimatedPath.length - 1];
    const pathSegment = graph.findShortestPath(currentEndpoint, pkg.destination);
    if (pathSegment) {
      totalEstimatedDistance += pathSegment.distance;
      estimatedPath = [...estimatedPath, ...pathSegment.path.slice(1)];
    }
  });

  const canLaunch = packages.some(p => p.status === 'loaded');

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
        <div>
          <span className="text-xs font-mono uppercase text-cyan-400 tracking-wider">
            MISSION #{mission.id} PREPARATION MATRIX
          </span>
          <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-indigo-400">
            {mission.title}: {mission.codename}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">{mission.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAutoMatch}
            className="btn-sci-secondary px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5"
            title="Automatically run Kuhn's bipartite maximum matching algorithm"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            Bipartite Auto-Match
          </button>
          <button
            onClick={handleReset}
            className="btn-sci-secondary px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={() => onLaunchMission(drones, packages)}
            disabled={!canLaunch}
            className={`px-5 py-2 rounded-lg text-xs font-bold font-orbitron flex items-center gap-2 ${
              canLaunch
                ? 'btn-sci-primary'
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            LAUNCH DRONES
          </button>
        </div>
      </div>

      {/* Constraint Violation Error Alert Banner */}
      {constraintError && (
        <div className="p-4 rounded-lg bg-rose-950/80 border border-rose-500 flex items-start gap-3 shadow-lg shadow-rose-950/40 animate-pulse">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs font-mono">
            <span className="font-bold text-rose-300">MATHEMATICAL CONSTRAINT VIOLATION:</span>
            <p className="text-rose-100 mt-0.5">{constraintError}</p>
          </div>
        </div>
      )}

      {/* Main Preparation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Drone Fleet Selection & Status */}
        <div className="space-y-4">
          <h3 className="font-orbitron font-bold text-sm text-cyan-300 flex items-center gap-2">
            <Rocket className="w-4 h-4" /> ACTIVE FLEET DRONES ({drones.length})
          </h3>

          <div className="space-y-3">
            {drones.map(drone => {
              const isSelected = selectedDroneId === drone.id;
              const loadedPkgs = packages.filter(p => drone.assignedPackageIds.includes(p.id));

              return (
                <div
                  key={drone.id}
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedDroneId(drone.id);
                  }}
                  className={`p-4 rounded-xl cursor-pointer transition border ${
                    isSelected
                      ? 'sci-card-glow border-cyan-400'
                      : 'sci-card border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: drone.color }} />
                      <span className="font-orbitron font-bold text-sm text-slate-100">{drone.name}</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                      {drone.model}
                    </span>
                  </div>

                  {/* Drone Specs Bars */}
                  <div className="space-y-2 text-xs font-mono mt-3">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-400">Payload Capacity:</span>
                        <span className="text-amber-300 font-bold">
                          {drone.currentCargoWeight} / {drone.capacity} kg
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            drone.currentCargoWeight > drone.capacity * 0.9 ? 'bg-rose-500' : 'bg-cyan-400'
                          }`}
                          style={{ width: `${Math.min(100, (drone.currentCargoWeight / drone.capacity) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-between text-[11px] text-slate-300 pt-1">
                      <span>Cargo Bays: <strong className="text-cyan-400">{loadedPkgs.length}/{drone.maxPackageCount}</strong></span>
                      <span>Speed: <strong className="text-emerald-400">{drone.speed}x</strong></span>
                      <span>Energy: <strong className="text-amber-400">{drone.currentEnergy} MJ</strong></span>
                    </div>

                    <div className="pt-2 border-t border-slate-800">
                      <span className="text-[10px] text-slate-400 block mb-1">CERTIFIED CATEGORIES:</span>
                      <div className="flex flex-wrap gap-1">
                        {drone.allowedCategories.map(cat => (
                          <span key={cat} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Loaded Packages in this Drone */}
                    {loadedPkgs.length > 0 && (
                      <div className="pt-2 border-t border-slate-800 space-y-1">
                        <span className="text-[10px] text-cyan-400 font-bold block">CARRIED PAYLOADS:</span>
                        {loadedPkgs.map(p => (
                          <div key={p.id} className="flex justify-between items-center bg-slate-950/80 px-2 py-1 rounded text-[11px]">
                            <span className="truncate max-w-[140px] text-slate-200">{p.name}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemovePackage(p.id);
                              }}
                              className="text-rose-400 hover:text-rose-200 text-[10px] font-bold"
                            >
                              ✕ Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Combinatorics Analysis Panel */}
          <div className="sci-card p-4 space-y-2 font-mono text-xs">
            <h4 className="font-orbitron font-bold text-xs text-purple-300 border-b border-slate-800 pb-1">
              COMBINATORIAL FORMULAS
            </h4>
            <div className="text-[11px] text-slate-300 space-y-1">
              <div>Selection Combinations C({totalPackages}, {assignedCount}): <strong className="text-cyan-400">{combValue}</strong> ways</div>
              <div>Route Permutations P({assignedCount}, {assignedCount}): <strong className="text-amber-400">{permValue}</strong> orderings</div>
              <div className="text-[10px] text-slate-400 pt-1">
                Balls into Bins analysis: {assignedCount} distinct packages across {drones.length} drone bins = {Math.pow(drones.length, assignedCount)} potential assignments.
              </div>
            </div>
          </div>
        </div>

        {/* Center & Right Columns: Available Packages and Routing (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-orbitron font-bold text-sm text-cyan-300 flex items-center gap-2">
              <Package className="w-4 h-4" /> AVAILABLE CARGO PACKAGES ({packages.length})
            </h3>
            <span className="text-xs text-slate-400 font-mono">
              Click package to assign to <strong className="text-cyan-300">{activeDrone?.name}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {packages.map(pkg => {
              const isAssigned = pkg.status === 'loaded';
              const assignedDrone = drones.find(d => d.id === pkg.droneId);

              return (
                <div
                  key={pkg.id}
                  onClick={() => !isAssigned && handleAssignPackage(pkg)}
                  className={`p-3.5 rounded-xl border transition ${
                    isAssigned
                      ? 'bg-slate-900/40 border-cyan-500/40 opacity-90'
                      : 'sci-card border-slate-800 hover:border-cyan-500/50 cursor-pointer hover:shadow-md hover:shadow-cyan-500/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-bold text-xs text-slate-100">{pkg.name}</h4>
                      <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1 mt-0.5">
                        <span>{pkg.source.toUpperCase()}</span>
                        <ArrowRight className="w-3 h-3 text-cyan-400" />
                        <span className="text-cyan-300 font-bold">{pkg.destination.toUpperCase()}</span>
                      </div>
                    </div>

                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold ${
                      pkg.category === 'Medical' ? 'bg-sky-950 text-sky-400 border border-sky-800' :
                      pkg.category === 'Radioactive' ? 'bg-rose-950 text-rose-400 border border-rose-800' :
                      pkg.category === 'Frozen' ? 'bg-teal-950 text-teal-400 border border-teal-800' :
                      pkg.category === 'Electronic' ? 'bg-purple-950 text-purple-400 border border-purple-800' :
                      pkg.category === 'Fragile' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                      'bg-slate-900 text-slate-300 border border-slate-700'
                    }`}>
                      {pkg.category}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 py-2 text-[10px] font-mono text-slate-300 border-t border-slate-800">
                    <div>Weight: <strong className="text-amber-300">{pkg.weight} kg</strong></div>
                    <div>Deadline: <strong className="text-cyan-300">T+{pkg.deadline}</strong></div>
                    <div>Reward: <strong className="text-emerald-400">+{pkg.reward}</strong></div>
                  </div>

                  {pkg.incompatibleWith.length > 0 && (
                    <div className="text-[10px] font-mono text-rose-300/90 pt-1">
                      ⚠️ Incompatible with: {pkg.incompatibleWith.join(', ')}
                    </div>
                  )}

                  {isAssigned && assignedDrone && (
                    <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                      <span className="text-cyan-300 font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> Loaded on {assignedDrone.name}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemovePackage(pkg.id);
                        }}
                        className="text-rose-400 hover:text-rose-200 text-[11px] font-bold"
                      >
                        Unload
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Route Preview Panel */}
          {activeLoadedPkgs.length > 0 && (
            <div className="sci-card p-4 space-y-2 font-mono text-xs">
              <h4 className="font-orbitron font-bold text-xs text-cyan-300 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                ESTIMATED ROUTE TRAVERSAL (DIJKSTRA SHORTEST PATH)
              </h4>
              <div className="flex flex-wrap items-center gap-2 text-slate-200 text-xs py-1">
                {estimatedPath.map((node, i) => (
                  <React.Fragment key={i}>
                    <span className="px-2 py-1 rounded bg-slate-900 border border-cyan-500/30 text-cyan-300 font-bold">
                      {node.toUpperCase()}
                    </span>
                    {i < estimatedPath.length - 1 && <span className="text-slate-500">➔</span>}
                  </React.Fragment>
                ))}
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                <span>Total Estimated Distance: <strong className="text-amber-400">{totalEstimatedDistance} AU</strong></span>
                <span>Waypoints: <strong className="text-cyan-400">{estimatedPath.length}</strong></span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

