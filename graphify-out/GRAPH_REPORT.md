# Graph Report - org-chart-creation  (2026-12-18)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 206 nodes · 305 edges · 12 communities (10 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13cda4a8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.jsx
- analyze_moe_typos.cjs
- package.json
- format-mol.cjs
- ReactFlowOrgChart.jsx
- devDependencies
- dependencies
- StagingViews.jsx
- scripts
- test_perf.cjs
- find_suggestions.cjs

## God Nodes (most connected - your core abstractions)
1. `OrgManagerApp()` - 22 edges
2. `ImportModal()` - 9 edges
3. `ConfigPanel()` - 8 edges
4. `sanitizeString()` - 8 edges
5. `xlsx` - 8 edges
6. `scripts` - 8 edges
7. `SubmissionsView()` - 7 edges
8. `AdminView()` - 6 edges
9. `BulkEditLocationModal()` - 5 edges
10. `getLocationCode()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `OrgManagerApp()` --calls--> `ReactFlowOrgChart()`  [EXTRACTED]
  src/App.jsx → src/ReactFlowOrgChart.jsx
- `OrgManagerApp()` --calls--> `AdminView()`  [EXTRACTED]
  src/App.jsx → src/StagingViews.jsx
- `OrgManagerApp()` --calls--> `RequesterDetailsModal()`  [EXTRACTED]
  src/App.jsx → src/StagingViews.jsx
- `OrgManagerApp()` --calls--> `Search()`  [EXTRACTED]
  src/App.jsx → src/StagingViews.jsx
- `OrgManagerApp()` --calls--> `SubmissionsView()`  [EXTRACTED]
  src/App.jsx → src/StagingViews.jsx

## Import Cycles
- None detected.

## Communities (12 total, 2 thin omitted)

### Community 0 - "App.jsx"
Cohesion: 0.10
Nodes (37): vitest, BulkEditLocationModal(), ConfigPanel(), CustomAddressInput(), detectCycle(), DraftRestoreModal(), formatAreaLabel(), formatSingleLocation() (+29 more)

### Community 1 - "analyze_moe_typos.cjs"
Cohesion: 0.06
Nodes (27): data, dbPath, errors, fs, locationDb, locIndex, moePath, path (+19 more)

### Community 2 - "package.json"
Cohesion: 0.08
Nodes (22): name, private, type, version, dagre, eslint, @eslint/js, eslint-plugin-react-hooks (+14 more)

### Community 3 - "format-mol.cjs"
Cohesion: 0.09
Nodes (18): xlsx, data, wb, xlsx, data, maxKeysRow, wb, xlsx (+10 more)

### Community 4 - "ReactFlowOrgChart.jsx"
Cohesion: 0.15
Nodes (12): html-to-image, lucide-react, react, react-dom, @xyflow/react, APP_VERSION, FlowInner(), getAreaCount() (+4 more)

### Community 5 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, husky, @playwright/test (+7 more)

### Community 6 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, dagre, html-to-image, idb-keyval, lucide-react, react, react-dom, react-hot-toast (+3 more)

### Community 7 - "StagingViews.jsx"
Cohesion: 0.47
Nodes (8): AdminView(), downloadResultsFile(), getStatusBadge(), JobDetailsModal(), RequesterDetailsModal(), Search(), SubmissionsView(), TreeNode()

### Community 8 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, postinstall, prepare, preview, test

### Community 9 - "test_perf.cjs"
Cohesion: 0.29
Nodes (6): childrenMap, idMap, nodeMap, nodes, traverse(), visited

## Knowledge Gaps
- **5 isolated node(s):** `dagre`, `husky`, `tailwindcss`, `@types/react`, `@types/react-dom`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 116 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `xlsx` connect `format-mol.cjs` to `App.jsx`, `analyze_moe_typos.cjs`, `package.json`, `StagingViews.jsx`?**
  _High betweenness centrality (0.446) - this node is a cross-community bridge._
- **What connects `dagre`, `husky`, `tailwindcss` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10101010101010101 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `analyze_moe_typos.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08374384236453201 - nodes in this community are weakly interconnected._