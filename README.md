# Sorting Visualizer

An interactive algorithm visualizer for **sorting, searching, and graph** algorithms. The optional **C++ backend** runs sorting algorithms and records every comparison/swap/overwrite as animation steps; the **React + Vite + Tailwind (JavaScript) frontend** replays those steps as animated cells/bars, with multi-language reference code and complexity analysis.

```
Sorting-upload/
  backend/     C++ REST server (cpp-httplib + nlohmann/json)
  frontend/    React + Vite + Tailwind (JavaScript)
```

## Features

- **Sorting visualizer** with live metrics (comparisons, swaps, writes, progress), pause/resume, adjustable size & speed, and a cells/bars view toggle
- **Searching visualizer** (Linear, Binary, Jump, Interpolation, Exponential)
- **Graph visualizer** (BFS, DFS, Dijkstra) on an interactive SVG canvas
- **Multi-language reference code** (C, C++, Java, JavaScript, Python) with syntax highlighting
- **4 themes** (Ocean, Coffee, Mint, Midnight) — choice is remembered across visits
- **Works with or without the C++ backend** — a JavaScript engine is used automatically as fallback

## Quick start (frontend)

```bash
cd Sorting-upload/frontend
npm install
npm run dev
```

Open the printed URL (default http://localhost:5173). The C++ backend is optional; without it the app uses the built-in JavaScript engine.

## How it works

```
React UI  --POST /api/sort {algorithm, array}-->  C++ server
                                                    runs algorithm,
                                                    records steps
React UI  <--------- JSON steps[] ---------------  C++ server
React UI replays steps as animated bars
```

| type        | fields           | meaning              |
| ----------- | ---------------- | -------------------- |
| `compare`   | `a`, `b`         | highlight two bars   |
| `swap`      | `a`, `b`         | swap two bars        |
| `overwrite` | `index`, `value` | set a bar's value    |
| `sorted`    | `index`          | mark a bar finalized |

If the C++ backend is not running, the frontend falls back to the local JavaScript engine. A badge on each algorithm page shows the source.

## Prerequisites

- **Node.js** 18+ (frontend)
- **CMake** 3.15+ and a **C++17 compiler** (optional backend)

## C++ backend (optional)

`backend/CMakeLists.txt` tells CMake how to build the C++ server.  
`backend/third_party/` holds vendored single-header libraries (`httplib.h`, `json.hpp`) so you can build offline with no package manager.

```bash
cd Sorting-upload/backend
cmake -S . -B build
cmake --build build --config Release
```

Run the executable:

- Windows (MSVC): `./build/Release/server.exe`
- MinGW / Linux / macOS: `./build/server`

You should see:

```
Sort Visualizer backend listening on http://127.0.0.1:8080
```

The Vite dev server proxies `/api` to that address. With both running, pages show "Computed by C++ backend".

## API

- `GET /api/algorithms` — catalog with metadata
- `POST /api/sort` — body `{ "algorithm": "bubble", "array": [5, 2, 9, 1] }`, returns `{ "algorithm", "implemented", "steps": [...] }`

## Algorithms

**Sorting**

- In C++ and JavaScript: Bubble, Selection, Insertion, Merge, Quick, Heap
- JavaScript only (C++ stubs for later): Gnome, Shaker, Odd-Even, Pancake, Bitonic, Radix, Shell, Comb, Bogo, Stooge

**Searching** (JavaScript): Linear, Binary, Jump, Interpolation, Exponential  

**Graph** (JavaScript): BFS, DFS, Dijkstra

> Note: Bogo Sort is intentionally impractical — use small array sizes.
