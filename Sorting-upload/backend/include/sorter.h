#pragma once

#include <string>
#include <utility>
#include <vector>

namespace sv {

enum class StepType { Compare, Swap, Overwrite, Sorted };

struct Step {
    StepType type;
    int a = -1;
    int b = -1;
    int index = -1;
    int value = 0;
};

// Records sorting operations as a list of animation steps while mutating a
// working copy of the array. Algorithms call these helpers instead of touching
// the array directly so every comparison/swap/overwrite is captured.
class Recorder {
public:
    std::vector<int> arr;
    std::vector<Step> steps;

    explicit Recorder(std::vector<int> input) : arr(std::move(input)) {}

    int size() const { return static_cast<int>(arr.size()); }

    void compare(int a, int b) {
        steps.push_back(Step{StepType::Compare, a, b, -1, 0});
    }

    bool less(int a, int b) {
        compare(a, b);
        return arr[a] < arr[b];
    }

    bool greater(int a, int b) {
        compare(a, b);
        return arr[a] > arr[b];
    }

    void swap(int a, int b) {
        std::swap(arr[a], arr[b]);
        steps.push_back(Step{StepType::Swap, a, b, -1, 0});
    }

    void overwrite(int index, int value) {
        arr[index] = value;
        steps.push_back(Step{StepType::Overwrite, -1, -1, index, value});
    }

    void markSorted(int index) {
        steps.push_back(Step{StepType::Sorted, -1, -1, index, 0});
    }
};

// Runs the algorithm identified by `id` against `rec`. Returns true if the
// algorithm is implemented (and therefore produced steps), false otherwise.
bool runAlgorithm(const std::string& id, Recorder& rec);

struct AlgoInfo {
    std::string id;
    std::string name;
    std::string category;
    std::string best;
    std::string average;
    std::string worst;
    std::string space;
    std::string description;
    bool implemented;
};

// The catalog of algorithms exposed via GET /api/algorithms.
std::vector<AlgoInfo> algorithmCatalog();

}  // namespace sv
