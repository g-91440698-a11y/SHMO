# SHMO-100M · CP03.05 · SHMO-TASK-020

SHMO-LOG-055 authorizes this task only. Technical PASS pending owner acceptance. CP03.04 formally accepted.
Blueprint V1.31 local and V1.26 remote. Environment V0.2, simulator V0.0. Simulator tests 0/15 NOT RUN.
Technical 22/74 (5/6 CP03), formal 21/74 (4/6 CP03). No publication.
HEAD 8771a87fb2f5cc650e9e77b2c0783ffcb3b13fc8.

## Engineering decisions for review

- Keep the CP03.04 stationary reference and reaction records intact. Read moving state from snapshot.motion in lane order. Use existing effective movement seconds t = max(0, elapsed − reaction). No clock changes.
- sprint-v1 uses Mulberry32-v1 with seed XOR 0x53505254 converted to uint32. Draw τ in [0.8,2) s, k in [0.005,0.070) per second and a provisional 12–13.2 s elapsed target for 100 m displacement. No lane weighting. Solve V by linear scaling. Reject V outside 8–12 m/s or unreachable test boundary. Fail after 32 attempts. 8,000 generated profiles across seeds 0–999 needed one attempt each. Minimum asymptote 183.1327 m.
- For t ≤ T = 6 s, v = V(1 − exp(−t/τ)). Integrating from rest gives x = Vt − τv. Use expm1 and a fifth-order series for t/τ below 0.001. Peak speed is vT. For u = t − T > 0, v = vT exp(−ku) and x = xT + (vT − v)/k. x and v are continuous. Acceleration jumps from (V − vT)/τ to −kvT. Limit xT + vT/k. Invert with log1p after T and bisection before T.
- All roots start at X = −0.555 m and preserve lane Z. Mathematical root X = initial X + x. A 100 m displacement reaches X = 99.445. Root X = 100 requires 100.555 m displacement. These estimates include reaction. Neither determines official torso crossing.
- Cap visual root at X = 112 with visual velocity zero while the mathematical model continues. Measured maximum transformed X = 112.633284 m inside the −3 to 117 m corridor. No finish, ranking, time rounding or automatic clock stop.
- Lift the pelvis clear of the blocks over 0.125 s, blend joints toward a fixed drive pose over 0.45 s, lower using the transformed minimum Y. The 0.235 m clearance envelope is schematic. Visible foot sliding, temporary suspension and absent gait are limitations. No scaling or Set sequence. Sampled checks cannot prove continuous collision freedom.
- Development ?inspect provides Sisi, Ikut atlet and Ulang. Follow mode isolates the selected athlete. Track view restores the field. No production diagnostic interface.

## Seed 0 · seconds and SI units

Lane | Reaction | V | τ | k | Peak | Limit | Δ100 elapsed | Root X100 elapsed | Historical example
---|---|---|---|---|---|---|---|---|---
A01 | 0.154636 | 8.708461 | 0.895989 | 0.025639 | 8.697704 | 383.700184 | 13.128381 | 13.204758 | 12.840000
A02 | 0.120043 | 9.143242 | 1.097391 | 0.012558 | 9.104642 | 769.868462 | 12.418022 | 12.484025 | 12.360000
A03 | 0.149025 | 10.586475 | 1.953637 | 0.022079 | 10.095626 | 501.049754 | 12.089280 | 12.152002 | 12.080000
A04 | 0.139006 | 9.388805 | 1.490619 | 0.019440 | 9.221118 | 516.922261 | 12.775450 | 12.843972 | 12.210000
A05 | 0.180753 | 10.063869 | 1.796019 | 0.013143 | 9.707493 | 781.575252 | 12.297206 | 12.359189 | 12.570000
A06 | 0.190856 | 9.578242 | 1.008468 | 0.042407 | 9.553273 | 273.110561 | 12.401906 | 12.477629 | 12.730000
A07 | 0.199983 | 9.362411 | 0.934067 | 0.016482 | 9.347217 | 614.549448 | 12.100514 | 12.165990 | 13.120000
A08 | 0.204368 | 10.360203 | 1.607318 | 0.044845 | 10.112359 | 271.404738 | 12.320598 | 12.392919 | 12.950000

## Regulatory review · retrieved 2027-01-02

- [Competition and Technical Rules, 2026 edition](https://worldathletics.org/download/download?filename=e7faf2e8-0385-4686-bbd0-acdb5d958e8f.pdf&urlslug=Competition+and+Technical+Rules+%E2%80%93+2026+Edition). TR14.3 measurement edges and TR14 lanes, TR15.1 blocks, TR16.2.1 commands, TR16.3 crouch, TR16.6 SIS, TR18.2 torso, TR19.7 visual start. Keep X = 0/100, assigned lanes and marks contacts. No false-start or finish adjudication.
- [Track and Field Facilities Manual, 1 November 2019](https://worldathletics.org/download/download?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=Track+and+Field+Facilities+Manual+2019+Edition+-+Chapters+1-3), §2.2.2.1, straight layout retained.
- [Starting Guidelines, December 2022](https://worldathletics.org/download/download?filename=c026ec66-6739-4792-b977-d63362fff3fc.pdf&urlslug=Starting+Guidelines), pp. 4 and 6–9, procedures reserved for future integration.
- [Council amendments, December 2026](https://images.worldathletics.org/image/private/fl_attachment/prd/ujmghlaweb2pc6piwjo2.pdf), pp. 1–9 reviewed through available extracts and matrix WA4. No material conflict identified. Exact issue days where unavailable and exhaustive subsequent amendments remain unverified. No WA biomechanical, motion or timing certification.

## Verification

- node --test tests/*.test.js exited 0 before changes (493 including 31 controls), after integration (493 historical), and with additional tests (574 including 25 new controls). 20 reset cycles. Equipment triangle checks, grip separation, hands and bounds sampled at 10 ms over departure. Existing tolerances unchanged.
- Independent 55-digit Decimal exponentials and 65 bisection steps. Maximum residuals 1.14e−13 m, 1.78e−15 m/s, 3.56e−15 s including historical scenario calibrated separately at τ=1.3 and k=0.025. Thirteen sampling schedules, six common times, eight athletes, identical results including events, phase, world position, velocity and crossing. No physical accuracy claim.
- Headed Chrome 159.0.8154.113, macOS 27.2.1, Apple M1 ANGLE Metal WebGL 2 (hardware renderer reported), 1200 × 581 DPR 2, canvas 2256 × 836. Emulated widths 390/768/1440. Actual tab interruption invalidated session. Reduced motion stopped continuous draws. Context restored. No unexpected console/resource errors. Production excluded inspector.
- Three views after 5.3 s warm-up each. 1813 rendered frames per measurement including boundary frame, 3 replays each, median 16.7 ms, none above 50 ms. Side, full track, isolated follow. Stable 28 geometries and 3 textures. Measured snapshot cost excludes rendering. Historical TASK-019 60.032 FPS, P95 17.3 ms, formation 145 calls/40438 triangles, stadium 147/70198. Different framing and visibility preclude optimization claims.
- Earlier follow view (60.0315 FPS, P95 17.7 ms) showed lane occlusion. Isolated the selected athlete, retested all eight and restored the field. Initial captures retained. Proposed ISSUE-014 corrected pending review, solely for follow-view occlusion. ISSUE-001–013 remain resolved. ISSUE-003 DNS retry successful. Historical interpolation error remains a resolved harness incident.
- npm ls --depth=0, npm audit --json and npm run build exited 0. Three.js 0.188.0, Vite 8.4.6, zero reported vulnerabilities. Final build 35 modules (+6), 1794 HTML (+0), 4754 CSS (+214), 578595 JS (+3680), total 585143 (+3894) bytes. JS gzip 148.26 kB (+1.40). WATCH-001 chunk warning and WATCH-002 rendering complexity monitored.
- 603 originals including 540 private. Eight authorized changes. No unauthorized changes. Local integrity sidecars have no independent remote signature.

View | Duration ms | Active ms | Idle ms | FPS | P95 ms | Max ms | Calls | Triangles | Snapshot ms
---|---|---|---|---|---|---|---|---|---
performance-side | 30200.9000 | 29851.6000 | 349.3000 | 60.0313 | 17.3000 | 17.7000 | 146 | 63382 | 0.0339
performance-track | 30200.8000 | 29851.5000 | 349.3000 | 60.0315 | 17.3000 | 17.8000 | 147 | 70198 | 0.0263
repeat-single | 30200.8000 | 29850.2000 | 350.6000 | 60.0315 | 17.3000 | 17.8000 | 27 | 36026 | 0.0268

## Browser

- PASS · 1. Application loading.
- PASS · 2. Stadium preservation.
- PASS · 3. Track preservation.
- PASS · 4. Eight athlete identities.
- PASS · 5. Eight lane assignments.
- PASS · 6. Initial starting pose.
- PASS · 7. Starting-block contacts.
- PASS · 8. IDLE behavior.
- PASS · 9. READY behavior.
- PASS · 10. No premature movement.
- PASS · 11. First physical departure.
- PASS · 12. Minimum pose transition.
- PASS · 13. No unintended block penetration.
- PASS · 14. Forward acceleration.
- PASS · 15. Individual velocity variation.
- PASS · 16. Endurance phase.
- PASS · 17. Lane containment.
- PASS · 18. Mathematical position agreement.
- PASS · 19. Same-seed replay.
- PASS · 20. Different-seed variation.
- PASS · 21. Exact reset restoration.
- PASS · 22. Completion freezing.
- PASS · 23. Camera preservation.
- PASS · 24. Visibility invalidation.
- PASS · 25. Responsive layout.
- PASS · 26. Reduced-motion behavior.
- PASS · 27. WebGL context recovery.
- PASS · 28. Production diagnostic exclusion.

## Subtasks

- PASS · SM01 | Repository preflight
- PASS · SM02 | Permanent original checksum inventory
- PASS · SM03 | Historical integrity continuity
- PASS · SM04 | Blueprint V1.31 synchronization
- PASS · SM05 | Regulatory context gate
- PASS · SM06 | Historical regression baseline
- PASS · SM07 | Immutable motion specifications
- PASS · SM08 | Deterministic motion parameters
- PASS · SM09 | Parameter feasibility
- PASS · SM10 | Exponential acceleration model
- PASS · SM11 | Speed endurance model
- PASS · SM12 | Phase continuity verification
- PASS · SM13 | Mathematical calibration
- PASS · SM14 | Effective movement-time integration
- PASS · SM15 | Simulation-engine integration
- PASS · SM16 | Athlete-root world integration
- PASS · SM17 | Minimum departure pose
- PASS · SM18 | Movement boundary and lane preservation
- PASS · SM19 | Lifecycle, reset and replay
- PASS · SM20 | Independent numerical verification
- PASS · SM21 | Frame-independent verification
- PASS · SM22 | Development motion inspector
- PASS · SM23 | Automated and browser regression
- PASS · SM24 | Performance and production build
- PASS · SM25 | Private evidence and checksum audit
- PASS · SM26 | Final Git scope and report

## Acceptance

- PASS · 01. Correct repository.
- PASS · 02. Correct branch and upstream.
- PASS · 03. Fourth commit preserved.
- PASS · 04. Original Git inventory verified.
- PASS · 05. All 603 original files inventoried.
- PASS · 06. Original manifest persisted.
- PASS · 07. Independent manifest digest persisted.
- PASS · 08. Original manifest reopened and verified.
- PASS · 09. All 21 historical integrity records preserved.
- PASS · 10. TASK-019 manifest continuity verified.
- PASS · 11. ISSUE-013 recovery continuity preserved.
- PASS · 12. Historical dimensional checksum preserved.
- PASS · 13. Blueprint V1.31 synchronized.
- PASS · 14. LOG-053 and LOG-054 recorded.
- PASS · 15. CP03.04 formally completed.
- PASS · 16. Historical attribution preserved.
- PASS · 17. Regulatory context reviewed.
- PASS · 18. Historical regression baseline passed.
- PASS · 19. Immutable motion specifications.
- PASS · 20. Explicit SI units.
- PASS · 21. Approved velocity parameter range.
- PASS · 22. Approved acceleration constant range.
- PASS · 23. Approved decay coefficient range.
- PASS · 24. Valid transition parameter.
- PASS · 25. Eight individual motion parameter records.
- PASS · 26. Deterministic generation.
- PASS · 27. Same-seed reproducibility.
- PASS · 28. Different-seed variation.
- PASS · 29. Independent generator state.
- PASS · 30. Existing reaction vectors unchanged.
- PASS · 31. Invalid parameters rejected.
- PASS · 32. Non-finite parameters rejected.
- PASS · 33. Feasibility verified.
- PASS · 34. Bounded parameter-generation attempts.
- PASS · 35. Algorithm and parameter versions recorded.
- PASS · 36. Actual peak velocity distinguished from asymptotic parameter.
- PASS · 37. Zero displacement at zero movement time.
- PASS · 38. Zero velocity at zero movement time.
- PASS · 39. No movement before reaction.
- PASS · 40. No movement exactly at reaction.
- PASS · 41. Authoritative reaction threshold used.
- PASS · 42. Exponential acceleration implemented.
- PASS · 43. Analytical acceleration displacement implemented.
- PASS · 44. Endurance velocity implemented.
- PASS · 45. Endurance displacement implemented.
- PASS · 46. Position continuity at transition.
- PASS · 47. Velocity continuity at transition.
- PASS · 48. Acceleration discontinuity assessed and documented.
- PASS · 49. Numerically stable small-time calculation.
- PASS · 50. Finite position outputs.
- PASS · 51. Finite velocity outputs.
- PASS · 52. Non-negative displacement.
- PASS · 53. Non-negative velocity.
- PASS · 54. Monotonic forward displacement.
- PASS · 55. Velocity-position mathematical consistency.
- PASS · 56. Mathematical crossing independently verified.
- PASS · 57. Calibration residual reported.
- PASS · 58. No official torso-finish claim.
- PASS · 59. Modular mathematical core.
- PASS · 60. Mathematical core independent of Three.js.
- PASS · 61. Existing authoritative clock preserved.
- PASS · 62. Existing engine API compatibility.
- PASS · 63. Immutable motion snapshots.
- PASS · 64. Initial root coordinates preserved.
- PASS · 65. Absolute world position calculated correctly.
- PASS · 66. All eight lane assignments preserved.
- PASS · 67. Athlete identities preserved.
- PASS · 68. Bib identities preserved.
- PASS · 69. Outfit colours preserved.
- PASS · 70. Torso reference preserved.
- PASS · 71. Starting blocks unchanged.
- PASS · 72. Track geometry unchanged.
- PASS · 73. Approved starting pose preserved before movement.
- PASS · 74. Minimum departure transition implemented.
- PASS · 75. No root teleportation.
- PASS · 76. No unintended block penetration.
- PASS · 77. No hand dragging through track.
- PASS · 78. No persistent shoe penetration.
- PASS · 79. No non-finite joint transforms.
- PASS · 80. No body scaling to force contact.
- PASS · 81. No crouched sliding throughout the track.
- PASS · 82. Movement boundary remains inside environment.
- PASS · 83. Mathematical and bounded visualization states distinguished.
- PASS · 84. No official winner or finish event generated.
- PASS · 85. IDLE behavior preserved.
- PASS · 86. READY behavior preserved.
- PASS · 87. RUNNING behavior verified.
- PASS · 88. COMPLETED snapshot frozen.
- PASS · 89. Reset restores exact root coordinates.
- PASS · 90. Reset restores approved joint transforms.
- PASS · 91. Reset restores starting contacts.
- PASS · 92. Same-seed replay verified.
- PASS · 93. Active-race parameter mutation rejected.
- PASS · 94. Independent engine instances verified.
- PASS · 95. Equal-time sampling deterministic.
- PASS · 96. 30 FPS schedule verified.
- PASS · 97. 60 FPS schedule verified.
- PASS · 98. 120 FPS schedule verified.
- PASS · 99. Irregular and sparse schedules verified.
- PASS · 100. Repeated timestamps verified.
- PASS · 101. Delayed callbacks verified.
- PASS · 102. Six interruption durations verified.
- PASS · 103. Position tolerance satisfied.
- PASS · 104. Velocity tolerance satisfied.
- PASS · 105. Timing tolerance satisfied.
- PASS · 106. Actual visibility invalidation preserved.
- PASS · 107. All 493 historical tests unchanged and passing.
- PASS · 108. At least 80 new tests passing.
- PASS · 109. At least 12 new negative controls passing.
- PASS · 110. Independent numerical verification completed.
- PASS · 111. Development motion inspector verified.
- PASS · 112. At least 28 browser checks completed and passing.
- PASS · 113. Historical cameras preserved.
- PASS · 114. Responsive layout verified.
- PASS · 115. Reduced-motion behavior verified.
- PASS · 116. WebGL context recovery verified.
- PASS · 117. Console and resource inspection completed.
- PASS · 118. Three active-motion performance sessions completed.
- PASS · 119. Mean FPS target satisfied.
- PASS · 120. P95 frame-time target satisfied.
- PASS · 121. Dependencies unchanged.
- PASS · 122. Security audit completed.
- PASS · 123. Production build passed.
- PASS · 124. Production preview passed.
- PASS · 125. Production diagnostics excluded.
- PASS · 126. WATCH-001 and WATCH-002 preserved.
- PASS · 127. All 519 historical raw evidence files preserved.
- PASS · 128. All 21 historical integrity records preserved.
- PASS · 129. New raw evidence inventory verified.
- PASS · 130. Original and final manifests persisted.
- PASS · 131. Authorized-change inventory complete.
- PASS · 132. Zero unauthorized modifications.
- PASS · 133. Zero missing original files.
- PASS · 134. Private evidence ignored by Git.
- PASS · 135. Sanitized CP03.05 register created.
- PASS · 136. Git diff and untracked whitespace checks passed.
- PASS · 137. Zero staged files.
- PASS · 138. No unauthorized Git operations.
- PASS · 139. No CP03.06 or later-checkpoint implementation.
- PASS · 140. Results, limitations and provisional decisions reported.
