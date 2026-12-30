// =========================================================================
// ALGORITHM METADATA (12 Algorithms from IN2010 Handouts 05, 06, 07)
// =========================================================================
const ALGOS = [
  {
    id: "dfs", short: "DFS", name: "DFS (Depth-First Search)",
    ds: "Stack (LIFO) + Visited Set", time: "O(|V| + |E|)",
    idea: "Explore as deep as possible along one branch using a LIFO stack before backtracking.",
    steps: [
      "Push start node onto the Stack.",
      "Pop the top node u; if unvisited, mark u visited.",
      "Push u's unvisited neighbors onto the Stack.",
      "Repeat until the Stack is empty."
    ]
  },
  {
    id: "bfs", short: "BFS", name: "BFS (Breadth-First Search)",
    ds: "Queue (FIFO) + Visited Set", time: "O(|V| + |E|)",
    idea: "Visit nodes layer by layer in order of distance from the start using a FIFO queue.",
    steps: [
      "Enqueue start node and mark it visited.",
      "Dequeue the front node u.",
      "Enqueue each unvisited neighbor of u and mark visited.",
      "Repeat until the Queue is empty."
    ]
  },
  {
    id: "topindeg", short: "TopSort (In-Deg)", name: "Topological Sort (In-Degree / Kahn's)",
    ds: "In-Degree Map + Stack", time: "O(|V| + |E|)",
    idea: "Repeatedly remove a node with indegree 0 and decrement its neighbors' indegrees.",
    steps: [
      "Compute indegree for all nodes; push indegree-0 nodes to Stack.",
      "Pop node u and append u to the output list.",
      "Decrement indegree of each neighbor; push any that hit 0.",
      "Repeat until Stack is empty."
    ]
  },
  {
    id: "topdfs", short: "TopSort (DFS)", name: "Topological Sort (DFS)",
    ds: "Call Stack + Finish Stack", time: "O(|V| + |E|)",
    idea: "Run DFS and push each node onto a Finish Stack when all its outgoing paths are done.",
    steps: [
      "Start DFS from an unvisited node.",
      "Recursively visit all unvisited outgoing neighbors.",
      "When a node finishes, push it to the Finish Stack.",
      "Reverse of Finish Stack is a valid topological order."
    ]
  },
  {
    id: "dijkstra", short: "Dijkstra", name: "Dijkstra's Algorithm",
    ds: "Priority Queue (Min-Heap) + Distance Map", time: "O((|V| + |E|) log |V|)",
    idea: "Greedily finalize the closest unvisited node using a min-priority queue for non-negative weights.",
    steps: [
      "Set dist[A]=0, others=∞; insert (A, 0) in Priority Queue.",
      "RemoveMin node u from Priority Queue.",
      "Relax each outgoing edge (u, v): update dist[v] if shorter."
    ]
  },
  {
    id: "bellmanford", short: "Bellman-Ford", name: "Bellman-Ford Algorithm",
    ds: "Distance Map + Edge List", time: "O(|V| · |E|)",
    idea: "Relax every edge |V|−1 times to handle negative weights and detect negative cycles.",
    steps: [
      "Set dist[A]=0, others=∞.",
      "Repeat |V|−1 times: relax every edge (u, v).",
      "One extra pass checks if any edge can still reduce dist[]."
    ]
  },
  {
    id: "dagsp", short: "DAG Shortest", name: "DAG Shortest Paths",
    ds: "Topological Order Queue + Distance Map", time: "O(|V| + |E|)",
    idea: "Process nodes in topological order so each node is relaxed exactly once in linear time.",
    steps: [
      "Set dist[A]=0, others=∞.",
      "Compute topological order of the DAG.",
      "Dequeue each u in order and relax its outgoing edges."
    ]
  },
  {
    id: "prim", short: "Prim's", name: "Prim's Algorithm (MST)",
    ds: "Priority Queue + MST Parents Map", time: "O(|E| log |V|)",
    idea: "Grow one minimum spanning tree by always adding the cheapest edge crossing from inside T to outside T.",
    steps: [
      "Start with T={A} and add edges from A to Priority Queue.",
      "Pick the cheapest edge (p, u) connecting T to an outside node u.",
      "Add u to T and insert u's outgoing edges to PQ."
    ]
  },
  {
    id: "kruskal", short: "Kruskal's", name: "Kruskal's Algorithm (MST)",
    ds: "Sorted Edge List + Union-Find", time: "O(|E| log |E|)",
    idea: "Scan all edges from lightest to heaviest, adding each edge that does not create a cycle.",
    steps: [
      "Sort all edges in ascending order of weight.",
      "For each edge (u, v), check if u and v are in different sets.",
      "If yes, add edge and union sets; otherwise skip (cycle)."
    ]
  },
  {
    id: "boruvka", short: "Borůvka's", name: "Borůvka's Algorithm (MST)",
    ds: "Components List + MST Edges", time: "O(|E| log |V|)",
    idea: "In each round, every connected component simultaneously picks its cheapest outgoing edge and merges.",
    steps: [
      "Start with each node as its own component.",
      "Each component finds its lightest edge to another component.",
      "Add all chosen edges and merge components until 1 remains."
    ]
  },
  {
    id: "sep", short: "Sep. Vertices", name: "Separation Vertices (2-Connected)",
    ds: "Depth & Low Maps + DFS Tree", time: "O(|V| + |E|)",
    idea: "Use DFS depth[u] and low[u] values to spot vertices whose removal disconnects the graph.",
    steps: [
      "Compute depth[u] when entering u via DFS.",
      "Update low[u] using back edges and children's low values.",
      "Non-root u is a separation vertex if depth[u] ≤ low[v] for a child v."
    ]
  },
  {
    id: "kosaraju", short: "Kosaraju", name: "Kosaraju's Algorithm (SCC)",
    ds: "Finish Stack + Reversed Graph (G_r)", time: "O(|V| + |E|)",
    idea: "Find strongly connected components in two DFS passes using the reversed graph G_r.",
    steps: [
      "Phase 1: Run DFS on G to build the Finish Stack.",
      "Phase 2: Reverse all edges to form G_r.",
      "Phase 3: Pop nodes from Finish Stack and run DFS on G_r."
    ]
  }
];

// =========================================================================
// GRAPHS
// =========================================================================
const G_TRAVERSAL = {
  directed: false, label: "Undirected Graph (A–G)", r: 22,
  nodes: [
    { id: "A", x: 90, y: 195 }, { id: "B", x: 175, y: 295 },
    { id: "C", x: 255, y: 195 }, { id: "D", x: 175, y: 100 },
    { id: "E", x: 280, y: 50 }, { id: "F", x: 370, y: 135 },
    { id: "G", x: 465, y: 135 }
  ],
  edges: [
    { id: "A-B", u: "A", v: "B" }, { id: "A-C", u: "A", v: "C" },
    { id: "A-D", u: "A", v: "D" }, { id: "B-C", u: "B", v: "C" },
    { id: "C-D", u: "C", v: "D" }, { id: "C-F", u: "C", v: "F" },
    { id: "D-E", u: "D", v: "E" }, { id: "E-F", u: "E", v: "F" },
    { id: "F-G", u: "F", v: "G" }
  ]
};

const G_DAG_TOP = {
  directed: true, label: "Course Prerequisite DAG", r: 27,
  nodes: [
    { id: "IN1150", x: 115, y: 55 }, { id: "IN1000", x: 310, y: 55 },
    { id: "IN2080", x: 115, y: 148 }, { id: "IN1010", x: 270, y: 148 },
    { id: "IN2040", x: 430, y: 148 }, { id: "IN2010", x: 270, y: 238 },
    { id: "IN3040", x: 175, y: 316 }, { id: "IN3130", x: 370, y: 316 }
  ],
  edges: [
    { id: "IN1150-IN2080", u: "IN1150", v: "IN2080" },
    { id: "IN1000-IN1010", u: "IN1000", v: "IN1010" },
    { id: "IN1000-IN2040", u: "IN1000", v: "IN2040" },
    { id: "IN1010-IN2010", u: "IN1010", v: "IN2010" },
    { id: "IN2010-IN3040", u: "IN2010", v: "IN3040" },
    { id: "IN2010-IN3130", u: "IN2010", v: "IN3130" }
  ]
};

const G_DIJKSTRA = {
  directed: true, weighted: true, label: "Weighted Directed Graph (A–E)", r: 22,
  nodes: [
    { id: "A", x: 75, y: 180 }, { id: "B", x: 245, y: 75 },
    { id: "C", x: 445, y: 75 }, { id: "D", x: 445, y: 285 },
    { id: "E", x: 245, y: 285 }
  ],
  edges: [
    { id: "A-B", u: "A", v: "B", w: 10 }, { id: "A-E", u: "A", v: "E", w: 3 },
    { id: "B-C", u: "B", v: "C", w: 2 }, { id: "B-E", u: "B", v: "E", w: 4, curve: -24 },
    { id: "E-B", u: "E", v: "B", w: 1, curve: -24 }, { id: "E-C", u: "E", v: "C", w: 8 },
    { id: "E-D", u: "E", v: "D", w: 2 }, { id: "C-D", u: "C", v: "D", w: 9, curve: -24 },
    { id: "D-C", u: "D", v: "C", w: 7, curve: -24 }
  ]
};

const G_BELLMAN = {
  directed: true, weighted: true, label: "Directed Graph with Negative Edge", r: 24,
  nodes: [
    { id: "A", x: 115, y: 110 }, { id: "B", x: 420, y: 110 }, { id: "C", x: 268, y: 280 }
  ],
  edges: [
    { id: "A-B", u: "A", v: "B", w: 3 },
    { id: "A-C", u: "A", v: "C", w: 1 },
    { id: "B-C", u: "B", v: "C", w: -3 }
  ]
};

const G_DAG_SP = {
  directed: true, weighted: true, label: "Weighted DAG (A–F)", r: 22,
  nodes: [
    { id: "A", x: 75, y: 180 }, { id: "B", x: 205, y: 80 }, { id: "C", x: 205, y: 280 },
    { id: "D", x: 350, y: 115 }, { id: "E", x: 350, y: 255 }, { id: "F", x: 465, y: 180 }
  ],
  edges: [
    { id: "A-B", u: "A", v: "B", w: 5 }, { id: "A-C", u: "A", v: "C", w: 2 },
    { id: "B-D", u: "B", v: "D", w: 3 }, { id: "C-B", u: "C", v: "B", w: 1 },
    { id: "C-E", u: "C", v: "E", w: 6 }, { id: "D-E", u: "D", v: "E", w: 1 },
    { id: "D-F", u: "D", v: "F", w: 4 }, { id: "E-F", u: "E", v: "F", w: 2 }
  ]
};

const G_MST = {
  directed: false, weighted: true, label: "Weighted Undirected Graph (A–G)", r: 22,
  nodes: [
    { id: "A", x: 75, y: 180 }, { id: "B", x: 185, y: 72 }, { id: "C", x: 355, y: 72 },
    { id: "D", x: 355, y: 288 }, { id: "E", x: 185, y: 288 }, { id: "F", x: 465, y: 180 },
    { id: "G", x: 270, y: 180 }
  ],
  edges: [
    { id: "B-G", u: "B", v: "G", w: 1 }, { id: "D-E", u: "D", v: "E", w: 1 },
    { id: "A-G", u: "A", v: "G", w: 2 }, { id: "B-C", u: "B", v: "C", w: 2 },
    { id: "C-G", u: "C", v: "G", w: 3 }, { id: "A-B", u: "A", v: "B", w: 4 },
    { id: "D-G", u: "D", v: "G", w: 4 }, { id: "A-E", u: "A", v: "E", w: 5 },
    { id: "D-F", u: "D", v: "F", w: 6 }, { id: "F-G", u: "F", v: "G", w: 7 },
    { id: "E-G", u: "E", v: "G", w: 8 }, { id: "C-F", u: "C", v: "F", w: 10 }
  ]
};

const G_SEP = {
  directed: true, label: "DFS Tree & Back Edges (A–G)", r: 22,
  nodes: [
    { id: "A", x: 295, y: 45 }, { id: "B", x: 175, y: 108 }, { id: "C", x: 110, y: 195 },
    { id: "D", x: 295, y: 195 }, { id: "E", x: 215, y: 275 }, { id: "F", x: 385, y: 275 },
    { id: "G", x: 110, y: 315 }
  ],
  edges: [
    { id: "A-B", u: "A", v: "B" }, { id: "B-C", u: "B", v: "C" },
    { id: "C-G", u: "C", v: "G" }, { id: "C-D", u: "C", v: "D" },
    { id: "D-A", u: "D", v: "A", dashed: true }, { id: "D-E", u: "D", v: "E" },
    { id: "E-F", u: "E", v: "F" }, { id: "F-D", u: "F", v: "D", dashed: true }
  ]
};

const G_SCC = {
  directed: true, label: "Directed Graph G (A–H)", r: 22,
  nodes: [
    { id: "A", x: 75, y: 100 }, { id: "B", x: 195, y: 100 },
    { id: "C", x: 335, y: 100 }, { id: "D", x: 465, y: 100 },
    { id: "E", x: 75, y: 260 }, { id: "F", x: 195, y: 260 },
    { id: "G", x: 335, y: 260 }, { id: "H", x: 465, y: 260 }
  ],
  edges: [
    { id: "A-B", u: "A", v: "B" }, { id: "B-E", u: "B", v: "E" }, { id: "E-A", u: "E", v: "A" },
    { id: "B-C", u: "B", v: "C" }, { id: "B-F", u: "B", v: "F" }, { id: "E-F", u: "E", v: "F" },
    { id: "C-D", u: "C", v: "D", bi: true }, { id: "D-H", u: "D", v: "H", bi: true },
    { id: "C-G", u: "C", v: "G" }, { id: "H-G", u: "H", v: "G" }, { id: "F-G", u: "F", v: "G", bi: true }
  ]
};

// =========================================================================
// HELPERS & GLOBAL STATE
// =========================================================================
let currentAlgo = "dfs";
let state = null;
let frames = [];
let frameIdx = 0;
let steps = 0;
let mistakes = 0;
let hintOn = false;
let autoTimer = null;

const $ = id => document.getElementById(id);

function getNeighbors(graph, u) {
  const res = [];
  graph.edges.forEach(e => {
    if (e.u === u) res.push({ v: e.v, eid: e.id });
    else if (!graph.directed && e.v === u) res.push({ v: e.u, eid: e.id });
  });
  return res.sort((a, b) => a.v.localeCompare(b.v));
}

function flash(type) {
  const bar = $("promptBar");
  bar.classList.remove("flash-ok", "flash-err");
  void bar.offsetWidth;
  bar.classList.add(type === "ok" ? "flash-ok" : "flash-err");
  setTimeout(() => bar.classList.remove("flash-ok", "flash-err"), 420);
}

function stopAuto() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
    $("autoBtn").textContent = "Auto-Play";
  }
}

function ufFind(p, x) {
  while (p[x] !== x) x = p[x];
  return x;
}

// =========================================================================
// WALKTHROUGH FRAME BUILDERS
// =========================================================================
function buildTopDfsFrames() {
  return [
    { graph: G_DAG_TOP, call: ["IN1150"], visited: ["IN1150"], finish: [], msg: "DFS starts at IN1150. Push IN1150 onto Call Stack." },
    { graph: G_DAG_TOP, call: ["IN1150", "IN2080"], visited: ["IN1150", "IN2080"], finish: [], msg: "Follow edge IN1150 → IN2080." },
    { graph: G_DAG_TOP, call: ["IN1150"], visited: ["IN1150", "IN2080"], finish: ["IN2080"], msg: "IN2080 has no outgoing edges → Finish & push to Finish Stack." },
    { graph: G_DAG_TOP, call: [], visited: ["IN1150", "IN2080"], finish: ["IN2080", "IN1150"], msg: "IN1150 finished → push to Finish Stack." },
    { graph: G_DAG_TOP, call: ["IN1000", "IN1010", "IN2010", "IN3040"], visited: ["IN1150", "IN2080", "IN1000", "IN1010", "IN2010", "IN3040"], finish: ["IN2080", "IN1150"], msg: "Next unvisited IN1000 → dive to IN1010 → IN2010 → IN3040." },
    { graph: G_DAG_TOP, call: ["IN1000", "IN1010", "IN2010"], visited: ["IN1150", "IN2080", "IN1000", "IN1010", "IN2010", "IN3040"], finish: ["IN2080", "IN1150", "IN3040"], msg: "IN3040 finished → push to Finish Stack." },
    { graph: G_DAG_TOP, call: ["IN1000", "IN1010", "IN2010", "IN3130"], visited: ["IN1150", "IN2080", "IN1000", "IN1010", "IN2010", "IN3040", "IN3130"], finish: ["IN2080", "IN1150", "IN3040"], msg: "Visit sibling IN3130 from IN2010." },
    { graph: G_DAG_TOP, call: ["IN1000"], visited: ["IN1150", "IN2080", "IN1000", "IN1010", "IN2010", "IN3040", "IN3130"], finish: ["IN2080", "IN1150", "IN3040", "IN3130", "IN2010", "IN1010"], msg: "Backtrack & finish IN3130, IN2010, IN1010." },
    { graph: G_DAG_TOP, call: [], visited: G_DAG_TOP.nodes.map(n => n.id), finish: ["IN2080", "IN1150", "IN3040", "IN3130", "IN2010", "IN1010", "IN2040", "IN1000"], msg: "Visit IN2040, finish IN2040 & IN1000. Reverse Finish Stack = Topological Order!" }
  ];
}

function buildDijkstraFrames() {
  const dist = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity };
  const done = [];
  const pq = [{ n: "A", d: 0 }];
  const relaxed = [];
  const out = [{ graph: G_DIJKSTRA, dist: { ...dist }, pq: [...pq], done: [], active: null, activeEdges: [], relaxed: [], msg: "Initialize dist[A]=0, others=∞. Push (A, 0) to Priority Queue." }];

  while (pq.length) {
    pq.sort((a, b) => a.d - b.d);
    const cur = pq.shift();
    if (done.includes(cur.n)) continue;
    done.push(cur.n);
    const outE = G_DIJKSTRA.edges.filter(e => e.u === cur.n);
    const upd = [];
    outE.forEach(e => {
      const nd = dist[cur.n] + e.w;
      if (nd < dist[e.v]) {
        dist[e.v] = nd;
        pq.push({ n: e.v, d: nd });
        relaxed.push(e.id);
        upd.push(`${e.v}→${nd}`);
      }
    });
    out.push({
      graph: G_DIJKSTRA, dist: { ...dist }, pq: pq.slice().sort((a, b) => a.d - b.d),
      done: [...done], active: cur.n, activeEdges: outE.map(e => e.id), relaxed: [...relaxed],
      msg: `RemoveMin (${cur.n}, ${cur.d}). ${upd.length ? "Relaxed: " + upd.join(", ") + "." : "No updates."}`
    });
  }
  out.push({ graph: G_DIJKSTRA, dist: { ...dist }, pq: [], done: [...done], active: null, activeEdges: [], relaxed: [...relaxed], msg: "Done! Priority Queue is empty; all shortest paths finalized." });
  return out;
}

function buildBellmanFrames() {
  const dist = { A: 0, B: Infinity, C: Infinity };
  const out = [{ graph: G_BELLMAN, dist: { ...dist }, pass: "Init", changed: [], msg: "Initialize dist[A]=0, dist[B]=∞, dist[C]=∞. Note negative edge B → C (−3)." }];
  for (let p = 1; p <= 2; p++) {
    const changed = [];
    G_BELLMAN.edges.forEach(e => {
      if (dist[e.u] + e.w < dist[e.v]) {
        dist[e.v] = dist[e.u] + e.w;
        changed.push(e.id);
      }
    });
    out.push({ graph: G_BELLMAN, dist: { ...dist }, pass: `Pass ${p} / 2`, changed, msg: `Pass ${p}: Relaxed all edges. ${p === 2 ? "B → C updated dist[C] to 0!" : "Updated direct neighbors."}` });
  }
  out.push({ graph: G_BELLMAN, dist: { ...dist }, pass: "Check Pass (OK)", changed: [], msg: "Extra check: no edge can decrease further → No negative cycle detected!" });
  return out;
}

function buildDagSpFrames() {
  const topo = ["A", "C", "B", "D", "E", "F"];
  const dist = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
  const done = [];
  const relaxed = [];
  const out = [{ graph: G_DAG_SP, topo: [...topo], done: [], dist: { ...dist }, active: null, relaxed: [], msg: "Start with Topological Order Queue: [A, C, B, D, E, F]." }];
  topo.forEach((u, i) => {
    done.push(u);
    const upd = [];
    G_DAG_SP.edges.filter(e => e.u === u).forEach(e => {
      if (dist[u] + e.w < dist[e.v]) {
        dist[e.v] = dist[u] + e.w;
        relaxed.push(e.id);
        upd.push(`${e.v}→${dist[e.v]}`);
      }
    });
    out.push({
      graph: G_DAG_SP, topo: topo.slice(i + 1), done: [...done], dist: { ...dist },
      active: u, relaxed: [...relaxed],
      msg: `Dequeue ${u}. ${upd.length ? "Relaxed: " + upd.join(", ") + "." : "No outgoing updates."}`
    });
  });
  return out;
}

function buildBoruvkaFrames() {
  return [
    {
      graph: G_MST, round: 0, mst: [],
      comps: [["A"], ["B"], ["C"], ["D"], ["E"], ["F"], ["G"]],
      msg: "Start: 7 separate components (one per node)."
    },
    {
      graph: G_MST, round: 1, mst: ["A-G", "B-G", "B-C", "D-E", "D-F"],
      comps: [["A", "B", "C", "G"], ["D", "E", "F"]],
      msg: "Round 1: Each component picks its cheapest outgoing edge (A-G:2, B-G:1, C-B:2, D-E:1, F-D:6). Merged into 2 components!"
    },
    {
      graph: G_MST, round: 2, mst: ["A-G", "B-G", "B-C", "D-E", "D-F", "D-G"],
      comps: [["A", "B", "C", "D", "E", "F", "G"]],
      msg: "Round 2: Cheapest edge between the 2 components is D-G (weight 4). 1 component left → MST weight 16!"
    }
  ];
}

function buildSepFrames() {
  return [
    { graph: G_SEP, active: "A", dl: { A: [0, 0] }, seps: [], msg: "Enter root A: depth=0, low=0." },
    { graph: G_SEP, active: "B", dl: { A: [0, 0], B: [1, 1] }, seps: [], msg: "Enter B from A: depth=1, low=1." },
    { graph: G_SEP, active: "C", dl: { A: [0, 0], B: [1, 1], C: [2, 2] }, seps: [], msg: "Enter C from B: depth=2, low=2." },
    { graph: G_SEP, active: "G", dl: { A: [0, 0], B: [1, 1], C: [2, 2], G: [3, 3] }, seps: ["C"], msg: "Child G has low[G]=3 ≥ depth[C]=2 → C is a Separation Vertex!" },
    { graph: G_SEP, active: "D", dl: { A: [0, 0], B: [1, 1], C: [2, 2], G: [3, 3], D: [3, 0] }, seps: ["C"], msg: "Back edge D → A pulls low[D] down to 0." },
    { graph: G_SEP, active: "F", dl: { A: [0, 0], B: [1, 1], C: [2, 2], G: [3, 3], D: [3, 0], E: [4, 3], F: [5, 3] }, seps: ["C", "D"], msg: "Back edge F → D sets low[F]=3, low[E]=3 ≥ depth[D]=3 → D is a Separation Vertex!" },
    { graph: G_SEP, active: null, dl: { A: [0, 0], B: [1, 0], C: [2, 0], G: [3, 3], D: [3, 0], E: [4, 3], F: [5, 3] }, seps: ["C", "D"], msg: "Done! Separation vertices found: C and D." }
  ];
}

function buildKosarajuFrames() {
  return [
    { graph: G_SCC, phase: "Phase 1: DFS on G", rev: false, finish: ["G", "F", "H", "D", "C", "E", "B", "A"], colors: {}, msg: "Phase 1 complete: Finish Stack built from DFS on G (top = A)." },
    { graph: G_SCC, phase: "Phase 2: Reverse Graph G_r", rev: true, finish: ["G", "F", "H", "D", "C", "E", "B", "A"], colors: {}, msg: "Phase 2: Reversed all edge directions to form G_r. Toggle G / G_r to inspect!" },
    { graph: G_SCC, phase: "Phase 3: SCC 1 found", rev: true, finish: ["G", "F", "H", "D", "C"], colors: { A: "rose", B: "rose", E: "rose" }, msg: "Pop A on G_r → SCC 1 = {A, B, E}." },
    { graph: G_SCC, phase: "Phase 3: SCC 2 found", rev: true, finish: ["G", "F"], colors: { A: "rose", B: "rose", E: "rose", C: "blue", D: "blue", H: "blue" }, msg: "Pop C on G_r → SCC 2 = {C, D, H}." },
    { graph: G_SCC, phase: "Done: All 3 SCCs", rev: true, finish: [], colors: { A: "rose", B: "rose", E: "rose", C: "blue", D: "blue", H: "blue", F: "emerald", G: "emerald" }, msg: "Pop F on G_r → SCC 3 = {F, G}. All 3 SCCs discovered!" }
  ];
}

// =========================================================================
// INITIALIZE ALGORITHM
// =========================================================================
function selectAlgo(id) {
  stopAuto();
  currentAlgo = id;
  steps = 0;
  mistakes = 0;
  hintOn = false;
  frameIdx = 0;
  frames = [];
  state = null;

  document.querySelectorAll(".pill-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.id === id);
  });

  const meta = ALGOS.find(a => a.id === id);
  $("infoTitle").textContent = meta.name;
  $("infoDsBadge").textContent = meta.ds;
  $("infoTimeBadge").textContent = meta.time;
  $("infoIdea").textContent = meta.idea;
  $("infoSteps").innerHTML = meta.steps.map(s => `<li>${s}</li>`).join("");

  const isInteractive = ["dfs", "bfs", "topindeg", "prim", "kruskal"].includes(id);
  $("mistakeWrap").style.display = isInteractive ? "" : "none";
  $("hintBtn").style.display = isInteractive ? "" : "none";

  if (id === "dfs") {
    state = {
      graph: G_TRAVERSAL,
      stack: ["A"],
      visited: [],
      current: null,
      pending: [],
      treeEdges: [],
      done: false,
      msg: "Click 'Pop Top' to pop A from the Stack and start exploring!"
    };
  } else if (id === "bfs") {
    state = {
      graph: G_TRAVERSAL,
      queue: ["A"],
      visited: ["A"],
      current: null,
      pending: [],
      treeEdges: [],
      done: false,
      msg: "Click 'Dequeue Front' to remove A from the Queue and discover its neighbors!"
    };
  } else if (id === "topindeg") {
    const indeg = {};
    G_DAG_TOP.nodes.forEach(n => indeg[n.id] = 0);
    G_DAG_TOP.edges.forEach(e => indeg[e.v]++);
    const stack = G_DAG_TOP.nodes.filter(n => indeg[n.id] === 0).map(n => n.id);
    state = {
      graph: G_DAG_TOP, indeg, stack, output: [], removed: [], done: false,
      msg: "Click 'Pop Stack' (or click a node with indegree 0) to remove it and update indegrees."
    };
  } else if (id === "prim") {
    state = {
      graph: G_MST, inTree: ["A"], mstEdges: [], total: 0, done: false,
      msg: "Tree T = {A}. Click the cheapest edge in the Priority Queue (or on the graph)."
    };
  } else if (id === "kruskal") {
    const parent = {};
    G_MST.nodes.forEach(n => parent[n.id] = n.id);
    state = {
      graph: G_MST,
      sorted: [...G_MST.edges].sort((a, b) => a.w - b.w),
      mstEdges: [], rejected: [], parent, total: 0, done: false,
      msg: "Click the next cheapest edge in the Sorted Edge List (or on the graph) to add it."
    };
  } else if (id === "topdfs") {
    frames = buildTopDfsFrames();
  } else if (id === "dijkstra") {
    frames = buildDijkstraFrames();
  } else if (id === "bellmanford") {
    frames = buildBellmanFrames();
  } else if (id === "dagsp") {
    frames = buildDagSpFrames();
  } else if (id === "boruvka") {
    frames = buildBoruvkaFrames();
  } else if (id === "sep") {
    frames = buildSepFrames();
  } else if (id === "kosaraju") {
    frames = buildKosarajuFrames();
    state = { revOverride: null };
  }

  render();
}

// =========================================================================
// INTERACTIVE DATA STRUCTURE ACTIONS
// =========================================================================
function dfsPop() {
  if (state.done || state.pending.length > 0 || state.stack.length === 0) return;
  hintOn = false;
  const u = state.stack.pop();
  if (state.visited.includes(u)) {
    state.msg = `${u} was already visited — skipped! Pop the next item.`;
    steps++;
    if (state.stack.length === 0) { state.done = true; state.msg = `Done! DFS visited: ${state.visited.join(" → ")}.`; }
    render(); return;
  }
  state.visited.push(u);
  state.current = u;
  state.pending = getNeighbors(state.graph, u).filter(n => !state.visited.includes(n.v)).map(n => n.v);
  steps++;
  flash("ok");
  if (state.pending.length === 0) {
    if (state.stack.length === 0) {
      state.done = true;
      state.msg = `Done! DFS visited all nodes: ${state.visited.join(" → ")}.`;
    } else {
      state.msg = `Popped & visited ${u} (no unvisited neighbors). Click 'Pop Top' to backtrack.`;
    }
  } else {
    state.msg = `Popped & visited ${u}. Click an unvisited neighbor (${state.pending.join(", ")}) to push onto the Stack!`;
  }
  render();
}

function dfsPushNeighbor(v) {
  if (state.done) return;
  if (state.pending.length === 0) {
    mistakes++; flash("err");
    state.msg = "Click 'Pop Top' first to pop the next node from the Stack!";
    render(); return;
  }
  if (!state.pending.includes(v)) {
    mistakes++; flash("err");
    state.msg = `${v} is not an unvisited neighbor of ${state.current}. Pick from: ${state.pending.join(", ")}.`;
    render(); return;
  }
  hintOn = false;
  const edge = getNeighbors(state.graph, state.current).find(n => n.v === v);
  if (edge) state.treeEdges.push(edge.eid);
  state.stack.push(v);
  state.pending = state.pending.filter(x => x !== v);
  steps++;
  flash("ok");
  if (state.pending.length > 0) {
    state.msg = `Pushed ${v}! Push another neighbor (${state.pending.join(", ")}) or click 'Pop Top' to go deeper.`;
  } else {
    state.msg = `Pushed ${v}! Now click 'Pop Top' to visit the top of the Stack (${state.stack[state.stack.length - 1]}).`;
  }
  render();
}

function bfsDequeue() {
  if (state.done || state.pending.length > 0 || state.queue.length === 0) return;
  hintOn = false;
  const u = state.queue.shift();
  state.current = u;
  state.pending = getNeighbors(state.graph, u).filter(n => !state.visited.includes(n.v)).map(n => n.v);
  steps++;
  flash("ok");
  if (state.pending.length === 0) {
    if (state.queue.length === 0) {
      state.done = true;
      state.msg = `Done! BFS visited all nodes: ${state.visited.join(" → ")}.`;
    } else {
      state.msg = `Dequeued ${u} (no unvisited neighbors). Click 'Dequeue Front' for the next node.`;
    }
  } else {
    state.msg = `Dequeued ${u}. Click an unvisited neighbor (${state.pending.join(", ")}) to enqueue at the back!`;
  }
  render();
}

function bfsEnqueueNeighbor(v) {
  if (state.done) return;
  if (state.pending.length === 0) {
    mistakes++; flash("err");
    state.msg = "Click 'Dequeue Front' first to take the next node from the Queue!";
    render(); return;
  }
  if (!state.pending.includes(v)) {
    mistakes++; flash("err");
    state.msg = `${v} is not an unvisited neighbor of ${state.current}. Pick from: ${state.pending.join(", ")}.`;
    render(); return;
  }
  hintOn = false;
  const edge = getNeighbors(state.graph, state.current).find(n => n.v === v);
  if (edge) state.treeEdges.push(edge.eid);
  state.visited.push(v);
  state.queue.push(v);
  state.pending = state.pending.filter(x => x !== v);
  steps++;
  flash("ok");
  if (state.pending.length > 0) {
    state.msg = `Enqueued ${v}! Enqueue remaining neighbors (${state.pending.join(", ")}).`;
  } else {
    state.msg = `All neighbors of ${state.current} enqueued! Click 'Dequeue Front' to continue.`;
  }
  render();
}

function topIndegPop(nodeId) {
  if (state.done || state.stack.length === 0) return;
  const u = nodeId && state.stack.includes(nodeId) ? nodeId : state.stack[state.stack.length - 1];
  if (nodeId && !state.stack.includes(nodeId)) {
    mistakes++; flash("err");
    state.msg = `${nodeId} has indegree ${state.indeg[nodeId]} (must be 0).`;
    render(); return;
  }
  hintOn = false;
  state.stack = state.stack.filter(x => x !== u);
  state.removed.push(u);
  state.output.push(u);
  state.graph.edges.forEach(e => {
    if (e.u === u && !state.removed.includes(e.v)) {
      state.indeg[e.v]--;
      if (state.indeg[e.v] === 0 && !state.stack.includes(e.v)) state.stack.push(e.v);
    }
  });
  steps++;
  flash("ok");
  if (state.output.length === state.graph.nodes.length) {
    state.done = true;
    state.msg = `Done! Topological order: ${state.output.join(" → ")}.`;
  } else {
    state.msg = `Popped ${u} and decremented its neighbors' indegrees.`;
  }
  render();
}

function primCandidates() {
  const inSet = new Set(state.inTree);
  return state.graph.edges
    .filter(e => inSet.has(e.u) !== inSet.has(e.v))
    .sort((a, b) => a.w - b.w);
}

function primPickEdge(e) {
  if (state.done) return;
  const cands = primCandidates();
  const inSet = new Set(state.inTree);
  if (inSet.has(e.u) === inSet.has(e.v)) {
    mistakes++; flash("err");
    state.msg = `${e.u}–${e.v} does not connect Tree T to an outside node.`;
    render(); return;
  }
  if (e.w !== cands[0].w) {
    mistakes++; flash("err");
    state.msg = `${e.u}–${e.v} (w=${e.w}) is not the cheapest edge in the Priority Queue (min is ${cands[0].w}).`;
    render(); return;
  }
  hintOn = false;
  state.mstEdges.push(e.id);
  state.total += e.w;
  const added = inSet.has(e.u) ? e.v : e.u;
  state.inTree.push(added);
  steps++;
  flash("ok");
  if (state.inTree.length === state.graph.nodes.length) {
    state.done = true;
    state.msg = `Done! Prim's MST complete with total weight ${state.total}.`;
  } else {
    state.msg = `Added ${e.u}–${e.v} (w=${e.w}). Tree now includes ${added}.`;
  }
  render();
}

function kruskalPickEdge(e) {
  if (state.done || state.mstEdges.includes(e.id)) return;
  const ru = ufFind(state.parent, e.u);
  const rv = ufFind(state.parent, e.v);
  if (ru === rv) {
    if (!state.rejected.includes(e.id)) state.rejected.push(e.id);
    mistakes++; flash("err");
    state.msg = `Rejected ${e.u}–${e.v} — both nodes are already in the same set (would form a cycle)!`;
    render(); return;
  }
  const nextValid = state.sorted.find(x => !state.mstEdges.includes(x.id) && ufFind(state.parent, x.u) !== ufFind(state.parent, x.v));
  if (e.w !== nextValid.w) {
    mistakes++; flash("err");
    state.msg = `Pick the lightest valid edge first (weight ${nextValid.w}).`;
    render(); return;
  }
  hintOn = false;
  state.mstEdges.push(e.id);
  state.parent[ru] = rv;
  state.total += e.w;
  steps++;
  flash("ok");
  if (state.mstEdges.length === state.graph.nodes.length - 1) {
    state.done = true;
    state.msg = `Done! Kruskal's MST complete with total weight ${state.total}.`;
  } else {
    state.msg = `Added ${e.u}–${e.v} (w=${e.w}) and merged their disjoint sets!`;
  }
  render();
}

function nextStep() {
  if (frames.length > 0) {
    if (frameIdx < frames.length - 1) { frameIdx++; steps = frameIdx; render(); }
    else stopAuto();
    return;
  }
  if (!state || state.done) { stopAuto(); return; }
  if (currentAlgo === "dfs") {
    if (state.pending.length > 0) dfsPushNeighbor(state.pending[0]);
    else dfsPop();
  } else if (currentAlgo === "bfs") {
    if (state.pending.length > 0) bfsEnqueueNeighbor(state.pending[0]);
    else bfsDequeue();
  } else if (currentAlgo === "topindeg") {
    topIndegPop();
  } else if (currentAlgo === "prim") {
    const c = primCandidates();
    if (c[0]) primPickEdge(c[0]);
  } else if (currentAlgo === "kruskal") {
    const e = state.sorted.find(x => !state.mstEdges.includes(x.id) && ufFind(state.parent, x.u) !== ufFind(state.parent, x.v));
    if (e) kruskalPickEdge(e);
  }
}

// =========================================================================
// RENDER
// =========================================================================
function render() {
  let graph = G_TRAVERSAL;
  let reversed = false;
  let msg = "";
  let nodeStyle = () => ({ fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a", sub: "" });
  let edgeStyle = () => ({ stroke: "#94a3b8", w: 2.2, dashed: false, marker: "url(#arr-slate)" });
  let clickableNodes = false;
  let clickableEdges = false;
  let onNodeClick = null;
  let onEdgeClick = null;
  let dsHtml = "";

  if (currentAlgo === "dfs") {
    graph = state.graph; msg = state.msg;
    clickableNodes = !state.done && state.pending.length > 0;
    onNodeClick = dfsPushNeighbor;
    nodeStyle = id => {
      if (state.current === id) return { fill: "#2563eb", stroke: "#1d4ed8", text: "#fff" };
      if (state.pending.includes(id)) return { fill: "#fef3c7", stroke: "#d97706", text: "#92400e", hint: hintOn || true };
      if (state.visited.includes(id)) return { fill: "#059669", stroke: "#047857", text: "#fff" };
      if (state.stack.includes(id)) return { fill: "#fef3c7", stroke: "#d97706", text: "#92400e" };
      return { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" };
    };
    edgeStyle = e => state.treeEdges.includes(e.id) ? { stroke: "#059669", w: 3.5 } : { stroke: "#cbd5e1", w: 2 };
    const stackItems = state.stack.slice().reverse().map((x, i) =>
      `<div class="stack-item ${i === 0 ? "is-top" : ""}"><span>${x}</span><span>${i === 0 ? "TOP ←" : ""}</span></div>`
    ).join("");
    dsHtml = `
      <div>
        <div class="ds-section-label"><span>Stack (LIFO)</span><span>${state.stack.length} items</span></div>
        <div class="ds-box stack-container">${stackItems || '<span class="empty-msg">Stack is empty</span>'}</div>
      </div>
      <div>
        <div class="ds-section-label"><span>Visited Set</span><span>${state.visited.length} / ${graph.nodes.length}</span></div>
        <div class="ds-box chip-list">${state.visited.length ? state.visited.map(x => `<span class="chip chip-green">${x}</span>`).join("") : '<span class="empty-msg">None yet</span>'}</div>
      </div>
      <div class="ds-action-row">
        <button id="actPopBtn" class="btn btn-action" ${state.done || state.pending.length > 0 || !state.stack.length ? "disabled" : ""}>Pop Top (${state.stack.length ? state.stack[state.stack.length - 1] : "—"})</button>
        ${state.pending.map(n => `<button class="btn btn-amber" onclick="dfsPushNeighbor('${n}')">Push ${n}</button>`).join("")}
      </div>
    `;
  } else if (currentAlgo === "bfs") {
    graph = state.graph; msg = state.msg;
    clickableNodes = !state.done && state.pending.length > 0;
    onNodeClick = bfsEnqueueNeighbor;
    nodeStyle = id => {
      if (state.current === id) return { fill: "#2563eb", stroke: "#1d4ed8", text: "#fff" };
      if (state.pending.includes(id)) return { fill: "#fef3c7", stroke: "#d97706", text: "#92400e", hint: true };
      if (state.visited.includes(id) && !state.queue.includes(id)) return { fill: "#059669", stroke: "#047857", text: "#fff" };
      if (state.queue.includes(id)) return { fill: "#fef3c7", stroke: "#d97706", text: "#92400e" };
      return { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" };
    };
    edgeStyle = e => state.treeEdges.includes(e.id) ? { stroke: "#059669", w: 3.5 } : { stroke: "#cbd5e1", w: 2 };
    dsHtml = `
      <div>
        <div class="ds-section-label"><span class="queue-tag">FRONT (Dequeue) →</span><span class="queue-tag">← BACK (Enqueue)</span></div>
        <div class="ds-box queue-container">${state.queue.length ? state.queue.map((x, i) => `<div class="queue-item ${i === 0 ? "is-front" : ""}">${x}</div>`).join("") : '<span class="empty-msg">Queue is empty</span>'}</div>
      </div>
      <div>
        <div class="ds-section-label"><span>Visited Set</span><span>${state.visited.length} / ${graph.nodes.length}</span></div>
        <div class="ds-box chip-list">${state.visited.map(x => `<span class="chip chip-green">${x}</span>`).join("")}</div>
      </div>
      <div class="ds-action-row">
        <button id="actDeqBtn" class="btn btn-action" ${state.done || state.pending.length > 0 || !state.queue.length ? "disabled" : ""}>Dequeue Front (${state.queue.length ? state.queue[0] : "—"})</button>
        ${state.pending.map(n => `<button class="btn btn-amber" onclick="bfsEnqueueNeighbor('${n}')">Enqueue ${n}</button>`).join("")}
      </div>
    `;
  } else if (currentAlgo === "topindeg") {
    graph = state.graph; msg = state.msg;
    clickableNodes = !state.done;
    onNodeClick = topIndegPop;
    nodeStyle = id => {
      if (state.removed.includes(id)) return { fill: "#059669", stroke: "#047857", text: "#fff", sub: "done" };
      if (state.stack.includes(id)) return { fill: "#fef3c7", stroke: "#d97706", text: "#92400e", sub: "in:0", hint: hintOn };
      return { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a", sub: `in:${state.indeg[id]}` };
    };
    edgeStyle = e => state.removed.includes(e.u) ? { stroke: "#e2e8f0", w: 1.5, dashed: true, marker: "url(#arr-slate)" } : { stroke: "#475569", w: 2.2, marker: "url(#arr-dark)" };
    const rows = graph.nodes.map(n => {
      const cls = state.removed.includes(n.id) ? "row-done" : (state.stack.includes(n.id) ? "row-active" : "");
      return `<tr class="${cls}"><td>${n.id}</td><td>${state.removed.includes(n.id) ? "—" : state.indeg[n.id]}</td></tr>`;
    }).join("");
    dsHtml = `
      <div>
        <div class="ds-section-label"><span>Stack (indegree = 0)</span></div>
        <div class="ds-box chip-list">${state.stack.length ? state.stack.map(x => `<span class="chip chip-amber">${x}</span>`).join("") : '<span class="empty-msg">empty</span>'}</div>
      </div>
      <div>
        <div class="ds-section-label"><span>In-Degree Table</span></div>
        <div class="ds-box" style="padding:0;overflow:hidden;"><table class="ds-table"><thead><tr><th>Node</th><th>In-Degree</th></tr></thead><tbody>${rows}</tbody></table></div>
      </div>
      <div>
        <div class="ds-section-label"><span>Output Order</span></div>
        <div class="ds-box chip-list">${state.output.length ? state.output.map(x => `<span class="chip chip-green">${x}</span>`).join("") : '<span class="empty-msg">None yet</span>'}</div>
      </div>
      <div class="ds-action-row">
        <button id="actTopBtn" class="btn btn-action" ${state.done || !state.stack.length ? "disabled" : ""}>Pop Stack</button>
      </div>
    `;
  } else if (currentAlgo === "topdfs") {
    const f = frames[frameIdx]; graph = f.graph; msg = f.msg;
    nodeStyle = id => {
      if (f.call.length && f.call[f.call.length - 1] === id) return { fill: "#2563eb", stroke: "#1d4ed8", text: "#fff" };
      if (f.finish.includes(id)) return { fill: "#059669", stroke: "#047857", text: "#fff" };
      if (f.call.includes(id)) return { fill: "#fef3c7", stroke: "#d97706", text: "#92400e" };
      return { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" };
    };
    dsHtml = `
      <div>
        <div class="ds-section-label"><span>DFS Call Stack</span></div>
        <div class="ds-box chip-list">${f.call.length ? f.call.map(x => `<span class="chip chip-blue">${x}</span>`).join("") : '<span class="empty-msg">empty</span>'}</div>
      </div>
      <div>
        <div class="ds-section-label"><span>Finish Stack (reverse = TopOrder)</span></div>
        <div class="ds-box stack-container">${f.finish.length ? f.finish.slice().reverse().map((x, i) => `<div class="stack-item ${i === 0 ? "is-top" : ""}"><span>${x}</span><span>${i === 0 ? "TOP" : ""}</span></div>`).join("") : '<span class="empty-msg">empty</span>'}</div>
      </div>
    `;
  } else if (currentAlgo === "prim") {
    graph = state.graph; msg = state.msg;
    const cands = primCandidates();
    clickableEdges = !state.done;
    onEdgeClick = primPickEdge;
    nodeStyle = id => state.inTree.includes(id) ? { fill: "#059669", stroke: "#047857", text: "#fff" } : { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" };
    edgeStyle = e => {
      if (state.mstEdges.includes(e.id)) return { stroke: "#059669", w: 4 };
      if (hintOn && cands[0] && cands[0].id === e.id) return { stroke: "#d97706", w: 4.5 };
      return { stroke: "#94a3b8", w: 2.2 };
    };
    dsHtml = `
      <div>
        <div class="ds-section-label"><span>Priority Queue (crossing edges)</span><span>Weight: ${state.total}</span></div>
        <div class="ds-box edge-list">${cands.length ? cands.map((e, i) => `<div class="edge-row ${hintOn && i === 0 ? "hinted" : ""}" onclick="primPickById('${e.id}')"><span>(${e.u}, ${e.v})</span><strong>w = ${e.w}</strong></div>`).join("") : '<span class="empty-msg">MST Complete!</span>'}</div>
      </div>
      <div>
        <div class="ds-section-label"><span>Tree T Nodes</span></div>
        <div class="ds-box chip-list">${state.inTree.map(x => `<span class="chip chip-green">${x}</span>`).join("")}</div>
      </div>
    `;
  } else if (currentAlgo === "kruskal") {
    graph = state.graph; msg = state.msg;
    const nextValid = state.sorted.find(x => !state.mstEdges.includes(x.id) && ufFind(state.parent, x.u) !== ufFind(state.parent, x.v));
    clickableEdges = !state.done;
    onEdgeClick = kruskalPickEdge;
    nodeStyle = id => state.mstEdges.some(eid => eid.split("-").includes(id)) ? { fill: "#059669", stroke: "#047857", text: "#fff" } : { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" };
    edgeStyle = e => {
      if (state.mstEdges.includes(e.id)) return { stroke: "#059669", w: 4 };
      if (state.rejected.includes(e.id)) return { stroke: "#e11d48", w: 2, dashed: true };
      if (hintOn && nextValid && nextValid.id === e.id) return { stroke: "#d97706", w: 4.5 };
      return { stroke: "#94a3b8", w: 2.2 };
    };
    // Disjoint sets display
    const groups = {};
    graph.nodes.forEach(n => { const r = ufFind(state.parent, n.id); (groups[r] = groups[r] || []).push(n.id); });
    dsHtml = `
      <div>
        <div class="ds-section-label"><span>Sorted Edge List</span><span>MST Weight: ${state.total}</span></div>
        <div class="ds-box edge-list">${state.sorted.map(e => {
          const cls = state.mstEdges.includes(e.id) ? "accepted" : (state.rejected.includes(e.id) ? "rejected" : (hintOn && nextValid && nextValid.id === e.id ? "hinted" : ""));
          return `<div class="edge-row ${cls}" onclick="kruskalPickById('${e.id}')"><span>${e.u} – ${e.v}</span><strong>w = ${e.w}</strong></div>`;
        }).join("")}</div>
      </div>
      <div>
        <div class="ds-section-label"><span>Disjoint Sets (Union-Find)</span></div>
        <div class="ds-box chip-list">${Object.values(groups).map(g => `<span class="chip">${"{" + g.join(",") + "}"}</span>`).join("")}</div>
      </div>
    `;
  } else if (currentAlgo === "dijkstra") {
    const f = frames[frameIdx]; graph = f.graph; msg = f.msg;
    nodeStyle = id => f.active === id ? { fill: "#2563eb", stroke: "#1d4ed8", text: "#fff" } : (f.done.includes(id) ? { fill: "#059669", stroke: "#047857", text: "#fff" } : { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" });
    edgeStyle = e => f.activeEdges.includes(e.id) ? { stroke: "#059669", w: 3.5, marker: "url(#arr-emerald)" } : (f.relaxed.includes(e.id) ? { stroke: "#059669", w: 2.5, marker: "url(#arr-emerald)" } : { stroke: "#94a3b8", w: 2, marker: "url(#arr-slate)" });
    const rows = Object.entries(f.dist).map(([k, v]) => `<tr class="${f.active === k ? "row-active" : (f.done.includes(k) ? "row-done" : "")}"><td>${k}</td><td>${v === Infinity ? "∞" : v}</td></tr>`).join("");
    dsHtml = `
      <div><div class="ds-section-label"><span>Priority Queue (Min-Heap)</span></div><div class="ds-box chip-list">${f.pq.length ? f.pq.map(x => `<span class="chip chip-amber">${x.n}:${x.d}</span>`).join("") : '<span class="empty-msg">empty</span>'}</div></div>
      <div><div class="ds-section-label"><span>Distance Map (dist[])</span></div><div class="ds-box" style="padding:0;overflow:hidden;"><table class="ds-table"><thead><tr><th>Node</th><th>dist</th></tr></thead><tbody>${rows}</tbody></table></div></div>
    `;
  } else if (currentAlgo === "bellmanford") {
    const f = frames[frameIdx]; graph = f.graph; msg = f.msg;
    edgeStyle = e => f.changed.includes(e.id) ? { stroke: "#059669", w: 3.5, marker: "url(#arr-emerald)" } : { stroke: "#94a3b8", w: 2.2, marker: "url(#arr-slate)" };
    const rows = Object.entries(f.dist).map(([k, v]) => `<tr><td>${k}</td><td>${v === Infinity ? "∞" : v}</td></tr>`).join("");
    dsHtml = `
      <div><div class="ds-section-label"><span>Pass Counter</span><span class="badge badge-ds">${f.pass}</span></div></div>
      <div><div class="ds-section-label"><span>Distance Map (dist[])</span></div><div class="ds-box" style="padding:0;overflow:hidden;"><table class="ds-table"><thead><tr><th>Node</th><th>dist</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div><div class="ds-section-label"><span>Edge List</span></div><div class="ds-box chip-list">${graph.edges.map(e => `<span class="chip ${f.changed.includes(e.id) ? "chip-green" : ""}">${e.u}→${e.v}(${e.w})</span>`).join("")}</div></div>
    `;
  } else if (currentAlgo === "dagsp") {
    const f = frames[frameIdx]; graph = f.graph; msg = f.msg;
    nodeStyle = id => f.active === id ? { fill: "#2563eb", stroke: "#1d4ed8", text: "#fff" } : (f.done.includes(id) ? { fill: "#059669", stroke: "#047857", text: "#fff" } : { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" });
    edgeStyle = e => f.relaxed.includes(e.id) ? { stroke: "#059669", w: 3, marker: "url(#arr-emerald)" } : { stroke: "#94a3b8", w: 2, marker: "url(#arr-slate)" };
    const rows = Object.entries(f.dist).map(([k, v]) => `<tr class="${f.active === k ? "row-active" : (f.done.includes(k) ? "row-done" : "")}"><td>${k}</td><td>${v === Infinity ? "∞" : v}</td></tr>`).join("");
    dsHtml = `
      <div><div class="ds-section-label"><span>Topological Order Queue</span></div><div class="ds-box chip-list">${f.topo.length ? f.topo.map(x => `<span class="chip chip-amber">${x}</span>`).join("") : '<span class="empty-msg">All processed</span>'}</div></div>
      <div><div class="ds-section-label"><span>Distance Map (dist[])</span></div><div class="ds-box" style="padding:0;overflow:hidden;"><table class="ds-table"><thead><tr><th>Node</th><th>dist</th></tr></thead><tbody>${rows}</tbody></table></div></div>
    `;
  } else if (currentAlgo === "boruvka") {
    const f = frames[frameIdx]; graph = f.graph; msg = f.msg;
    edgeStyle = e => f.mst.includes(e.id) ? { stroke: "#059669", w: 4 } : { stroke: "#cbd5e1", w: 2 };
    nodeStyle = () => ({ fill: f.comps.length === 1 ? "#059669" : "#fef3c7", stroke: f.comps.length === 1 ? "#047857" : "#d97706", text: f.comps.length === 1 ? "#fff" : "#92400e" });
    dsHtml = `
      <div><div class="ds-section-label"><span>Round</span><span class="badge badge-ds">Round ${f.round}</span></div></div>
      <div><div class="ds-section-label"><span>Connected Components (${f.comps.length})</span></div><div class="ds-box chip-list">${f.comps.map(c => `<span class="chip chip-blue">{${c.join(",")}}</span>`).join("")}</div></div>
      <div><div class="ds-section-label"><span>MST Edges Added</span></div><div class="ds-box chip-list">${f.mst.length ? f.mst.map(x => `<span class="chip chip-green">${x}</span>`).join("") : '<span class="empty-msg">None yet</span>'}</div></div>
    `;
  } else if (currentAlgo === "sep") {
    const f = frames[frameIdx]; graph = f.graph; msg = f.msg;
    nodeStyle = id => {
      const pair = f.dl[id];
      const sub = pair ? `${pair[0]}/${pair[1]}` : "";
      if (f.seps.includes(id)) return { fill: "#e11d48", stroke: "#be123c", text: "#fff", sub };
      if (f.active === id) return { fill: "#2563eb", stroke: "#1d4ed8", text: "#fff", sub };
      if (pair) return { fill: "#059669", stroke: "#047857", text: "#fff", sub };
      return { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a", sub };
    };
    edgeStyle = e => e.dashed ? { stroke: "#e11d48", w: 2, dashed: true, marker: "url(#arr-rose)" } : { stroke: "#475569", w: 2.2, marker: "url(#arr-dark)" };
    const rows = graph.nodes.map(n => {
      const p = f.dl[n.id];
      return `<tr class="${f.seps.includes(n.id) ? "row-sep" : ""}"><td>${n.id}</td><td>${p ? p[0] : "—"}</td><td>${p ? p[1] : "—"}</td></tr>`;
    }).join("");
    dsHtml = `
      <div><div class="ds-section-label"><span>Depth &amp; Low Table</span></div><div class="ds-box" style="padding:0;overflow:hidden;"><table class="ds-table"><thead><tr><th>Node</th><th>depth</th><th>low</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div><div class="ds-section-label"><span>Separation Vertices Set</span></div><div class="ds-box chip-list">${f.seps.length ? f.seps.map(x => `<span class="chip chip-rose">${x}</span>`).join("") : '<span class="empty-msg">None found yet</span>'}</div></div>
    `;
  } else if (currentAlgo === "kosaraju") {
    const f = frames[frameIdx]; graph = f.graph; msg = f.msg;
    reversed = state && state.revOverride !== null ? state.revOverride : f.rev;
    const pal = {
      rose: { fill: "#e11d48", stroke: "#be123c", text: "#fff" },
      blue: { fill: "#2563eb", stroke: "#1d4ed8", text: "#fff" },
      emerald: { fill: "#059669", stroke: "#047857", text: "#fff" }
    };
    nodeStyle = id => f.colors[id] ? pal[f.colors[id]] : { fill: "#f1f5f9", stroke: "#94a3b8", text: "#0f172a" };
    edgeStyle = () => ({ stroke: "#475569", w: 2.2, marker: "url(#arr-dark)" });
    dsHtml = `
      <div><div class="ds-section-label"><span>Phase</span><span class="badge badge-ds">${f.phase}</span></div></div>
      <div><div class="ds-section-label"><span>Finish Stack (top → right)</span></div><div class="ds-box chip-list">${f.finish.length ? f.finish.map(x => `<span class="chip chip-amber">${x}</span>`).join("") : '<span class="empty-msg">empty</span>'}</div></div>
      <div class="ds-action-row">
        <button id="toggleRevBtn" class="btn btn-emerald" type="button">Toggle Graph: Showing ${reversed ? "G_r (Reversed)" : "G (Original)"}</button>
      </div>
    `;
  }

  $("graphTitle").textContent = reversed ? `${graph.label} — REVERSED (G_r)` : graph.label;
  $("promptText").textContent = msg;
  $("stepCounter").textContent = frames.length ? `${frameIdx} / ${frames.length - 1}` : steps;
  $("mistakeCounter").textContent = mistakes;
  $("dsBody").innerHTML = dsHtml;
  $("nextBtn").disabled = frames.length ? frameIdx >= frames.length - 1 : (state && state.done);

  // Attach dynamic DS panel buttons
  const popBtn = $("actPopBtn"); if (popBtn) popBtn.onclick = dfsPop;
  const deqBtn = $("actDeqBtn"); if (deqBtn) deqBtn.onclick = bfsDequeue;
  const topBtn = $("actTopBtn"); if (topBtn) topBtn.onclick = () => topIndegPop();
  const revBtn = $("toggleRevBtn"); if (revBtn) revBtn.onclick = () => {
    const baseRev = frames[frameIdx].rev;
    state.revOverride = state.revOverride === null ? !baseRev : !state.revOverride;
    render();
  };

  // Render SVG Graph
  const edgesLayer = $("edgesLayer");
  const nodesLayer = $("nodesLayer");
  edgesLayer.innerHTML = "";
  nodesLayer.innerHTML = "";
  const nMap = Object.fromEntries(graph.nodes.map(n => [n.id, n]));
  const r = graph.r || 22;

  graph.edges.forEach(e => {
    const n1 = reversed ? nMap[e.v] : nMap[e.u];
    const n2 = reversed ? nMap[e.u] : nMap[e.v];
    const st = edgeStyle(e);
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", `g-edge ${clickableEdges ? "clickable" : ""}`);

    const dx = n2.x - n1.x, dy = n2.y - n1.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const sx = n1.x + ux * (graph.directed ? r : 0);
    const sy = n1.y + uy * (graph.directed ? r : 0);
    const ex = n2.x - ux * (graph.directed ? r + 4 : 0);
    const ey = n2.y - uy * (graph.directed ? r + 4 : 0);

    if (clickableEdges) {
      const hit = document.createElementNS("http://www.w3.org/2000/svg", "line");
      hit.setAttribute("x1", n1.x); hit.setAttribute("y1", n1.y);
      hit.setAttribute("x2", n2.x); hit.setAttribute("y2", n2.y);
      hit.setAttribute("stroke", "transparent"); hit.setAttribute("stroke-width", "18");
      g.appendChild(hit);
      g.addEventListener("click", () => onEdgeClick(e));
    }

    let lx = (n1.x + n2.x) / 2, ly = (n1.y + n2.y) / 2;
    if (e.curve) {
      const mx = (sx + ex) / 2 - uy * e.curve;
      const my = (sy + ey) / 2 + ux * e.curve;
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`);
      p.setAttribute("fill", "none"); p.setAttribute("stroke", st.stroke); p.setAttribute("stroke-width", st.w);
      if (graph.directed && st.marker) p.setAttribute("marker-end", st.marker);
      if (e.bi && st.marker) p.setAttribute("marker-start", st.marker);
      g.appendChild(p);
      lx = mx; ly = my;
    } else {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", sx); line.setAttribute("y1", sy);
      line.setAttribute("x2", ex); line.setAttribute("y2", ey);
      line.setAttribute("stroke", st.stroke); line.setAttribute("stroke-width", st.w);
      if (st.dashed) line.setAttribute("stroke-dasharray", "6 4");
      if (graph.directed && st.marker) line.setAttribute("marker-end", st.marker);
      if (e.bi && st.marker) line.setAttribute("marker-start", st.marker);
      g.appendChild(line);
    }

    if (graph.weighted && e.w !== undefined) {
      const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      bg.setAttribute("x", lx - 11); bg.setAttribute("y", ly - 9);
      bg.setAttribute("width", 22); bg.setAttribute("height", 18);
      bg.setAttribute("rx", 6); bg.setAttribute("fill", "#fff");
      bg.setAttribute("stroke", "#cbd5e1"); bg.setAttribute("stroke-width", "1");
      g.appendChild(bg);

      const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
      txt.setAttribute("x", lx); txt.setAttribute("y", ly + 4);
      txt.setAttribute("text-anchor", "middle"); txt.setAttribute("font-size", "11");
      txt.setAttribute("font-weight", "700"); txt.setAttribute("fill", e.w < 0 ? "#e11d48" : "#334155");
      txt.textContent = e.w;
      g.appendChild(txt);
    }
    edgesLayer.appendChild(g);
  });

  graph.nodes.forEach(n => {
    const st = nodeStyle(n.id);
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", `g-node ${clickableNodes ? "clickable" : ""}`);

    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", n.x); c.setAttribute("cy", n.y); c.setAttribute("r", r);
    c.setAttribute("fill", st.fill); c.setAttribute("stroke", st.stroke);
    c.setAttribute("stroke-width", st.hint ? "4" : "2.5");
    if (st.hint) c.setAttribute("class", "hint-pulse");
    g.appendChild(c);

    const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t.setAttribute("x", n.x); t.setAttribute("y", n.y + (st.sub ? -1 : 4.5));
    t.setAttribute("text-anchor", "middle"); t.setAttribute("font-size", n.id.length > 2 ? "10.5" : "14");
    t.setAttribute("font-weight", "700"); t.setAttribute("fill", st.text);
    t.textContent = n.id;
    g.appendChild(t);

    if (st.sub) {
      const s = document.createElementNS("http://www.w3.org/2000/svg", "text");
      s.setAttribute("x", n.x); s.setAttribute("y", n.y + 12);
      s.setAttribute("text-anchor", "middle"); s.setAttribute("font-size", "9.5");
      s.setAttribute("font-weight", "600"); s.setAttribute("fill", st.text);
      s.textContent = st.sub;
      g.appendChild(s);
    }

    if (clickableNodes && onNodeClick) g.addEventListener("click", () => onNodeClick(n.id));
    nodesLayer.appendChild(g);
  });
}

// Global inline click bridges for dynamic edge/button rows
window.dfsPushNeighbor = dfsPushNeighbor;
window.bfsEnqueueNeighbor = bfsEnqueueNeighbor;
window.primPickById = id => { const e = G_MST.edges.find(x => x.id === id); if (e) primPickEdge(e); };
window.kruskalPickById = id => { const e = G_MST.edges.find(x => x.id === id); if (e) kruskalPickEdge(e); };

// Bootstrap navigation & controls
const nav = $("algoNav");
ALGOS.forEach(a => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "pill-btn";
  btn.dataset.id = a.id;
  btn.textContent = a.short;
  btn.addEventListener("click", () => selectAlgo(a.id));
  nav.appendChild(btn);
});

$("nextBtn").addEventListener("click", nextStep);
$("resetBtn").addEventListener("click", () => selectAlgo(currentAlgo));
$("hintBtn").addEventListener("click", () => { hintOn = true; render(); });
$("autoBtn").addEventListener("click", () => {
  if (autoTimer) stopAuto();
  else { $("autoBtn").textContent = "Pause"; autoTimer = setInterval(nextStep, 1100); }
});

selectAlgo("dfs");
