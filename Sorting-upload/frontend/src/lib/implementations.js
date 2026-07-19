export const LANGUAGES = [
    { id: "c", label: "C" },
    { id: "cpp", label: "C++" },
    { id: "java", label: "Java" },
    { id: "javascript", label: "JS" },
    { id: "python", label: "Python" },
];
export const PRISM_LANG = {
    c: "c",
    cpp: "cpp",
    java: "java",
    javascript: "javascript",
    python: "python",
};
export const IMPLEMENTATIONS = {
    bubble: {
        c: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}`,
        cpp: `void bubbleSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
        java: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
        javascript: `function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}`,
        python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`,
    },
    selection: {
        c: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[min]) min = j;
        int tmp = arr[i];
        arr[i] = arr[min];
        arr[min] = tmp;
    }
}`,
        cpp: `void selectionSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[min]) min = j;
        std::swap(arr[i], arr[min]);
    }
}`,
        java: `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[min]) min = j;
        int tmp = arr[i];
        arr[i] = arr[min];
        arr[min] = tmp;
    }
}`,
        javascript: `function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++)
            if (arr[j] < arr[min]) min = j;
        [arr[i], arr[min]] = [arr[min], arr[i]];
    }
    return arr;
}`,
        python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
    },
    insertion: {
        c: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
        cpp: `void insertionSort(std::vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
        java: `void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
        javascript: `function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}`,
        python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and key < arr[j]:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
    },
    merge: {
        c: `void merge(int a[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int L[n1], R[n2];
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2)
        a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];
}
void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
        cpp: `void merge(std::vector<int>& a, int l, int m, int r) {
    std::vector<int> L(a.begin() + l, a.begin() + m + 1);
    std::vector<int> R(a.begin() + m + 1, a.begin() + r + 1);
    int i = 0, j = 0, k = l;
    while (i < (int)L.size() && j < (int)R.size())
        a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < (int)L.size()) a[k++] = L[i++];
    while (j < (int)R.size()) a[k++] = R[j++];
}
void mergeSort(std::vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
        java: `void merge(int[] a, int l, int m, int r) {
    int[] L = Arrays.copyOfRange(a, l, m + 1);
    int[] R = Arrays.copyOfRange(a, m + 1, r + 1);
    int i = 0, j = 0, k = l;
    while (i < L.length && j < R.length)
        a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < L.length) a[k++] = L[i++];
    while (j < R.length) a[k++] = R[j++];
}
void mergeSort(int[] a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
        javascript: `function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    const merged = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length)
        merged.push(left[i] <= right[j] ? left[i++] : right[j++]);
    return merged.concat(left.slice(i)).concat(right.slice(j));
}`,
        python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged`,
    },
    quick: {
        c: `int partition(int a[], int lo, int hi) {
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] < pivot) {
            int t = a[i]; a[i] = a[j]; a[j] = t; i++;
        }
    int t = a[i]; a[i] = a[hi]; a[hi] = t;
    return i;
}
void quickSort(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(a, lo, hi);
    quickSort(a, lo, p - 1);
    quickSort(a, p + 1, hi);
}`,
        cpp: `int partition(std::vector<int>& a, int lo, int hi) {
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] < pivot) std::swap(a[i++], a[j]);
    std::swap(a[i], a[hi]);
    return i;
}
void quickSort(std::vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(a, lo, hi);
    quickSort(a, lo, p - 1);
    quickSort(a, p + 1, hi);
}`,
        java: `int partition(int[] a, int lo, int hi) {
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] < pivot) {
            int t = a[i]; a[i] = a[j]; a[j] = t; i++;
        }
    int t = a[i]; a[i] = a[hi]; a[hi] = t;
    return i;
}
void quickSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(a, lo, hi);
    quickSort(a, lo, p - 1);
    quickSort(a, p + 1, hi);
}`,
        javascript: `function quickSort(arr, lo = 0, hi = arr.length - 1) {
    if (lo >= hi) return arr;
    const pivot = arr[hi];
    let i = lo;
    for (let j = lo; j < hi; j++)
        if (arr[j] < pivot) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
        }
    [arr[i], arr[hi]] = [arr[hi], arr[i]];
    quickSort(arr, lo, i - 1);
    quickSort(arr, i + 1, hi);
    return arr;
}`,
        python: `def quick_sort(arr, lo=0, hi=None):
    if hi is None:
        hi = len(arr) - 1
    if lo >= hi:
        return arr
    pivot, i = arr[hi], lo
    for j in range(lo, hi):
        if arr[j] < pivot:
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[hi] = arr[hi], arr[i]
    quick_sort(arr, lo, i - 1)
    quick_sort(arr, i + 1, hi)
    return arr`,
    },
    heap: {
        c: `void heapify(int a[], int n, int i) {
    int largest = i, l = 2*i+1, r = 2*i+2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        heapify(a, n, largest);
    }
}
void heapSort(int a[], int n) {
    for (int i = n/2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t;
        heapify(a, i, 0);
    }
}`,
        cpp: `void heapify(std::vector<int>& a, int n, int i) {
    int largest = i, l = 2*i+1, r = 2*i+2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        std::swap(a[i], a[largest]);
        heapify(a, n, largest);
    }
}
void heapSort(std::vector<int>& a) {
    int n = a.size();
    for (int i = n/2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        std::swap(a[0], a[i]);
        heapify(a, i, 0);
    }
}`,
        java: `void heapify(int[] a, int n, int i) {
    int largest = i, l = 2*i+1, r = 2*i+2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        heapify(a, n, largest);
    }
}
void heapSort(int[] a) {
    int n = a.length;
    for (int i = n/2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t;
        heapify(a, i, 0);
    }
}`,
        javascript: `function heapify(a, n, i) {
    let largest = i, l = 2*i+1, r = 2*i+2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest !== i) {
        [a[i], a[largest]] = [a[largest], a[i]];
        heapify(a, n, largest);
    }
}
function heapSort(a) {
    const n = a.length;
    for (let i = Math.floor(n/2) - 1; i >= 0; i--) heapify(a, n, i);
    for (let i = n - 1; i > 0; i--) {
        [a[0], a[i]] = [a[i], a[0]];
        heapify(a, i, 0);
    }
    return a;
}`,
        python: `def heapify(a, n, i):
    largest, l, r = i, 2*i+1, 2*i+2
    if l < n and a[l] > a[largest]:
        largest = l
    if r < n and a[r] > a[largest]:
        largest = r
    if largest != i:
        a[i], a[largest] = a[largest], a[i]
        heapify(a, n, largest)

def heap_sort(a):
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        heapify(a, n, i)
    for i in range(n - 1, 0, -1):
        a[0], a[i] = a[i], a[0]
        heapify(a, i, 0)
    return a`,
    },
    gnome: {
        cpp: `void gnomeSort(std::vector<int>& a) {
    int i = 0, n = a.size();
    while (i < n) {
        if (i == 0 || a[i - 1] <= a[i]) i++;
        else { std::swap(a[i - 1], a[i]); i--; }
    }
}`,
        javascript: `function gnomeSort(a) {
    let i = 0;
    while (i < a.length) {
        if (i === 0 || a[i - 1] <= a[i]) i++;
        else { [a[i - 1], a[i]] = [a[i], a[i - 1]]; i--; }
    }
    return a;
}`,
        python: `def gnome_sort(a):
    i = 0
    while i < len(a):
        if i == 0 or a[i - 1] <= a[i]:
            i += 1
        else:
            a[i - 1], a[i] = a[i], a[i - 1]
            i -= 1
    return a`,
    },
    shaker: {
        cpp: `void shakerSort(std::vector<int>& a) {
    int lo = 0, hi = a.size() - 1;
    bool swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = lo; i < hi; i++)
            if (a[i] > a[i + 1]) { std::swap(a[i], a[i + 1]); swapped = true; }
        hi--;
        for (int i = hi; i > lo; i--)
            if (a[i - 1] > a[i]) { std::swap(a[i - 1], a[i]); swapped = true; }
        lo++;
    }
}`,
        javascript: `function shakerSort(a) {
    let lo = 0, hi = a.length - 1, swapped = true;
    while (swapped) {
        swapped = false;
        for (let i = lo; i < hi; i++)
            if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; swapped = true; }
        hi--;
        for (let i = hi; i > lo; i--)
            if (a[i - 1] > a[i]) { [a[i - 1], a[i]] = [a[i], a[i - 1]]; swapped = true; }
        lo++;
    }
    return a;
}`,
        python: `def shaker_sort(a):
    lo, hi, swapped = 0, len(a) - 1, True
    while swapped:
        swapped = False
        for i in range(lo, hi):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]; swapped = True
        hi -= 1
        for i in range(hi, lo, -1):
            if a[i - 1] > a[i]:
                a[i - 1], a[i] = a[i], a[i - 1]; swapped = True
        lo += 1
    return a`,
    },
    oddeven: {
        cpp: `void oddEvenSort(std::vector<int>& a) {
    int n = a.size();
    bool sorted = false;
    while (!sorted) {
        sorted = true;
        for (int i = 1; i < n - 1; i += 2)
            if (a[i] > a[i + 1]) { std::swap(a[i], a[i + 1]); sorted = false; }
        for (int i = 0; i < n - 1; i += 2)
            if (a[i] > a[i + 1]) { std::swap(a[i], a[i + 1]); sorted = false; }
    }
}`,
        javascript: `function oddEvenSort(a) {
    const n = a.length;
    let sorted = false;
    while (!sorted) {
        sorted = true;
        for (let i = 1; i < n - 1; i += 2)
            if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; sorted = false; }
        for (let i = 0; i < n - 1; i += 2)
            if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; sorted = false; }
    }
    return a;
}`,
        python: `def odd_even_sort(a):
    n, sorted_ = len(a), False
    while not sorted_:
        sorted_ = True
        for i in range(1, n - 1, 2):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]; sorted_ = False
        for i in range(0, n - 1, 2):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]; sorted_ = False
    return a`,
    },
    pancake: {
        cpp: `void flip(std::vector<int>& a, int k) {
    int i = 0;
    while (i < k) { std::swap(a[i], a[k]); i++; k--; }
}
void pancakeSort(std::vector<int>& a) {
    for (int sz = a.size(); sz > 1; sz--) {
        int mi = 0;
        for (int i = 1; i < sz; i++) if (a[i] > a[mi]) mi = i;
        if (mi != sz - 1) {
            if (mi != 0) flip(a, mi);
            flip(a, sz - 1);
        }
    }
}`,
        javascript: `function flip(a, k) {
    let i = 0;
    while (i < k) { [a[i], a[k]] = [a[k], a[i]]; i++; k--; }
}
function pancakeSort(a) {
    for (let sz = a.length; sz > 1; sz--) {
        let mi = 0;
        for (let i = 1; i < sz; i++) if (a[i] > a[mi]) mi = i;
        if (mi !== sz - 1) {
            if (mi !== 0) flip(a, mi);
            flip(a, sz - 1);
        }
    }
    return a;
}`,
        python: `def flip(a, k):
    i = 0
    while i < k:
        a[i], a[k] = a[k], a[i]
        i += 1; k -= 1

def pancake_sort(a):
    for sz in range(len(a), 1, -1):
        mi = max(range(sz), key=lambda i: a[i])
        if mi != sz - 1:
            if mi != 0:
                flip(a, mi)
            flip(a, sz - 1)
    return a`,
    },
    bitonic: {
        cpp: `// Requires the array size to be a power of two.
void bitonicMerge(std::vector<int>& a, int lo, int n, bool asc) {
    if (n <= 1) return;
    int k = n / 2;
    for (int i = lo; i < lo + k; i++)
        if (asc == (a[i] > a[i + k])) std::swap(a[i], a[i + k]);
    bitonicMerge(a, lo, k, asc);
    bitonicMerge(a, lo + k, k, asc);
}
void bitonicSort(std::vector<int>& a, int lo, int n, bool asc) {
    if (n <= 1) return;
    int k = n / 2;
    bitonicSort(a, lo, k, true);
    bitonicSort(a, lo + k, k, false);
    bitonicMerge(a, lo, n, asc);
}`,
        javascript: `// Requires the array length to be a power of two.
function bitonicMerge(a, lo, n, asc) {
    if (n <= 1) return;
    const k = n >> 1;
    for (let i = lo; i < lo + k; i++)
        if (asc === a[i] > a[i + k]) [a[i], a[i + k]] = [a[i + k], a[i]];
    bitonicMerge(a, lo, k, asc);
    bitonicMerge(a, lo + k, k, asc);
}
function bitonicSort(a, lo = 0, n = a.length, asc = true) {
    if (n <= 1) return a;
    const k = n >> 1;
    bitonicSort(a, lo, k, true);
    bitonicSort(a, lo + k, k, false);
    bitonicMerge(a, lo, n, asc);
    return a;
}`,
        python: `# Requires the array length to be a power of two.
def bitonic_merge(a, lo, n, asc):
    if n <= 1:
        return
    k = n // 2
    for i in range(lo, lo + k):
        if asc == (a[i] > a[i + k]):
            a[i], a[i + k] = a[i + k], a[i]
    bitonic_merge(a, lo, k, asc)
    bitonic_merge(a, lo + k, k, asc)

def bitonic_sort(a, lo=0, n=None, asc=True):
    if n is None:
        n = len(a)
    if n <= 1:
        return a
    k = n // 2
    bitonic_sort(a, lo, k, True)
    bitonic_sort(a, lo + k, k, False)
    bitonic_merge(a, lo, n, asc)
    return a`,
    },
    radix: {
        cpp: `void radixSort(std::vector<int>& a) {
    if (a.empty()) return;
    int mx = *std::max_element(a.begin(), a.end());
    for (int exp = 1; mx / exp > 0; exp *= 10) {
        std::vector<int> out(a.size());
        int count[10] = {0};
        for (int x : a) count[(x / exp) % 10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i - 1];
        for (int i = a.size() - 1; i >= 0; i--)
            out[--count[(a[i] / exp) % 10]] = a[i];
        a = out;
    }
}`,
        javascript: `function radixSort(a) {
    if (a.length === 0) return a;
    const max = Math.max(...a);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        const out = new Array(a.length);
        const count = new Array(10).fill(0);
        for (const x of a) count[Math.floor(x / exp) % 10]++;
        for (let i = 1; i < 10; i++) count[i] += count[i - 1];
        for (let i = a.length - 1; i >= 0; i--)
            out[--count[Math.floor(a[i] / exp) % 10]] = a[i];
        for (let i = 0; i < a.length; i++) a[i] = out[i];
    }
    return a;
}`,
        python: `def radix_sort(a):
    if not a:
        return a
    mx = max(a)
    exp = 1
    while mx // exp > 0:
        out = [0] * len(a)
        count = [0] * 10
        for x in a:
            count[(x // exp) % 10] += 1
        for i in range(1, 10):
            count[i] += count[i - 1]
        for i in range(len(a) - 1, -1, -1):
            d = (a[i] // exp) % 10
            count[d] -= 1
            out[count[d]] = a[i]
        a[:] = out
        exp *= 10
    return a`,
    },
    shell: {
        cpp: `void shellSort(std::vector<int>& a) {
    int n = a.size();
    for (int gap = n / 2; gap > 0; gap /= 2)
        for (int i = gap; i < n; i++) {
            int tmp = a[i], j = i;
            while (j >= gap && a[j - gap] > tmp) {
                a[j] = a[j - gap];
                j -= gap;
            }
            a[j] = tmp;
        }
}`,
        javascript: `function shellSort(a) {
    const n = a.length;
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2))
        for (let i = gap; i < n; i++) {
            const tmp = a[i];
            let j = i;
            while (j >= gap && a[j - gap] > tmp) {
                a[j] = a[j - gap];
                j -= gap;
            }
            a[j] = tmp;
        }
    return a;
}`,
        python: `def shell_sort(a):
    n = len(a)
    gap = n // 2
    while gap > 0:
        for i in range(gap, n):
            tmp, j = a[i], i
            while j >= gap and a[j - gap] > tmp:
                a[j] = a[j - gap]
                j -= gap
            a[j] = tmp
        gap //= 2
    return a`,
    },
    comb: {
        cpp: `void combSort(std::vector<int>& a) {
    int n = a.size(), gap = n;
    bool swapped = true;
    while (gap > 1 || swapped) {
        gap = (gap * 10) / 13;
        if (gap < 1) gap = 1;
        swapped = false;
        for (int i = 0; i + gap < n; i++)
            if (a[i] > a[i + gap]) { std::swap(a[i], a[i + gap]); swapped = true; }
    }
}`,
        javascript: `function combSort(a) {
    const n = a.length;
    let gap = n, swapped = true;
    while (gap > 1 || swapped) {
        gap = Math.floor((gap * 10) / 13);
        if (gap < 1) gap = 1;
        swapped = false;
        for (let i = 0; i + gap < n; i++)
            if (a[i] > a[i + gap]) { [a[i], a[i + gap]] = [a[i + gap], a[i]]; swapped = true; }
    }
    return a;
}`,
        python: `def comb_sort(a):
    n, gap, swapped = len(a), len(a), True
    while gap > 1 or swapped:
        gap = (gap * 10) // 13
        if gap < 1:
            gap = 1
        swapped = False
        for i in range(n - gap):
            if a[i] > a[i + gap]:
                a[i], a[i + gap] = a[i + gap], a[i]; swapped = True
    return a`,
    },
    bogo: {
        cpp: `bool isSorted(std::vector<int>& a) {
    for (size_t i = 1; i < a.size(); i++)
        if (a[i - 1] > a[i]) return false;
    return true;
}
void bogoSort(std::vector<int>& a) {
    std::random_device rd;
    std::mt19937 g(rd());
    while (!isSorted(a))
        std::shuffle(a.begin(), a.end(), g);
}`,
        javascript: `function isSorted(a) {
    for (let i = 1; i < a.length; i++)
        if (a[i - 1] > a[i]) return false;
    return true;
}
function bogoSort(a) {
    while (!isSorted(a)) {
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
    }
    return a;
}`,
        python: `import random

def is_sorted(a):
    return all(a[i - 1] <= a[i] for i in range(1, len(a)))

def bogo_sort(a):
    while not is_sorted(a):
        random.shuffle(a)
    return a`,
    },
    stooge: {
        cpp: `void stoogeSort(std::vector<int>& a, int lo, int hi) {
    if (a[lo] > a[hi]) std::swap(a[lo], a[hi]);
    if (hi - lo + 1 > 2) {
        int t = (hi - lo + 1) / 3;
        stoogeSort(a, lo, hi - t);
        stoogeSort(a, lo + t, hi);
        stoogeSort(a, lo, hi - t);
    }
}`,
        javascript: `function stoogeSort(a, lo = 0, hi = a.length - 1) {
    if (a[lo] > a[hi]) [a[lo], a[hi]] = [a[hi], a[lo]];
    if (hi - lo + 1 > 2) {
        const t = Math.floor((hi - lo + 1) / 3);
        stoogeSort(a, lo, hi - t);
        stoogeSort(a, lo + t, hi);
        stoogeSort(a, lo, hi - t);
    }
    return a;
}`,
        python: `def stooge_sort(a, lo=0, hi=None):
    if hi is None:
        hi = len(a) - 1
    if a[lo] > a[hi]:
        a[lo], a[hi] = a[hi], a[lo]
    if hi - lo + 1 > 2:
        t = (hi - lo + 1) // 3
        stooge_sort(a, lo, hi - t)
        stooge_sort(a, lo + t, hi)
        stooge_sort(a, lo, hi - t)
    return a`,
    },
};
export function getImplementations(id) {
    return IMPLEMENTATIONS[id] ?? {};
}
export function availableLanguages(id) {
    const map = getImplementations(id);
    return LANGUAGES.map((l) => l.id).filter((l) => map[l] !== undefined);
}
