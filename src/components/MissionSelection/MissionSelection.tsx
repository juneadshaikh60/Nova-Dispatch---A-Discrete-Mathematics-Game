import React from 'react';
import { CampaignMission } from '../../types/game';
import { CAMPAIGN_MISSIONS } from '../../data/missions';
import { soundFX } from '../../utils/audio';
import { Play, Trophy, Shield, ArrowRight, CheckCircle, Lock } from 'lucide-react';

interface MissionSelectionProps {
  unlockedMissionMax: number;
  missionRatings: Record<number, 'Gold' | 'Silver' | 'Bronze' | 'Failed'>;
  missionHighScores: Record<number, number>;
  onSelectMission: (missionId: number) => void;
}

export const MissionSelection: React.FC<MissionSelectionProps> = ({
  unlockedMissionMax,
  missionRatings,
  missionHighScores,
  onSelectMission
}) => {
  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* Title Banner */}
      <div className="border-b border-cyan-500/20 pb-4">
        <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-indigo-400">
          CAMPAIGN MISSION SELECTION
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Progressive strategic scenarios spanning all six Discrete Mathematics curriculum units.
        </p>
      </div>

      {/* Missions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CAMPAIGN_MISSIONS.map(mission => {
          const isUnlocked = mission.id <= unlockedMissionMax;
          const rating = missionRatings[mission.id];
          const highScore = missionHighScores[mission.id];

          return (
            <div
              key={mission.id}
              className={`sci-card p-5 rounded-2xl flex flex-col justify-between transition border ${
                isUnlocked
                  ? 'hover:border-cyan-400/60 hover:shadow-cyan-500/10 hover:shadow-xl'
                  : 'opacity-60 border-slate-800'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                    MISSION #{mission.id}
                  </span>
                  {rating ? (
                    <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      {rating}
                    </span>
                  ) : isUnlocked ? (
                    <span className="text-[11px] font-mono text-emerald-400">AVAILABLE</span>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> LOCKED
                    </span>
                  )}
                </div>

                <h3 className="font-orbitron font-bold text-lg text-slate-100">
                  {mission.title}
                </h3>
                <div className="text-xs font-mono text-purple-400 font-semibold mb-2">
                  {mission.codename}
                </div>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                  {mission.storyline}
                </p>

                {/* Syllabus Concepts Covered */}
                <div className="space-y-1 mb-4 pt-3 border-t border-slate-800/80">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide block">
                    MATHEMATICAL CONCEPTS:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {mission.syllabusConcepts.slice(0, 3).map((concept, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300"
                      >
                        {concept.split('(')[0]}
                      </span>
                    ))}
                    {mission.syllabusConcepts.length > 3 && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 text-slate-500">
                        +{mission.syllabusConcepts.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="text-[11px] font-mono text-slate-400">
                  {highScore ? (
                    <span>Best: <strong className="text-amber-300">{highScore} pts</strong></span>
                  ) : (
                    <span>Gold Target: {mission.scoringRubric.goldScore} pts</span>
                  )}
                </div>

                <button
                  disabled={!isUnlocked}
                  onClick={() => {
                    soundFX.playClick();
                    onSelectMission(mission.id);
                  }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold font-orbitron flex items-center gap-1.5 ${
                    isUnlocked
                      ? 'btn-sci-primary'
                      : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                  }`}
                >
                  START <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

