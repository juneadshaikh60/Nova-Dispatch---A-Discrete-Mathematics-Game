import React, { useState } from 'react';
import { SYLLABUS_DATA, SyllabusTopic } from '../../data/syllabus';
import { soundFX } from '../../utils/audio';
import {
  BookOpen,
  Search,
  Filter,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Calculator,
  Compass,
  Cpu,
  Layers
} from 'lucide-react';

export const DiscreteMathAtlas: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(SYLLABUS_DATA[0].id);

  const filteredTopics = SYLLABUS_DATA.filter(topic => {
    const matchesUnit = selectedUnit === 'all' || topic.unit === selectedUnit;
    const matchesSearch =
      topic.topicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.exampleOrTestCase.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesUnit && matchesSearch;
  });

  const units = [
    { num: 1, name: 'Unit 1: Logic and Proofs' },
    { num: 2, name: 'Unit 2: Basic Counting' },
    { num: 3, name: 'Unit 3: Advanced Combinatorial Techniques' },
    { num: 4, name: 'Unit 4: Recurrences & Generating Functions' },
    { num: 5, name: 'Unit 5: Modular Arithmetic' },
    { num: 6, name: 'Unit 6: Graph Theory' }
  ];

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-cyan-400" />
          <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-200 to-indigo-400">
            DISCRETE MATHEMATICS ATLAS
          </h1>
        </div>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Complete academic curriculum reference guide mapping syllabus definitions, formulas, and step-by-step game implementations.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Unit Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          <button
            onClick={() => {
              soundFX.playClick();
              setSelectedUnit('all');
            }}
            className={`px-3 py-1.5 rounded-lg transition ${
              selectedUnit === 'all'
                ? 'bg-cyan-500 text-gray-950 font-bold'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            All Units
          </button>
          {units.map(u => (
            <button
              key={u.num}
              onClick={() => {
                soundFX.playClick();
                setSelectedUnit(u.num);
              }}
              className={`px-3 py-1.5 rounded-lg transition ${
                selectedUnit === u.num
                  ? 'bg-cyan-500 text-gray-950 font-bold'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Unit {u.num}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search syllabus topic..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400 font-mono"
          />
        </div>
      </div>

      {/* Topics List / Accordion */}
      <div className="space-y-3">
        {filteredTopics.map(topic => {
          const isExpanded = expandedTopicId === topic.id;

          return (
            <div
              key={topic.id}
              className={`sci-card rounded-xl border transition overflow-hidden ${
                isExpanded ? 'border-cyan-400/60 bg-slate-900/90' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Header Bar */}
              <div
                onClick={() => {
                  soundFX.playClick();
                  setExpandedTopicId(isExpanded ? null : topic.id);
                }}
                className="p-4 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5 text-cyan-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-500 shrink-0" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
                        {topic.unitName}
                      </span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        topic.status.includes('Core') ? 'bg-cyan-950 text-cyan-300 border border-cyan-700' :
                        topic.status.includes('Lab') ? 'bg-purple-950 text-purple-300 border border-purple-700' :
                        'bg-slate-950 text-slate-400 border border-slate-800'
                      }`}>
                        {topic.status}
                      </span>
                    </div>
                    <h3 className="font-orbitron font-bold text-sm sm:text-base text-slate-100 mt-1">
                      {topic.topicName}
                    </h3>
                  </div>
                </div>

                <span className="text-xs font-mono text-slate-400 hidden sm:block">
                  {topic.location}
                </span>
              </div>

              {/* Expanded Detail Panel */}
              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 space-y-4 text-xs font-sans">
                  {/* Definition & Concept */}
                  <div>
                    <h4 className="font-orbitron font-bold text-cyan-300 text-xs mb-1 uppercase tracking-wide">
                      1. Mathematical Definition
                    </h4>
                    <p className="text-slate-200 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800 font-mono">
                      {topic.description}
                    </p>
                  </div>

                  {/* Implementation in Nova Dispatch */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-orbitron font-bold text-purple-300 text-xs mb-1 uppercase tracking-wide">
                        2. Integration in Nova Dispatch
                      </h4>
                      <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1.5 font-mono">
                        <div><strong className="text-slate-400">Application Area:</strong> <span className="text-cyan-300">{topic.location}</span></div>
                        <div><strong className="text-slate-400">Implementation Module:</strong> <code className="text-amber-300">{topic.algorithmModule}</code></div>
                        <div><strong className="text-slate-400">Integration Type:</strong> <span className="text-emerald-300">{topic.status}</span></div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-orbitron font-bold text-emerald-300 text-xs mb-1 uppercase tracking-wide">
                        3. Real Game Example & Calculation
                      </h4>
                      <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1.5 font-mono">
                        <div><strong className="text-slate-400">Test Case / Scenario:</strong></div>
                        <p className="text-slate-200">{topic.exampleOrTestCase}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

