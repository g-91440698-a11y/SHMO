# SHMO-100M · CP03.03 · TASK-018

SHMO-LOG-051 authorized this execution only. Technical PASS pending owner acceptance.
Local V1.29, remote V1.26. CP03.02 accepted. ISSUE-001–013 resolved, WATCH-001–002 monitored.
Baseline HEAD 8771a87fb2f5cc650e9e77b2c0783ffcb3b13fc8. No publication.

## Decisions and constraints

- Inject eight scalar records from the validated crouch formation. Frozen metre positions and zero m/s remain shared across snapshots.
- Use performance.now() milliseconds and unrounded elapsed seconds. The controlled start captures the future signal origin without reaction delay. Only explicit completion freezes time.
- IDLE → READY → RUNNING → COMPLETED. Reset from any state. Reject other transitions. Sampling starts at origin. Maximum gap is diagnostic only.
- Hidden while running invalidates training until reset. No pause or catch-up. Operating system suspension and timer resolution may vary.
- Development only, ?inspect reads state every 100 ms independently of rendering. No production stopwatch.
- Preserve TR18.2 and TR19.2 for torso timing, TR19.5 for devices, TR19.7 for flash or smoke and TR19.10.1 for manual rounding. No signal, movement, finish detection, certification or physical validation.

## Verification

- node --test tests/*.test.js exited 0 before development (346, eight controls). SHMO_TABLE=1 node --test tests/*.test.js exited 0 after development (423, 77 new including nine lifecycle controls). No failures or skips.
- All 42 schedule endpoints matched exactly. Targets 0.1, 1, 10, 12.345, 15 and 60 seconds at 30/60/120 fps, irregular, sparse, repeated and delayed sampling. Six injected gaps from 50 to 5000 ms preserved elapsed time. Internal tolerance 0.001 s, controlled target 0.000001 s.
- Headed Chrome 159.0.8154.113, macOS 27.2.1, Apple M1, WebGL 2, DPR 2, viewport 1200 × 581, canvas 2256 × 836. Emulated widths 390/768/1440. Real tab switch and synthetic event invalidated sessions. Reduced motion held frame count at 1987 while timing advanced. Context restored. No console or resource errors observed. Production query excluded diagnostics.
- After warm-up, formation camera, 50 reset cycles per run. Durations 30.1008/30.1008/30.1165 s, rendered frames 1807/1807/1808. Mean FPS 60.0316/60.0316/60.0335. Median/P95/max 16.7/17.6/17.8 ms each. Zero intervals above 50 ms. Frame counter includes the first callback boundary. Formation 145 calls, 40438 triangles. Site 147 and 70198 as before. Resources stable at 28 geometries and three textures. Previous 59.9981 FPS and worst P95 17.7 ms. Viewport and instrumentation limit direct comparison.
- Monotonic midpoint references sampled around start and complete 11.01295/11.008/11.0084 s. Engine 11.013/11.008/11.0084 s. Half bracket sums 0.05/0/0 ms at reported resolution. Same browser clock, no display latency or human reaction measurement.
- npm ls --depth=0, npm audit --json and npm run build exited 0. Three.js 0.188.0, Vite 8.4.6, zero reported vulnerabilities. 26 modules (+4), HTML 1794 (+0), CSS 4303 (+373), JS 573271 (+1984), total 579368 (+2357) bytes. JS gzip 146.23 kB (+0.81). 500 kB warning retained.
- ISSUE-003 temporary DNS failures cleared on authorized retries. Supplemental lane capture client failed during shutdown after saving evidence. Browser exited cleanly. Lane data and PNG verified separately.
- 494 originals, 486 unchanged, eight authorized changes including the CP03.02 correction from 12 to 13 eligible files. 444 private originals preserved. Local evidence only. No external signature.
- Technical 20/74, formal 19/74. Simulator V0.0, environment V0.2. Full acceptance tests 0/15 not run.

## Browser

- PASS · 1. Application loading.
- PASS · 2. Stadium preservation.
- PASS · 3. Track preservation.
- PASS · 4. Eight-lane preservation.
- PASS · 5. Starting-block preservation.
- PASS · 6. Athlete identity preservation.
- PASS · 7. Static crouch preservation.
- PASS · 8. Development race inspector.
- PASS · 9. Initial race state.
- PASS · 10. Prepare transition.
- PASS · 11. Start transition.
- PASS · 12. Elapsed time progression.
- PASS · 13. Complete transition.
- PASS · 14. Frozen completion time.
- PASS · 15. Reset transition.
- PASS · 16. Invalid transition handling.
- PASS · 17. Camera changes during timing.
- PASS · 18. Visibility interruption policy.
- PASS · 19. Responsive layout.
- PASS · 20. Reduced-motion behavior.
- PASS · 21. WebGL context recovery.
- PASS · 22. Production build loading.
- PASS · 23. Production diagnostic exclusion.
- PASS · 24. Console and resource error inspection.

## Subtasks

- PASS · RC01 — Repository preflight.
- PASS · RC02 — Persistent original checksum inventory.
- PASS · RC03 — Previous integrity recovery verification.
- PASS · RC04 — Master Blueprint V1.29 synchronization.
- PASS · RC05 — Controlled CP03.02 register correction.
- PASS · RC06 — Historical regression baseline.
- PASS · RC07 — Monotonic production time source.
- PASS · RC08 — Deterministic test time source.
- PASS · RC09 — Race clock implementation.
- PASS · RC10 — Race state machine.
- PASS · RC11 — Frame-independent timing.
- PASS · RC12 — Frame interruption handling.
- PASS · RC13 — Visibility interruption policy.
- PASS · RC14 — Modular simulation engine.
- PASS · RC15 — Eight stationary athlete states.
- PASS · RC16 — Immutable race snapshots.
- PASS · RC17 — Renderer integration and development inspector.
- PASS · RC18 — New automated tests and numerical verification.
- PASS · RC19 — Actual browser and performance verification.
- PASS · RC20 — Dependency, security and production build verification.
- PASS · RC21 — Evidence preservation and final checksum audit.
- PASS · RC22 — Final acceptance and Git scope verification.

## Acceptance

- PASS · 01. Correct repository verified.
- PASS · 02. Correct branch verified.
- PASS · 03. Fourth commit preserved.
- PASS · 04. Original Git inventory verified.
- PASS · 05. All 494 original files inventoried.
- PASS · 06. Original checksum manifest persisted.
- PASS · 07. Original manifest readable and verified.
- PASS · 08. Independent manifest digest preserved.
- PASS · 09. Previous recovery records preserved.
- PASS · 10. Historical dimensional-test checksum verified.
- PASS · 11. Master Blueprint updated to V1.29.
- PASS · 12. LOG-047 through LOG-050 recorded.
- PASS · 13. CP03.02 formally completed.
- PASS · 14. ISSUE-013 recorded as resolved without exception.
- PASS · 15. Controlled register correction verified.
- PASS · 16. Historical regression baseline passed.
- PASS · 17. Monotonic production source implemented.
- PASS · 18. Production source uses appropriate high-resolution timestamps.
- PASS · 19. Explicit time units documented.
- PASS · 20. No Date.now-based race timing.
- PASS · 21. Injectable deterministic source implemented.
- PASS · 22. Invalid timestamps rejected.
- PASS · 23. Backward timestamps handled safely.
- PASS · 24. Deterministic source isolated from production defaults.
- PASS · 25. IDLE state correct.
- PASS · 26. READY state correct.
- PASS · 27. RUNNING state correct.
- PASS · 28. COMPLETED state correct.
- PASS · 29. Reset state correct.
- PASS · 30. Race origin captured correctly.
- PASS · 31. Elapsed time calculated correctly.
- PASS · 32. Completion time frozen.
- PASS · 33. Double start rejected.
- PASS · 34. Premature completion rejected.
- PASS · 35. Invalid transitions preserve valid state.
- PASS · 36. Internal time not prematurely rounded.
- PASS · 37. Read operations do not mutate lifecycle.
- PASS · 38. Race clock independent of Three.js.
- PASS · 39. 30 FPS schedule verified.
- PASS · 40. 60 FPS schedule verified.
- PASS · 41. 120 FPS schedule verified.
- PASS · 42. Irregular schedule verified.
- PASS · 43. Sparse sampling verified.
- PASS · 44. Repeated timestamps verified.
- PASS · 45. 50 ms interruption verified.
- PASS · 46. 100 ms interruption verified.
- PASS · 47. 250 ms interruption verified.
- PASS · 48. 500 ms interruption verified.
- PASS · 49. 1,000 ms interruption verified.
- PASS · 50. 5,000 ms interruption verified.
- PASS · 51. Deterministic numerical tolerance satisfied.
- PASS · 52. Project internal timing tolerance satisfied in controlled tests.
- PASS · 53. No elapsed time discarded by delta clamping.
- PASS · 54. Timing diagnostics distinguish sample gaps from elapsed time.
- PASS · 55. Modular simulation engine implemented.
- PASS · 56. Engine independent of Three.js.
- PASS · 57. Eight athlete identities preserved.
- PASS · 58. Eight lane assignments preserved.
- PASS · 59. Stationary positions preserved.
- PASS · 60. Zero velocity preserved.
- PASS · 61. Existing starting pose preserved.
- PASS · 62. Existing starting-block contacts preserved.
- PASS · 63. Immutable snapshots verified.
- PASS · 64. Deterministic repeatability verified.
- PASS · 65. Independent engine instances verified.
- PASS · 66. Visibility interruption recorded.
- PASS · 67. Interrupted session invalidated.
- PASS · 68. Reset clears session invalidation.
- PASS · 69. No athlete reaction implemented.
- PASS · 70. No sprint movement implemented.
- PASS · 71. Existing stadium preserved.
- PASS · 72. Existing track and markings preserved.
- PASS · 73. Existing camera controls preserved.
- PASS · 74. Camera changes do not alter race time.
- PASS · 75. Development inspector functional.
- PASS · 76. Production inspector excluded.
- PASS · 77. All 346 historical tests passed unchanged.
- PASS · 78. At least 60 meaningful new automated tests passed.
- PASS · 79. At least eight new negative controls passed.
- PASS · 80. At least 24 browser checks completed and passed.
- PASS · 81. Real-time browser timing observations documented.
- PASS · 82. Responsive verification passed.
- PASS · 83. Reduced-motion verification passed.
- PASS · 84. WebGL context recovery verified.
- PASS · 85. No unexpected console or resource errors.
- PASS · 86. Three performance sessions completed.
- PASS · 87. Mean FPS target satisfied.
- PASS · 88. P95 frame-time target satisfied.
- PASS · 89. Dependencies unchanged.
- PASS · 90. Security audit completed without unresolved reported vulnerabilities.
- PASS · 91. Production build passed.
- PASS · 92. Bundle-size comparison documented.
- PASS · 93. WATCH-001 and WATCH-002 preserved.
- PASS · 94. All 433 existing raw evidence files unchanged.
- PASS · 95. All 11 existing integrity records unchanged.
- PASS · 96. Original checksum manifest unchanged.
- PASS · 97. Final checksum manifest persisted.
- PASS · 98. Zero unauthorized modifications.
- PASS · 99. All new private evidence ignored by Git.
- PASS · 100. Sanitized checkpoint register created.
- PASS · 101. Zero staged files.
- PASS · 102. No unauthorized Git operations.
- PASS · 103. No CP03.04 development.
- PASS · 104. Final outcome and limitations accurately reported.
