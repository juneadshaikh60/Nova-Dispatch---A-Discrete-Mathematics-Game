import React, { useState } from 'react';
import { LocationNode, RouteEdge, DroneVehicle } from '../../types/game';
import { GALAXY_LOCATIONS } from '../../data/locations';
import { GALAXY_ROUTES } from '../../data/routes';
import { GalaxyMapCanvas } from './GalaxyMapCanvas';
import { GraphInspectorModal } from './GraphInspectorModal';
import { soundFX } from '../../utils/audio';
import { Network, Compass, Zap, Shield, Play } from 'lucide-react';

interface GalaxyMapScreenProps {
  onStartMission?: (missionId: number) => void;
  drones?: DroneVehicle[];
}

export const GalaxyMapScreen: React.FC<GalaxyMapScreenProps> = ({
  onStartMission,
  drones = []
}) => {
  const [selectedLocId, setSelectedLocId] = useState<string | null>('terra');
  const [selectedRoute, setSelectedRoute] = useState<RouteEdge | null>(null);
  const [showInspector, setShowInspector] = useState(false);

  const selectedLoc = GALAXY_LOCATIONS.find(l => l.id === selectedLocId);

  const handleSelectLoc = (locId: string) => {
    soundFX.playClick();
    setSelectedLocId(locId);
    setSelectedRoute(null);
  };

  const handleSelectRoute = (route: RouteEdge) => {
    soundFX.playClick();
    setSelectedRoute(route);
  };

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-cyan-400" />
            <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-indigo-400">
              GALAXY TRANSPORTATION NETWORK
            </h1>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Real discrete graph structure G = (V, E) of planetary vertices and relativistic transit edges.
          </p>
        </div>

        <button
          onClick={() => {
            soundFX.playClick();
            setShowInspector(true);
          }}
          className="btn-sci-primary px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-bold"
        >
          <Network className="w-4 h-4" />
          Inspect Graph Matrices & Theorems
        </button>
      </div>

      {/* Main Grid: Interactive Map + Station/Route Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Interactive Canvas Map (3 cols on lg) */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <GalaxyMapCanvas
            locations={GALAXY_LOCATIONS}
            routes={GALAXY_ROUTES}
            drones={drones}
            selectedLocationId={selectedLocId}
            onSelectLocation={handleSelectLoc}
            onSelectRoute={handleSelectRoute}
          />
          <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 font-mono px-2">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Planetary Hub</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-sky-400" /> 2-Way Corridor</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-cyan-400 border-t border-dashed" /> 1-Way Hyperlane</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-rose-500" /> Periodic Time Gate</span>
            </div>
            <span>Click any Station or Hyperlane to inspect properties</span>
          </div>
        </div>

        {/* Sidebar Inspector Panel (1 col) */}
        <div className="sci-card p-5 flex flex-col gap-4">
          <h3 className="font-orbitron font-bold text-sm text-cyan-300 border-b border-slate-800 pb-2">
            TELEMETRY INSPECTOR
          </h3>

          {selectedRoute ? (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-900/80 rounded-lg border border-sky-500/30">
                <div className="text-sky-300 font-bold text-sm mb-1">
                  {selectedRoute.source.toUpperCase()} ➔ {selectedRoute.target.toUpperCase()}
                </div>
                <div className="text-[11px] text-slate-400">{selectedRoute.directed ? 'One-Way Hyperlane' : 'Bidirectional Transit Corridor'}</div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between p-2 bg-slate-950/60 rounded">
                  <span className="text-slate-400">Distance:</span>
                  <span className="text-cyan-400 font-bold">{selectedRoute.distance} AU</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-950/60 rounded">
                  <span className="text-slate-400">Energy Required:</span>
                  <span className="text-amber-400 font-bold">{selectedRoute.energyCost} MJ</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-950/60 rounded">
                  <span className="text-slate-400">Route Capacity:</span>
                  <span className="text-slate-200 font-bold">{selectedRoute.capacity} Drones</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-950/60 rounded">
                  <span className="text-slate-400">Status:</span>
                  <span className={`font-bold ${selectedRoute.status === 'active' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {selectedRoute.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {selectedRoute.gateSchedule && (
                <div className="p-3 bg-rose-950/30 border border-rose-500/40 rounded-lg space-y-1">
                  <div className="text-rose-400 font-bold text-xs flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" /> Periodic Time Gate
                  </div>
                  <div className="text-slate-300 text-xs">{selectedRoute.gateSchedule.description}</div>
                  <div className="text-[10px] text-slate-400">
                    Modulus: {selectedRoute.gateSchedule.modulus} | Remainder: {selectedRoute.gateSchedule.remainder}
                  </div>
                </div>
              )}
            </div>
          ) : selectedLoc ? (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-900/80 rounded-lg border border-cyan-500/30">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedLoc.color }} />
                  <span className="text-cyan-300 font-bold text-base font-orbitron">{selectedLoc.name}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{selectedLoc.code} • {selectedLoc.type.toUpperCase()}</div>
              </div>

              <p className="text-slate-300 text-xs font-sans leading-relaxed">
                {selectedLoc.description}
              </p>

              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between p-2 bg-slate-950/60 rounded">
                  <span className="text-slate-400">Docking Capacity:</span>
                  <span className="text-cyan-400 font-bold">{selectedLoc.dockingCapacity} Ships</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-950/60 rounded">
                  <span className="text-slate-400">Graph Vertex ID:</span>
                  <span className="text-indigo-400 font-bold">{selectedLoc.id}</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-950/60 rounded">
                  <span className="text-slate-400">Coordinates:</span>
                  <span className="text-slate-300">({selectedLoc.x}, {selectedLoc.y})</span>
                </div>
              </div>

              {/* Connected routes from this station */}
              <div className="pt-2">
                <div className="text-slate-400 text-[11px] mb-1.5 font-bold">OUTGOING HYPERLANES:</div>
                <div className="space-y-1">
                  {GALAXY_ROUTES.filter(r => r.source === selectedLoc.id || (!r.directed && r.target === selectedLoc.id)).map(r => {
                    const targetName = r.source === selectedLoc.id ? r.target : r.source;
                    return (
                      <div 
                        key={r.id} 
                        onClick={() => handleSelectRoute(r)}
                        className="p-1.5 bg-slate-900/60 hover:bg-slate-800 rounded flex justify-between items-center cursor-pointer text-[11px]"
                      >
                        <span className="text-slate-300">➔ {targetName.toUpperCase()}</span>
                        <span className="text-amber-400 font-bold">{r.distance} AU</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-xs italic">Select any planetary station on the map to inspect its graph properties.</p>
          )}

          {onStartMission && (
            <button
              onClick={() => onStartMission(1)}
              className="mt-auto btn-sci-primary w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-xs font-bold font-orbitron"
            >
              <Play className="w-4 h-4 fill-current" />
              LAUNCH CAMPAIGN
            </button>
          )}
        </div>
      </div>

      {/* Inspector Modal */}
      {showInspector && (
        <GraphInspectorModal
          locations={GALAXY_LOCATIONS}
          routes={GALAXY_ROUTES}
          onClose={() => setShowInspector(false)}
        />
      )}
    </div>
  );
};

