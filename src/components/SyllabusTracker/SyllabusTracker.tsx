import React, { useState } from 'react';
import { SYLLABUS_DATA, SyllabusTopic, ImplementationStatus } from '../../data/syllabus';
import { soundFX } from '../../utils/audio';
import {
  ListCheck,
  CheckCircle,
  PieChart,
  Filter,
  Search,
  FileCheck,
  ShieldCheck,
  Download
} from 'lucide-react';

export const SyllabusTracker: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  // Unit-wise statistics calculation
  const units = [
    { num: 1, name: 'Unit 1: Logic and Proofs' },
    { num: 2, name: 'Unit 2: Basic Counting' },
    { num: 3, name: 'Unit 3: Advanced Combinatorial Techniques' },
    { num: 4, name: 'Unit 4: Recurrences & Generating Functions' },
    { num: 5, name: 'Unit 5: Modular Arithmetic' },
    { num: 6, name: 'Unit 6: Graph Theory' }
  ];

  const unitStats = units.map(u => {
    const topicsInUnit = SYLLABUS_DATA.filter(t => t.unit === u.num);
    const completed = topicsInUnit.filter(t => t.status !== 'Not Yet Implemented').length;
    const percentage = Math.round((completed / topicsInUnit.length) * 100);
    return {
      ...u,
      total: topicsInUnit.length,
      completed,
      percentage
    };
  });

  const totalTopics = SYLLABUS_DATA.length;
  const totalCompleted = SYLLABUS_DATA.filter(t => t.status !== 'Not Yet Implemented').length;
  const overallPercentage = Math.round((totalCompleted / totalTopics) * 100);

  const filteredTopics = SYLLABUS_DATA.filter(topic => {
    const matchesUnit = selectedUnit === 'all' || topic.unit === selectedUnit;
    const matchesStatus = statusFilter === 'all' || topic.status === statusFilter;
    const matchesSearch =
      topic.topicName.toLowerCase().includes(search.toLowerCase()) ||
      topic.location.toLowerCase().includes(search.toLowerCase()) ||
      topic.algorithmModule.toLowerCase().includes(search.toLowerCase());
    return matchesUnit && matchesStatus && matchesSearch;
  });

  return (
    <div className="w-full min-h-[calc(100vh-56px)] p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <ListCheck className="w-6 h-6 text-amber-400" />
            <h1 className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-cyan-400">
              DISCRETE MATHEMATICS SYLLABUS TRACKER
            </h1>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Authoritative academic syllabus coverage audit with verified algorithmic implementations and test cases.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-950/80 px-4 py-2 rounded-xl border border-amber-500/30">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <div className="font-mono text-xs">
            <span className="text-slate-400 block text-[10px]">TOTAL SYLLABUS COVERAGE</span>
            <span className="text-emerald-400 font-extrabold text-base">
              {totalCompleted}/{totalTopics} Topics ({overallPercentage}%)
            </span>
          </div>
        </div>
      </div>

      {/* Unit Completion Progress Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {unitStats.map(u => (
          <div
            key={u.num}
            onClick={() => {
              soundFX.playClick();
              setSelectedUnit(selectedUnit === u.num ? 'all' : u.num);
            }}
            className={`p-3 rounded-xl cursor-pointer transition border font-mono text-xs ${
              selectedUnit === u.num
                ? 'bg-amber-950/60 border-amber-400 shadow-md shadow-amber-950/40'
                : 'sci-card border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="text-[10px] text-slate-400 font-bold mb-1">UNIT {u.num}</div>
            <div className="text-slate-200 text-xs truncate mb-2">{u.name.split(':')[1]}</div>
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden mb-1">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${u.percentage}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>{u.completed}/{u.total}</span>
              <span className="text-emerald-400 font-bold">{u.percentage}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 focus:outline-none"
          >
            <option value="all">All Implementation Statuses</option>
            <option value="Implemented in Core Gameplay">Implemented in Core Gameplay</option>
            <option value="Implemented in Advanced Mathematics Lab">Implemented in Advanced Lab</option>
            <option value="Demonstrated in Discrete Math Atlas">Demonstrated in Math Atlas</option>
            <option value="Implemented in Tutorial Practice">Implemented in Tutorial Practice</option>
            <option value="Used in Algorithm Verification">Used in Algorithm Verification</option>
          </select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search topic or module..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none font-mono"
          />
        </div>
      </div>

      {/* Comprehensive Coverage Table */}
      <div className="sci-card rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto max-h-[600px]">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead className="bg-slate-950/90 sticky top-0 border-b border-slate-800 text-[11px] text-slate-400">
              <tr>
                <th className="p-3 w-16">Unit</th>
                <th className="p-3">Syllabus Topic</th>
                <th className="p-3">Status</th>
                <th className="p-3">Application Location</th>
                <th className="p-3">Algorithm Module</th>
                <th className="p-3">Example / Test Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredTopics.map(t => (
                <tr key={t.id} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 text-cyan-400 font-bold">U{t.unit}</td>
                  <td className="p-3 font-bold text-slate-200">
                    <div>{t.topicName}</div>
                    <div className="text-[10px] text-slate-400 font-normal font-sans line-clamp-1">{t.description}</div>
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      t.status.includes('Core') ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' :
                      t.status.includes('Lab') ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                      t.status.includes('Tutorial') ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                      t.status.includes('Verification') ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                      'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-300 text-[11px] whitespace-nowrap">{t.location}</td>
                  <td className="p-3 text-amber-400 text-[11px]">
                    <code>{t.algorithmModule.split('(')[0].replace('src/algorithms/', '')}</code>
                  </td>
                  <td className="p-3 text-slate-300 text-[11px] max-w-xs">{t.exampleOrTestCase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

