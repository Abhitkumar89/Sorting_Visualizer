/**
 * Renders the array as a single row of value boxes that flex to fit the width
 * (shrinking as the array grows) so they never wrap onto a second line.
 */
export default function SortCells({ array, comparing = [], swapping = [], sorted, }) {
    const cmp = new Set(comparing);
    const swp = new Set(swapping);
    const n = array.length;
    // Adapt font size + index labels to how many elements there are.
    let font = "text-base";
    let showIndex = true;
    if (n > 18 && n <= 28) {
        font = "text-sm";
    }
    else if (n > 28 && n <= 44) {
        font = "text-xs";
        showIndex = false;
    }
    else if (n > 44) {
        font = "text-[9px]";
        showIndex = false;
    }
    return (<div className="flex h-full w-full items-center justify-center gap-1 overflow-x-auto px-1">
      {array.map((value, i) => {
            let box = "border-line bg-ink-2 text-fg";
            if (sorted?.has(i))
                box = "border-[var(--color-sorted)] bg-[var(--color-sorted)] text-white";
            if (cmp.has(i))
                box = "border-[var(--color-compare)] bg-[var(--color-compare)] text-white";
            if (swp.has(i))
                box = "border-accent bg-accent text-white shadow-md z-10";
            return (<div key={i} className="flex min-w-[16px] max-w-[52px] shrink grow basis-0 flex-col items-center gap-0.5">
            <div className={`flex aspect-square w-full items-center justify-center rounded-lg border-2 font-mono font-semibold transition-colors duration-150 ${font} ${box}`}>
              {value}
            </div>
            {showIndex && (<span className="text-[10px] tabular-nums text-muted-2">{i}</span>)}
          </div>);
        })}
    </div>);
}
