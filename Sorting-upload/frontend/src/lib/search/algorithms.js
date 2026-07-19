function linear(arr, target) {
    const steps = [];
    for (let i = 0; i < arr.length; i++) {
        steps.push({ type: "probe", index: i });
        if (arr[i] === target) {
            steps.push({ type: "found", index: i });
            return steps;
        }
        steps.push({ type: "checked", index: i });
    }
    steps.push({ type: "notfound" });
    return steps;
}
function binary(arr, target) {
    const steps = [];
    let lo = 0;
    let hi = arr.length - 1;
    steps.push({ type: "window", lo, hi });
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        steps.push({ type: "probe", index: mid });
        if (arr[mid] === target) {
            steps.push({ type: "found", index: mid });
            return steps;
        }
        steps.push({ type: "checked", index: mid });
        if (arr[mid] < target)
            lo = mid + 1;
        else
            hi = mid - 1;
        if (lo <= hi)
            steps.push({ type: "window", lo, hi });
    }
    steps.push({ type: "notfound" });
    return steps;
}
function jump(arr, target) {
    const steps = [];
    const n = arr.length;
    const step = Math.max(1, Math.floor(Math.sqrt(n)));
    let prev = 0;
    let curr = step;
    // Jump in blocks until we pass the target.
    while (prev < n) {
        const probeIdx = Math.min(curr, n) - 1;
        steps.push({ type: "window", lo: prev, hi: probeIdx });
        steps.push({ type: "probe", index: probeIdx });
        if (arr[probeIdx] >= target)
            break;
        steps.push({ type: "checked", index: probeIdx });
        prev = curr;
        curr += step;
        if (prev >= n) {
            steps.push({ type: "notfound" });
            return steps;
        }
    }
    // Linear scan within the identified block.
    const end = Math.min(curr, n);
    steps.push({ type: "window", lo: prev, hi: end - 1 });
    for (let i = prev; i < end; i++) {
        steps.push({ type: "probe", index: i });
        if (arr[i] === target) {
            steps.push({ type: "found", index: i });
            return steps;
        }
        steps.push({ type: "checked", index: i });
    }
    steps.push({ type: "notfound" });
    return steps;
}
function interpolation(arr, target) {
    const steps = [];
    let lo = 0;
    let hi = arr.length - 1;
    steps.push({ type: "window", lo, hi });
    while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
        if (lo === hi) {
            steps.push({ type: "probe", index: lo });
            if (arr[lo] === target) {
                steps.push({ type: "found", index: lo });
                return steps;
            }
            break;
        }
        const pos = lo +
            Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]));
        steps.push({ type: "probe", index: pos });
        if (arr[pos] === target) {
            steps.push({ type: "found", index: pos });
            return steps;
        }
        steps.push({ type: "checked", index: pos });
        if (arr[pos] < target)
            lo = pos + 1;
        else
            hi = pos - 1;
        if (lo <= hi)
            steps.push({ type: "window", lo, hi });
    }
    steps.push({ type: "notfound" });
    return steps;
}
function exponential(arr, target) {
    const steps = [];
    const n = arr.length;
    if (n === 0) {
        steps.push({ type: "notfound" });
        return steps;
    }
    steps.push({ type: "probe", index: 0 });
    if (arr[0] === target) {
        steps.push({ type: "found", index: 0 });
        return steps;
    }
    steps.push({ type: "checked", index: 0 });
    // Find a range by doubling.
    let i = 1;
    while (i < n && arr[i] <= target) {
        steps.push({ type: "probe", index: i });
        steps.push({ type: "checked", index: i });
        i *= 2;
    }
    // Binary search within [i/2, min(i, n-1)].
    let lo = Math.floor(i / 2);
    let hi = Math.min(i, n - 1);
    steps.push({ type: "window", lo, hi });
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        steps.push({ type: "probe", index: mid });
        if (arr[mid] === target) {
            steps.push({ type: "found", index: mid });
            return steps;
        }
        steps.push({ type: "checked", index: mid });
        if (arr[mid] < target)
            lo = mid + 1;
        else
            hi = mid - 1;
        if (lo <= hi)
            steps.push({ type: "window", lo, hi });
    }
    steps.push({ type: "notfound" });
    return steps;
}
const GENERATORS = {
    linear,
    binary,
    jump,
    interpolation,
    exponential,
};
export const SEARCH_ALGORITHMS = [
    {
        id: "linear",
        name: "Linear Search",
        best: "O(1)",
        average: "O(n)",
        worst: "O(n)",
        space: "O(1)",
        requiresSorted: false,
        description: "Linear search scans the array from left to right, comparing each element with the target until a match is found or the end is reached. It is the simplest search and works on unsorted data.",
    },
    {
        id: "binary",
        name: "Binary Search",
        best: "O(1)",
        average: "O(log n)",
        worst: "O(log n)",
        space: "O(1)",
        requiresSorted: true,
        description: "Binary search repeatedly halves a sorted array: it compares the target with the middle element and discards the half that cannot contain it. It is extremely fast but requires the data to be sorted.",
    },
    {
        id: "jump",
        name: "Jump Search",
        best: "O(1)",
        average: "O(\u221an)",
        worst: "O(\u221an)",
        space: "O(1)",
        requiresSorted: true,
        description: "Jump search advances through a sorted array in fixed-size blocks of about \u221an elements until it passes the target, then performs a linear scan within the last block. It balances the cost of jumping and scanning.",
    },
    {
        id: "interpolation",
        name: "Interpolation Search",
        best: "O(1)",
        average: "O(log log n)",
        worst: "O(n)",
        space: "O(1)",
        requiresSorted: true,
        description: "Interpolation search estimates the target's position based on its value relative to the range, like looking up a name in a phone book. On uniformly distributed sorted data it can be much faster than binary search.",
    },
    {
        id: "exponential",
        name: "Exponential Search",
        best: "O(1)",
        average: "O(log n)",
        worst: "O(log n)",
        space: "O(1)",
        requiresSorted: true,
        description: "Exponential search finds a range containing the target by repeatedly doubling an index, then runs a binary search within that range. It is useful for unbounded or very large sorted inputs.",
    },
];
export function getSearchAlgorithm(id) {
    return SEARCH_ALGORITHMS.find((a) => a.id === id);
}
export function runSearch(id, array, target) {
    const fn = GENERATORS[id];
    if (!fn)
        return [];
    return fn(array, target);
}
