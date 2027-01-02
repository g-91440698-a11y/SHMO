# SHMO-100M · CP03.01 · Basic athlete models

2027-01-02 · TASK-016 · Blueprint V1.27 · Technical PASS pending owner acceptance. Local only. CP03.02 has not started.

## Geometry and use

Select Atlet for eight neutral previews on the apron. These slots have no race identity or lane. Coordinates are metres, +X forward, +Y up, +Z right, −Z left. Root at the ground beneath the pelvis. All proportions are provisional engineering choices. No external anthropometric data, assets, medical validation or WA dimension claim.

| Part | Nominal dimensions or landmarks in metres |
|---|---|
| Height and centre | 1.750 standing, pelvis origin Y 0.940, sole clearance 0 |
| Head | height 0.235, maximum profile depth 0.197 before nose, width 0.160 |
| Neck | height 0.125, depth 0.125, width 0.136 |
| Shoulder span | pivot to pivot 0.380 |
| Singlet torso | height 0.460, width 0.401, depth 0.232 |
| Pelvis | height 0.163, width 0.326, depth 0.217 |
| Upper arm / forearm | vertical drops 0.300 / 0.255, pivot distances 0.3043 / 0.2579 |
| Hand | height 0.178, depth 0.085, width 0.044 |
| Thigh / lower leg | drops 0.430 / 0.431875, pivot distances 0.4303 / 0.4321 |
| Shoe | length 0.273, width 0.108, height 0.114125 |

Standing root-relative pivots (X,Y,Z). ± denotes negative left and positive right. Root (0,0,0) → pelvis (0,.94,0) → torso (0,1.02,0) → neck (0,1.44,0) → head (.012,1.53,0). Torso → shoulders (0,1.405,±.190) → elbows (−.020,1.105,±.237) → wrists (.016,.850,±.251). Pelvis → hips (0,.94,±.091) → knees (.012,.51,±.103) → ankles (0,.078125,±.112).

16-sided elliptical sections with vertex colours form the sleeveless top, shorts, limbs, hair, face and shoes. Geometry overlaps at joints to keep a continuous neutral silhouette. The torso is a separate surface with a small waist overlap above the pelvis. Its pivot also carries the arm and neck chains, so only the mesh itself is the torso reference. CP05 must review finish-eligible anatomy under WA rules. Bounds are for inspection only.

Measured transformed vertex bounds per model are 0.319000 × 1.749999999 × 0.562443 m (X,Y,Z). Both soles reach Y=0. X 56.88350…57.20250. Z centres 12.12, 13.16, 14.20, 15.24, 16.28, 17.32, 18.36, 19.40. Minimum lateral gap 0.477557 m. All 28 pairwise checks clear. The row begins at Z 11.838778, outside the 9.76 m track and well beyond the blocks in X.

## API and ownership

- `athlete-specifications.js` exports createAthleteSpecifications() and the deeply frozen body with parent-relative offsets and profile rows.
- `athlete-model.js` exports createAthleteModel() for isolated use. Call createAthleteFactory() once and use its returned function for shared assets. getAthleteJoint(model,name) and getAthleteBodyPart(model,name) return a node or null. Disposed model access throws. getAthleteTorsoReference(model) returns the mesh, geometry, pivot and live world matrix. Refresh after changes.
- resetAthletePose(model) restores local pivots, rotations and scales while preserving placement. disposeAthleteModel(model) detaches once. Treat shared geometry and material as read-only. Disposal released zero shared assets for the first owner and all 15 after the last.
- `athlete-preview.js` exports createAthletePreview() with group, models and dispose(). Each model has 16 meshes and 17 nodes including root. Eight models have 128 meshes, 136 independent nodes, 14 shared geometries and one material. No global mutable pool.
- Development only, /?inspect offers P1–P8, six views, part tint, pivot markers, skeleton, selected local axes, measured bounds, +35° local Z test and neutral reset. Switching cameras clears diagnostics. Rotation is a transform test with no physical constraints.

## Regression

| Command | Exit | Count | Pass | Fail | Skip | Cancel | ms | DV63–66 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `node --test tests/world-config.test.js` | 0 | 18 | 18 | 0 | 0 | 0 | 140.521625 | 0 |
| `node --test tests/track-geometry.test.js` | 0 | 20 | 20 | 0 | 0 | 0 | 93.932708 | 0 |
| `node --test tests/lane-geometry.test.js` | 0 | 32 | 32 | 0 | 0 | 0 | 93.435208 | 0 |
| `node --test tests/marking-geometry.test.js` | 0 | 38 | 38 | 0 | 0 | 0 | 94.361333 | 0 |
| `node --test tests/starting-block-geometry.test.js` | 0 | 46 | 46 | 0 | 0 | 0 | 124.019458 | 0 |
| `node --test tests/dimensional-verification.test.js` | 0 | 66 | 66 | 0 | 0 | 0 | 466.975292 | 4 |
| `node --test tests/athlete-model.test.js` | 0 | 47 | 47 | 0 | 0 | 0 | 106.904458 | 0 |
| `node --test tests/*.test.js` | 0 | 267 | 267 | 0 | 0 | 0 | 544.043459 | 4 |

Initial new tests 46/47. Knee test queried a shoe with stale ancestor matrices. Updated only the new test bounds helper to refresh parents and children before measuring. At −0.8 rad the sole reaches Y 0.022686 m and returns to zero on reset. Original assertion retained. Negative fixtures include zero depth, missing knee and elevated root.

## Real Chrome checks

Evidence identifiers refer to private local files. Chrome 159.0.8154.113, macOS, Apple M1 ANGLE Metal, WebGL 2 hardware enabled. Visual inspection plus measured state. Production root and ?inspect omit the diagnostic panels and hooks.

| Check | Result | Evidence |
| --- | --- | --- |
| AM-BT01 — Development page loads. | PASS | 01 overview |
| AM-BT02 — WebGL renderer initializes. | PASS | environment · WebGL 2 |
| AM-BT03 — Historical stadium remains visible. | PASS | stand |
| AM-BT04 — Historical track and markings remain visible. | PASS | track, top, finish |
| AM-BT05 — Eight starting blocks remain visible. | PASS | start, block |
| AM-BT06 — Exactly eight athlete preview instances exist. | PASS | athletes, checks |
| AM-BT07 — Recognizable human body geometry. | PASS | quarter, head-neck, foot |
| AM-BT08 — Front view. | PASS | front |
| AM-BT09 — Side view. | PASS | side |
| AM-BT10 — Rear view. | PASS | rear |
| AM-BT11 — Correct standing ground contact. | PASS | ground, transformed |
| AM-BT12 — No unintended model overlap. | PASS | athletes, transformed |
| AM-BT13 — Correct forward orientation. | PASS | side, foot |
| AM-BT14 — Joint inspector functionality. | PASS | hierarchy, shoulder-elbow, hip-knee |
| AM-BT15 — Independent joint rotation. | PASS | rotated, checks |
| AM-BT16 — Neutral-pose reset. | PASS | neutral |
| AM-BT17 — Torso reference visualization. | PASS | reference, torso |
| AM-BT18 — Historical camera controls preserved. | PASS | stand through block plus site |
| AM-BT19 — Diagnostic cleanup. | PASS | checks · eight cycles |
| AM-BT20 — Responsive viewport verification. | PASS | 1920 through mobile landscape |
| AM-BT21 — Reduced-motion behavior. | PASS | checks · idle counter |
| AM-BT22 — WebGL context loss and recovery. | PASS | 19 fallback, 20 recovery |
| AM-BT23 — Console and resource integrity. | PASS | console |
| AM-BT24 — Production preview with diagnostics absent. | PASS | 21 production, production-query |

Exactly one elbow rotation of 0.610865 rad was recorded, then zero after reset. Eight activation cycles returned 24 geometries to 20 with three textures. Reduced motion held 673 frames for 1.1 seconds and selection produced frame 674. WEBGL_lose_context produced expected 37442 and visible fallback, then restored the selected view with error 0. All 57 responses were HTTP 200 or 304, with no unexpected exceptions or console errors.

| Viewport | Canvas | DPR | Horizontal overflow px |
| --- | --- | --- | --- |
| 1920×1080 | 1824×778 | 1 | 0 |
| 1366×768 | 1284×553 | 1 | 0 |
| 1440×900 | 1354×648 | 1 | 0 |
| 1024×768 | 963×553 | 1 | 0 |
| 768×1024 | 722×737 | 1 | 0 |
| 390×844 | 362×456 | 1 | 0 |
| 844×390 | 793×320 | 1 | 0 |

Desktop viewport emulation only. No physical mobile devices tested.

## Foreground performance

Development render loop at 1440 × 900 DPR 1. Warm-up 5.2 seconds each. FPS uses actual renderer frame deltas. Median, nearest-rank P95 and maximum in ms. No hidden periods, focus losses or renderer counter mismatches. First three runs use all eight models without diagnostic overlays. Close-up selects a foot outside the upper-body crop. Inspector includes skeleton and torso tint.

| View | ms | Frames | FPS | Median | P95 | Max | >50 ms | Calls | Triangles | Geometry | Textures |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Row 1 | 30000.7 | 1800 | 59.9986 | 16.7 | 17.6 | 17.8 | 0 | 137 | 35958 | 20 | 3 |
| Row 2 | 30017.4 | 1801 | 59.9985 | 16.7 | 17.6 | 17.8 | 0 | 137 | 35958 | 20 | 3 |
| Row 3 | 30001.7 | 1798 | 59.9299 | 16.7 | 17.6 | 50.0 | 0 | 137 | 35958 | 20 | 3 |
| Close | 10000.3 | 600 | 59.9982 | 16.7 | 17.3 | 17.7 | 0 | 21 | 41218 | 20 | 3 |
| Inspector | 10000.3 | 600 | 59.9982 | 16.7 | 17.3 | 17.8 | 0 | 46 | 44166 | 24 | 3 |

All three exceed 55 FPS with P95 ≤25 ms. One maximum of exactly 50 ms. V0.2 stadium overview 11 calls / 38,934 triangles / 6 geometries / 3 textures. Current overview 139 / 65,718 / 20 / 3. Visible triangles vary by camera. These results apply only to this system.

## Build, privacy and integrity

npm ls --depth=0, npm audit --json and npm run build exited 0. Three.js 0.188.0 and Vite 8.4.6 unchanged. Zero reported vulnerabilities at all levels. Build 131 ms, 17 modules. HTML 1,717 bytes (0.78 kB gzip), CSS 3,785 (1.26 kB), JS 562,324 (141.98 kB). Total 567,826 bytes (+4,706). JS +4,132 bytes and gzip +1.77 kB vs V0.2. WATCH-001 remains above 500 kB.

36 PNG and 9 JSON files remain local, including initial test failure, specifications, hierarchy, transformed bounds, resource lifecycle, browser checks, frame intervals, console and environment. All 256 prior private files and 29 protected tracked files preserved. No staging or publication. No race, start pose, athlete identity, assignment or finish evaluation. Original simulator tests 0/15 NOT RUN.

## Subtasks

| ID | Scope | Result |
| --- | --- | --- |
| AM01 | Repository preflight | PASS |
| AM02 | Master Blueprint V1.27 synchronization | PASS |
| AM03 | Historical log and issue synchronization | PASS |
| AM04 | Protected checksum inventory | PASS |
| AM05 | Athlete dimension specification | PASS |
| AM06 | Modular athlete architecture | PASS |
| AM07 | Procedural body geometry | PASS |
| AM08 | Articulated joint hierarchy | PASS |
| AM09 | Torso reference foundation | PASS |
| AM10 | Reusable athlete API | PASS |
| AM11 | Eight independent instances | PASS |
| AM12 | Temporary preview arrangement | PASS |
| AM13 | Development inspector | PASS |
| AM14 | Resource lifecycle | PASS |
| AM15 | New automated tests | PASS |
| AM16 | Historical regression | PASS |
| AM17 | Actual browser verification | PASS |
| AM18 | Responsive and performance verification | PASS |
| AM19 | Security, build and production preview | PASS |
| AM20 | Evidence, privacy and final integrity | PASS |

## Acceptance decisions

| Requirement | Result | Basis |
| --- | --- | --- |
| 01. Correct repository root. | PASS | Preflight and V1.27 |
| 02. Approved fourth commit verified. | PASS | Preflight and V1.27 |
| 03. Live remote baseline verified. | PASS | Preflight and V1.27 |
| 04. Initial repository inventory correct. | PASS | Preflight and V1.27 |
| 05. Master Blueprint V1.27 synchronized. | PASS | Preflight and V1.27 |
| 06. LOG-001 through LOG-044 preserved or recorded. | PASS | Preflight and V1.27 |
| 07. TASK-015 formally closed. | PASS | Preflight and V1.27 |
| 08. CP03 roadmap recorded. | PASS | Preflight and V1.27 |
| 09. ISSUE-001 through ISSUE-011 preserved as RESOLVED. | PASS | Preflight and V1.27 |
| 10. WATCH-001 preserved. | PASS | Preflight and V1.27 |
| 11. Provisional body specifications documented. | PASS | Geometry and model tests |
| 12. Metric dimensions used. | PASS | Geometry and model tests |
| 13. World coordinate convention preserved. | PASS | Geometry and model tests |
| 14. Correct local forward axis. | PASS | Geometry and model tests |
| 15. Correct local up axis. | PASS | Geometry and model tests |
| 16. Correct left-right convention. | PASS | Geometry and model tests |
| 17. Immutable body specifications. | PASS | Geometry and model tests |
| 18. Modular model construction. | PASS | Geometry and model tests |
| 19. Preview logic separated. | PASS | Geometry and model tests |
| 20. No new dependency. | PASS | Geometry and model tests |
| 21. Recognizable human model. | PASS | Geometry and model tests |
| 22. Separate head geometry. | PASS | Geometry and model tests |
| 23. Separate neck geometry. | PASS | Geometry and model tests |
| 24. Separate torso geometry. | PASS | Geometry and model tests |
| 25. Separate pelvis geometry. | PASS | Geometry and model tests |
| 26. Separate upper arms. | PASS | Geometry and model tests |
| 27. Separate forearms. | PASS | Geometry and model tests |
| 28. Separate hands. | PASS | Geometry and model tests |
| 29. Separate thighs. | PASS | Geometry and model tests |
| 30. Separate lower legs. | PASS | Geometry and model tests |
| 31. Separate feet. | PASS | Geometry and model tests |
| 32. Plausible provisional proportions. | PASS | Geometry and model tests |
| 33. Actual standing height verified. | PASS | Geometry and model tests |
| 34. Ground contact verified. | PASS | Geometry and model tests |
| 35. Finite transformed geometry. | PASS | Geometry and model tests |
| 36. Root and pelvis references. | PASS | Hierarchy, bounds and API |
| 37. Torso, neck and head references. | PASS | Hierarchy, bounds and API |
| 38. Shoulder and elbow references. | PASS | Hierarchy, bounds and API |
| 39. Wrist references. | PASS | Hierarchy, bounds and API |
| 40. Hip and knee references. | PASS | Hierarchy, bounds and API |
| 41. Ankle references. | PASS | Hierarchy, bounds and API |
| 42. Correct parent-child hierarchy. | PASS | Hierarchy, bounds and API |
| 43. Left-right symmetry verified. | PASS | Hierarchy, bounds and API |
| 44. Joint rotation verified. | PASS | Hierarchy, bounds and API |
| 45. Neutral-pose reset verified. | PASS | Hierarchy, bounds and API |
| 46. Torso reference explicitly identifiable. | PASS | Hierarchy, bounds and API |
| 47. Torso separated from excluded body parts. | PASS | Hierarchy, bounds and API |
| 48. Eight independent model instances. | PASS | Hierarchy, bounds and API |
| 49. Independent joint transforms. | PASS | Hierarchy, bounds and API |
| 50. Non-overlapping preview arrangement. | PASS | Hierarchy, bounds and API |
| 51. No permanent lane assignment. | PASS | Hierarchy, bounds and API |
| 52. No starting-block pose implementation. | PASS | Hierarchy, bounds and API |
| 53. Development inspector functional. | PASS | Lifecycle and inspector |
| 54. Individual model selection functional. | PASS | Lifecycle and inspector |
| 55. Joint visualization functional. | PASS | Lifecycle and inspector |
| 56. Torso visualization functional. | PASS | Lifecycle and inspector |
| 57. Historical camera controls preserved. | PASS | Lifecycle and inspector |
| 58. Diagnostic cleanup verified. | PASS | Lifecycle and inspector |
| 59. Resource sharing verified. | PASS | Lifecycle and inspector |
| 60. Safe disposal verified. | PASS | Lifecycle and inspector |
| 61. At least 40 new automated tests passed. | PASS | Lifecycle and inspector |
| 62. All 220 historical tests passed. | PASS | Tests and Chrome measurements |
| 63. Four historical negative controls passed. | PASS | Tests and Chrome measurements |
| 64. Combined regression passed. | PASS | Tests and Chrome measurements |
| 65. All 24 browser checks passed. | PASS | Tests and Chrome measurements |
| 66. Seven responsive viewports verified. | PASS | Tests and Chrome measurements |
| 67. Reduced-motion behavior preserved. | PASS | Tests and Chrome measurements |
| 68. Context loss and recovery verified. | PASS | Tests and Chrome measurements |
| 69. Three accepted performance sessions. | PASS | Tests and Chrome measurements |
| 70. Mean FPS thresholds passed. | PASS | Tests and Chrome measurements |
| 71. P95 frame interval thresholds passed. | PASS | Tests and Chrome measurements |
| 72. No unexpected console or resource errors. | PASS | Tests and Chrome measurements |
| 73. Dependency consistency passed. | PASS | Build, inventory and scope |
| 74. Security audit passed. | PASS | Build, inventory and scope |
| 75. Production build passed. | PASS | Build, inventory and scope |
| 76. Production athlete preview verified. | PASS | Build, inventory and scope |
| 77. Production diagnostics absent. | PASS | Build, inventory and scope |
| 78. At least 22 PNG evidence files. | PASS | Build, inventory and scope |
| 79. At least seven JSON evidence files. | PASS | Build, inventory and scope |
| 80. Sanitized checkpoint register created. | PASS | Build, inventory and scope |
| 81. Historical private evidence preserved. | PASS | Build, inventory and scope |
| 82. New private evidence ignored. | PASS | Build, inventory and scope |
| 83. All 285 protected checksums unchanged. | PASS | Build, inventory and scope |
| 84. Public-file privacy audit passed. | PASS | Build, inventory and scope |
| 85. No unauthorized source or scope expansion. | PASS | Build, inventory and scope |
| 86. No staging, commit or push. | PASS | Build, inventory and scope |
| 87. CP03.02 remains NOT STARTED. | PASS | Build, inventory and scope |
| 88. All 20 subtasks passed. | PASS | Build, inventory and scope |
