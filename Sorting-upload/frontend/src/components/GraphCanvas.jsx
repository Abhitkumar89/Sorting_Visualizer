const COLORS = {
    edge: "var(--color-edge)",
    edgeActive: "var(--color-accent)",
    edgePath: "var(--color-sorted)",
    nodeDefault: "var(--color-ink-2)",
    nodeVisited: "var(--color-node-visited)",
    nodeFrontier: "var(--color-compare)",
    nodeCurrent: "var(--color-accent)",
    nodePath: "var(--color-sorted)",
    border: "var(--color-node-border)",
    text: "var(--color-fg)",
};
export default function GraphCanvas({ graph, frame, showWeights }) {
    const visited = frame?.visited ?? new Set();
    const frontier = frame?.frontier ?? new Set();
    const path = frame?.path ?? new Set();
    const current = frame?.current ?? null;
    const active = frame?.activeEdge ?? null;
    const distances = frame?.distances ?? {};
    const pathArr = [...path];
    const pathPairs = new Set();
    for (let i = 0; i + 1 < pathArr.length; i++) {
        const a = pathArr[i];
        const b = pathArr[i + 1];
        pathPairs.add(a < b ? `${a}-${b}` : `${b}-${a}`);
    }
    const edgeKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
    const isActive = (a, b) => !!active &&
        ((active[0] === a && active[1] === b) ||
            (active[0] === b && active[1] === a));
    function nodeFill(id) {
        if (path.has(id))
            return COLORS.nodePath;
        if (current === id)
            return COLORS.nodeCurrent;
        if (visited.has(id))
            return COLORS.nodeVisited;
        if (frontier.has(id))
            return COLORS.nodeFrontier;
        return COLORS.nodeDefault;
    }
    function nodeTextFill(id) {
        if (path.has(id) ||
            current === id ||
            visited.has(id) ||
            frontier.has(id)) {
            return "#ffffff";
        }
        return COLORS.text;
    }
    return (<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
      {/* Edges */}
      {graph.edges.map((e, i) => {
            const a = graph.nodes[e.a];
            const b = graph.nodes[e.b];
            const onPath = pathPairs.has(edgeKey(e.a, e.b));
            const act = isActive(e.a, e.b);
            const stroke = onPath
                ? COLORS.edgePath
                : act
                    ? COLORS.edgeActive
                    : COLORS.edge;
            const width = onPath ? 1.4 : act ? 1.2 : 0.6;
            return (<g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke} strokeWidth={width} strokeLinecap="round"/>
            {showWeights && (<text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 0.8} fontSize={2.6} textAnchor="middle" fill="#9b8470" style={{ paintOrder: "stroke", userSelect: "none" }}>
                {e.w}
              </text>)}
          </g>);
        })}

      {/* Nodes */}
      {graph.nodes.map((node) => {
            const isCurrent = current === node.id;
            const r = isCurrent ? 4 : 3.3;
            const d = distances[node.id];
            const showDist = d !== undefined && Number.isFinite(d);
            return (<g key={node.id}>
            {/* start / goal markers */}
            {node.id === graph.start && (<circle cx={node.x} cy={node.y} r={r + 1.6} fill="none" stroke={COLORS.nodeCurrent} strokeWidth={0.7} strokeDasharray="1.4 1.2"/>)}
            {node.id === graph.goal && (<circle cx={node.x} cy={node.y} r={r + 1.6} fill="none" stroke={COLORS.nodePath} strokeWidth={0.9}/>)}
            <circle cx={node.x} cy={node.y} r={r} fill={nodeFill(node.id)} stroke={COLORS.border} strokeWidth={0.5}/>
            <text x={node.x} y={node.y + 1} fontSize={2.8} textAnchor="middle" fill={nodeTextFill(node.id)} style={{ userSelect: "none" }}>
              {node.id}
            </text>
            {showDist && (<text x={node.x} y={node.y - r - 1} fontSize={2.6} textAnchor="middle" fill="var(--color-accent)" style={{ userSelect: "none" }}>
                {d}
              </text>)}
          </g>);
        })}
    </svg>);
}
