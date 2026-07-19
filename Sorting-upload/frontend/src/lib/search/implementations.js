export const SEARCH_IMPLEMENTATIONS = {
    linear: {
        cpp: `int linearSearch(const std::vector<int>& a, int target) {
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] == target) return i;
    return -1;
}`,
        javascript: `function linearSearch(a, target) {
    for (let i = 0; i < a.length; i++)
        if (a[i] === target) return i;
    return -1;
}`,
        python: `def linear_search(a, target):
    for i, v in enumerate(a):
        if v == target:
            return i
    return -1`,
    },
    binary: {
        cpp: `int binarySearch(const std::vector<int>& a, int target) {
    int lo = 0, hi = a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        else if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
        javascript: `function binarySearch(a, target) {
    let lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (a[mid] === target) return mid;
        else if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
        python: `def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        elif a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    },
    jump: {
        cpp: `int jumpSearch(const std::vector<int>& a, int target) {
    int n = a.size();
    int step = (int)std::sqrt(n), prev = 0;
    while (prev < n && a[std::min(step, n) - 1] < target) {
        prev = step;
        step += (int)std::sqrt(n);
        if (prev >= n) return -1;
    }
    for (int i = prev; i < std::min(step, n); i++)
        if (a[i] == target) return i;
    return -1;
}`,
        javascript: `function jumpSearch(a, target) {
    const n = a.length;
    const step = Math.floor(Math.sqrt(n));
    let prev = 0, curr = step;
    while (prev < n && a[Math.min(curr, n) - 1] < target) {
        prev = curr;
        curr += step;
        if (prev >= n) return -1;
    }
    for (let i = prev; i < Math.min(curr, n); i++)
        if (a[i] === target) return i;
    return -1;
}`,
        python: `import math

def jump_search(a, target):
    n = len(a)
    step = int(math.sqrt(n))
    prev, curr = 0, step
    while prev < n and a[min(curr, n) - 1] < target:
        prev = curr
        curr += step
        if prev >= n:
            return -1
    for i in range(prev, min(curr, n)):
        if a[i] == target:
            return i
    return -1`,
    },
    interpolation: {
        cpp: `int interpolationSearch(const std::vector<int>& a, int target) {
    int lo = 0, hi = a.size() - 1;
    while (lo <= hi && target >= a[lo] && target <= a[hi]) {
        if (lo == hi) return a[lo] == target ? lo : -1;
        int pos = lo + (long long)(target - a[lo]) * (hi - lo) /
                       (a[hi] - a[lo]);
        if (a[pos] == target) return pos;
        else if (a[pos] < target) lo = pos + 1;
        else hi = pos - 1;
    }
    return -1;
}`,
        javascript: `function interpolationSearch(a, target) {
    let lo = 0, hi = a.length - 1;
    while (lo <= hi && target >= a[lo] && target <= a[hi]) {
        if (lo === hi) return a[lo] === target ? lo : -1;
        const pos = lo + Math.floor(
            ((target - a[lo]) * (hi - lo)) / (a[hi] - a[lo]));
        if (a[pos] === target) return pos;
        else if (a[pos] < target) lo = pos + 1;
        else hi = pos - 1;
    }
    return -1;
}`,
        python: `def interpolation_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi and a[lo] <= target <= a[hi]:
        if lo == hi:
            return lo if a[lo] == target else -1
        pos = lo + (target - a[lo]) * (hi - lo) // (a[hi] - a[lo])
        if a[pos] == target:
            return pos
        elif a[pos] < target:
            lo = pos + 1
        else:
            hi = pos - 1
    return -1`,
    },
    exponential: {
        cpp: `int binarySearch(const std::vector<int>& a, int lo, int hi, int target);

int exponentialSearch(const std::vector<int>& a, int target) {
    int n = a.size();
    if (n == 0) return -1;
    if (a[0] == target) return 0;
    int i = 1;
    while (i < n && a[i] <= target) i *= 2;
    return binarySearch(a, i / 2, std::min(i, n - 1), target);
}`,
        javascript: `function exponentialSearch(a, target) {
    const n = a.length;
    if (n === 0) return -1;
    if (a[0] === target) return 0;
    let i = 1;
    while (i < n && a[i] <= target) i *= 2;
    let lo = Math.floor(i / 2), hi = Math.min(i, n - 1);
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (a[mid] === target) return mid;
        else if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
        python: `def exponential_search(a, target):
    n = len(a)
    if n == 0:
        return -1
    if a[0] == target:
        return 0
    i = 1
    while i < n and a[i] <= target:
        i *= 2
    lo, hi = i // 2, min(i, n - 1)
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        elif a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    },
};
export function getSearchImplementations(id) {
    return SEARCH_IMPLEMENTATIONS[id] ?? {};
}
