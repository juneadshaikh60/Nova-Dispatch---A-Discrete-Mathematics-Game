import React from 'react';
import {
  HelpCircle,
  Compass,
  Rocket,
  Package,
  Shield,
  Zap,
  Clock,
  Award,
  ArrowRight
} from 'lucide-react';

export const HowToPlay: React.FC<{ onStartGame: () => void }> = ({ onStartGame }) => {
  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 max-w-5xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-sky-400" />
          <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-200 to-indigo-400">
            FLEET COMMANDER INSTRUCTION MANUAL
          </h1>
        </div>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Tactical handbook for logistics planning, drone fleet management, and discrete mathematics optimization.
        </p>
      </div>

      {/* Guide Content Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Step 1: Mission Preparation */}
        <div className="sci-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-orbitron font-bold text-sm">
            <Package className="w-4 h-4" /> 1. CARGO MANIFEST & LOGIC CONSTRAINTS
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            Before launching each mission, review available packages at orbital hubs. Each package has a weight, category, deadline, and reward.
          </p>
          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 space-y-1">
            <div className="text-rose-300 font-bold">⚠️ CRITICAL LOGICAL INCOMPATIBILITIES:</div>
            <div>• Radioactive ∧ (Medical ∨ Fragile) → FORBIDDEN</div>
            <div>• Cryo-Frozen ∧ Quantum-Electronic → FORBIDDEN</div>
            <div>• Total Payload Weight ≤ Drone Cargo Capacity</div>
          </div>
        </div>

        {/* Step 2: Drone Fleet Capabilities */}
        <div className="sci-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-purple-400 font-orbitron font-bold text-sm">
            <Rocket className="w-4 h-4" /> 2. FLEET DRONE VEHICLES
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            Deploy specialized drones matched to delivery demands:
          </p>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="p-2 bg-slate-950/80 rounded border border-slate-800">
              <strong className="text-cyan-300">Aegis-1:</strong> Heavy Bulk Freighter (80kg payload, 4 package slots, high energy reserve).
            </div>
            <div className="p-2 bg-slate-950/80 rounded border border-slate-800">
              <strong className="text-purple-300">Vanguard-X:</strong> Rapid Hyper-Interceptor (1.8x speed, fast response for tight deadlines).
            </div>
            <div className="p-2 bg-slate-950/80 rounded border border-slate-800">
              <strong className="text-emerald-300">Zephyr-III:</strong> Shielded Courier (Heavy radiation plating, certified for Thorium & Cryogenics).
            </div>
          </div>
        </div>

        {/* Step 3: Galaxy Map & Dijkstra Routing */}
        <div className="sci-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-orbitron font-bold text-sm">
            <Compass className="w-4 h-4" /> 3. GRAPH NAVIGATION & TIME GATES
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            The galaxy map is modeled as a mathematical graph G = (V, E). Click a station to command your drone to fly along Dijkstra shortest paths.
          </p>
          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 space-y-1">
            <div className="text-amber-300 font-bold">🔒 RELATIVISTIC TIME GATES:</div>
            <div>Some routes open only periodically when t ≡ r (mod m).</div>
            <div>Example: Gate Alpha opens when t ≡ 2 (mod 3).</div>
            <div>Use Chinese Remainder Theorem to time multi-gate passages!</div>
          </div>
        </div>

        {/* Step 4: Scoring & Optimization */}
        <div className="sci-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-orbitron font-bold text-sm">
            <Award className="w-4 h-4" /> 4. MATHEMATICAL SCORING RUBRIC
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            Mission performance is calculated using an objective scoring algorithm:
          </p>
          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 space-y-1">
            <div>• Base Cargo Rewards: +Credits per delivery</div>
            <div>• On-Time Bonus: +150 pts per on-time payload</div>
            <div>• Speed Bonus: (TimeLimit - Time) × 8 pts</div>
            <div>• Energy Efficiency Bonus: Up to +400 pts</div>
            <div>• Delayed Delivery Penalty: -80 pts per late container</div>
            <div>• Dropped / Failed Delivery: -250 pts</div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div className="flex justify-center pt-2">
        <button
          onClick={onStartGame}
          className="btn-sci-primary px-8 py-3 rounded-xl font-orbitron font-bold text-sm tracking-wider flex items-center gap-2"
        >
          COMMENCE MISSION 1: FIRST CONTACT <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

