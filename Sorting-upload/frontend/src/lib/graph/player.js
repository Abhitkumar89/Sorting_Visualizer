export class GraphPlayer {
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
        const visited = new Set();
        const frontier = new Set();
        const path = new Set();
        const distances = {};
        let current = null;
        let activeEdge = null;
        const emit = (done) => {
            this.cb.onFrame({
                visited: new Set(visited),
                frontier: new Set(frontier),
                current,
                activeEdge: activeEdge ? [...activeEdge] : null,
                distances: { ...distances },
                path: new Set(path),
                done,
            });
        };
        for (const step of this.steps) {
            if (this.cancelled)
                return;
            activeEdge = null;
            switch (step.type) {
                case "discover":
                    frontier.add(step.node);
                    break;
                case "current":
                    current = step.node;
                    break;
                case "visit":
                    visited.add(step.node);
                    frontier.delete(step.node);
                    break;
                case "edge":
                    activeEdge = [step.from, step.to];
                    break;
                case "distance":
                    distances[step.node] = step.dist;
                    break;
                case "path":
                    path.add(step.node);
                    break;
            }
            emit(false);
            await this.sleep(this.speedRef.current);
        }
        if (this.cancelled)
            return;
        current = null;
        activeEdge = null;
        emit(true);
        this.cb.onDone?.();
    }
}
