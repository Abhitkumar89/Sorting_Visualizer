import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import GraphCanvas from "../components/GraphCanvas";
import CodeTabs from "../components/CodeTabs";
import { generateGraph } from "../lib/graph/generate";
import { getGraphAlgorithm, runGraphAlgorithm, } from "../lib/graph/algorithms";
import { getGraphImplementations } from "../lib/graph/implementations";
import { GraphPlayer } from "../lib/graph/player";
const MIN_NODES = 6;
const MAX_NODES = 16;
const LEGEND = [
    { label: "Start", cls: "border-2 border-dashed border-[var(--color-accent)]" },
    { label: "Goal", cls: "border-2 border-[var(--color-sorted)]" },
    { label: "Current", cls: "bg-[var(--color-accent)]" },
    { label: "Frontier", cls: "bg-[var(--color-compare)]" },
    { label: "Visited", cls: "bg-[var(--color-node-visited)]" },
    { label: "Path", cls: "bg-[var(--color-sorted)]" },
];
export default function GraphVisualizer() {
    const { id = "" } = useParams();
    const meta = getGraphAlgorithm(id);
    const [nodes, setNodes] = useState(10);
    const [graph, setGraph] = useState(() => generateGraph(10));
    const [frame, setFrame] = useState(null);
    const [running, setRunning] = useState(false);
    const [speedMs, setSpeedMs] = useState(220);
    const speedRef = useRef(speedMs);
    const playerRef = useRef(null);
    useEffect(() => {
        speedRef.current = speedMs;
    }, [speedMs]);
    const reset = useCallback((g) => {
        setGraph(g);
        setFrame(null);
    }, []);
    useEffect(() => {
        playerRef.current?.cancel();
        setRunning(false);
        reset(generateGraph(nodes));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);
    useEffect(() => () => playerRef.current?.cancel(), []);
    const handleNewGraph = () => {
        playerRef.current?.cancel();
        setRunning(false);
        reset(generateGraph(nodes));
    };
    const handleNodes = (n) => {
        setNodes(n);
        playerRef.current?.cancel();
        setRunning(false);
        reset(generateGraph(n));
    };
    const handleStop = () => {
        playerRef.current?.cancel();
        setRunning(false);
    };
    const handleRun = () => {
        const steps = runGraphAlgorithm(id, graph);
        if (steps.length === 0)
            return;
        setRunning(true);
        setFrame(null);
        const player = new GraphPlayer(steps, speedRef, {
            onFrame: setFrame,
            onDone: () => setRunning(false),
        });
        playerRef.current = player;
        player.play();
    };
    if (!meta) {
        return (<div className="px-6 py-16 text-center text-muted-2">
        Unknown graph algorithm: <span className="text-fg">{id}</span>
      </div>);
    }
    const showWeights = id === "dijkstra" && nodes <= 14;
    return (<div className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-wide text-fg">
            {meta.name}
          </h1>
          <span className="mt-1 inline-block rounded-full border border-line bg-ink-2 px-3 py-0.5 text-xs uppercase tracking-widest text-muted-2">
            {meta.group}
          </span>
        </div>
        <span className="text-xs text-muted-2">
          start <span className="text-fg">{graph.start}</span> &rarr; goal{" "}
          <span className="text-fg">{graph.goal}</span>
        </span>
      </div>

      {/* Canvas */}
      <div className="mt-5 aspect-[16/10] w-full rounded-xl border border-line bg-panel p-2 shadow-sm">
        <GraphCanvas graph={graph} frame={frame} showWeights={showWeights}/>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-5 rounded-xl border border-line bg-ink-2 px-4 py-3 shadow-sm">
        <button onClick={handleNewGraph} disabled={running} className="rounded-md border border-line bg-ink-2 px-4 py-2 text-sm font-medium text-fg transition hover:border-accent/60 hover:text-accent disabled:opacity-40">
          New Graph
        </button>
        {running ? (<button onClick={handleStop} className="rounded-md bg-red-500/90 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-500">
            Stop
          </button>) : (<button onClick={handleRun} className="rounded-md bg-accent px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-soft">
            Run
          </button>)}
        <label className="flex items-center gap-3 text-sm text-muted-2">
          <span className="w-12">Nodes</span>
          <input type="range" min={MIN_NODES} max={MAX_NODES} value={nodes} disabled={running} onChange={(e) => handleNodes(Number(e.target.value))} className="w-36"/>
          <span className="w-8 tabular-nums text-fg">{nodes}</span>
        </label>
        <label className="flex items-center gap-3 text-sm text-muted-2">
          <span className="w-12">Speed</span>
          <input type="range" min={40} max={600} step={10} value={640 - speedMs} onChange={(e) => setSpeedMs(640 - Number(e.target.value))} className="w-36"/>
          <span className="w-16 tabular-nums text-fg">{speedMs} ms</span>
        </label>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4">
        {LEGEND.map((l) => (<div key={l.label} className="flex items-center gap-2 text-sm text-muted">
            <span className={`inline-block h-4 w-4 rounded-full ${l.cls}`}/>
            {l.label}
          </div>))}
      </div>

      {/* Implementations */}
      <h2 className="mt-12 text-xl font-bold uppercase tracking-wide text-fg">
        Implementations
      </h2>
      <div className="mt-2 h-px w-24 bg-accent"/>
      <div className="mt-5">
        <CodeTabs code={getGraphImplementations(meta.id)}/>
      </div>

      {/* Description + Complexity */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.8fr_1fr]">
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide text-fg">
            Description
          </h2>
          <div className="mt-2 h-px w-24 bg-accent"/>
          <p className="mt-5 leading-relaxed text-muted">{meta.description}</p>
        </div>
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide text-fg">
            Complexity
          </h2>
          <div className="mt-2 h-px w-24 bg-accent"/>
          <dl className="mt-5 divide-y divide-line rounded-xl border border-line bg-ink-2 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-sm font-medium text-fg">Time Complexity</dt>
              <dd className="font-mono text-sm text-accent">{meta.time}</dd>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-sm font-medium text-fg">Space Complexity</dt>
              <dd className="font-mono text-sm text-accent">{meta.space}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>);
}
