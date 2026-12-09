---
"@bloopy/ui": minor
---

Add resizable panels: `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle`, built on react-resizable-panels 4 (ADR-0008). Panels sit side by side or stacked, and people resize them by dragging the line between them or with the arrow keys. `withHandle` adds a chunky grip that sinks while it is dragged. The handle has a 44px hit area on touch screens. In right-to-left text, the first panel sits at the start side, and the arrow keys and drags move the handle the way they point.
