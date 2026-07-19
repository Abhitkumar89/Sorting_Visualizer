export default function Controls({ size, minSize, maxSize, onSize, speedMs, onSpeed, onShuffle, onSort, onStop, onPause, onResume, running, paused, disabled, }) {
    return (<div className="flex flex-wrap items-center gap-5 rounded-xl border border-line bg-ink-2 px-4 py-3 shadow-sm">
      <button onClick={onShuffle} disabled={running} className="rounded-md border border-line bg-ink-2 px-4 py-2 text-sm font-medium text-fg transition hover:border-accent/60 hover:text-accent disabled:opacity-40">
        New Array
      </button>

      {running ? (<>
          <button onClick={paused ? onResume : onPause} className="rounded-md border border-line bg-ink-2 px-5 py-2 text-sm font-semibold text-fg transition hover:border-accent/60 hover:text-accent">
            {paused ? "Resume" : "Pause"}
          </button>
          <button onClick={onStop} className="rounded-md bg-red-500/90 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-500">
            Stop
          </button>
        </>) : (<button onClick={onSort} disabled={disabled} className="rounded-md bg-accent px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40">
          Sort
        </button>)}

      <label className="flex items-center gap-3 text-sm text-muted-2">
        <span className="w-12">Size</span>
        <input type="range" min={minSize} max={maxSize} value={size} disabled={running} onChange={(e) => onSize(Number(e.target.value))} className="w-36"/>
        <span className="w-8 tabular-nums text-fg">{size}</span>
      </label>

      <label className="flex items-center gap-3 text-sm text-muted-2">
        <span className="w-12">Speed</span>
        <input type="range" min={5} max={300} step={5} 
    // Invert so dragging right = faster.
    value={305 - speedMs} onChange={(e) => onSpeed(305 - Number(e.target.value))} className="w-36"/>
        <span className="w-14 tabular-nums text-fg">{speedMs} ms</span>
      </label>
    </div>);
}
