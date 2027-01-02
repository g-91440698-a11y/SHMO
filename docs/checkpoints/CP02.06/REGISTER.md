# SHMO-100M · CP02.06 · 2027-01-02

[Dimensional audit](../../SHMO_DIMENSIONAL_VERIFICATION_REPORT.md) · 24/24 PASS. Numbers identify private screenshot prefixes. Names omit .png. No raw attachments here.

| Check | Result | Local evidence |
| --- | --- | --- |
| DV-BT01 — Development resources. | PASS | console.json · 200/304 |
| DV-BT02 — Actual WebGL rendering. | PASS | environment.json · Metal |
| DV-BT03 — Stadium integration. | PASS | 01, stand |
| DV-BT04 — Continuous track surface. | PASS | track, top |
| DV-BT05 — Eight running lanes. | PASS | top, start |
| DV-BT06 — Lane orientation and numbering. | PASS | boundary1, boundary8, finish |
| DV-BT07 — Starting-line geometry. | PASS | start-edge |
| DV-BT08 — Finish-line geometry. | PASS | finish |
| DV-BT09 — Existing measurement inspector. | PASS | measurement, marking-regression |
| DV-BT10 — Eight starting blocks. | PASS | 02 |
| DV-BT11 — Starting-block clearances. | PASS | 13 |
| DV-BT12 — Foot-contact visualization. | PASS | 14 |
| DV-BT13 — Existing camera controls. | PASS | stand, track, top, start, finish, production-detail |
| DV-BT14 — Lane inspector regression. | PASS | boundary1, boundary8, lane-regression |
| DV-BT15 — Marking inspector regression. | PASS | measurement |
| DV-BT16 — Starting-block inspector regression. | PASS | 03–06, 11–12, 15 |
| DV-BT17 — Responsive viewports. | PASS | 1920, 1366, 1024, 768, 17–18, 1440 |
| DV-BT18 — Reduced-motion lifecycle. | PASS | checks.json · 754 → 754 → 755 |
| DV-BT19 — Diagnostic cleanup and resources. | PASS | checks.json · 4 cycles |
| DV-BT20 — Actual WebGL context loss. | PASS | 19 |
| DV-BT21 — Actual WebGL recovery. | PASS | 20 |
| DV-BT22 — Browser console and network. | PASS | console.json |
| DV-BT23 — FPS and renderer diagnostics. | PASS | 22, frames.json |
| DV-BT24 — Production preview and diagnostic isolation. | PASS | 21, production-overview, prod-stand, prod-track, prod-top, prod-finish, production-detail, production-query |

Chrome 159.0.8154.113 on macOS 27.2.1, Apple M1, ANGLE Metal, hardware WebGL 2.0 (OpenGL ES 3.0 Chromium). DPR 1. Desktop emulation including mobile sizes, no physical mobile tests. All controls readable in captured layouts. Zero horizontal overflow. Canvas matched container and aspect followed width/height.

| Viewport | Canvas | Aspect | Result |
| --- | --- | --- | --- |
| 1920×1080 | 1824×778 | 2.344473 | PASS |
| 1366×768 | 1284×553 | 2.321881 | PASS |
| 1024×768 | 963×553 | 1.741410 | PASS |
| 768×1024 | 722×737 | 0.979647 | PASS |
| 390×844 | 362×456 | 0.793860 | PASS |
| 844×390 | 793×320 | 2.478125 | PASS |
| 1440×900 | 1354×648 | 2.089506 | PASS |

Reduced motion held frame 754 over 1.1 s then rendered once on selection. Four full cycles across eight lane and block selections returned 7 geometries to 6 with 3 textures. WEBGL_lose_context produced expected 37442 and visible fallback. Restoration returned to the selected block with no GL error. 48 responses (200 or 304), no failed requests, unexpected console errors or exceptions. Production root and ?inspect showed no development panels or stadiumInfo.

## Foreground development renderer

1440 × 900, continuous rendering, 5.2 s warm-up per run. First three stadium views without highlights. Last two are close-up and diagnostics. Frame delta divided by elapsed seconds. Sorted callback intervals with nearest-rank P95, checked against actual renderer increments every frame. All visible and focused, zero mismatches, interruptions or intervals above 50 ms. Each baseline cleared 55 FPS and P95 ≤25 ms.

| Run | ms | Rendered | FPS | Median ms | P95 | Max | Calls | Triangles | Geometry | Textures |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 30000.8 | 1800 | 59.9984 | 16.7 | 17.4 | 17.8 | 11 | 38934 | 6 | 3 |
| 2 | 30001.1 | 1800 | 59.9978 | 16.7 | 17.3 | 17.8 | 11 | 38934 | 6 | 3 |
| 3 | 30000.7 | 1800 | 59.9986 | 16.7 | 17.3 | 17.7 | 11 | 38934 | 6 | 3 |
| 4 | 10000.3 | 600 | 59.9982 | 16.7 | 17.3 | 18.7 | 10 | 9366 | 6 | 3 |
| 5 | 10000.2 | 600 | 59.9988 | 16.7 | 17.7 | 17.8 | 11 | 9368 | 7 | 3 |

Mean 59.9983 vs TASK-013 59.9966. Worst P95 17.4 vs 18.6 ms, maximum 17.8 vs 18.8 ms. Same 11 calls, 38,934 triangles, 6 geometries and 3 textures. Small scheduling variations on this system do not establish a speedup or equivalence elsewhere. Performance screenshot uses a temporary post-run summary overlay.
