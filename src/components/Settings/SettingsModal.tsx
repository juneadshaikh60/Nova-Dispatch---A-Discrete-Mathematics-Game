import React from 'react';
import { soundFX } from '../../utils/audio';
import { Settings, Volume2, VolumeX, RotateCcw, X, ShieldAlert } from 'lucide-react';

interface SettingsModalProps {
  soundEnabled: boolean;
  soundVolume: number;
  onToggleSound: () => void;
  onChangeVolume: (vol: number) => void;
  onResetSaveData: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  soundEnabled,
  soundVolume,
  onToggleSound,
  onChangeVolume,
  onResetSaveData,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="sci-card w-full max-w-md p-6 rounded-2xl border border-cyan-500/50 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <h3 className="font-orbitron font-bold text-base text-cyan-300">
              SIMULATION SETTINGS
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Audio FX Settings */}
        <div className="space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Web Audio FX Procedural Synthesis:</span>
            <button
              onClick={onToggleSound}
              className={`px-3 py-1 rounded font-bold transition ${
                soundEnabled ? 'bg-cyan-500 text-gray-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {soundEnabled ? 'ENABLED' : 'MUTED'}
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-slate-400">
              <span>Master Audio Volume:</span>
              <span>{Math.round(soundVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={soundVolume}
              onChange={e => onChangeVolume(parseFloat(e.target.value))}
              disabled={!soundEnabled}
              className="w-full accent-cyan-400 disabled:opacity-40"
            />
          </div>
        </div>

        {/* Reset Progress */}
        <div className="pt-4 border-t border-slate-800 space-y-2 font-mono text-xs">
          <span className="text-slate-400 block">CAREER PROGRESS & LOCAL STORAGE:</span>
          <button
            onClick={() => {
              if (window.confirm('Reset all mission progress and high scores?')) {
                onResetSaveData();
                onClose();
              }
            }}
            className="w-full py-2 rounded-lg bg-rose-950/60 border border-rose-600/60 text-rose-300 hover:bg-rose-900/60 transition flex items-center justify-center gap-2 font-bold"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Player Progress
          </button>
        </div>

        {/* Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="btn-sci-primary px-5 py-2 rounded-lg text-xs font-bold font-orbitron"
          >
            CONFIRM & CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};

