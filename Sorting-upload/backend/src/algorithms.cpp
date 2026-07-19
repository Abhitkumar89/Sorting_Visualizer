#include "sorter.h"

namespace sv {
namespace {

void bubble(Recorder& r) {
    int n = r.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (r.greater(j, j + 1)) {
                r.swap(j, j + 1);
                swapped = true;
            }
        }
        r.markSorted(n - 1 - i);
        if (!swapped) break;
    }
}

void selection(Recorder& r) {
    int n = r.size();
    for (int i = 0; i < n; i++) {
        int mn = i;
        for (int j = i + 1; j < n; j++) {
            if (r.less(j, mn)) mn = j;
        }
        if (mn != i) r.swap(i, mn);
        r.markSorted(i);
    }
}

void insertion(Recorder& r) {
    int n = r.size();
    for (int i = 1; i < n; i++) {
        int j = i;
        while (j > 0 && r.greater(j - 1, j)) {
            r.swap(j - 1, j);
            j--;
        }
    }
}

void mergeRange(Recorder& r, int lo, int mid, int hi) {
    std::vector<int> left(r.arr.begin() + lo, r.arr.begin() + mid + 1);
    std::vector<int> right(r.arr.begin() + mid + 1, r.arr.begin() + hi + 1);
    int i = 0, j = 0, k = lo;
    while (i < (int)left.size() && j < (int)right.size()) {
        r.compare(lo + i, mid + 1 + j);
        if (left[i] <= right[j]) {
            r.overwrite(k++, left[i++]);
        } else {
            r.overwrite(k++, right[j++]);
        }
    }
    while (i < (int)left.size()) r.overwrite(k++, left[i++]);
    while (j < (int)right.size()) r.overwrite(k++, right[j++]);
}

void mergeRec(Recorder& r, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeRec(r, lo, mid);
    mergeRec(r, mid + 1, hi);
    mergeRange(r, lo, mid, hi);
}

void mergeSort(Recorder& r) { mergeRec(r, 0, r.size() - 1); }

void quickRec(Recorder& r, int lo, int hi) {
    if (lo >= hi) {
        if (lo == hi) r.markSorted(lo);
        return;
    }
    int pivot = hi;
    int i = lo;
    for (int j = lo; j < hi; j++) {
        if (r.less(j, pivot)) {
            if (i != j) r.swap(i, j);
            i++;
        }
    }
    r.swap(i, hi);
    r.markSorted(i);
    quickRec(r, lo, i - 1);
    quickRec(r, i + 1, hi);
}

void quickSort(Recorder& r) { quickRec(r, 0, r.size() - 1); }

void siftDown(Recorder& r, int start, int end) {
    int root = start;
    while (2 * root + 1 <= end) {
        int child = 2 * root + 1;
        if (child + 1 <= end && r.less(child, child + 1)) child++;
        if (r.less(root, child)) {
            r.swap(root, child);
            root = child;
        } else {
            return;
        }
    }
}

void heapSort(Recorder& r) {
    int n = r.size();
    for (int start = n / 2 - 1; start >= 0; start--) siftDown(r, start, n - 1);
    for (int end = n - 1; end > 0; end--) {
        r.swap(0, end);
        r.markSorted(end);
        siftDown(r, 0, end - 1);
    }
    if (n > 0) r.markSorted(0);
}

}  // namespace

bool runAlgorithm(const std::string& id, Recorder& rec) {
    if (id == "bubble") {
        bubble(rec);
    } else if (id == "selection") {
        selection(rec);
    } else if (id == "insertion") {
        insertion(rec);
    } else if (id == "merge") {
        mergeSort(rec);
    } else if (id == "quick") {
        quickSort(rec);
    } else if (id == "heap") {
        heapSort(rec);
    } else {
        // Not implemented server-side yet; the frontend falls back locally.
        return false;
    }

    // Final sweep so every bar is marked sorted at the end.
    for (int i = 0; i < rec.size(); i++) rec.markSorted(i);
    return true;
}

std::vector<AlgoInfo> algorithmCatalog() {
    return {
        {"quick", "Quick Sort", "logarithmic", "O(n log n)", "O(n log n)",
         "O(n^2)", "O(log n)",
         "Divide and conquer: pick a pivot, partition, and recurse.", true},
        {"merge", "Merge Sort", "logarithmic", "O(n log n)", "O(n log n)",
         "O(n log n)", "O(n)",
         "Recursively split into halves and merge them back in order.", true},
        {"heap", "Heap Sort", "logarithmic", "O(n log n)", "O(n log n)",
         "O(n log n)", "O(1)",
         "Build a max-heap then repeatedly extract the maximum.", true},
        {"bubble", "Bubble Sort", "quadratic", "O(n)", "O(n^2)", "O(n^2)",
         "O(1)", "Repeatedly swap adjacent out-of-order pairs.", true},
        {"selection", "Selection Sort", "quadratic", "O(n^2)", "O(n^2)",
         "O(n^2)", "O(1)", "Select the minimum each pass and place it.", true},
        {"insertion", "Insertion Sort", "quadratic", "O(n)", "O(n^2)", "O(n^2)",
         "O(1)", "Build the sorted prefix one element at a time.", true},
        {"gnome", "Gnome Sort", "quadratic", "O(n)", "O(n^2)", "O(n^2)", "O(1)",
         "Insertion-like sort using a single index and swaps.", false},
        {"shaker", "Shaker Sort", "quadratic", "O(n)", "O(n^2)", "O(n^2)",
         "O(1)", "Bidirectional bubble sort (cocktail shaker).", false},
        {"oddeven", "Odd Even Sort", "quadratic", "O(n)", "O(n^2)", "O(n^2)",
         "O(1)", "Compare odd/even indexed pairs in alternating phases.",
         false},
        {"pancake", "Pancake Sort", "quadratic", "O(n)", "O(n^2)", "O(n^2)",
         "O(1)", "Sort by repeatedly flipping array prefixes.", false},
        {"bitonic", "Bitonic Sort", "weird", "O(n log^2 n)", "O(n log^2 n)",
         "O(n log^2 n)", "O(1)", "A parallel-friendly sorting network.",
         false},
        {"radix", "Radix Sort", "weird", "O(nk)", "O(nk)", "O(nk)", "O(n + k)",
         "Non-comparison sort processing digits via counting sort.", false},
        {"shell", "Shell Sort", "weird", "O(n log n)", "O(n^1.25)", "O(n^2)",
         "O(1)", "Gapped insertion sort with shrinking gaps.", false},
        {"comb", "Comb Sort", "weird", "O(n log n)", "O(n^2)", "O(n^2)", "O(1)",
         "Bubble sort with a shrinking comparison gap.", false},
        {"bogo", "Bogo Sort", "weird", "O(n)", "O(n * n!)", "unbounded", "O(1)",
         "Shuffle until sorted - for entertainment only.", false},
        {"stooge", "Stooge Sort", "weird", "O(n^2.71)", "O(n^2.71)",
         "O(n^2.71)", "O(n)", "Recursive sort of overlapping two-thirds.",
         false},
    };
}

}  // namespace sv
