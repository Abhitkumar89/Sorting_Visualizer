import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import SearchBars from "../components/SearchBars";
import CodeTabs from "../components/CodeTabs";
import ComplexityValue from "../components/ComplexityValue";
import { getSearchAlgorithm, runSearch } from "../lib/search/algorithms";
import { getSearchImplementations } from "../lib/search/implementations";
import { SearchPlayer, generateSortedArray } from "../lib/search/player";
const MIN_SIZE = 5;
const MAX_SIZE = 32;
function pickTarget(arr) {
    // 75% of the time choose a value that exists, otherwise a likely-absent one.
    if (Math.random() < 0.75) {
        return arr[Math.floor(Math.random() * arr.length)];
    }
    const max = arr[arr.length - 1];
    return Math.floor(Math.random() * (max + 4)) + 1;
}
export default function SearchVisualizer() {
    const { id = "" } = useParams();
    const meta = getSearchAlgorithm(id);
    const [size, setSize] = useState(16);
    const [array, setArray] = useState(() => generateSortedArray(16));
    const [target, setTarget] = useState(() => array[0]);
    const [frame, setFrame] = useState(null);
    const [running, setRunning] = useState(false);
    const [speedMs, setSpeedMs] = useState(250);
    const speedRef = useRef(speedMs);
    const playerRef = useRef(null);
    useEffect(() => {
        speedRef.current = speedMs;
    }, [speedMs]);
    const reset = useCallback((arr, t) => {
        setArray(arr);
        setTarget(t);
        setFrame(null);
    }, []);
    useEffect(() => {
        playerRef.current?.cancel();
        setRunning(false);
        const arr = generateSortedArray(size);
        reset(arr, pickTarget(arr));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);
    useEffect(() => () => playerRef.current?.cancel(), []);
    const handleNewArray = () => {
        playerRef.current?.cancel();
        setRunning(false);
        const arr = generateSortedArray(size);
        reset(arr, pickTarget(arr));
    };
    const handleSize = (n) => {
        setSize(n);
        playerRef.current?.cancel();
        setRunning(false);
        const arr = generateSortedArray(n);
        reset(arr, pickTarget(arr));
    };
    const handleTarget = (t) => {
        playerRef.current?.cancel();
        setRunning(false);
        setTarget(t);
        setFrame(null);
    };
    const handleStop = () => {
        playerRef.current?.cancel();
        setRunning(false);
    };
    const handleSearch = () => {
        const steps = runSearch(id, array, target);
        if (steps.length === 0)
            return;
        setRunning(true);
        setFrame(null);
        const player = new SearchPlayer(steps, speedRef, {
            onFrame: setFrame,
            onDone: () => setRunning(false),
        });
        playerRef.current = player;
        player.play();
    };
    if (!meta) {
        return (<div className="px-6 py-16 text-center text-muted-2">
        Unknown search algorithm: <span className="text-fg">{id}</span>
      </div>);
    }
    let result = null;
    if (frame?.found != null) {
        result = {
            text: `Found ${target} at index ${frame.found}`,
            tone: "text-[var(--color-sorted)]",
        };
    }
    else if (frame?.notFound) {
        result = { text: `${target} is not in the array`, tone: "text-red-500" };
    }
    return (<div className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-wide text-fg">
            {meta.name}
          </h1>
          <span className="mt-1 inline-block rounded-full border border-line bg-ink-2 px-3 py-0.5 text-xs uppercase tracking-widest text-muted-2">
            {meta.requiresSorted ? "Requires sorted array" : "Works on any array"}
          </span>
        </div>
        {result && (<span className={`text-sm font-semibold ${result.tone}`}>
            {result.text}
          </span>)}
      </div>

      {/* Visualizer */}
      <div className="mt-5 min-h-[280px] rounded-xl border border-line bg-panel p-6 shadow-sm">
        <SearchBars array={array} target={target} frame={frame}/>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-5 rounded-xl border border-line bg-ink-2 px-4 py-3 shadow-sm">
        <button onClick={handleNewArray} disabled={running} className="rounded-md border border-line bg-ink-2 px-4 py-2 text-sm font-medium text-fg transition hover:border-accent/60 hover:text-accent disabled:opacity-40">
          New Array
        </button>
        {running ? (<button onClick={handleStop} className="rounded-md bg-red-500/90 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-500">
            Stop
          </button>) : (<button onClick={handleSearch} className="rounded-md bg-accent px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-soft">
            Search
          </button>)}

        <label className="flex items-center gap-2 text-sm text-muted-2">
          <span>Target</span>
          <input type="number" value={target} disabled={running} onChange={(e) => handleTarget(Number(e.target.value))} className="w-20 rounded-md border border-line bg-panel px-2 py-1 text-fg outline-none focus:border-accent"/>
        </label>

        <label className="flex items-center gap-3 text-sm text-muted-2">
          <span className="w-12">Size</span>
          <input type="range" min={MIN_SIZE} max={MAX_SIZE} value={size} disabled={running} onChange={(e) => handleSize(Number(e.target.value))} className="w-32"/>
          <span className="w-8 tabular-nums text-fg">{size}</span>
        </label>

        <label className="flex items-center gap-3 text-sm text-muted-2">
          <span className="w-12">Speed</span>
          <input type="range" min={40} max={600} step={10} value={640 - speedMs} onChange={(e) => setSpeedMs(640 - Number(e.target.value))} className="w-32"/>
          <span className="w-16 tabular-nums text-fg">{speedMs} ms</span>
        </label>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded bg-[var(--color-accent)]"/>
          Probing
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded bg-[var(--color-checked)]"/>
          Checked
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded border border-line bg-ink-3 opacity-60"/>
          Eliminated
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded bg-[var(--color-sorted)]"/>
          Found
        </span>
      </div>

      {/* Implementations */}
      <h2 className="mt-12 text-xl font-bold uppercase tracking-wide text-fg">
        Implementations
      </h2>
      <div className="mt-2 h-px w-24 bg-accent"/>
      <div className="mt-5">
        <CodeTabs code={getSearchImplementations(meta.id)}/>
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
            {[
            ["Average Complexity", meta.average],
            ["Best Case", meta.best],
            ["Worst Case", meta.worst],
            ["Space Complexity", meta.space],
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
