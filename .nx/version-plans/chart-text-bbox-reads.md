---
web: patch
---

Fix: ChartText no longer throws when `SVGGraphicsElement.getBBox` is unavailable, skips repeat `getBBox()` layout reads and no-op re-renders when its measurement is unchanged (StrictMode remounts and React `<Activity>` reveals), and keeps its last measurement while hidden. `useDimensions` no longer revives its disconnected `ResizeObserver` when the ref re-attaches after cleanup.
