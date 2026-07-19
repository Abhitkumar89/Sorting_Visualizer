export const GRAPH_IMPLEMENTATIONS = {
    bfs: {
        cpp: `void bfs(const std::vector<std::vector<int>>& adj, int start) {
    std::vector<bool> visited(adj.size(), false);
    std::queue<int> q;
    q.push(start);
    visited[start] = true;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        // visit u
        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }
}`,
        javascript: `function bfs(adj, start) {
    const visited = new Array(adj.length).fill(false);
    const queue = [start];
    visited[start] = true;
    while (queue.length) {
        const u = queue.shift();
        // visit u
        for (const v of adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                queue.push(v);
            }
        }
    }
}`,
        python: `from collections import deque

def bfs(adj, start):
    visited = [False] * len(adj)
    queue = deque([start])
    visited[start] = True
    while queue:
        u = queue.popleft()
        # visit u
        for v in adj[u]:
            if not visited[v]:
                visited[v] = True
                queue.append(v)`,
    },
    dfs: {
        cpp: `void dfs(const std::vector<std::vector<int>>& adj,
         int u, std::vector<bool>& visited) {
    visited[u] = true;
    // visit u
    for (int v : adj[u]) {
        if (!visited[v]) {
            dfs(adj, v, visited);
        }
    }
}`,
        javascript: `function dfs(adj, u, visited = new Array(adj.length).fill(false)) {
    visited[u] = true;
    // visit u
    for (const v of adj[u]) {
        if (!visited[v]) {
            dfs(adj, v, visited);
        }
    }
}`,
        python: `def dfs(adj, u, visited=None):
    if visited is None:
        visited = [False] * len(adj)
    visited[u] = True
    # visit u
    for v in adj[u]:
        if not visited[v]:
            dfs(adj, v, visited)`,
    },
    dijkstra: {
        cpp: `std::vector<int> dijkstra(
        const std::vector<std::vector<std::pair<int,int>>>& adj, int src) {
    int n = adj.size();
    std::vector<int> dist(n, INT_MAX);
    std::priority_queue<std::pair<int,int>,
        std::vector<std::pair<int,int>>, std::greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
        javascript: `function dijkstra(adj, src) {
    const n = adj.length;
    const dist = new Array(n).fill(Infinity);
    dist[src] = 0;
    // Min-heap would be used in practice; array scan shown for clarity.
    const visited = new Array(n).fill(false);
    for (let i = 0; i < n; i++) {
        let u = -1;
        for (let j = 0; j < n; j++)
            if (!visited[j] && (u === -1 || dist[j] < dist[u])) u = j;
        if (u === -1 || dist[u] === Infinity) break;
        visited[u] = true;
        for (const { to, w } of adj[u]) {
            if (dist[u] + w < dist[to]) dist[to] = dist[u] + w;
        }
    }
    return dist;
}`,
        python: `import heapq

def dijkstra(adj, src):
    dist = [float('inf')] * len(adj)
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
    },
};
export function getGraphImplementations(id) {
    return GRAPH_IMPLEMENTATIONS[id] ?? {};
}
