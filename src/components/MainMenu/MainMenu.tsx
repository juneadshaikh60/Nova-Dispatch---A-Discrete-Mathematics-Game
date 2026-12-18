import React from 'react';
import { ScreenType } from '../../types/game';
import { soundFX } from '../../utils/audio';
import {
  Play,
  RotateCcw,
  Compass,
  ListCheck,
  FileText,
  HelpCircle,
  Settings,
  Rocket,
  ShieldCheck,
  Cpu
} from 'lucide-react';

interface MainMenuProps {
  onNavigate: (screen: ScreenType) => void;
  hasSaveData: boolean;
  onStartNewGame: () => void;
  onContinueGame: () => void;
  onOpenSettings: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  onNavigate,
  hasSaveData,
  onStartNewGame,
  onContinueGame,
  onOpenSettings
}) => {
  const handleNav = (screen: ScreenType) => {
    soundFX.playClick();
    onNavigate(screen);
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-56px)] flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden select-none">
      {/* Background Cinematic Warp Rings */}
      <div className="absolute inset-0 starfield-bg opacity-70 pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] rounded-full border border-cyan-500/10 pointer-events-none animate-spin" style={{ animationDuration: '60s' }} />
      <div className="absolute w-[800px] h-[800px] rounded-full border border-purple-500/10 pointer-events-none animate-spin" style={{ animationDuration: '90s', animationDirection: 'reverse' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent pointer-events-none" />

      {/* Main Center Content Box */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        {/* Futuristic Emblems */}
        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono tracking-widest uppercase shadow-md shadow-cyan-950/50">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          University Computer Engineering Project • Discrete Mathematics
        </div>

        {/* Game Title */}
        <h1 className="font-orbitron font-black text-4xl sm:text-6xl md:text-7xl tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-200 to-cyan-500 drop-shadow-[0_0_35px_rgba(0,243,255,0.4)]">
          NOVA DISPATCH
        </h1>
        <h2 className="font-orbitron font-semibold text-sm sm:text-lg text-purple-300 tracking-[0.25em] uppercase mt-2">
          A Discrete Mathematics Game
        </h2>

        {/* Storyline Intro */}
        <p className="mt-4 text-xs sm:text-sm text-slate-300/90 font-sans max-w-xl leading-relaxed">
          Command an autonomous fleet of interplanetary delivery drones across a complex transportation network. 
          Master graph algorithms, modular relativistic time gates, cargo combinatorics, and propositional logic to complete high-stakes missions.
        </p>

        {/* Primary Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {hasSaveData ? (
            <button
              onClick={() => {
                soundFX.playClick();
                onContinueGame();
              }}
              className="btn-sci-primary w-full sm:w-56 py-3.5 rounded-xl font-orbitron font-bold text-sm tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-cyan-500/30"
            >
              <Play className="w-4 h-4 fill-current" />
              CONTINUE GAME
            </button>
          ) : (
            <button
              onClick={() => {
                soundFX.playClick();
                onStartNewGame();
              }}
              className="btn-sci-primary w-full sm:w-56 py-3.5 rounded-xl font-orbitron font-bold text-sm tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-cyan-500/30"
            >
              <Rocket className="w-4 h-4" />
              START NEW GAME
            </button>
          )}

          <button
            onClick={() => handleNav('mission_select')}
            className="btn-sci-secondary w-full sm:w-56 py-3.5 rounded-xl font-orbitron font-semibold text-sm tracking-wider flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4" />
            MISSION SELECTION
          </button>
        </div>

        {/* Secondary Navigation Grid */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-2xl font-mono text-xs">
          <button
            onClick={() => handleNav('syllabus_tracker')}
            className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/80 transition flex flex-col items-center gap-1.5 text-slate-300 hover:text-amber-300"
          >
            <ListCheck className="w-4 h-4 text-amber-400" />
            <span>Syllabus Tracker</span>
          </button>

          <button
            onClick={() => handleNav('how_to_play')}
            className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-800/80 transition flex flex-col items-center gap-1.5 text-slate-300 hover:text-sky-300"
          >
            <HelpCircle className="w-4 h-4 text-sky-400" />
            <span>How to Play</span>
          </button>

          <button
            onClick={() => handleNav('academic_info')}
            className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/80 transition flex flex-col items-center gap-1.5 text-slate-300 hover:text-indigo-300"
          >
            <FileText className="w-4 h-4 text-indigo-400" />
            <span>Academic Info</span>
          </button>

          <button
            onClick={() => handleNav('galaxy_map')}
            className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/80 transition flex flex-col items-center gap-1.5 text-slate-300 hover:text-cyan-300"
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Galaxy Map</span>
          </button>
        </div>

        {/* Footer Meta */}
        <div className="mt-8 text-[11px] font-mono text-slate-500">
          Nova Dispatch v1.0 • Mathematical Simulation & Graph Routing System
        </div>
      </div>
    </div>
  );
};

