/**
 * Replays a list of sorting steps against a local copy of the array, emitting
 * a frame per step. The delay between steps is controlled by `speedRef` (ms),
 * which can be changed live while playing. Playback is cancellable and can be
 * paused/resumed.
 */
export class StepPlayer {
    steps;
    base;
    cb;
    speedRef;
    cancelled = false;
    paused = false;
    resumeWaiters = [];
    constructor(steps, base, speedRef, cb) {
        this.steps = steps;
        this.base = [...base];
        this.speedRef = speedRef;
        this.cb = cb;
    }
    cancel() {
        this.cancelled = true;
        this.resumeWaiters.forEach((r) => r());
        this.resumeWaiters = [];
    }
    pause() {
        this.paused = true;
    }
    resume() {
        this.paused = false;
        this.resumeWaiters.forEach((r) => r());
        this.resumeWaiters = [];
    }
    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    waitWhilePaused() {
        if (!this.paused)
            return Promise.resolve();
        return new Promise((resolve) => this.resumeWaiters.push(resolve));
    }
    async play() {
        const array = [...this.base];
        const sorted = new Set();
        let comparisons = 0;
        let swaps = 0;
        let writes = 0;
        const total = this.steps.length;
        for (let i = 0; i < this.steps.length; i++) {
            if (this.cancelled)
                return;
            await this.waitWhilePaused();
            if (this.cancelled)
                return;
            const step = this.steps[i];
            let comparing = [];
            let swapping = [];
            switch (step.type) {
                case "compare":
                    comparing = [step.a, step.b];
                    comparisons++;
                    break;
                case "swap": {
                    const a = step.a;
                    const b = step.b;
                    const t = array[a];
                    array[a] = array[b];
                    array[b] = t;
                    swapping = [a, b];
                    swaps++;
                    break;
                }
                case "overwrite":
                    array[step.index] = step.value;
                    swapping = [step.index];
                    writes++;
                    break;
                case "sorted":
                    sorted.add(step.index);
                    break;
            }
            this.cb.onFrame({
                array: [...array],
                comparing,
                swapping,
                sorted: new Set(sorted),
                done: false,
                metrics: { comparisons, swaps, writes, stepIndex: i + 1, totalSteps: total },
            });
            await this.sleep(this.speedRef.current);
        }
        if (this.cancelled)
            return;
        this.cb.onFrame({
            array: [...array],
            comparing: [],
            swapping: [],
            sorted: new Set(array.map((_, i) => i)),
            done: true,
            metrics: { comparisons, swaps, writes, stepIndex: total, totalSteps: total },
        });
        this.cb.onDone?.();
    }
}
