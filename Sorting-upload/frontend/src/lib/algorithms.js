export const ALGORITHMS = [
    // Logarithmic
    {
        id: "quick",
        name: "Quick Sort",
        category: "logarithmic",
        implemented: true,
        complexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n^2)", space: "O(log n)" },
        description: "Quick sort is a divide-and-conquer algorithm. It picks a pivot element and partitions the array so that smaller elements come before the pivot and larger ones after it. The sub-arrays are then sorted recursively. It is usually the fastest general-purpose sort in practice, though a poor pivot choice can degrade it to quadratic time.",
    },
    {
        id: "merge",
        name: "Merge Sort",
        category: "logarithmic",
        implemented: true,
        complexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
        description: "Merge sort recursively splits the array into halves until each piece has a single element, then merges those pieces back together in sorted order. It guarantees O(n log n) time in every case and is stable, but it needs extra memory proportional to the input size.",
    },
    {
        id: "heap",
        name: "Heap Sort",
        category: "logarithmic",
        implemented: true,
        complexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(1)" },
        description: "Heap sort builds a binary max-heap from the array, then repeatedly swaps the largest element (the root) to the end and restores the heap property on the shrinking remainder. It sorts in place with guaranteed O(n log n) performance, but it is not stable.",
    },
    // Quadratic
    {
        id: "bubble",
        name: "Bubble Sort",
        category: "quadratic",
        implemented: true,
        complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Bubble sort repeatedly steps through the list, comparing adjacent pairs and swapping them if they are out of order. Larger values 'bubble' to the end with each pass. It is simple and stable but inefficient on large inputs.",
    },
    {
        id: "selection",
        name: "Selection Sort",
        category: "quadratic",
        implemented: true,
        complexity: { best: "O(n^2)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Selection sort divides the array into a sorted and an unsorted region. On each pass it finds the smallest element in the unsorted region and swaps it into place. It always performs O(n^2) comparisons but makes at most n swaps.",
    },
    {
        id: "insertion",
        name: "Insertion Sort",
        category: "quadratic",
        implemented: true,
        complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Insertion sort builds the final sorted array one item at a time. It is less performant than advanced sorting algorithms, but it can still have some advantages: it is really easy to implement and it is efficient on small data structures and nearly sorted data.",
    },
    {
        id: "gnome",
        name: "Gnome Sort",
        category: "quadratic",
        implemented: true,
        complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Gnome sort is similar to insertion sort but moves elements into place by a series of swaps, like a garden gnome sorting flower pots. It steps forward when a pair is in order and steps backward swapping when it is not.",
    },
    {
        id: "shaker",
        name: "Shaker Sort",
        category: "quadratic",
        implemented: true,
        complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Shaker sort (cocktail shaker sort) is a bidirectional variant of bubble sort. It bubbles the largest element to the end on a forward pass and the smallest to the front on a backward pass, shrinking the unsorted range from both ends.",
    },
    {
        id: "oddeven",
        name: "Odd Even Sort",
        category: "quadratic",
        implemented: true,
        complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Odd-even sort (brick sort) compares all odd/even indexed pairs in alternating phases, swapping out-of-order neighbours. It repeats until no swaps occur. It is a comparison sort designed to parallelize well.",
    },
    {
        id: "pancake",
        name: "Pancake Sort",
        category: "quadratic",
        implemented: true,
        complexity: { best: "O(n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Pancake sort sorts by repeatedly flipping prefixes of the array, as if flipping a stack of pancakes with a spatula. It finds the largest unsorted element, flips it to the front, then flips it to its correct position.",
    },
    // Weird
    {
        id: "bitonic",
        name: "Bitonic Sort",
        category: "weird",
        implemented: true,
        complexity: { best: "O(n log^2 n)", average: "O(n log^2 n)", worst: "O(n log^2 n)", space: "O(1)" },
        description: "Bitonic sort is a comparison-based sorting network that builds and merges bitonic sequences. It performs a fixed pattern of compare-exchange operations regardless of the data, which makes it ideal for parallel hardware. It requires the input size to be a power of two.",
    },
    {
        id: "radix",
        name: "Radix Sort",
        category: "weird",
        implemented: true,
        complexity: { best: "O(nk)", average: "O(nk)", worst: "O(nk)", space: "O(n + k)" },
        description: "Radix sort is a non-comparison sort that processes integer keys digit by digit, from least significant to most significant, using a stable counting sort for each digit. Its running time depends on the number of digits k rather than on comparisons.",
    },
    {
        id: "shell",
        name: "Shell Sort",
        category: "weird",
        implemented: true,
        complexity: { best: "O(n log n)", average: "O(n^1.25)", worst: "O(n^2)", space: "O(1)" },
        description: "Shell sort is a generalization of insertion sort that compares elements separated by a gap, then shrinks the gap until it reaches one. Sorting distant elements first moves items closer to their final position quickly, reducing the total work.",
    },
    {
        id: "comb",
        name: "Comb Sort",
        category: "weird",
        implemented: true,
        complexity: { best: "O(n log n)", average: "O(n^2)", worst: "O(n^2)", space: "O(1)" },
        description: "Comb sort improves on bubble sort by comparing elements a large gap apart and shrinking the gap by a factor (typically 1.3) each pass. This eliminates small values stranded near the end ('turtles') much faster than bubble sort.",
    },
    {
        id: "bogo",
        name: "Bogo Sort",
        category: "weird",
        implemented: true,
        complexity: { best: "O(n)", average: "O(n * n!)", worst: "unbounded", space: "O(1)" },
        description: "Bogo sort (permutation sort) randomly shuffles the array and checks whether it happens to be sorted, repeating until it is. It is wildly impractical and exists mainly as a humorous worst-case example. Use only with very small arrays.",
    },
    {
        id: "stooge",
        name: "Stooge Sort",
        category: "weird",
        implemented: true,
        complexity: { best: "O(n^2.71)", average: "O(n^2.71)", worst: "O(n^2.71)", space: "O(n)" },
        description: "Stooge sort is a recursive sort that sorts the first two-thirds, then the last two-thirds, then the first two-thirds again. It is notoriously inefficient with a running time worse than most quadratic sorts, and is primarily of academic interest.",
    },
];
export const CATEGORY_LABELS = {
    logarithmic: "Logarithmic",
    quadratic: "Quadratic",
    weird: "Weird",
    custom: "Custom",
};
export function getAlgorithm(id) {
    return ALGORITHMS.find((a) => a.id === id);
}
export function algorithmsByCategory(category) {
    return ALGORITHMS.filter((a) => a.category === category);
}
