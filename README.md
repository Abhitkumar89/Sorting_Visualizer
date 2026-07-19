<div align="center">

# Sorting Visualizer

### Watch algorithms think — comparison by comparison

An interactive playground for **sorting**, **searching**, and **graph** algorithms.  
Animate every step, compare complexities, and read the same algorithm in **5 languages**.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![C++](https://img.shields.io/badge/C++-17_Backend-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)](https://isocpp.org/)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](#)

<br />

```text
npm install → npm run dev → open localhost:5173 → start visualizing
```

[Features](#-features) · [Quick Start](#-quick-start) · [Algorithms](#-algorithms) · [How it Works](#-how-it-works) · [Backend](#-optional-c-backend)

</div>

---

## Demo

> **Tip:** After you run the app, record a short GIF of Bubble / Quick Sort and drop it here as `docs/demo.gif` for a live preview on GitHub.

```text
┌─────────────┐     play / pause / speed      ┌──────────────────┐
│  Controls   │ ─────────────────────────────▶│  Bars / Cells    │
└─────────────┘                               │  Graph Canvas    │
       ▲                                      └──────────────────┘
       │ steps[]                                       ▲
       │                                               │
┌──────┴──────┐   POST /api/sort (optional)   ┌────────┴─────────┐
│  React UI   │ ─────────────────────────────▶│  C++ REST Server │
│  (Vite JS)  │◀──── JSON animation steps ────│  port 8080       │
└─────────────┘   or local JS fallback        └──────────────────┘
```

---

## Features

<table>
<tr>
<td width="50%">

### Live visualization
Pause, resume, scrub speed, and resize the array while comparisons, swaps, and writes update in real time.

</td>
<td width="50%">

### Cells or bars
Switch between a clean cell grid and classic bar charts for sorting — pick what clicks for you.

</td>
</tr>
<tr>
<td width="50%">

### Search & graphs too
Probe arrays with Linear / Binary / Jump / Interpolation / Exponential, or walk graphs with BFS, DFS, and Dijkstra.

</td>
<td width="50%">

### Code in five languages
Every algorithm ships with **C, C++, Java, JavaScript, and Python** reference implementations + complexity notes.

</td>
</tr>
<tr>
<td width="50%">

### Four built-in themes
**Ocean · Coffee · Mint · Midnight** — your choice sticks across visits.

</td>
<td width="50%">

### Backend optional
Runs fully in the browser with a JavaScript engine. Plug in the C++ server when you want native step generation.

</td>
</tr>
</table>

---

## Quick start

<details open>
<summary><strong>Frontend only (recommended)</strong></summary>

<br />

**Requirements:** [Node.js](https://nodejs.org/) 18+

```bash
# clone
git clone https://github.com/Abhitkumar89/Sorting_Visualizer.git
cd Sorting_Visualizer/Sorting-upload/frontend

# install & run
npm install
npm run dev
```

Open **http://localhost:5173** — you’re in.

</details>

<details>
<summary><strong>Optional C++ backend</strong></summary>

<br />

**Requirements:** CMake 3.15+ and a C++17 compiler (MSVC / MinGW / Clang / GCC)

```bash
cd Sorting-upload/backend
cmake -S . -B build
cmake --build build --config Release
```

| Platform | Run |
| -------- | --- |
| Windows (MSVC) | `.\build\Release\server.exe` |
| MinGW / Linux / macOS | `./build/server` |

You should see:

```text
Sort Visualizer backend listening on http://127.0.0.1:8080
```

Vite already proxies `/api` → `127.0.0.1:8080`. With both running, algorithm pages show **Computed by C++ backend**.

</details>

---

## Project layout

```text
Sorting_Visualizer/
└── Sorting-upload/
    ├── frontend/                 React + Vite + Tailwind (JavaScript)
    │   └── src/
    │       ├── components/       UI: bars, cells, graph, controls, themes
    │       ├── pages/            Home, Sort, Search, Graph visualizers
    │       └── lib/              Algorithms, players, JS fallback engine
    └── backend/                  Optional C++ REST server
        ├── src/                  main.cpp, algorithms.cpp
        ├── include/              sorter.h
        ├── third_party/          httplib.h, json.hpp (vendored)
        └── CMakeLists.txt        Build recipe
```

---

## Algorithms

<details open>
<summary><strong>Sorting</strong></summary>

<br />

| Algorithm | Best | Average | Worst | Space |
| --------- | ---- | ------- | ----- | ----- |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) |
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Shell Sort | O(n log n) | depends | O(n²) | O(1) |
| Radix Sort | O(nk) | O(nk) | O(nk) | O(n+k) |
| Comb / Gnome / Shaker / … | — | varies | — | — |
| Bogo Sort | O(n) | O(n·n!) | unbounded | O(1) |

> Bogo Sort is intentionally chaotic — keep the array tiny.

**Also included:** Odd-Even, Pancake, Bitonic, Stooge, and more.

</details>

<details>
<summary><strong>Searching</strong></summary>

<br />

| Algorithm | Notes |
| --------- | ----- |
| Linear Search | Scan left → right |
| Binary Search | Needs sorted input |
| Jump Search | Block jumps + linear scan |
| Interpolation Search | Estimate position from value range |
| Exponential Search | Bound the range, then binary search |

</details>

<details>
<summary><strong>Graphs</strong></summary>

<br />

| Algorithm | Type |
| --------- | ---- |
| BFS | Breadth-first traversal |
| DFS | Depth-first traversal |
| Dijkstra | Shortest paths (weighted) |

</details>

---

## How it works

```mermaid
sequenceDiagram
    participant UI as React UI
    participant API as C++ Backend (optional)
    participant JS as JS Fallback Engine

    UI->>API: POST /api/sort { algorithm, array }
    alt Backend online
        API-->>UI: { steps: [compare, swap, ...] }
    else Backend offline
        UI->>JS: run local sorter
        JS-->>UI: { steps: [...] }
    end
    UI->>UI: Replay steps as animation
```

### Step types

| Type | Fields | Meaning |
| ---- | ------ | ------- |
| `compare` | `a`, `b` | Highlight two indices |
| `swap` | `a`, `b` | Swap two values |
| `overwrite` | `index`, `value` | Write a new value |
| `sorted` | `index` | Mark as finalized |

### API (when backend is running)

```http
GET  /api/algorithms
POST /api/sort
Content-Type: application/json

{
  "algorithm": "bubble",
  "array": [5, 2, 9, 1]
}
```

---

## Tech stack

| Layer | Tech |
| ----- | ---- |
| UI | React 19, React Router, Vite 8 |
| Styling | Tailwind CSS 4 |
| Language | JavaScript (ES modules) |
| Highlighting | Prism.js |
| Backend (optional) | C++17, cpp-httplib, nlohmann/json, CMake |

---

## Contributing

Pull requests are welcome.

1. Fork the repo  
2. Create a branch (`git checkout -b feature/cool-algo`)  
3. Commit (`git commit -m "Add cool algo"`)  
4. Push (`git push origin feature/cool-algo`)  
5. Open a Pull Request  

---

<div align="center">

**Made for learning algorithms by seeing them.**

If this helped you, drop a star on the repo — it keeps the bars bouncing.

[![GitHub stars](https://img.shields.io/github/stars/Abhitkumar89/Sorting_Visualizer?style=social)](https://github.com/Abhitkumar89/Sorting_Visualizer)

</div>
