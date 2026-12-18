import React, { useState } from 'react';
import { LocationNode, RouteEdge } from '../../types/game';
import { DiscreteGraph } from '../../algorithms';
import { X, Network, Grid, List, Activity, ShieldCheck, AlertCircle } from 'lucide-react';

interface GraphInspectorModalProps {
  locations: LocationNode[];
  routes: RouteEdge[];
  onClose: () => void;
}

export const GraphInspectorModal: React.FC<GraphInspectorModalProps> = ({
  locations,
  routes,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'matrix' | 'incidence' | 'list' | 'degrees' | 'theorems'>('matrix');

  // Build the discrete graph instance from real network
  const graph = new DiscreteGraph();
  locations.forEach(loc => graph.addNode(loc.id, loc.name));
  routes.forEach(route => {
    graph.addEdge(route.id, route.source, route.target, route.distance, route.directed);
  });

  const adjMatrix = graph.getAdjacencyMatrix();
  const incMatrix = graph.getIncidenceMatrix();
  const components = graph.getConnectedComponents();
  const eulerian = graph.checkEulerian();
  const hamiltonian = graph.findHamiltonianPath();
  const bipartite = graph.checkBipartite();
  const planarBounds = graph.checkPlanarBounds();
  const coloring = graph.colorGraph();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="sci-card w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-cyan-500/50 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-cyan-500/30 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-cyan-400" />
            <h3 className="font-orbitron font-bold text-lg text-cyan-300">
              DISCRETE GRAPH TOPOLOGY INSPECTOR
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-800 bg-slate-900/40 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-3 py-2 border-b-2 transition ${
              activeTab === 'matrix'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Adjacency Matrix
          </button>
          <button
            onClick={() => setActiveTab('incidence')}
            className={`px-3 py-2 border-b-2 transition ${
              activeTab === 'incidence'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Incidence Matrix
          </button>
          <button
            onClick={() => setActiveTab('list')}
            className={`px-3 py-2 border-b-2 transition ${
              activeTab === 'list'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Adjacency List
          </button>
          <button
            onClick={() => setActiveTab('degrees')}
            className={`px-3 py-2 border-b-2 transition ${
              activeTab === 'degrees'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Degrees & Connectivity
          </button>
          <button
            onClick={() => setActiveTab('theorems')}
            className={`px-3 py-2 border-b-2 transition ${
              activeTab === 'theorems'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Graph Theorems
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 font-mono text-xs">
          {activeTab === 'matrix' && (
            <div className="space-y-4">
              <p className="text-slate-300 text-sm font-sans">
                The <strong className="text-cyan-300">Adjacency Matrix</strong> A = [a_ij] represents direct route connectivity between planetary stations. For an undirected corridor, a_ij = a_ji (symmetric). For one-way hyperlanes, entry 1 indicates a directed link from row i to column j.
              </p>
              <div className="overflow-x-auto p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <table className="border-collapse text-center">
                  <thead>
                    <tr>
                      <th className="p-2 text-slate-500 font-bold">Node</th>
                      {adjMatrix.labels.map(l => (
                        <th key={l} className="p-2 text-cyan-400 font-semibold text-[11px]">{l.substring(0, 4).toUpperCase()}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {adjMatrix.labels.map((rowLabel, i) => (
                      <tr key={rowLabel} className="border-t border-slate-800/60 hover:bg-slate-900/40">
                        <td className="p-2 text-cyan-400 font-semibold text-left">{rowLabel}</td>
                        {adjMatrix.matrix[i].map((val, j) => (
                          <td 
                            key={j} 
                            className={`p-2 ${val > 0 ? 'text-amber-300 font-bold bg-amber-500/10' : 'text-slate-600'}`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'incidence' && (
            <div className="space-y-4">
              <p className="text-slate-300 text-sm font-sans">
                The <strong className="text-cyan-300">Incidence Matrix</strong> B is a V × E matrix showing vertex-edge relationships. For undirected edges, endpoints receive +1. For directed hyperlanes, the origin node receives +1 and the destination node receives -1.
              </p>
              <div className="overflow-x-auto p-4 bg-slate-950/80 rounded-lg border border-slate-800 max-h-96">
                <table className="border-collapse text-center w-full">
                  <thead>
                    <tr>
                      <th className="p-2 text-slate-500 font-bold text-left">Vertex</th>
                      {incMatrix.edgeLabels.map(e => (
                        <th key={e} className="p-1.5 text-cyan-400 text-[10px]">{e.replace('r_', '')}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {incMatrix.nodeLabels.map((vLabel, i) => (
                      <tr key={vLabel} className="border-t border-slate-800/60 hover:bg-slate-900/40">
                        <td className="p-2 text-cyan-400 font-semibold text-left">{vLabel}</td>
                        {incMatrix.matrix[i].map((val, j) => (
                          <td
                            key={j}
                            className={`p-1.5 font-bold ${
                              val === 1 ? 'text-emerald-400 bg-emerald-500/10' :
                              val === -1 ? 'text-rose-400 bg-rose-500/10' :
                              'text-slate-700'
                            }`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'list' && (
            <div className="space-y-4">
              <p className="text-slate-300 text-sm font-sans">
                The <strong className="text-cyan-300">Adjacency List</strong> stores outgoing hyperlanes for each station vertex, including travel distance and edge identifiers.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {locations.map(loc => {
                  const neighbors = graph.adjacencyList.get(loc.id) || [];
                  return (
                    <div key={loc.id} className="p-3 bg-slate-950/80 rounded-lg border border-slate-800">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: loc.color }} />
                        <span className="text-cyan-300 font-bold">{loc.name}</span>
                        <span className="text-[10px] text-slate-500">({neighbors.length} connections)</span>
                      </div>
                      <div className="space-y-1">
                        {neighbors.length > 0 ? (
                          neighbors.map(n => (
                            <div key={n.edgeId} className="flex justify-between text-slate-300 text-[11px] bg-slate-900/60 px-2 py-1 rounded">
                              <span>➔ {n.target}</span>
                              <span className="text-amber-400">{n.weight} AU</span>
                            </div>
                          ))
                        ) : (
                          <span className="text-slate-600 text-xs italic">Isolated vertex</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'degrees' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <h4 className="font-orbitron text-sm text-cyan-300 font-bold mb-3">VERTEX DEGREE SUMMARY</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {locations.map(loc => {
                    const deg = graph.getDegree(loc.id);
                    return (
                      <div key={loc.id} className="p-2.5 bg-slate-900 rounded border border-slate-800">
                        <div className="text-cyan-400 font-bold">{loc.name}</div>
                        <div className="text-[11px] text-slate-300 mt-1">
                          <div>Total: <span className="text-amber-400 font-bold">{deg.total}</span></div>
                          <div>In: {deg.inDegree} | Out: {deg.outDegree}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <h4 className="font-orbitron text-sm text-cyan-300 font-bold mb-2">CONNECTED COMPONENTS</h4>
                <p className="text-slate-400 text-xs mb-2">
                  Total connected components: <strong className="text-emerald-400">{components.length}</strong>
                </p>
                <div className="space-y-2">
                  {components.map((comp, idx) => (
                    <div key={idx} className="p-2 bg-slate-900 rounded text-slate-300 text-xs flex gap-2">
                      <span className="text-cyan-400 font-bold">Component {idx + 1}:</span>
                      <span>{comp.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'theorems' && (
            <div className="space-y-4">
              {/* Eulerian */}
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <h4 className="font-orbitron text-sm font-bold text-cyan-300">Eulerian Path & Circuit Criteria</h4>
                </div>
                <p className="text-xs text-slate-300 mb-2">{eulerian.explanation}</p>
                <div className="flex gap-4 text-xs">
                  <div>Circuit: <span className={eulerian.hasTour ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{eulerian.hasTour ? 'YES' : 'NO'}</span></div>
                  <div>Trail: <span className={eulerian.hasTrail ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{eulerian.hasTrail ? 'YES' : 'NO'}</span></div>
                  <div>Odd Degree Vertices: <span className="text-amber-400 font-bold">{eulerian.oddDegreeVertices.length}</span></div>
                </div>
              </div>

              {/* Hamiltonian */}
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-purple-400" />
                  <h4 className="font-orbitron text-sm font-bold text-purple-300">Hamiltonian Path Search</h4>
                </div>
                <p className="text-xs text-slate-300">
                  {hamiltonian ? (
                    <span>Valid Hamiltonian path visiting every station: <strong className="text-emerald-400">{hamiltonian.join(' ➔ ')}</strong></span>
                  ) : (
                    <span className="text-slate-400">No Hamiltonian path visits all active vertices without repetition.</span>
                  )}
                </p>
              </div>

              {/* Bipartite & Odd Cycle */}
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <h4 className="font-orbitron text-sm font-bold text-emerald-300">Bipartite & Odd Cycle Analysis</h4>
                </div>
                <p className="text-xs text-slate-300">{bipartite.explanation}</p>
                <div className="mt-2 text-xs">
                  <div>Is Bipartite (2-Colorable): <strong className={bipartite.isBipartite ? 'text-emerald-400' : 'text-rose-400'}>{bipartite.isBipartite ? 'TRUE' : 'FALSE'}</strong></div>
                  {bipartite.oddCycle && (
                    <div className="text-rose-300 mt-1">Odd cycle conflict detected between: {bipartite.oddCycle.join(' ↔ ')}</div>
                  )}
                </div>
              </div>

              {/* Planarity Bounds */}
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  <h4 className="font-orbitron text-sm font-bold text-amber-300">Planar Edge Bound Theorem (E ≤ 3V - 6)</h4>
                </div>
                <p className="text-xs text-slate-300">{planarBounds.explanation}</p>
              </div>

              {/* Graph Coloring */}
              <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800">
                <h4 className="font-orbitron text-sm font-bold text-sky-300 mb-2">Vertex Chromatic Coloring (Welsh-Powell)</h4>
                <p className="text-xs text-slate-300 mb-2">
                  Chromatic Number χ(G): <strong className="text-cyan-400">{coloring.chromaticNumber} colors</strong> required to avoid adjacent frequency interference.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {Array.from(coloring.colors.entries()).map(([node, col]) => (
                    <div key={node} className="p-1.5 bg-slate-900 rounded text-xs flex justify-between">
                      <span className="text-slate-300">{node}:</span>
                      <span className="text-amber-400 font-bold">Freq #{col + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 flex justify-end bg-slate-950/80">
          <button
            onClick={onClose}
            className="btn-sci-primary px-4 py-1.5 rounded text-xs font-semibold"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};

