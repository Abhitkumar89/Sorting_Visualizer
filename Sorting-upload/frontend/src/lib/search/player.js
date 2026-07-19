export class SearchPlayer {
    steps;
    speedRef;
    cb;
    cancelled = false;
    constructor(steps, speedRef, cb) {
        this.steps = steps;
        this.speedRef = speedRef;
        this.cb = cb;
    }
    cancel() {
        this.cancelled = true;
    }
    sleep(ms) {
        return new Promise((r) => setTimeout(r, ms));
    }
    async play() {
        let lo = null;
        let hi = null;
        let probe = null;
        let found = null;
        let notFound = false;
        const checked = new Set();
        const emit = (done) => {
            this.cb.onFrame({
                lo,
                hi,
                probe,
                checked: new Set(checked),
                found,
                notFound,
                done,
            });
        };
        for (const step of this.steps) {
            if (this.cancelled)
                return;
            switch (step.type) {
                case "window":
                    lo = step.lo;
                    hi = step.hi;
                    break;
                case "probe":
                    probe = step.index;
                    break;
                case "checked":
                    checked.add(step.index);
                    break;
                case "found":
                    found = step.index;
                    probe = step.index;
                    break;
                case "notfound":
                    notFound = true;
                    probe = null;
                    break;
            }
            emit(false);
            await this.sleep(this.speedRef.current);
        }
        if (this.cancelled)
            return;
        emit(true);
        this.cb.onDone?.();
    }
}
/** Builds a sorted array of distinct values for search visualizations. */
export function generateSortedArray(size) {
    const arr = [];
    let v = 2 + Math.floor(Math.random() * 5);
    for (let i = 0; i < size; i++) {
        arr.push(v);
        v += 1 + Math.floor(Math.random() * 6);
    }
    return arr;
}
