import { useEffect, useRef, useState } from "react";
import { generateSteps } from "../lib/sorters";
function shuffle(input) {
    const a = [...input];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
/**
 * Renders the title as letter tiles that begin scrambled (unsorted) and then
 * sort themselves into the correct spelling using a random swap-based sorting
 * algorithm. It loops: scramble -> sort -> pause -> repeat.
 */
export default function SortingTitle({ text = "SORTING VISUALIZER", algorithms = [
    "bubble",
    "insertion",
    "selection",
    "gnome",
    "shaker",
    "comb",
    "quick",
    "heap",
], stepMs = 120, className = "", }) {
    const target = Array.from(text).map((ch, id) => ({ ch, id }));
    const [tiles, setTiles] = useState(() => {
        let s = shuffle(target);
        // Ensure it doesn't start already sorted.
        if (s.every((t, i) => t.id === i))
            s = shuffle(target);
        return s;
    });
    const [active, setActive] = useState([]);
    const [sorting, setSorting] = useState(true);
    // Keep the whole title on a single line by scaling it down to fit the
    // available width (e.g. when the sidebar is open the row would otherwise wrap).
    const outerRef = useRef(null);
    const rowRef = useRef(null);
    const [fit, setFit] = useState({ scale: 1, height: 0 });
    useEffect(() => {
        const outer = outerRef.current;
        const row = rowRef.current;
        if (!outer || !row)
            return;
        const update = () => {
            // Leave a small horizontal margin so edge tiles never get clipped by
            // the overflow-hidden container (sub-pixel rounding can shave the last one).
            const avail = outer.clientWidth - 16;
            const natural = row.scrollWidth;
            const scale = natural > 0 ? Math.min(1, avail / natural) : 1;
            setFit({ scale, height: row.scrollHeight * scale });
        };
        update();
        const ro = new ResizeObserver(update);
        ro.observe(outer);
        ro.observe(row);
        return () => ro.disconnect();
    }, []);
    useEffect(() => {
        let cancelled = false;
        const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
        async function loop() {
            let round = 0;
            while (!cancelled) {
                // Start from a scrambled arrangement.
                let work = shuffle(target);
                if (work.every((t, i) => t.id === i))
                    work = shuffle(target);
                setTiles([...work]);
                setActive([]);
                setSorting(false);
                await sleep(900);
                if (cancelled)
                    return;
                setSorting(true);
                const algo = algorithms[round % algorithms.length];
                const steps = generateSteps(algo, work.map((t) => t.id));
                for (const step of steps) {
                    if (cancelled)
                        return;
                    if (step.type === "swap") {
                        const a = step.a;
                        const b = step.b;
                        [work[a], work[b]] = [work[b], work[a]];
                        setTiles([...work]);
                        setActive([a, b]);
                        await sleep(stepMs);
                    }
                    else if (step.type === "compare") {
                        setActive([step.a, step.b]);
                        await sleep(Math.max(20, stepMs * 0.4));
                    }
                }
                if (cancelled)
                    return;
                setActive([]);
                setSorting(false);
                await sleep(2200);
                round++;
            }
        }
        loop();
        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const activeSet = new Set(active);
    return (<div ref={outerRef} className={`w-full overflow-hidden ${className}`} style={{ height: fit.height || undefined }}>
      <div ref={rowRef} className="mx-auto flex w-max flex-nowrap justify-center gap-1.5 sm:gap-2" style={{ transform: `scale(${fit.scale})`, transformOrigin: "top center" }}>
        {tiles.map((t, i) => {
            const isSpace = t.ch === " ";
            if (isSpace) {
                return <div key={t.id} className="w-3 shrink-0 sm:w-5" aria-hidden/>;
            }
            const isActive = activeSet.has(i);
            const settled = !sorting && t.id === i;
            return (<div key={t.id} className={[
                    "flex h-12 w-9 shrink-0 items-center justify-center rounded-lg border text-xl font-bold transition-all duration-200 sm:h-16 sm:w-12 sm:text-3xl",
                    isActive
                        ? "border-accent bg-accent text-white shadow-md scale-105"
                        : settled
                            ? "border-accent/30 bg-accent/10 text-accent"
                            : "border-line bg-ink-2 text-fg shadow-sm",
                ].join(" ")}>
              {t.ch}
            </div>);
        })}
      </div>
    </div>);
}
