import React, { useState } from 'react';
import { LocationNode, RouteEdge, DroneVehicle } from '../../types/game';
import { Lock, Unlock, ArrowRight, Zap, Shield, Rocket } from 'lucide-react';

interface GalaxyMapCanvasProps {
  locations: LocationNode[];
  routes: RouteEdge[];
  drones?: DroneVehicle[];
  currentTick?: number;
  selectedLocationId?: string | null;
  selectedDroneId?: string | null;
  onSelectLocation?: (locationId: string) => void;
  onSelectRoute?: (route: RouteEdge) => void;
  highlightedPath?: string[]; // array of node ids
  interactive?: boolean;
}

export const GalaxyMapCanvas: React.FC<GalaxyMapCanvasProps> = ({
  locations,
  routes,
  drones = [],
  currentTick = 0,
  selectedLocationId,
  selectedDroneId,
  onSelectLocation,
  onSelectRoute,
  highlightedPath = [],
  interactive = true
}) => {
  const [hoveredNode, setHoveredNode] = useState<LocationNode | null>(null);
  const [hoveredRoute, setHoveredRoute] = useState<RouteEdge | null>(null);

  // Quick lookup map for node coordinates
  const nodeMap = new Map<string, LocationNode>();
  locations.forEach(l => nodeMap.set(l.id, l));

  // Compute drone coordinates
  const dronePositions = drones.map(drone => {
    let x = 100;
    let y = 100;

    if (drone.status === 'in_transit' && drone.activePath.length > 1) {
      const u = nodeMap.get(drone.activePath[drone.pathIndex]);
      const v = nodeMap.get(drone.activePath[drone.pathIndex + 1]);
      if (u && v) {
        const p = drone.routeProgress || 0;
        x = u.x + (v.x - u.x) * p;
        y = u.y + (v.y - u.y) * p;
      }
    } else {
      const loc = nodeMap.get(drone.currentLocation);
      if (loc) {
        // Offset slightly if multiple drones at same station
        const indexAtStation = drones.filter(d => d.currentLocation === drone.currentLocation).indexOf(drone);
        x = loc.x + (indexAtStation - 1) * 16;
        y = loc.y - 28;
      }
    }

    return { drone, x, y };
  });

  return (
    <div className="relative w-full aspect-[16/9] max-h-[640px] bg-gray-950/90 rounded-xl border border-cyan-500/30 overflow-hidden shadow-2xl shadow-cyan-950/20 select-none">
      {/* Background Starfield and Coordinate Grid */}
      <div className="absolute inset-0 starfield-bg opacity-40 pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #00f3ff 1px, transparent 1px), linear-gradient(to bottom, #00f3ff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* SVG Canvas for Map Graph */}
      <svg
        viewBox="0 0 1000 600"
        className="w-full h-full relative z-10"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Directed Edge Arrow Marker */}
          <marker
            id="arrowhead-active"
            markerWidth="10"
            markerHeight="7"
            refX="28"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#00f3ff" />
          </marker>

          <marker
            id="arrowhead-closed"
            markerWidth="10"
            markerHeight="7"
            refX="28"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" opacity="0.6" />
          </marker>

          <marker
            id="arrowhead-highlight"
            markerWidth="10"
            markerHeight="7"
            refX="28"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#fbbf24" />
          </marker>

          {/* Radial glow filter */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Render Routes (Graph Edges) */}
        {routes.map(route => {
          const u = nodeMap.get(route.source);
          const v = nodeMap.get(route.target);
          if (!u || !v) return null;

          const isHighlighted = highlightedPath.length > 1 &&
            highlightedPath.some((nodeId, idx) => {
              if (idx === highlightedPath.length - 1) return false;
              const nextNode = highlightedPath[idx + 1];
              return (
                (route.source === nodeId && route.target === nextNode) ||
                (!route.directed && route.source === nextNode && route.target === nodeId)
              );
            });

          const isGate = !!route.gateSchedule;
          const isOpen = route.status === 'active';
          const midX = (u.x + v.x) / 2;
          const midY = (u.y + v.y) / 2;

          let strokeColor = isOpen ? '#38bdf8' : '#ef4444';
          if (isHighlighted) strokeColor = '#fbbf24'; // Amber
          if (isGate && !isOpen) strokeColor = '#f43f5e';

          return (
            <g
              key={route.id}
              className="cursor-pointer transition-opacity duration-300"
              onClick={() => onSelectRoute && onSelectRoute(route)}
              onMouseEnter={() => setHoveredRoute(route)}
              onMouseLeave={() => setHoveredRoute(null)}
            >
              {/* Outer Glow Line */}
              <line
                x1={u.x}
                y1={u.y}
                x2={v.x}
                y2={v.y}
                stroke={strokeColor}
                strokeWidth={isHighlighted ? 6 : (route.directed ? 3 : 2)}
                strokeOpacity={isHighlighted ? 0.7 : 0.4}
                filter="url(#glow)"
              />

              {/* Core Route Line */}
              <line
                x1={u.x}
                y1={u.y}
                x2={v.x}
                y2={v.y}
                stroke={strokeColor}
                strokeWidth={isHighlighted ? 3 : 2}
                strokeDasharray={isGate ? (isOpen ? '6 4' : '3 3') : undefined}
                markerEnd={
                  route.directed
                    ? isHighlighted
                      ? 'url(#arrowhead-highlight)'
                      : isOpen
                      ? 'url(#arrowhead-active)'
                      : 'url(#arrowhead-closed)'
                    : undefined
                }
              />

              {/* Edge Weight / Travel Cost Pill & Gate Status Indicator */}
              <g transform={`translate(${midX}, ${midY})`}>
                <rect
                  x="-20"
                  y="-10"
                  width="40"
                  height="20"
                  rx="4"
                  fill="#030712"
                  stroke={strokeColor}
                  strokeWidth="1"
                  opacity="0.9"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill={strokeColor}
                  fontSize="10"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {isGate ? (isOpen ? '🔓 OPEN' : '🔒 GATE') : `${route.distance}AU`}
                </text>
              </g>
            </g>
          );
        })}

        {/* 2. Render Planetary Nodes (Graph Vertices) */}
        {locations.map(loc => {
          const isSelected = selectedLocationId === loc.id;
          const isHovered = hoveredNode?.id === loc.id;
          const isPathNode = highlightedPath.includes(loc.id);

          return (
            <g
              key={loc.id}
              transform={`translate(${loc.x}, ${loc.y})`}
              className="cursor-pointer group"
              onClick={() => interactive && onSelectLocation && onSelectLocation(loc.id)}
              onMouseEnter={() => setHoveredNode(loc)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Outer Orbit Pulse Ring */}
              <circle
                r={isSelected ? 32 : (isHovered ? 26 : 20)}
                fill="none"
                stroke={loc.color}
                strokeWidth="1.5"
                strokeDasharray="4 3"
                opacity={isSelected ? 0.9 : 0.4}
                className={isSelected ? 'animate-spin' : undefined}
                style={{ animationDuration: '10s' }}
              />

              {/* Glow Halo */}
              <circle
                r={isSelected ? 22 : 16}
                fill={loc.color}
                opacity={isSelected ? 0.35 : 0.15}
                filter="url(#glow)"
              />

              {/* Planet Body */}
              <circle
                r={isSelected ? 14 : 11}
                fill="#030712"
                stroke={isSelected ? '#ffffff' : loc.color}
                strokeWidth={isSelected ? 3 : 2}
              />

              {/* Inner Core */}
              <circle
                r="4"
                fill={loc.color}
              />

              {/* Station Label */}
              <text
                x="0"
                y="26"
                textAnchor="middle"
                fill={isSelected ? '#00f3ff' : '#f1f5f9'}
                fontSize="12"
                fontWeight="bold"
                letterSpacing="0.05em"
                fontFamily="sans-serif"
                className="drop-shadow-md"
              >
                {loc.name}
              </text>

              {/* Station Code */}
              <text
                x="0"
                y="38"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="9"
                fontFamily="monospace"
              >
                {loc.code}
              </text>
            </g>
          );
        })}

        {/* 3. Render Delivery Drones */}
        {dronePositions.map(({ drone, x, y }) => {
          const isSelected = selectedDroneId === drone.id;

          return (
            <g
              key={drone.id}
              transform={`translate(${x}, ${y})`}
              className="pointer-events-none transition-transform duration-100"
            >
              {/* Drone Radar Ping */}
              {drone.status === 'in_transit' && (
                <circle
                  r="16"
                  fill="none"
                  stroke={drone.color}
                  strokeWidth="1"
                  opacity="0.6"
                  className="animate-ping"
                />
              )}

              {/* Drone Body Hexagon */}
              <polygon
                points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5"
                fill="#0f172a"
                stroke={isSelected ? '#ffffff' : drone.color}
                strokeWidth={isSelected ? 2.5 : 1.5}
                filter="url(#glow)"
              />

              {/* Drone Mini Tag */}
              <text
                x="0"
                y="-13"
                textAnchor="middle"
                fill={drone.color}
                fontSize="9"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {drone.name.split('-')[0]}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating Info Pill on Hover */}
      {hoveredNode && (
        <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md border border-cyan-500/40 rounded-lg p-3 max-w-xs shadow-xl z-20 pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: hoveredNode.color }} />
            <h4 className="font-orbitron font-bold text-sm text-cyan-300">{hoveredNode.name}</h4>
            <span className="text-[10px] font-mono px-1 rounded bg-slate-800 text-slate-300">{hoveredNode.code}</span>
          </div>
          <p className="text-xs text-slate-300 mt-1">{hoveredNode.description}</p>
          <div className="text-[11px] font-mono text-cyan-400 mt-2 flex items-center justify-between border-t border-slate-800 pt-1">
            <span>DOCK CAPACITY: {hoveredNode.dockingCapacity}</span>
            <span>TYPE: {hoveredNode.type.toUpperCase()}</span>
          </div>
        </div>
      )}

      {hoveredRoute && (
        <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-md border border-sky-500/40 rounded-lg p-3 max-w-xs shadow-xl z-20 pointer-events-none">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <h4 className="font-orbitron font-bold text-sm text-sky-300">
              {hoveredRoute.source.toUpperCase()} ➔ {hoveredRoute.target.toUpperCase()}
            </h4>
          </div>
          <div className="text-xs text-slate-300 mt-1 space-y-0.5 font-mono">
            <div>Distance: <span className="text-cyan-300">{hoveredRoute.distance} AU</span></div>
            <div>Energy Cost: <span className="text-amber-300">{hoveredRoute.energyCost} MJ</span></div>
            <div>Direction: <span className="text-slate-200">{hoveredRoute.directed ? 'One-Way Hyperlane' : 'Bidirectional Corridor'}</span></div>
            {hoveredRoute.gateSchedule && (
              <div className="text-rose-300 font-semibold pt-1 border-t border-slate-800 mt-1">
                {hoveredRoute.gateSchedule.description}
                <div className="text-[10px] text-slate-400">Current status: {hoveredRoute.status.toUpperCase()}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

