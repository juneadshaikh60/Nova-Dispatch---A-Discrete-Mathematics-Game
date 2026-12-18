import React, { useState } from 'react';
import { TUTORIAL_MODULES, TutorialProblem } from '../../data/tutorials';
import { soundFX } from '../../utils/audio';
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Award,
  Sparkles
} from 'lucide-react';

export const TutorialPractice: React.FC = () => {
  const [selectedModuleId, setSelectedModuleId] = useState<number>(1);
  const [selectedProblemIndex, setSelectedProblemIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [scoreMap, setScoreMap] = useState<Record<string, boolean>>({});

  const currentModule = TUTORIAL_MODULES.find(m => m.id === selectedModuleId) || TUTORIAL_MODULES[0];
  const currentProblem = currentModule.problems[selectedProblemIndex] || currentModule.problems[0];

  const handleSelectOption = (idx: number) => {
    soundFX.playClick();
    setSelectedOption(idx);
    setShowSolution(true);

    const isCorrect = idx === currentProblem.correctOptionIndex;
    if (isCorrect) {
      soundFX.playVictory();
    } else {
      soundFX.playWarning();
    }

    setScoreMap(prev => ({
      ...prev,
      [currentProblem.id]: isCorrect
    }));
  };

  const handleNextProblem = () => {
    soundFX.playClick();
    setSelectedOption(null);
    setShowSolution(false);

    if (selectedProblemIndex < currentModule.problems.length - 1) {
      setSelectedProblemIndex(selectedProblemIndex + 1);
    } else if (selectedModuleId < TUTORIAL_MODULES.length) {
      setSelectedModuleId(selectedModuleId + 1);
      setSelectedProblemIndex(0);
    }
  };

  const totalAnswered = Object.keys(scoreMap).length;
  const totalCorrect = Object.values(scoreMap).filter(Boolean).length;

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-emerald-400" />
            <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-cyan-400">
              DISCRETE MATHEMATICS TUTORIAL WORKSHOP
            </h1>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            All 14 mandatory academic tutorial problem-solving areas with step-by-step mathematical reasoning.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-950/80 px-4 py-2 rounded-xl border border-slate-800 font-mono text-xs">
          <Award className="w-4 h-4 text-amber-400" />
          <span>SCORE: <strong className="text-emerald-400">{totalCorrect}</strong> / {totalAnswered} Correct</span>
        </div>
      </div>

      {/* Main Grid: Sidebar Tutorial 1-14 Selector + Problem Card */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Column: 14 Modules Selector */}
        <div className="sci-card p-3 max-h-[700px] overflow-y-auto space-y-1 text-xs font-mono">
          <div className="text-[11px] font-orbitron font-bold text-slate-400 px-2 py-1 uppercase tracking-wider">
            TUTORIAL MODULES (14)
          </div>
          {TUTORIAL_MODULES.map(mod => {
            const isSelected = selectedModuleId === mod.id;
            const answeredInMod = mod.problems.filter(p => scoreMap[p.id] !== undefined).length;

            return (
              <button
                key={mod.id}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedModuleId(mod.id);
                  setSelectedProblemIndex(0);
                  setSelectedOption(null);
                  setShowSolution(false);
                }}
                className={`w-full text-left p-2.5 rounded-lg transition flex items-center justify-between ${
                  isSelected
                    ? 'bg-emerald-950 border border-emerald-500 text-emerald-200 font-bold shadow-md shadow-emerald-950/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div className="truncate">
                  <span className="block truncate font-bold">{mod.title.split(':')[0]}</span>
                  <span className="text-[10px] text-slate-500 truncate block">{mod.title.split(':')[1]}</span>
                </div>
                {answeredInMod > 0 && (
                  <span className="text-[10px] font-bold text-emerald-400 ml-1">
                    {answeredInMod}/{mod.problems.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right 3 Cols: Active Problem Card */}
        <div className="lg:col-span-3 sci-card p-6 rounded-2xl border border-emerald-500/30 flex flex-col gap-5">
          {/* Module Title & Problem Indicator */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                {currentModule.syllabusArea}
              </span>
              <h2 className="font-orbitron font-bold text-lg text-slate-100">
                {currentModule.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {currentModule.problems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedProblemIndex(idx);
                    setSelectedOption(null);
                    setShowSolution(false);
                  }}
                  className={`px-3 py-1 rounded text-xs font-mono font-bold transition ${
                    selectedProblemIndex === idx
                      ? 'bg-emerald-500 text-gray-950'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  Problem {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Problem Statement Card */}
          <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                GAME CONTEXT: {currentProblem.gameContext}
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                currentProblem.difficulty === 'Easy' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                currentProblem.difficulty === 'Medium' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                'bg-rose-950 text-rose-400 border border-rose-800'
              }`}>
                {currentProblem.difficulty} Difficulty
              </span>
            </div>

            <p className="text-sm text-slate-100 font-sans leading-relaxed">
              {currentProblem.question}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            <span className="text-xs font-mono text-slate-400 uppercase">Select Solution:</span>
            <div className="space-y-2">
              {currentProblem.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentProblem.correctOptionIndex;

                let btnStyle = 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-200';
                if (showSolution) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={showSolution}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between font-mono text-xs ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {showSolution && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                    )}
                    {showSolution && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Mathematical Explanation (reveals upon answer) */}
          {showSolution && (
            <div className="p-4 bg-slate-950/90 rounded-xl border border-cyan-500/40 space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-cyan-400 font-bold font-orbitron flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  STEP-BY-STEP MATHEMATICAL REASONING
                </span>
                <span className="text-[11px] text-amber-300">
                  Formula: {currentProblem.formula}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-300 text-[11px]">
                {currentProblem.stepByStepSolution.map((step, sIdx) => (
                  <div key={sIdx} className="flex gap-2">
                    <span className="text-cyan-400 font-bold">Step {sIdx + 1}:</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextProblem}
                  className="btn-sci-primary px-4 py-1.5 rounded-lg text-xs font-bold font-orbitron flex items-center gap-1.5"
                >
                  NEXT PROBLEM <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

