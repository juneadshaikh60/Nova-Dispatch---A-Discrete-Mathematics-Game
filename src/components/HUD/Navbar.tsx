import React from 'react';
import { ScreenType } from '../../types/game';
import { soundFX } from '../../utils/audio';
import {
  Compass,
  Cpu,
  ListCheck,
  FileText,
  Volume2,
  VolumeX,
  Settings,
  Menu,
  Play
} from 'lucide-react';

interface NavbarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  activeMissionId: number | null;
  isInSimulation: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  activeMissionId,
  isInSimulation,
  soundEnabled,
  onToggleSound,
  onOpenSettings
}) => {
  const handleNav = (screen: ScreenType) => {
    soundFX.playClick();
    onNavigate(screen);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-gray-950/90 backdrop-blur-md border-b border-cyan-500/30 px-4 py-2.5 flex items-center justify-between shadow-lg shadow-black/60">
      {/* Brand / Logo */}
      <div 
        onClick={() => handleNav('main_menu')}
        className="flex items-center gap-3 cursor-pointer group select-none"
      >
        <div className="w-9 h-9 rounded-md bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center p-0.5 shadow-md shadow-cyan-500/20 group-hover:shadow-cyan-400/50 transition">
          <div className="w-full h-full bg-gray-950 rounded-[4px] flex items-center justify-center">
            <Compass className="w-5 h-5 text-cyan-400 group-hover:rotate-45 transition-transform duration-300" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-orbitron font-extrabold text-base tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
              NOVA DISPATCH
            </span>
            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
              Discrete Math
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-mono tracking-tight hidden sm:block">
            Autonomous Interplanetary Logistics Simulator
          </p>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <nav className="hidden lg:flex items-center gap-1">
        <button
          onClick={() => handleNav('main_menu')}
          className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
            currentScreen === 'main_menu'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Menu className="w-3.5 h-3.5" />
          Menu
        </button>

        <button
          onClick={() => handleNav('galaxy_map')}
          className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
            currentScreen === 'galaxy_map'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          Galaxy Map
        </button>

        <button
          onClick={() => handleNav('mission_select')}
          className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
            currentScreen === 'mission_select'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Play className="w-3.5 h-3.5" />
          Missions
        </button>

        {activeMissionId && (
          <button
            onClick={() => handleNav(isInSimulation ? 'gameplay' : 'mission_prep')}
            className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
              currentScreen === 'gameplay' || currentScreen === 'mission_prep'
                ? 'bg-indigo-500/30 text-indigo-300 border border-indigo-500/50 shadow-sm shadow-indigo-500/30'
                : 'text-indigo-400 hover:text-indigo-200 hover:bg-indigo-950/40'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            Active M-{activeMissionId}
          </button>
        )}

        <div className="h-4 w-[1px] bg-slate-800 mx-1" />

        <button
          onClick={() => handleNav('syllabus_tracker')}
          className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
            currentScreen === 'syllabus_tracker'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <ListCheck className="w-3.5 h-3.5" />
          Syllabus Tracker
        </button>

        <button
          onClick={() => handleNav('academic_info')}
          className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition ${
            currentScreen === 'academic_info'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Academic Info
        </button>
      </nav>

      {/* Controls & Sound */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute Audio FX' : 'Enable Audio FX'}
          className="p-1.5 rounded-md bg-slate-900 border border-slate-700/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-cyan-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        <button
          onClick={onOpenSettings}
          title="Game Settings"
          className="p-1.5 rounded-md bg-slate-900 border border-slate-700/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

