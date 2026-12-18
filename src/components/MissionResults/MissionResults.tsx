import React, { useEffect, useState } from 'react';
import { MissionResultStats } from '../../types/game';
import { soundFX } from '../../utils/audio';
import confetti from 'canvas-confetti';
import {
  Award,
  Clock,
  Zap,
  Package,
  CheckCircle,
  AlertTriangle,
  RotateCcw,
  Compass,
  ArrowRight,
  Sparkles,
  Trophy,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Route
} from 'lucide-react';

interface MissionResultsProps {
  result: MissionResultStats;
  onRetry: () => void;
  onReturnToMap: () => void;
  onNextMission: () => void;
  hasNextMission: boolean;
}

export const MissionResults: React.FC<MissionResultsProps> = ({
  result,
  onRetry,
  onReturnToMap,
  onNextMission,
  hasNextMission
}) => {
  const [showAudit, setShowAudit] = useState(true);

  useEffect(() => {
    if (result.rating !== 'Failed') {
      soundFX.playVictory();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      soundFX.playWarning();
    }
  }, [result.rating]);

  const ratingColors = {
    Gold: 'from-amber-400 via-yellow-300 to-amber-500 border-amber-400 text-amber-300',
    Silver: 'from-slate-200 via-slate-100 to-slate-400 border-slate-300 text-slate-200',
    Bronze: 'from-amber-700 via-amber-600 to-amber-800 border-amber-600 text-amber-500',
    Failed: 'from-rose-600 via-rose-500 to-rose-700 border-rose-500 text-rose-400'
  };

  const audit = result.auditReport;

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 flex flex-col items-center justify-center max-w-4xl mx-auto select-none">
      <div className="sci-card w-full p-6 sm:p-8 rounded-2xl border border-cyan-500/40 shadow-2xl relative overflow-hidden space-y-6">
        {/* Background Decorative Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Badge */}
        <div className="flex flex-col items-center text-center">
          <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${ratingColors[result.rating]} p-1 flex items-center justify-center shadow-lg shadow-black/80 mb-3`}>
            <div className="w-full h-full bg-gray-950 rounded-full flex items-center justify-center">
              <Trophy className="w-10 h-10 text-amber-400" />
            </div>
          </div>

          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
            OPERATION DEBRIEF • MISSION #{result.missionId}
          </span>
          <h1 className="font-orbitron font-extrabold text-3xl sm:text-4xl mt-1 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-indigo-400">
            {result.rating === 'Failed' ? 'MISSION ABORTED' : 'MISSION COMPLETED'}
          </h1>
          <div className="mt-2 text-sm font-orbitron font-bold">
            Rating: <span className={`text-base font-extrabold ${ratingColors[result.rating].split(' ')[3]}`}>
              {result.rating.toUpperCase()} BADGE
            </span>
          </div>
        </div>

        {/* Score & Telemetry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center text-center">
            <Package className="w-5 h-5 text-cyan-400 mb-1" />
            <span className="text-[10px] font-mono text-slate-500">DELIVERIES</span>
            <span className="text-lg font-bold font-mono text-cyan-300">
              {result.packagesDelivered}
            </span>
            <span className="text-[10px] text-slate-400">
              ({result.packagesDelayed} delayed)
            </span>
          </div>

          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center text-center">
            <Clock className="w-5 h-5 text-sky-400 mb-1" />
            <span className="text-[10px] font-mono text-slate-500">TIME ELAPSED</span>
            <span className="text-lg font-bold font-mono text-sky-300">
              T+{result.totalTime}
            </span>
            <span className="text-[10px] text-slate-400">ticks</span>
          </div>

          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center text-center">
            <Zap className="w-5 h-5 text-amber-400 mb-1" />
            <span className="text-[10px] font-mono text-slate-500">ENERGY SPENT</span>
            <span className="text-lg font-bold font-mono text-amber-300">
              {result.totalEnergyConsumed}
            </span>
            <span className="text-[10px] text-slate-400">MJ total</span>
          </div>

          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center text-center">
            <Award className="w-5 h-5 text-emerald-400 mb-1" />
            <span className="text-[10px] font-mono text-slate-500">ROUTE EFFICIENCY</span>
            <span className="text-lg font-bold font-mono text-emerald-300">
              {result.routeEfficiency}%
            </span>
            <span className="text-[10px] text-slate-400">distance optimal</span>
          </div>
        </div>

        {/* Calculated Final Score Summary */}
        <div className="p-4 bg-slate-950/90 rounded-xl border border-cyan-500/30 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-cyan-400 font-bold font-orbitron">MISSION SCORE FORMULA</span>
            <span className="text-amber-400 font-extrabold text-xl">{result.finalScore} PTS</span>
          </div>
          <div className="text-[11px] text-slate-400 leading-relaxed font-mono">
            Score = BaseRewards + (OnTime × 150) + Max(0, (TimeLimit - Time) × 8) + (Efficiency × 4) - (Delayed × 80) - (Failed × 250)
          </div>
        </div>

        {/* PART 7: EXPANDABLE MISSION PERFORMANCE AUDIT */}
        <div className="p-4 bg-slate-950/95 rounded-xl border border-indigo-500/40 space-y-3 font-mono">
          <div
            onClick={() => setShowAudit(prev => !prev)}
            className="flex items-center justify-between cursor-pointer text-indigo-300 hover:text-indigo-200"
          >
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-indigo-400" />
              <h3 className="font-orbitron font-extrabold text-xs uppercase tracking-wider">
                MISSION PERFORMANCE AUDIT & SCORE VERIFICATION
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {audit && (
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  audit.verificationStatus === 'MATCHED'
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-600'
                    : 'bg-rose-950 text-rose-300 border border-rose-600'
                }`}>
                  {audit.verificationStatus}
                </span>
              )}
              {showAudit ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </div>

          {showAudit && audit && (
            <div className="space-y-4 pt-2 border-t border-slate-800 text-xs">
              {/* Verification Header Banner */}
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-slate-400 block text-[10px]">DISPLAYED SCORE</span>
                  <span className="text-cyan-300 font-bold text-sm">{audit.finalScore} PTS</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">INDEPENDENTLY CALCULATED SCORE</span>
                  <span className="text-amber-300 font-bold text-sm">{audit.independentlyCalculatedScore} PTS</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">VERIFICATION STATUS</span>
                  <span className={`font-bold text-sm ${audit.verificationStatus === 'MATCHED' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {audit.verificationStatus === 'MATCHED' ? '✓ VERIFIED MATCHED' : '✗ DISCREPANCY DETECTED'}
                  </span>
                </div>
              </div>

              {/* 4 Performance Categories Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* 1. Delivery Performance */}
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="text-cyan-300 font-bold font-orbitron text-[11px] border-b border-slate-800 pb-1 flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5" /> DELIVERY PERFORMANCE
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-300">
                    <div>Total Assigned: <strong>{audit.totalPackagesAssigned}</strong></div>
                    <div>Successfully Delivered: <strong>{audit.packagesDelivered}</strong></div>
                    <div>Delivered On-Time: <strong className="text-emerald-400">{audit.deliveredOnTime}</strong></div>
                    <div>Delivered Late: <strong className="text-amber-400">{audit.deliveredLate}</strong></div>
                    <div>Failed Deliveries: <strong className="text-rose-400">{audit.packagesFailed}</strong></div>
                    <div>Completion Rate: <strong>{audit.deliveryCompletionRate}%</strong></div>
                  </div>
                </div>

                {/* 2. Time Performance */}
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="text-sky-300 font-bold font-orbitron text-[11px] border-b border-slate-800 pb-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> TIME PERFORMANCE
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-300">
                    <div>Start Tick: <strong>T+{audit.startTick}</strong></div>
                    <div>Completion Tick: <strong>T+{audit.completionTick}</strong></div>
                    <div>Total Elapsed: <strong>{audit.totalTimeElapsed} ticks</strong></div>
                    <div>Time Limit: <strong>{audit.timeLimit} ticks</strong></div>
                    <div>Remaining Time: <strong className="text-cyan-400">{audit.remainingTime} ticks</strong></div>
                  </div>
                </div>

                {/* 3. Energy Performance */}
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="text-amber-300 font-bold font-orbitron text-[11px] border-b border-slate-800 pb-1 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> ENERGY PERFORMANCE
                  </div>
                  <div className="text-[11px] text-slate-300 space-y-1">
                    <div className="flex justify-between">
                      <span>Initial Fleet Energy:</span> <strong>{audit.initialFleetEnergy} MJ</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Consumed:</span> <strong className="text-amber-400">{audit.totalEnergyConsumed} MJ</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Remaining Fleet Energy:</span> <strong>{audit.remainingFleetEnergy} MJ</strong>
                    </div>
                    {audit.droneEnergyBreakdown.map(d => (
                      <div key={d.droneId} className="text-[10px] text-slate-400 pt-0.5 border-t border-slate-800/80 flex justify-between">
                        <span>• {d.droneName}:</span>
                        <span>Used {d.consumed} MJ (Remaining: {d.remaining}/{d.initial} MJ)</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Route Performance */}
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="text-emerald-300 font-bold font-orbitron text-[11px] border-b border-slate-800 pb-1 flex items-center gap-1.5">
                    <Route className="w-3.5 h-3.5" /> ROUTE PERFORMANCE
                  </div>
                  <div className="text-[11px] text-slate-300 space-y-1">
                    <div className="flex justify-between">
                      <span>Optimal Distance (Dijkstra):</span> <strong>{audit.optimalTotalDistance} AU</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Actual Distance Travelled:</span> <strong>{audit.actualTotalDistance} AU</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Additional Distance:</span> <strong className="text-amber-400">+{audit.additionalDistance} AU</strong>
                    </div>
                    <div className="flex justify-between pt-0.5 border-t border-slate-800/80">
                      <span>Route Efficiency (Optimal/Actual):</span>
                      <strong className="text-emerald-400">{audit.routeEfficiency}%</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scoring Breakdown Line Items */}
              <div className="p-3 bg-slate-900/90 rounded-lg border border-indigo-500/30 space-y-1.5">
                <div className="text-purple-300 font-bold font-orbitron text-[11px] border-b border-slate-800 pb-1">
                  ITEMIZED SCORING BREAKDOWN
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                  <div>Base Rewards: <strong className="text-cyan-300">+{audit.baseRewards}</strong></div>
                  <div>On-Time Bonus: <strong className="text-emerald-300">+{audit.onTimeBonus}</strong></div>
                  <div>Time Bonus: <strong className="text-sky-300">+{audit.timeBonus}</strong></div>
                  <div>Efficiency Bonus: <strong className="text-amber-300">+{audit.efficiencyBonus}</strong></div>
                  <div>Delayed Penalty: <strong className="text-rose-400">-{audit.delayedPenalty}</strong></div>
                  <div>Failed Penalty: <strong className="text-rose-500">-{audit.failedPenalty}</strong></div>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-sm">
                  <span>AUDITED FINAL SCORE:</span>
                  <span className="text-amber-400">{audit.independentlyCalculatedScore} POINTS</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Unlocked Achievements */}
        {result.achievements.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-orbitron font-bold text-xs text-purple-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-purple-400" />
              ACHIEVEMENTS UNLOCKED ({result.achievements.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {result.achievements.map((ach, i) => (
                <div
                  key={i}
                  className="px-3 py-1.5 rounded-lg bg-purple-950/50 border border-purple-500/40 text-purple-200 text-xs font-mono flex items-center gap-1.5"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-purple-400" />
                  {ach}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={() => {
              soundFX.playClick();
              onRetry();
            }}
            className="btn-sci-secondary px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Retry Mission
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                soundFX.playClick();
                onReturnToMap();
              }}
              className="btn-sci-secondary px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
            >
              <Compass className="w-4 h-4" />
              Galaxy Map
            </button>

            {hasNextMission && (
              <button
                onClick={() => {
                  soundFX.playClick();
                  onNextMission();
                }}
                className="btn-sci-primary px-5 py-2 rounded-lg text-xs font-bold font-orbitron flex items-center gap-2"
              >
                NEXT MISSION
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
