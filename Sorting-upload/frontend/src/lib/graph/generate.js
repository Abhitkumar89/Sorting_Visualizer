function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
}
/**
 * Builds a random connected weighted graph laid out in a 0..100 viewBox.
 * Connectivity is guaranteed via a spanning tree; extra edges are added
 * between nearby nodes to make traversals interesting.
 */
export function generateGraph(n) {
    const nodes = [];
    const minGap = 16;
    // Poisson-ish placement: retry until nodes are reasonably spaced.
    let attempts = 0;
    while (nodes.length < n && attempts < n * 200) {
        attempts++;
        const cand = {
            id: nodes.length,
            x: 8 + Math.random() * 84,
            y: 12 + Math.random() * 76,
        };
        if (nodes.every((p) => dist(p, cand) >= minGap)) {
            nodes.push(cand);
        }
    }
    // Top up if spacing was too strict.
    while (nodes.length < n) {
        nodes.push({
            id: nodes.length,
            x: 8 + Math.random() * 84,
            y: 12 + Math.random() * 76,
        });
    }
    const edgeKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
    const seen = new Set();
    const edges = [];
    const addEdge = (a, b) => {
        if (a === b)
            return;
        const key = edgeKey(a, b);
        if (seen.has(key))
            return;
        seen.add(key);
        edges.push({ a, b, w: Math.max(1, Math.round(dist(nodes[a], nodes[b]))) });
    };
    // Spanning tree: connect each node to an earlier (preferably near) node.
    for (let i = 1; i < n; i++) {
        let best = 0;
        let bestD = Infinity;
        for (let j = 0; j < i; j++) {
            const d = dist(nodes[i], nodes[j]);
            if (d < bestD) {
                bestD = d;
                best = j;
            }
        }
        addEdge(i, best);
    }
    // Extra proximity edges for richer paths.
    const extra = Math.round(n * 0.8);
    const candidates = [];
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (!seen.has(edgeKey(i, j))) {
                candidates.push({ a: i, b: j, d: dist(nodes[i], nodes[j]) });
            }
        }
    }
    candidates.sort((p, q) => p.d - q.d);
    for (let k = 0; k < Math.min(extra, candidates.length); k++) {
        addEdge(candidates[k].a, candidates[k].b);
    }
    const adj = Array.from({ length: n }, () => []);
    for (const e of edges) {
        adj[e.a].push({ to: e.b, w: e.w });
        adj[e.b].push({ to: e.a, w: e.w });
    }
    // Start = node nearest top-left, goal = node nearest bottom-right, so the
    // path tends to cross the whole graph.
    let start = 0;
    let goal = 0;
    let startScore = Infinity;
    let goalScore = -Infinity;
    for (const node of nodes) {
        const s = node.x + node.y;
        if (s < startScore) {
            startScore = s;
            start = node.id;
        }
        if (s > goalScore) {
            goalScore = s;
            goal = node.id;
        }
    }
    if (goal === start)
        goal = (start + 1) % n;
    return { nodes, edges, adj, start, goal };
}
