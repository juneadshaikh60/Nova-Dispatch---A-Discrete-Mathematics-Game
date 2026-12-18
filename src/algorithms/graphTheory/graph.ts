// Unit 6: Graph Theory Algorithms for Nova Dispatch
// Fully functional mathematical implementations for graphs, tours, colorings, and matchings.

export interface GraphNode {
  id: string;
  label: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  weight?: number;
  directed?: boolean;
}

export class DiscreteGraph {
  nodes: Map<string, GraphNode> = new Map();
  edges: Map<string, GraphEdge> = new Map();
  adjacencyList: Map<string, { target: string; weight: number; edgeId: string }[]> = new Map();

  constructor() {
    this.nodes = new Map();
    this.edges = new Map();
    this.adjacencyList = new Map();
  }

  addNode(id: string, label: string = id): void {
    if (!this.nodes.has(id)) {
      this.nodes.set(id, { id, label });
      this.adjacencyList.set(id, []);
    }
  }

  addEdge(id: string, source: string, target: string, weight: number = 1, directed: boolean = false): void {
    this.addNode(source);
    this.addNode(target);

    const edge: GraphEdge = { id, source, target, weight, directed };
    this.edges.set(id, edge);

    this.adjacencyList.get(source)!.push({ target, weight, edgeId: id });
    if (!directed) {
      this.adjacencyList.get(target)!.push({ target: source, weight, edgeId: id });
    }
  }

  // --- Graph Representations ---

  getAdjacencyMatrix(): { labels: string[]; matrix: number[][] } {
    const labels = Array.from(this.nodes.keys()).sort();
    const indexMap = new Map<string, number>();
    labels.forEach((l, i) => indexMap.set(l, i));

    const n = labels.length;
    const matrix: number[][] = Array.from({ length: n }, () => Array(n).fill(0));

    for (const edge of this.edges.values()) {
      const u = indexMap.get(edge.source)!;
      const v = indexMap.get(edge.target)!;
      matrix[u][v] += 1;
      if (!edge.directed && u !== v) {
        matrix[v][u] += 1;
      }
    }

    return { labels, matrix };
  }

  getIncidenceMatrix(): { nodeLabels: string[]; edgeLabels: string[]; matrix: number[][] } {
    const nodeLabels = Array.from(this.nodes.keys()).sort();
    const edgeLabels = Array.from(this.edges.keys()).sort();

    const nodeIndex = new Map<string, number>();
    nodeLabels.forEach((l, i) => nodeIndex.set(l, i));

    const n = nodeLabels.length;
    const m = edgeLabels.length;
    const matrix: number[][] = Array.from({ length: n }, () => Array(m).fill(0));

    edgeLabels.forEach((eId, j) => {
      const edge = this.edges.get(eId)!;
      const u = nodeIndex.get(edge.source)!;
      const v = nodeIndex.get(edge.target)!;

      if (edge.directed) {
        // Directed: source is +1, target is -1 (standard convention)
        matrix[u][j] = 1;
        matrix[v][j] = -1;
      } else {
        // Undirected: both are 1
        matrix[u][j] = 1;
        matrix[v][j] = 1;
      }
    });

    return { nodeLabels, edgeLabels, matrix };
  }

  // --- Vertex Degrees ---

  getDegree(nodeId: string): { total: number; inDegree: number; outDegree: number } {
    let inDegree = 0;
    let outDegree = 0;

    for (const edge of this.edges.values()) {
      if (edge.directed) {
        if (edge.source === nodeId) outDegree++;
        if (edge.target === nodeId) inDegree++;
      } else {
        if (edge.source === nodeId) outDegree++;
        if (edge.target === nodeId) outDegree++; // counts in undirected
      }
    }

    return {
      total: inDegree + outDegree,
      inDegree,
      outDegree
    };
  }

  // --- Connected Components (Undirected / Weakly Connected) ---

  getConnectedComponents(): string[][] {
    const visited = new Set<string>();
    const components: string[][] = [];

    for (const nodeId of this.nodes.keys()) {
      if (!visited.has(nodeId)) {
        const comp: string[] = [];
        const queue: string[] = [nodeId];
        visited.add(nodeId);

        while (queue.length > 0) {
          const curr = queue.shift()!;
          comp.push(curr);

          // Find all neighbors regardless of direction for weak connectivity
          const neighbors = new Set<string>();
          for (const edge of this.edges.values()) {
            if (edge.source === curr) neighbors.add(edge.target);
            if (!edge.directed && edge.target === curr) neighbors.add(edge.source);
            if (edge.directed && edge.target === curr) neighbors.add(edge.source); // weak
          }

          for (const nbr of neighbors) {
            if (!visited.has(nbr)) {
              visited.add(nbr);
              queue.push(nbr);
            }
          }
        }
        components.push(comp);
      }
    }

    return components;
  }

  // --- Dijkstra's Shortest Path ---

  findShortestPath(startId: string, endId: string): { path: string[]; distance: number; edges: string[] } | null {
    if (!this.nodes.has(startId) || !this.nodes.has(endId)) return null;

    const distances = new Map<string, number>();
    const previous = new Map<string, { node: string; edgeId: string } | null>();
    const unvisited = new Set<string>();

    for (const nodeId of this.nodes.keys()) {
      distances.set(nodeId, nodeId === startId ? 0 : Infinity);
      previous.set(nodeId, null);
      unvisited.add(nodeId);
    }

    while (unvisited.size > 0) {
      // Find min distance node
      let current: string | null = null;
      let minDistance = Infinity;

      for (const node of unvisited) {
        const d = distances.get(node)!;
        if (d < minDistance) {
          minDistance = d;
          current = node;
        }
      }

      if (current === null || minDistance === Infinity) break;
      if (current === endId) break;

      unvisited.delete(current);

      const neighbors = this.adjacencyList.get(current) || [];
      for (const edge of neighbors) {
        if (!unvisited.has(edge.target)) continue;
        const alt = distances.get(current)! + edge.weight;
        if (alt < distances.get(edge.target)!) {
          distances.set(edge.target, alt);
          previous.set(edge.target, { node: current, edgeId: edge.edgeId });
        }
      }
    }

    if (distances.get(endId) === Infinity) return null;

    // Reconstruct path
    const path: string[] = [];
    const edges: string[] = [];
    let curr: string | null = endId;

    while (curr !== null) {
      path.unshift(curr);
      const prev = previous.get(curr);
      if (prev) {
        edges.unshift(prev.edgeId);
        curr = prev.node;
      } else {
        curr = null;
      }
    }

    return { path, distance: distances.get(endId)!, edges };
  }

  // --- Eulerian Path and Tour Verification ---
  // Undirected: Connected, and either 0 (circuit) or 2 (trail) vertices have odd degree.
  // Directed: Strongly connected, and in_deg = out_deg for all (circuit) or start has out = in + 1, end has in = out + 1.

  checkEulerian(): {
    hasTour: boolean;
    hasTrail: boolean;
    oddDegreeVertices: string[];
    explanation: string;
  } {
    const isDirected = Array.from(this.edges.values()).some(e => e.directed);

    if (!isDirected) {
      const oddVertices: string[] = [];
      for (const nodeId of this.nodes.keys()) {
        const deg = this.adjacencyList.get(nodeId)?.length || 0;
        if (deg % 2 !== 0) {
          oddVertices.push(nodeId);
        }
      }

      const hasTour = oddVertices.length === 0 && this.edges.size > 0;
      const hasTrail = (oddVertices.length === 0 || oddVertices.length === 2) && this.edges.size > 0;

      let explanation = '';
      if (hasTour) {
        explanation = 'Eulerian Circuit exists: all vertices have even degree.';
      } else if (hasTrail) {
        explanation = `Eulerian Trail exists: exactly 2 vertices have odd degree (${oddVertices.join(', ')}).`;
      } else {
        explanation = `No Eulerian Trail: ${oddVertices.length} vertices have odd degree (must be 0 or 2).`;
      }

      return { hasTour, hasTrail, oddDegreeVertices: oddVertices, explanation };
    } else {
      // Directed Eulerian check
      let startNode: string | null = null;
      let endNode: string | null = null;
      let balanced = 0;

      for (const nodeId of this.nodes.keys()) {
        const { inDegree, outDegree } = this.getDegree(nodeId);
        if (inDegree === outDegree) {
          balanced++;
        } else if (outDegree === inDegree + 1) {
          if (!startNode) startNode = nodeId;
          else return { hasTour: false, hasTrail: false, oddDegreeVertices: [nodeId], explanation: 'Multiple sources detected.' };
        } else if (inDegree === outDegree + 1) {
          if (!endNode) endNode = nodeId;
          else return { hasTour: false, hasTrail: false, oddDegreeVertices: [nodeId], explanation: 'Multiple sinks detected.' };
        } else {
          return { hasTour: false, hasTrail: false, oddDegreeVertices: [nodeId], explanation: `Degree imbalance at ${nodeId}.` };
        }
      }

      const hasTour = balanced === this.nodes.size && this.edges.size > 0;
      const hasTrail = (hasTour || (startNode !== null && endNode !== null)) && this.edges.size > 0;

      return {
        hasTour,
        hasTrail,
        oddDegreeVertices: [startNode, endNode].filter(Boolean) as string[],
        explanation: hasTour 
          ? 'Directed Euler Circuit: in-degree equals out-degree for every vertex.' 
          : hasTrail 
          ? `Directed Euler Trail from ${startNode} to ${endNode}.` 
          : 'Directed graph does not satisfy Eulerian degree criteria.'
      };
    }
  }

  // --- Hamiltonian Path (Exact backtracking for graphs up to 16 nodes) ---

  findHamiltonianPath(): string[] | null {
    const nodeList = Array.from(this.nodes.keys());
    const n = nodeList.length;
    if (n === 0) return null;
    if (n === 1) return [nodeList[0]];

    const visited = new Set<string>();
    const path: string[] = [];

    const backtrack = (curr: string): boolean => {
      path.push(curr);
      visited.add(curr);

      if (path.length === n) return true;

      const neighbors = this.adjacencyList.get(curr) || [];
      for (const edge of neighbors) {
        if (!visited.has(edge.target)) {
          if (backtrack(edge.target)) return true;
        }
      }

      visited.delete(curr);
      path.pop();
      return false;
    };

    for (const start of nodeList) {
      visited.clear();
      path.length = 0;
      if (backtrack(start)) return path;
    }

    return null;
  }

  // --- Bipartite Graph & Odd Cycle Detection ---
  // Theorem: A graph is bipartite <=> it contains NO odd-length cycle <=> it is 2-colorable.

  checkBipartite(): {
    isBipartite: boolean;
    partitionA: string[];
    partitionB: string[];
    oddCycle: string[] | null;
    explanation: string;
  } {
    const color = new Map<string, number>(); // 0 or 1
    const parent = new Map<string, string | null>();
    let oddCycle: string[] | null = null;

    for (const startNode of this.nodes.keys()) {
      if (color.has(startNode)) continue;

      const queue: string[] = [startNode];
      color.set(startNode, 0);
      parent.set(startNode, null);

      while (queue.length > 0 && !oddCycle) {
        const u = queue.shift()!;
        const neighbors = this.adjacencyList.get(u) || [];

        for (const edge of neighbors) {
          const v = edge.target;
          if (!color.has(v)) {
            color.set(v, 1 - color.get(u)!);
            parent.set(v, u);
            queue.push(v);
          } else if (color.get(v) === color.get(u)) {
            // Found conflict: same color neighbor implies an odd-length cycle!
            oddCycle = [u, v];
            break;
          }
        }
      }

      if (oddCycle) break;
    }

    if (oddCycle) {
      return {
        isBipartite: false,
        partitionA: [],
        partitionB: [],
        oddCycle,
        explanation: 'Graph is NOT bipartite because an odd-length cycle was detected (same color conflict between adjacent vertices).'
      };
    }

    const partitionA: string[] = [];
    const partitionB: string[] = [];
    for (const [nodeId, c] of color.entries()) {
      if (c === 0) partitionA.push(nodeId);
      else partitionB.push(nodeId);
    }

    return {
      isBipartite: true,
      partitionA,
      partitionB,
      oddCycle: null,
      explanation: 'Graph is bipartite (2-colorable) with no odd-length cycles. Vertices partitioned into disjoint independent sets A and B.'
    };
  }

  // --- Bipartite Maximum Matching (Augmenting Path / Kuhn's Algorithm) ---

  findMaximumBipartiteMatching(leftSet: string[], rightSet: string[], compatibility: (left: string, right: string) => boolean): {
    matching: { left: string; right: string }[];
    unmatchedLeft: string[];
    unmatchedRight: string[];
    size: number;
  } {
    const matchRight = new Map<string, string>(); // right -> left

    const tryKuhn = (u: string, visited: Set<string>): boolean => {
      for (const v of rightSet) {
        if (compatibility(u, v) && !visited.has(v)) {
          visited.add(v);
          if (!matchRight.has(v) || tryKuhn(matchRight.get(v)!, visited)) {
            matchRight.set(v, u);
            return true;
          }
        }
      }
      return false;
    };

    const matchedLeft = new Set<string>();
    for (const u of leftSet) {
      const visited = new Set<string>();
      if (tryKuhn(u, visited)) {
        matchedLeft.add(u);
      }
    }

    const matching: { left: string; right: string }[] = [];
    for (const [v, u] of matchRight.entries()) {
      matching.push({ left: u, right: v });
    }

    const unmatchedLeft = leftSet.filter(l => !matchedLeft.has(l));
    const matchedRightSet = new Set(matchRight.keys());
    const unmatchedRight = rightSet.filter(r => !matchedRightSet.has(r));

    return {
      matching,
      unmatchedLeft,
      unmatchedRight,
      size: matching.length
    };
  }

  // --- Graph Coloring (Welsh-Powell Greedy) ---

  colorGraph(): { colors: Map<string, number>; chromaticNumber: number } {
    // Sort vertices by descending degree
    const sortedNodes = Array.from(this.nodes.keys()).sort((a, b) => {
      return (this.adjacencyList.get(b)?.length || 0) - (this.adjacencyList.get(a)?.length || 0);
    });

    const colors = new Map<string, number>();

    for (const node of sortedNodes) {
      const neighbors = this.adjacencyList.get(node) || [];
      const neighborColors = new Set<number>();
      for (const edge of neighbors) {
        if (colors.has(edge.target)) {
          neighborColors.add(colors.get(edge.target)!);
        }
      }

      let c = 0;
      while (neighborColors.has(c)) {
        c++;
      }
      colors.set(node, c);
    }

    const chromaticNumber = Math.max(...Array.from(colors.values()), -1) + 1;
    return { colors, chromaticNumber };
  }

  // --- Planarity Edge Bound Theorem ---
  // Theorem: For any connected simple planar graph with V >= 3 vertices, E <= 3V - 6.
  // Triangle-free planar graph: E <= 2V - 4.

  checkPlanarBounds(): {
    v: number;
    e: number;
    maxPlanarEdges: number;
    satisfiesBound: boolean;
    explanation: string;
  } {
    const v = this.nodes.size;
    const e = this.edges.size;

    if (v < 3) {
      return {
        v,
        e,
        maxPlanarEdges: 3,
        satisfiesBound: true,
        explanation: 'For V < 3, the graph is trivially planar.'
      };
    }

    const maxPlanarEdges = 3 * v - 6;
    const satisfiesBound = e <= maxPlanarEdges;

    return {
      v,
      e,
      maxPlanarEdges,
      satisfiesBound,
      explanation: satisfiesBound
        ? `Graph has ${e} edges <= 3(${v}) - 6 = ${maxPlanarEdges}. Satisfies Euler's necessary condition for planarity.`
        : `Graph has ${e} edges > 3(${v}) - 6 = ${maxPlanarEdges}. Violates Euler's edge bound: definitely non-planar!`
    };
  }
}

