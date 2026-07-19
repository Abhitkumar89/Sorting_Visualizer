export default function SearchCells({ array, target, frame }) {
    const lo = frame?.lo ?? null;
    const hi = frame?.hi ?? null;
    const probe = frame?.probe ?? null;
    const found = frame?.found ?? null;
    const checked = frame?.checked ?? new Set();
    const inWindow = (i) => lo === null || hi === null || (i >= lo && i <= hi);
    return (<div className="flex h-full w-full flex-col items-center justify-center gap-6">
      <div className="text-sm text-muted">
        Searching for{" "}
        <span className="rounded-md bg-accent px-2 py-0.5 font-mono font-bold text-white">
          {target}
        </span>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {array.map((value, i) => {
            let box = "border-line bg-ink-2 text-fg"; // default (still in window)
            if (!inWindow(i))
                box = "border-line bg-ink-3 text-muted-2 opacity-40";
            if (checked.has(i))
                box = "border-[var(--color-checked)] bg-[var(--color-checked)] text-muted";
            if (probe === i)
                box = "border-accent bg-accent text-white scale-110 shadow-md";
            if (found === i)
                box =
                    "border-[var(--color-sorted)] bg-[var(--color-sorted)] text-white scale-110 shadow-md";
            return (<div key={i} className="flex flex-col items-center gap-1">
              {/* current pointer */}
              <div className="h-3 text-accent">
                {probe === i && found === null ? (<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M6 10 1 3h10z"/>
                  </svg>) : null}
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-lg border-2 font-mono text-sm font-semibold transition-all duration-150 sm:h-12 sm:w-12 sm:text-base ${box}`}>
                {value}
              </div>
              <span className="text-[10px] tabular-nums text-muted-2">{i}</span>
            </div>);
        })}
      </div>
    </div>);
}
