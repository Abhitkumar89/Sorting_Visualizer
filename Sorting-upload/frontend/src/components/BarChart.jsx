export default function BarChart({ array, max, comparing = [], swapping = [], sorted, }) {
    const cmp = new Set(comparing);
    const swp = new Set(swapping);
    const n = array.length || 1;
    const showLabels = n <= 40;
    return (<div className="flex h-full w-full items-end justify-center gap-[2px] px-2">
      {array.map((value, i) => {
            let color = "bg-[var(--color-track)]";
            if (sorted?.has(i))
                color = "bg-[var(--color-sorted)]";
            if (cmp.has(i))
                color = "bg-[var(--color-compare)]";
            if (swp.has(i))
                color = "bg-[var(--color-accent)]";
            const heightPct = (value / max) * 100;
            return (<div key={i} className="flex min-w-[2px] flex-1 flex-col items-center justify-end" style={{ height: "100%" }}>
            <div className={`w-full rounded-t-[2px] transition-[height] duration-75 ${color}`} style={{ height: `${heightPct}%` }} title={`${value}`}/>
            {showLabels && (<span className="mt-1 text-[10px] tabular-nums text-muted-2">
                {value}
              </span>)}
          </div>);
        })}
    </div>);
}
