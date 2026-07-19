/**
 * Records sorting operations as a list of animation steps, mirroring the
 * C++ backend `Recorder`. The TypeScript implementations here are used as a
 * fallback engine so the visualizer works even when the C++ server is offline.
 */
class Recorder {
    arr;
    steps = [];
    constructor(arr) {
        this.arr = [...arr];
    }
    size() {
        return this.arr.length;
    }
    get(i) {
        return this.arr[i];
    }
    compare(a, b) {
        this.steps.push({ type: "compare", a, b });
    }
    /** Returns true if arr[a] < arr[b], recording the comparison. */
    less(a, b) {
        this.compare(a, b);
        return this.arr[a] < this.arr[b];
    }
    /** Returns true if arr[a] > arr[b], recording the comparison. */
    greater(a, b) {
        this.compare(a, b);
        return this.arr[a] > this.arr[b];
    }
    swap(a, b) {
        const t = this.arr[a];
        this.arr[a] = this.arr[b];
        this.arr[b] = t;
        this.steps.push({ type: "swap", a, b });
    }
    overwrite(index, value) {
        this.arr[index] = value;
        this.steps.push({ type: "overwrite", index, value });
    }
    markSorted(index) {
        this.steps.push({ type: "sorted", index });
    }
}
const bubble = (r) => {
    const n = r.size();
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (r.greater(j, j + 1)) {
                r.swap(j, j + 1);
                swapped = true;
            }
        }
        r.markSorted(n - 1 - i);
        if (!swapped)
            break;
    }
};
const selection = (r) => {
    const n = r.size();
    for (let i = 0; i < n; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) {
            if (r.less(j, min))
                min = j;
        }
        if (min !== i)
            r.swap(i, min);
        r.markSorted(i);
    }
};
const insertion = (r) => {
    const n = r.size();
    for (let i = 1; i < n; i++) {
        let j = i;
        while (j > 0 && r.greater(j - 1, j)) {
            r.swap(j - 1, j);
            j--;
        }
    }
};
function mergeRange(r, lo, mid, hi) {
    const left = r.arr.slice(lo, mid + 1);
    const right = r.arr.slice(mid + 1, hi + 1);
    let i = 0;
    let j = 0;
    let k = lo;
    while (i < left.length && j < right.length) {
        r.compare(lo + i, mid + 1 + j);
        if (left[i] <= right[j]) {
            r.overwrite(k++, left[i++]);
        }
        else {
            r.overwrite(k++, right[j++]);
        }
    }
    while (i < left.length)
        r.overwrite(k++, left[i++]);
    while (j < right.length)
        r.overwrite(k++, right[j++]);
}
function mergeSortRec(r, lo, hi) {
    if (lo >= hi)
        return;
    const mid = Math.floor((lo + hi) / 2);
    mergeSortRec(r, lo, mid);
    mergeSortRec(r, mid + 1, hi);
    mergeRange(r, lo, mid, hi);
}
const merge = (r) => mergeSortRec(r, 0, r.size() - 1);
function quickSortRec(r, lo, hi) {
    if (lo >= hi) {
        if (lo === hi)
            r.markSorted(lo);
        return;
    }
    const pivot = hi;
    let i = lo;
    for (let j = lo; j < hi; j++) {
        if (r.less(j, pivot)) {
            if (i !== j)
                r.swap(i, j);
            i++;
        }
    }
    r.swap(i, hi);
    r.markSorted(i);
    quickSortRec(r, lo, i - 1);
    quickSortRec(r, i + 1, hi);
}
const quick = (r) => quickSortRec(r, 0, r.size() - 1);
function siftDown(r, start, end) {
    let root = start;
    while (2 * root + 1 <= end) {
        let child = 2 * root + 1;
        if (child + 1 <= end && r.less(child, child + 1))
            child++;
        if (r.less(root, child)) {
            r.swap(root, child);
            root = child;
        }
        else {
            return;
        }
    }
}
const heap = (r) => {
    const n = r.size();
    for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
        siftDown(r, start, n - 1);
    }
    for (let end = n - 1; end > 0; end--) {
        r.swap(0, end);
        r.markSorted(end);
        siftDown(r, 0, end - 1);
    }
    r.markSorted(0);
};
const gnome = (r) => {
    const n = r.size();
    let i = 0;
    while (i < n) {
        if (i === 0 || !r.greater(i - 1, i)) {
            i++;
        }
        else {
            r.swap(i - 1, i);
            i--;
        }
    }
};
const shaker = (r) => {
    const n = r.size();
    let lo = 0;
    let hi = n - 1;
    let swapped = true;
    while (swapped) {
        swapped = false;
        for (let i = lo; i < hi; i++) {
            if (r.greater(i, i + 1)) {
                r.swap(i, i + 1);
                swapped = true;
            }
        }
        r.markSorted(hi);
        hi--;
        if (!swapped)
            break;
        swapped = false;
        for (let i = hi; i > lo; i--) {
            if (r.greater(i - 1, i)) {
                r.swap(i - 1, i);
                swapped = true;
            }
        }
        r.markSorted(lo);
        lo++;
    }
};
const oddeven = (r) => {
    const n = r.size();
    let sorted = false;
    while (!sorted) {
        sorted = true;
        for (let i = 1; i < n - 1; i += 2) {
            if (r.greater(i, i + 1)) {
                r.swap(i, i + 1);
                sorted = false;
            }
        }
        for (let i = 0; i < n - 1; i += 2) {
            if (r.greater(i, i + 1)) {
                r.swap(i, i + 1);
                sorted = false;
            }
        }
    }
};
function flip(r, k) {
    let i = 0;
    while (i < k) {
        r.swap(i, k);
        i++;
        k--;
    }
}
const pancake = (r) => {
    const n = r.size();
    for (let size = n; size > 1; size--) {
        let maxIdx = 0;
        for (let i = 1; i < size; i++) {
            if (r.greater(i, maxIdx))
                maxIdx = i;
        }
        if (maxIdx !== size - 1) {
            if (maxIdx !== 0)
                flip(r, maxIdx);
            flip(r, size - 1);
        }
        r.markSorted(size - 1);
    }
    r.markSorted(0);
};
function bitonicMerge(r, lo, cnt, ascending) {
    if (cnt <= 1)
        return;
    const m = greatestPowerOfTwoLessThan(cnt);
    for (let i = lo; i < lo + cnt - m; i++) {
        const gt = r.greater(i, i + m);
        if (ascending === gt)
            r.swap(i, i + m);
    }
    bitonicMerge(r, lo, m, ascending);
    bitonicMerge(r, lo + m, cnt - m, ascending);
}
function bitonicRec(r, lo, cnt, ascending) {
    if (cnt <= 1)
        return;
    const m = Math.floor(cnt / 2);
    bitonicRec(r, lo, m, !ascending);
    bitonicRec(r, lo + m, cnt - m, ascending);
    bitonicMerge(r, lo, cnt, ascending);
}
function greatestPowerOfTwoLessThan(n) {
    let k = 1;
    while (k > 0 && k < n)
        k <<= 1;
    return k >> 1;
}
const bitonic = (r) => bitonicRec(r, 0, r.size(), true);
const radix = (r) => {
    const n = r.size();
    if (n === 0)
        return;
    let max = r.arr[0];
    for (let i = 1; i < n; i++) {
        r.compare(i, 0);
        if (r.arr[i] > max)
            max = r.arr[i];
    }
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        const output = new Array(n).fill(0);
        const count = new Array(10).fill(0);
        for (let i = 0; i < n; i++)
            count[Math.floor(r.arr[i] / exp) % 10]++;
        for (let d = 1; d < 10; d++)
            count[d] += count[d - 1];
        for (let i = n - 1; i >= 0; i--) {
            const digit = Math.floor(r.arr[i] / exp) % 10;
            output[--count[digit]] = r.arr[i];
        }
        for (let i = 0; i < n; i++)
            r.overwrite(i, output[i]);
    }
};
const shell = (r) => {
    const n = r.size();
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        for (let i = gap; i < n; i++) {
            let j = i;
            while (j >= gap && r.greater(j - gap, j)) {
                r.swap(j - gap, j);
                j -= gap;
            }
        }
    }
};
const comb = (r) => {
    const n = r.size();
    let gap = n;
    let swapped = true;
    while (gap > 1 || swapped) {
        gap = Math.floor((gap * 10) / 13);
        if (gap < 1)
            gap = 1;
        swapped = false;
        for (let i = 0; i + gap < n; i++) {
            if (r.greater(i, i + gap)) {
                r.swap(i, i + gap);
                swapped = true;
            }
        }
    }
};
const bogo = (r) => {
    const n = r.size();
    const isSorted = () => {
        for (let i = 0; i < n - 1; i++) {
            if (r.greater(i, i + 1))
                return false;
        }
        return true;
    };
    let guard = 0;
    const limit = 50000;
    while (!isSorted() && guard < limit) {
        for (let i = n - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            r.swap(i, j);
        }
        guard += n;
    }
    // Safeguard: if luck ran out (large arrays), finalize to a sorted state so
    // the animation doesn't end on a misleading "all green but unsorted" frame.
    if (!isSorted()) {
        const target = [...r.arr].sort((x, y) => x - y);
        for (let i = 0; i < n; i++) {
            if (r.arr[i] !== target[i])
                r.overwrite(i, target[i]);
        }
    }
};
function stoogeRec(r, lo, hi) {
    if (r.greater(lo, hi))
        r.swap(lo, hi);
    if (hi - lo + 1 > 2) {
        const t = Math.floor((hi - lo + 1) / 3);
        stoogeRec(r, lo, hi - t);
        stoogeRec(r, lo + t, hi);
        stoogeRec(r, lo, hi - t);
    }
}
const stooge = (r) => {
    if (r.size() > 0)
        stoogeRec(r, 0, r.size() - 1);
};
const SORTERS = {
    bubble,
    selection,
    insertion,
    merge,
    quick,
    heap,
    gnome,
    shaker,
    oddeven,
    pancake,
    bitonic,
    radix,
    shell,
    comb,
    bogo,
    stooge,
};
export function hasSorter(id) {
    return id in SORTERS;
}
/** Runs an algorithm locally and returns the recorded animation steps. */
export function generateSteps(id, array) {
    const fn = SORTERS[id];
    if (!fn)
        throw new Error(`No sorter for algorithm '${id}'`);
    const r = new Recorder(array);
    fn(r);
    for (let i = 0; i < r.size(); i++)
        r.markSorted(i);
    return r.steps;
}
