# SHMO-100M · CP03.04 · Athlete Reaction Model

SHMO-LOG-053 execution only. TASK-019 technical PASS pending owner acceptance.
Blueprint V1.30 local, V1.26 remote. CP03.03 accepted. 21/74 technical, 20/74 formal.
Environment V0.2, simulator V0.0. Original simulator tests 0/15 NOT RUN.
Fourth commit 8771a87fb2f5cc650e9e77b2c0783ffcb3b13fc8 unchanged.

## Provisional decisions

1. Mulberry32-v1 uses local uint32 state, addition modulo 2^32, imul and bitwise mixing. Reject nonintegers and values outside 0–4294967295. Default zero is valid. Divide unsigned output by 2^32 for [0,1).
2. Specification v1 accepts 0.120–0.250 seconds inclusive. Use 0.120 + 0.130 × uniform draw in ascending lane order. Ties allowed. No lane weights. Retain binary64 precision.
3. Configure only in IDLE. Keep parameters through reset. Replay repeats the current seed. Event time is the threshold when elapsed >= threshold with no epsilon. WAITING beforehand, REACTED thereafter. Completion freezes. Reset clears observations.
4. First observed means the first engine sample including snapshot reads. Cached equal-time samples preserve observations. max(0, elapsed − threshold) is a future input only. Static geometry and zero m/s throughout.
5. Inspect via development ?inspect. Time and parameters hidden in production. Hidden running sessions remain invalid until reset.
6. TR16 starting procedures and SIS, TR19.7 visual manual start and TR18.2 torso finish remain future constraints. The provisional uniform range has no population validation. No false-start determination, physical timing, movement or visual precision claim.

## Verification

- LOG-050 technical finding, LOG-051 formal CP03.02 acceptance, LOG-052 TASK-018 outcome. Private diff preserved. No historical register changes.
- node --test tests/*.test.js exited 0 before (423 with 17 controls) and after (493 with 14 additional controls). Intermediate SHMO_REACTION=1 run 492 before final static formation test. No skips. Joint matrices, colours, bibs, contacts and positions checked across six lifecycle samples.
- Five independent Python integer vectors, 24 adjacent binary64 boundary cases, 104 event comparisons (13 schedules × 8 lanes). Zero event error. All gaps 50/100/250/500/1000/5000 ms tested.
- Chrome 159.0.8154.113 on macOS 27.2.1, Apple M1 ANGLE Metal, WebGL 2, 1200 × 581 DPR 2, canvas 2256 × 836. Emulated widths 390/768/1440. Actual tab switch and synthetic event invalidated sessions. Reduced motion held 1270 frames as time advanced. Context restored. No unexpected errors. Production ?inspect&race=true&seed=42&reaction=true exposed no panel or engine.
- Formation camera, 2.2 s warm-up, 50 reset/replays per run. Frame counter includes initial boundary. 145 calls, 40438 triangles, 28 geometries, 3 textures stable. Overview 147 calls and 70198 triangles. TASK-018 approximately 60.032 FPS and P95 17.6 ms. Same camera type, browser instrumentation and scheduling limit comparisons.
- npm ls --depth=0, npm audit --json and npm run build exited 0. Three.js 0.188.0, Vite 8.4.6. Zero reported vulnerabilities. 29 modules (+3), HTML 1794 (+0), CSS 4540 (+237), JS 574915 (+1644), total 581249 (+1881) bytes. JS gzip 146.86 kB (+0.63).
- ISSUE-001–013 resolved. ISSUE-003 transient DNS failure cleared on retry. Historical shutdown incident retained. Initial measurement harness interpolation error corrected before successful sessions. WATCH-001 500 kB bundle warning and WATCH-002 athlete complexity monitored.
- 545 originals, 537 unchanged and 8 authorized changes. 488 private originals preserved. Local sidecars provide no external signature. No staging or publication.

## Formation observations

Seed | Duration s | Frames | FPS | Median ms | P95 ms | Max ms | Over 50 ms | Max observation delay ms
---|---|---|---|---|---|---|---|---
1 | 30.1008 | 1807 | 60.0316 | 16.7 | 17.3 | 17.7 | 0 | 15.7804
2 | 30.1007 | 1807 | 60.0318 | 16.7 | 17.3 | 17.7 | 0 | 15.6658
3 | 30.1008 | 1807 | 60.0316 | 16.7 | 17.3 | 18.4 | 0 | 16.1739

## Reproducibility in seconds · Mulberry32-v1

Seed | A01 L1 | A02 L2 | A03 L3 | A04 L4 | A05 L5 | A06 L6 | A07 L7 | A08 L8 | Min | Max | Mean | Replay
---|---|---|---|---|---|---|---|---|---|---|---|---
0 | 0.15463580 | 0.12004287 | 0.14902536 | 0.13900628 | 0.18075262 | 0.19085638 | 0.19998268 | 0.20436810 | 0.12004287 | 0.20436810 | 0.16733376 | PASS
1 | 0.20151961 | 0.12035564 | 0.18856812 | 0.24753663 | 0.24588913 | 0.15654346 | 0.19966905 | 0.21369661 | 0.12035564 | 0.24753663 | 0.19672228 | PASS
42 | 0.19814349 | 0.17827777 | 0.23082055 | 0.20706543 | 0.14272581 | 0.18845703 | 0.15551964 | 0.20121681 | 0.14272581 | 0.23082055 | 0.18777832 | PASS
2027 | 0.24843858 | 0.18720527 | 0.14550574 | 0.17359858 | 0.16548094 | 0.17670625 | 0.22597954 | 0.20385999 | 0.14550574 | 0.24843858 | 0.19084686 | PASS
4294967295 | 0.23653494 | 0.14463217 | 0.21303485 | 0.24272779 | 0.22988074 | 0.19008820 | 0.20846471 | 0.18182437 | 0.14463217 | 0.24272779 | 0.20589847 | PASS

## Browser

- PASS · 1. Application loading.
- PASS · 2. Stadium and track preservation.
- PASS · 3. Eight athlete identities.
- PASS · 4. Eight starting-block contacts.
- PASS · 5. Static starting poses.
- PASS · 6. Development reaction inspector.
- PASS · 7. Seed configuration while IDLE.
- PASS · 8. Eight valid reaction parameters.
- PASS · 9. Same-seed replay.
- PASS · 10. Different-seed variation.
- PASS · 11. READY state remains WAITING.
- PASS · 12. RUNNING reaction state progression.
- PASS · 13. All eight reaction thresholds reached.
- PASS · 14. Athlete positions remain unchanged.
- PASS · 15. Athlete velocity remains zero.
- PASS · 16. Completion freezes reaction state.
- PASS · 17. Reset restores WAITING.
- PASS · 18. Active-race seed changes rejected.
- PASS · 19. Camera changes preserve reaction parameters.
- PASS · 20. Visibility interruption invalidation.
- PASS · 21. Responsive layout.
- PASS · 22. Reduced-motion and WebGL recovery.
- PASS · 23. Production diagnostics exclusion.
- PASS · 24. Console and resource error inspection.

## Subtasks

- PASS · AR01 — Repository preflight.
- PASS · AR02 — Permanent original checksum inventory.
- PASS · AR03 — Previous integrity continuity verification.
- PASS · AR04 — Master Blueprint V1.30 synchronization.
- PASS · AR05 — Historical attribution review.
- PASS · AR06 — Historical regression baseline.
- PASS · AR07 — Immutable reaction specifications.
- PASS · AR08 — Seeded deterministic generator.
- PASS · AR09 — Athlete reaction parameter generation.
- PASS · AR10 — Reaction state model.
- PASS · AR11 — Authoritative reaction event timestamps.
- PASS · AR12 — Effective movement-time helper.
- PASS · AR13 — Frame-independent reaction verification.
- PASS · AR14 — Simulation engine integration.
- PASS · AR15 — Reset, replay and seed lifecycle.
- PASS · AR16 — Static athlete preservation and immutable snapshots.
- PASS · AR17 — Development inspector and visibility policy.
- PASS · AR18 — New automated tests and numerical verification.
- PASS · AR19 — Actual browser and real-time observations.
- PASS · AR20 — Performance, dependency and production build verification.
- PASS · AR21 — Evidence preservation and final checksum audit.
- PASS · AR22 — Final acceptance and Git scope verification.

## Acceptance

- PASS · 01. Correct repository verified.
- PASS · 02. Correct branch verified.
- PASS · 03. Fourth commit preserved.
- PASS · 04. Original Git inventory verified.
- PASS · 05. All 545 original files inventoried.
- PASS · 06. Original checksum manifest persisted.
- PASS · 07. Original manifest independently verified.
- PASS · 08. Original manifest digest preserved.
- PASS · 09. Previous sixteen integrity records preserved.
- PASS · 10. Previous checksum continuity verified.
- PASS · 11. Historical dimensional-test checksum verified.
- PASS · 12. Master Blueprint updated to V1.30.
- PASS · 13. LOG-051 and LOG-052 recorded.
- PASS · 14. CP03.03 formally completed.
- PASS · 15. Historical attribution reviewed and controlled correction documented if required.
- PASS · 16. Historical regression baseline passed.
- PASS · 17. Immutable reaction specifications implemented.
- PASS · 18. Approved minimum 0.120 seconds preserved.
- PASS · 19. Approved maximum 0.250 seconds preserved.
- PASS · 20. Explicit units documented.
- PASS · 21. Seeded generator implemented.
- PASS · 22. Algorithm and version documented.
- PASS · 23. Seed validation verified.
- PASS · 24. Zero seed behavior verified.
- PASS · 25. Known-answer vectors verified.
- PASS · 26. Same-seed reproducibility verified.
- PASS · 27. Representative different-seed variation verified.
- PASS · 28. Independent generator instances verified.
- PASS · 29. Exactly eight reaction records generated.
- PASS · 30. Athlete identities preserved.
- PASS · 31. Lane assignments preserved.
- PASS · 32. All generated reaction parameters finite and within bounds.
- PASS · 33. IDLE reaction states correct.
- PASS · 34. READY reaction states correct.
- PASS · 35. WAITING before threshold verified.
- PASS · 36. REACTED at threshold verified.
- PASS · 37. REACTED after threshold verified.
- PASS · 38. Authoritative reaction event timestamp preserved.
- PASS · 39. Observation timestamp separately identified.
- PASS · 40. No frame-quantized authoritative event timestamps.
- PASS · 41. No duplicate reaction events.
- PASS · 42. Multiple crossed thresholds handled.
- PASS · 43. Effective movement time zero before threshold.
- PASS · 44. Effective movement time zero at threshold.
- PASS · 45. Effective movement time correct after threshold.
- PASS · 46. Race clock origin unchanged.
- PASS · 47. Authoritative race clock implementation unchanged.
- PASS · 48. Internal time not prematurely rounded.
- PASS · 49. 30 FPS schedule verified.
- PASS · 50. 60 FPS schedule verified.
- PASS · 51. 120 FPS schedule verified.
- PASS · 52. Irregular sampling verified.
- PASS · 53. Sparse and repeated sampling verified.
- PASS · 54. All six frame interruption durations verified.
- PASS · 55. Deterministic numerical tolerance satisfied.
- PASS · 56. Existing internal timing tolerance preserved.
- PASS · 57. Modular reaction engine implemented.
- PASS · 58. Core modules independent of Three.js.
- PASS · 59. Existing engine API compatibility preserved.
- PASS · 60. Active-race seed mutation rejected.
- PASS · 61. Same-seed reset and replay verified.
- PASS · 62. Reset from valid lifecycle states verified.
- PASS · 63. Completion freezes reaction state.
- PASS · 64. Immutable nested snapshots verified.
- PASS · 65. Independent simulation engine instances verified.
- PASS · 66. All athlete positions unchanged.
- PASS · 67. All athlete velocities remain zero.
- PASS · 68. Static starting poses preserved.
- PASS · 69. Starting-block and hand contacts preserved.
- PASS · 70. Bib identities and outfit colours preserved.
- PASS · 71. Visibility interruption invalidates session.
- PASS · 72. Invalid session status preserved until reset.
- PASS · 73. Development reaction inspector functional.
- PASS · 74. Production reaction diagnostics excluded.
- PASS · 75. No sprint movement implemented.
- PASS · 76. No acceleration or velocity model implemented.
- PASS · 77. All 423 historical tests passed unchanged.
- PASS · 78. At least 50 meaningful new tests passed.
- PASS · 79. At least eight new negative controls passed.
- PASS · 80. At least five seeds numerically verified.
- PASS · 81. Reaction boundary table completed.
- PASS · 82. Frame-sampling comparison documented.
- PASS · 83. At least 24 browser checks passed.
- PASS · 84. Three real-time browser observations documented.
- PASS · 85. Camera changes preserve reaction configuration.
- PASS · 86. Responsive verification passed.
- PASS · 87. Reduced-motion verification passed.
- PASS · 88. WebGL context recovery verified.
- PASS · 89. No unexpected console or resource errors.
- PASS · 90. Three performance sessions completed.
- PASS · 91. Mean FPS target satisfied.
- PASS · 92. P95 frame-time target satisfied.
- PASS · 93. Dependencies unchanged.
- PASS · 94. Security audit completed without unresolved reported vulnerabilities.
- PASS · 95. Production build passed.
- PASS · 96. Production preview verified.
- PASS · 97. Bundle-size comparison documented.
- PASS · 98. WATCH-001 and WATCH-002 preserved.
- PASS · 99. All 472 existing raw evidence files unchanged.
- PASS · 100. All sixteen existing integrity records unchanged.
- PASS · 101. Original manifest unchanged and final manifest persisted.
- PASS · 102. Zero unauthorized modifications or missing original files.
- PASS · 103. Required new private evidence created and ignored by Git.
- PASS · 104. Sanitized public checkpoint register created.
- PASS · 105. Zero staged files.
- PASS · 106. No unauthorized Git operations.
- PASS · 107. No CP03.05 development.
- PASS · 108. Final results, decisions and limitations accurately reported.
