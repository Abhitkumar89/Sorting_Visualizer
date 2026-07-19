import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import BarChart from "../components/BarChart";
import SortCells from "../components/SortCells";
import Controls from "../components/Controls";
import CodeTabs from "../components/CodeTabs";
import ComplexityValue from "../components/ComplexityValue";
import { getAlgorithm, CATEGORY_LABELS } from "../lib/algorithms";
import { requestSort } from "../lib/api";
import { StepPlayer } from "../lib/player";
const ZERO_METRICS = {
    comparisons: 0,
    swaps: 0,
    writes: 0,
    stepIndex: 0,
    totalSteps: 0,
};
const MIN_SIZE = 5;
const MAX_SIZE = 70;
const VAL_MIN = 5;
const VAL_MAX = 100;
function genArray(size) {
    return Array.from({ length: size }, () => VAL_MIN + Math.floor(Math.random() * (VAL_MAX - VAL_MIN + 1)));
}
export default function Visualizer() {
    const { id = "" } = useParams();
    const meta = getAlgorithm(id);
    const [size, setSize] = useState(24);
    const [base, setBase] = useState(() => genArray(24));
    const [view, setView] = useState(base);
    const [comparing, setComparing] = useState([]);
    const [swapping, setSwapping] = useState([]);
    const [sorted, setSorted] = useState(new Set());
    const [running, setRunning] = useState(false);
    const [paused, setPaused] = useState(false);
    const [speedMs, setSpeedMs] = useState(40);
    const [source, setSource] = useState(null);
    const [notImplemented, setNotImplemented] = useState(false);
    const [metrics, setMetrics] = useState(ZERO_METRICS);
    const [viewMode, setViewMode] = useState("cells");
    const speedRef = useRef(speedMs);
    const playerRef = useRef(null);
    useEffect(() => {
        speedRef.current = speedMs;
    }, [speedMs]);
    const reset = useCallback((arr) => {
        setBase(arr);
        setView(arr);
        setComparing([]);
        setSwapping([]);
        setSorted(new Set());
        setNotImplemented(false);
        setSource(null);
        setPaused(false);
        setMetrics(ZERO_METRICS);
    }, []);
    // Regenerate a fresh array whenever the algorithm changes.
    useEffect(() => {
        playerRef.current?.cancel();
        setRunning(false);
        reset(genArray(size));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);
    useEffect(() => {
        return () => playerRef.current?.cancel();
    }, []);
    const handleSize = (n) => {
        setSize(n);
        reset(genArray(n));
    };
    const handleShuffle = () => reset(genArray(size));
    const handleStop = () => {
        playerRef.current?.cancel();
        setRunning(false);
        setPaused(false);
    };
    const handlePause = () => {
        playerRef.current?.pause();
        setPaused(true);
    };
    const handleResume = () => {
        playerRef.current?.resume();
        setPaused(false);
    };
    const handleSort = async () => {
        setRunning(true);
        setPaused(false);
        setSorted(new Set());
        setComparing([]);
        setSwapping([]);
        setNotImplemented(false);
        setMetrics(ZERO_METRICS);
        const { steps, source: src } = await requestSort(id, base);
        setSource(src);
        if (steps.length === 0) {
            setNotImplemented(true);
            setRunning(false);
            return;
        }
        const player = new StepPlayer(steps, base, speedRef, {
            onFrame: (f) => {
                setView(f.array);
                setComparing(f.comparing);
                setSwapping(f.swapping);
                setSorted(f.sorted);
                setMetrics(f.metrics);
            },
            onDone: () => setRunning(false),
        });
        playerRef.current = player;
        player.play();
    };
    if (!meta) {
        return (<div className="px-6 py-16 text-center text-muted-2">
        Unknown algorithm: <span className="text-fg">{id}</span>
      </div>);
    }
    const maxVal = Math.max(...view, 1);
    return (<div className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-wide text-fg">
            {meta.name}
          </h1>
          <span className="mt-1 inline-block rounded-full border border-line bg-ink-2 px-3 py-0.5 text-xs uppercase tracking-widest text-muted-2">
            {CATEGORY_LABELS[meta.category]}
          </span>
        </div>
        {source && (<span className="text-xs text-muted-2">
            {source === "backend" ? (<span className="text-[var(--color-sorted)]">
                Computed by C++ backend
              </span>) : (<span>
                Computed locally - start the C++ server for the real backend
              </span>)}
          </span>)}
      </div>

      {/* View toggle */}
      <div className="mt-5 flex justify-end">
        <div className="inline-flex overflow-hidden rounded-lg border border-line">
          {["cells", "bars"].map((mode) => (<button key={mode} onClick={() => setViewMode(mode)} className={`px-4 py-1.5 text-sm font-medium capitalize transition ${viewMode === mode
                ? "bg-accent text-white"
                : "bg-ink-2 text-muted hover:text-fg"}`}>
              {mode}
            </button>))}
        </div>
      </div>

      {/* Visualizer */}
      <div className="mt-3 h-[360px] overflow-auto rounded-xl border border-line bg-panel p-3 shadow-sm sm:h-[420px]">
        {viewMode === "cells" ? (<SortCells array={view} comparing={comparing} swapping={swapping} sorted={sorted}/>) : (<BarChart array={view} max={maxVal} comparing={comparing} swapping={swapping} sorted={sorted}/>)}
      </div>

      <div className="mt-4">
        <Controls size={size} minSize={MIN_SIZE} maxSize={MAX_SIZE} onSize={handleSize} speedMs={speedMs} onSpeed={setSpeedMs} onShuffle={handleShuffle} onSort={handleSort} onStop={handleStop} onPause={handlePause} onResume={handleResume} running={running} paused={paused}/>
      </div>

      {/* Metrics + legend */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
            ["Comparisons", metrics.comparisons],
            ["Swaps", metrics.swaps],
            ["Array Writes", metrics.writes],
            [
                "Progress",
                metrics.totalSteps
                    ? `${Math.round((metrics.stepIndex / metrics.totalSteps) * 100)}%`
                    : "0%",
            ],
        ].map(([label, val]) => (<div key={label} className="rounded-xl border border-line bg-ink-2 px-4 py-3 shadow-sm">
            <div className="text-xs uppercase tracking-widest text-muted-2">
              {label}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-fg tabular-nums">
              {val}
            </div>
          </div>))}
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded bg-[var(--color-track)]"/>
          Unsorted
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded bg-[var(--color-compare)]"/>
          Comparing
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded bg-[var(--color-accent)]"/>
          Swapping / Writing
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded bg-[var(--color-sorted)]"/>
          Sorted
        </span>
      </div>

      {notImplemented && (<div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
          This algorithm isn't wired up to the sorting engine yet. The reference
          code and complexity details below are still available.
        </div>)}

      {/* Implementations */}
      <h2 className="mt-12 text-xl font-bold uppercase tracking-wide text-fg">
        Implementations
      </h2>
      <div className="mt-2 h-px w-24 bg-accent"/>
      <div className="mt-5">
        <CodeTabs algorithmId={meta.id}/>
      </div>

      {/* Description + Complexity */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.8fr_1fr]">
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide text-fg">
            Description
          </h2>
          <div className="mt-2 h-px w-24 bg-accent"/>
          <p className="mt-5 leading-relaxed text-muted-2">
            {meta.description}
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide text-fg">
            Complexity
          </h2>
          <div className="mt-2 h-px w-24 bg-accent"/>
          <dl className="mt-5 divide-y divide-line rounded-xl border border-line bg-ink-2 shadow-sm">
            {[
            ["Average Complexity", meta.complexity.average],
            ["Best Case", meta.complexity.best],
            ["Worst Case", meta.complexity.worst],
            ["Space Complexity", meta.complexity.space],
        ].map(([label, val]) => (<div key={label} className="flex items-center justify-between px-4 py-3">
                <dt className="text-sm font-medium text-fg">{label}</dt>
                <dd className="font-mono text-sm text-accent">
                  <ComplexityValue value={val}/>
                </dd>
              </div>))}
          </dl>
        </div>
      </div>
    </div>);
}
