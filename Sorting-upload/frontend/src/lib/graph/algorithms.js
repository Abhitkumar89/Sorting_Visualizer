function emitPath(steps, parent, start, goal) {
    const path = [];
    let cur = goal;
    while (cur !== -1) {
        path.push(cur);
        if (cur === start)
            break;
        cur = parent[cur];
    }
    if (path[path.length - 1] !== start)
        return; // goal unreachable
    path.reverse();
    for (const node of path)
        steps.push({ type: "path", node });
}
function bfs(g) {
    const steps = [];
    const n = g.nodes.length;
    const visited = new Array(n).fill(false);
    const discovered = new Array(n).fill(false);
    const parent = new Array(n).fill(-1);
    const queue = [g.start];
    discovered[g.start] = true;
    steps.push({ type: "discover", node: g.start });
    while (queue.length) {
        const cur = queue.shift();
        if (visited[cur])
            continue;
        steps.push({ type: "current", node: cur });
        visited[cur] = true;
        steps.push({ type: "visit", node: cur });
        for (const { to } of g.adj[cur]) {
            steps.push({ type: "edge", from: cur, to });
            if (!discovered[to]) {
                discovered[to] = true;
                parent[to] = cur;
                steps.push({ type: "discover", node: to });
                queue.push(to);
            }
        }
    }
    emitPath(steps, parent, g.start, g.goal);
    return steps;
}
function dfs(g) {
    const steps = [];
    const n = g.nodes.length;
    const visited = new Array(n).fill(false);
    const parent = new Array(n).fill(-1);
    const rec = (u) => {
        steps.push({ type: "current", node: u });
        visited[u] = true;
        steps.push({ type: "visit", node: u });
        for (const { to } of g.adj[u]) {
            steps.push({ type: "edge", from: u, to });
            if (!visited[to]) {
                parent[to] = u;
                steps.push({ type: "discover", node: to });
                rec(to);
            }
        }
    };
    steps.push({ type: "discover", node: g.start });
    rec(g.start);
    emitPath(steps, parent, g.start, g.goal);
    return steps;
}
function dijkstra(g) {
    const steps = [];
    const n = g.nodes.length;
    const dist = new Array(n).fill(Infinity);
    const visited = new Array(n).fill(false);
    const parent = new Array(n).fill(-1);
    dist[g.start] = 0;
    steps.push({ type: "discover", node: g.start });
    steps.push({ type: "distance", node: g.start, dist: 0 });
    for (let iter = 0; iter < n; iter++) {
        // Extract the unvisited node with the smallest distance.
        let u = -1;
        let best = Infinity;
        for (let i = 0; i < n; i++) {
            if (!visited[i] && dist[i] < best) {
                best = dist[i];
                u = i;
            }
        }
        if (u === -1)
            break;
        steps.push({ type: "current", node: u });
        visited[u] = true;
        steps.push({ type: "visit", node: u });
        if (u === g.goal)
            break;
        for (const { to, w } of g.adj[u]) {
            if (visited[to])
                continue;
            steps.push({ type: "edge", from: u, to });
            const nd = dist[u] + w;
            if (nd < dist[to]) {
                dist[to] = nd;
                parent[to] = u;
                steps.push({ type: "distance", node: to, dist: nd });
                steps.push({ type: "discover", node: to });
            }
        }
    }
    emitPath(steps, parent, g.start, g.goal);
    return steps;
}
const GENERATORS = {
    bfs,
    dfs,
    dijkstra,
};
export const GRAPH_ALGORITHMS = [
    {
        id: "bfs",
        name: "Breadth First Search",
        group: "Traversal",
        time: "O(V + E)",
        space: "O(V)",
        description: "Breadth-First Search explores a graph level by level, visiting all neighbours of a node before moving deeper. It uses a FIFO queue and, on unweighted graphs, finds the shortest path (fewest edges) between two nodes.",
    },
    {
        id: "dfs",
        name: "Depth First Search",
        group: "Traversal",
        time: "O(V + E)",
        space: "O(V)",
        description: "Depth-First Search explores as far as possible along each branch before backtracking. It uses a stack (often via recursion) and is the basis for cycle detection, topological sorting, and connectivity checks.",
    },
    {
        id: "dijkstra",
        name: "Dijkstra",
        group: "Shortest Path",
        time: "O((V + E) log V)",
        space: "O(V)",
        description: "Dijkstra's algorithm finds the shortest path from a source to every other node in a graph with non-negative edge weights. It repeatedly settles the closest unvisited node and relaxes its outgoing edges.",
    },
];
export function getGraphAlgorithm(id) {
    return GRAPH_ALGORITHMS.find((a) => a.id === id);
}
export function runGraphAlgorithm(id, g) {
    const fn = GENERATORS[id];
    if (!fn)
        return [];
    return fn(g);
}
