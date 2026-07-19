import { generateSteps, hasSorter } from "./sorters";
const BACKEND_TIMEOUT_MS = 1500;
/**
 * Requests the animation steps for an algorithm. It first tries the C++ REST
 * backend; if that is unreachable (e.g. the server is not running), it falls
 * back to the equivalent TypeScript implementation so the app still works.
 */
export async function requestSort(algorithm, array) {
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), BACKEND_TIMEOUT_MS);
        const res = await fetch("/api/sort", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ algorithm, array }),
            signal: controller.signal,
        });
        clearTimeout(timer);
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data?.steps) && data.steps.length > 0) {
                return { steps: data.steps, source: "backend" };
            }
            // Backend returned no steps (algorithm not implemented server-side).
            if (hasSorter(algorithm)) {
                return { steps: generateSteps(algorithm, array), source: "local" };
            }
            return { steps: [], source: "backend" };
        }
    }
    catch {
        // Network error / backend offline -> fall through to local engine.
    }
    if (hasSorter(algorithm)) {
        return { steps: generateSteps(algorithm, array), source: "local" };
    }
    return { steps: [], source: "local" };
}
