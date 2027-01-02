# SHMO Integrated Race Engine Verification Report
Version 1.0

## 1. Executive summary

CP03.06 passed technical verification pending owner acceptance. The 663 tests include 89 new tests. The initial eight failures came from an incorrect paint coordinate in the verification harness. No production correction was required.

## 2. Scope and authorization

SHMO-LOG-057 accepts CP03.05 and ISSUE-014, authorizes TASK-021 and preserves V0.0 simulator status. Environment V0.2. Local Blueprint V1.32, remote V1.26. Original simulator acceptance tests remain 0/15 NOT RUN.

## 3. Method

Read-only inspection of the existing implementation, independent reference fixtures, transformed vertex measurements, arbitrary precision arithmetic and headed Chrome measurements. Distances in metres, times in seconds unless otherwise labelled. Controlled residual limits are 0.000001 for seconds, metres and m/s. The checkpoint register lists every acceptance decision.

## 4. Architecture

| Layer | Interfaces and data flow |
|---|---|
| Anatomy | athlete-specifications.body → createAthleteFactory → articulated Group roots and separate torso mesh |
| Field | identities and applyPresentation → assignLanes with lane and block definitions → applyStartingPose → createRaceFormation, validateFormation and validateContacts |
| Clock | productionTime.now or createTestTime → createRaceClock → createSimulationEngine. One race origin. prepareRace, startRace, completeRace and resetRace wrap that clock. |
| Response | seededRandom → createReactions → reactionAt and effectiveMovementTime. The first observed timestamp is diagnostic. |
| Motion | parameters uses a separately seeded stream, calibrate, crossing and evaluate. motionAt maps effective seconds into mathematical and visual states. |
| Rendering | main.js samples engine.update, motionAdapter maps visual X and departure maps joint transforms. Camera selection, diagnostic refresh and visibility listeners provide no second timing authority. |

The race modules have no Three.js or DOM imports. getSnapshot reads elapsed time independently of rendering. Historical athlete records hold the reference pose. snapshot.motion carries current mathematical and bounded positions.

## 5. Historical traceability

TASK-016 anatomy, TASK-017 identities and contacts, TASK-018 race timing, TASK-019 reaction, TASK-020 sprint profiles and visualization. LOG-055 records CP03.04 acceptance. LOG-056 records the technical outcome of TASK-020. Current approval resolves ISSUE-014. No formal CP03 closure recorded.

## 6. Regulatory context

Reviewed available official material on 2027-01-02 with matrix V1.2. [2026 Competition and Technical Rules](https://worldathletics.org/download/download?filename=e7faf2e8-0385-4686-bbd0-acdb5d958e8f.pdf&urlslug=Competition+and+Technical+Rules+%E2%80%93+2026+Edition) TR14.3 and lane requirements, TR15.1 blocks, TR16.2.1 commands, TR16.3 crouch, TR16.6 SIS, TR18.2 torso and TR19.7 visual manual timing. Preserve X=0 and X=100 and the eight assigned lanes. [Facilities Manual 2019](https://worldathletics.org/download/download?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=Track+and+Field+Facilities+Manual+2019+Edition+-+Chapters+1-3) §2.2.2.1 and [Starting Guidelines December 2022](https://worldathletics.org/download/download?filename=c026ec66-6739-4792-b977-d63362fff3fc.pdf&urlslug=Starting+Guidelines) support the retained layout and procedures. [December 2026 amendments](https://images.worldathletics.org/image/private/fl_attachment/prd/ujmghlaweb2pc6piwjo2.pdf) assessed through indexed extracts and the preserved review. No material conflict identified. Full text retrieval and exhaustive subsequent amendment coverage were limited. Simulation distributions are engineering assumptions. No false-start adjudication, official finish or certification.

## 7. Athlete geometry

A01–A08, bibs 1–8 and eight approved shirt colours matched. All eight neutral meshes measured 1.75 m tall. Pelvis pivot 0.94 m and torso-to-neck offset 0.42 m. Parent chains, nonempty geometry, independent roots and separate torso geometry checked. Other body-part meshes were excluded from the torso reference.

## 8. Starting formation

All 40 relationships passed. Independent minimum hand and right knee Y, and projected outsole distances to inclined grip planes, were checked against −0.5 to +2 mm tolerances alongside historical grip sampling. Maximum absolute independent gap below 0.000001 m. Start mesh minimum X=0, most forward athlete vertex X=−0.017223. All 28 pairwise bounds disjoint. Initial lane margin 0.328778 m.

## 9. Clock

Controlled times verified zero, origin, repeat reads, sparse advancement, rollback and nonfinite input rejection, freeze and reset. Delayed reads included the full gap. Independent engines retained their own state. A real tab switch invalidated the running session.

## 10. Reaction

BigInt low-word arithmetic independently reproduced Mulberry32-v1 draws. Historical known-answer vectors passed. Independent reaction and sprint streams were verified for all stress profiles. No movement before reaction, zero effective time exactly at threshold and authoritative event retention after a delayed read. Thresholds remain immutable.

## 11. Sprint parameter stress

1,005 seeds including 0, 42, 2027 and 4294967295. All 8,040 profiles reproduced. Maximum observed attempts 1 of 32. T=6 s. Minimum asymptote exceeds the 112.555 m required displacement.

Metric | Minimum | Mean | Maximum
---|---:|---:|---:
reaction | 0.12000322 | 0.18490530 | 0.24997544
V | 8.33310569 | 9.80531260 | 11.48816667
tau | 0.80010123 | 1.40531706 | 1.99996916
k | 0.00502071 | 0.03776501 | 0.06997544
target | 12.00021547 | 12.60174778 | 13.19968201
peak | 8.32732530 | 9.62347018 | 10.94294653
limit | 183.13270247 | 422.38940042 | 1958.71289564

## 12. Independent mathematics

A separate 60-digit Decimal implementation evaluated v = V(1−exp(−t/τ)) and x = Vt−τv through T. After T, v = vT exp(−k(t−T)) and x = xT+(vT−v)/k. For eight profiles and twelve times each, including 10⁻¹², adjacent doubles either side of T and 10⁶ seconds, maximum errors were 1.137×10⁻¹³ m and 1.777×10⁻¹⁵ m/s. Central differences verified dx/dt. Position and velocity join continuously. Acceleration jumps from (V−vT)/τ to −kvT. Stress calibration residual at most 5.33×10⁻¹⁵ s.

## 13. Mathematical crossing

Independent 84-step bisection, seed 0. Maximum time residual 1.777×10⁻¹⁵ s. Initial X=−0.555. Root = initial X + displacement. Effective time excludes reaction. Other columns include it. These are mathematical diagnostics only.

Athlete | Effective Δ100 | Elapsed Δ100 | Root X100 | Visual X112
---|---:|---:|---:|---:
A01 | 12.97374519 | 13.12838099 | 13.20475826 | 14.89382717
A02 | 12.29797939 | 12.41802226 | 12.48402452 | 13.92464512
A03 | 11.94025416 | 12.08927953 | 12.15200151 | 13.52983856
A04 | 12.63644381 | 12.77545009 | 12.84397183 | 14.34829357
A05 | 12.11645357 | 12.29720619 | 12.35918940 | 13.71186571
A06 | 12.21104953 | 12.40190591 | 12.47762892 | 14.17732557
A07 | 11.90053177 | 12.10051445 | 12.16599043 | 13.59924831
A08 | 12.11622972 | 12.32059782 | 12.39291859 | 14.01687256

## 14. Frame independence

16 seeds × 13 schedules × 6 common timestamps × 8 athletes = 9,984 comparisons. 30/60/120 FPS, irregular, sparse, repeated, delayed and 50/100/250/500/1000/5000 ms interruptions. Common times 0.18, 1, 6, 7.123, 12.5 and 18 s. Maximum independent time, position and velocity discrepancies 7.106×10⁻¹⁵ s, 7.106×10⁻¹⁴ m and 1.777×10⁻¹⁵ m/s. Phases and reaction event timestamps matched.

## 15. Departure geometry

Seeds 0, 42 and 4294967295. Grid from 0 through 1100 ms every 1 ms plus per-athlete threshold and release boundaries. Direct adapter samples at 0, 0.125, 0.575 and 0.65 s avoid timestamp roundtrip ambiguity. 0.125 s lift, 0.45 s blend and 0.235 m clearance envelope retained. Transformed bounds and joint matrices inspected. Narrow-phase checks used historical equipment triangle intersections and grip separation when bounds approached the blocks. Worst hand Y −2.32×10⁻¹⁰ m at 0, shoe Y −1.25×10⁻¹⁶ m (seed zero, 724 ms), initial grip-plane numerical overlap about 1.42×10⁻⁸ m at 101 ms. No prohibited penetration detected.

## 16. Corridor

1,978 timestamps per seed including 20 ms steps after 1.1 s through 18 s. 47,472 athlete samples. Lane margin at least 0.328778 m and pair separation at least 0.657556 m. Root advances bounded by 12 m/s times the gap. Maximum transformed X 112.633284 m, clearance 4.366716 m (seed zero, A03 at 13.54 s). At the cap, visual speed was zero and mathematical speed positive. Race time continued. No winner or finish event.

## 17. Lifecycle and reset

100 deterministic replay cycles verified IDLE, READY, pre-reaction stillness, forward motion, frozen completion and reset. Exact matrix, identity, root, lane, contact and parameter restoration with no observed drift. Active-race mutation rejected.

## 18. Camera

All eight individual selections exposed precisely the chosen athlete. Frozen clock and complete eight-athlete snapshots remained identical across changes. Leaving isolation restored the full field. Reset in formation view retained all eight. This isolation tool is unsuitable for a future official timekeeper camera, which must preserve the appropriate whole race.

## 19. Automated tests

Baseline node --test tests/*.test.js exited 0 with 574 passes and 56 historical controls. First SHMO_VERIFY=1 node --test tests/*.test.js exited 1 with 654 passes and eight failures. The new harness assumed start paint at −0.05 to 0. Direct geometry inspection established 0 to +0.05. Corrected the reference, asserted the actual edge and added direct adapter boundary coverage. Final exit 0, 663/663 including 89 new tests and 16 additional synthetic controls. No skips or assertion changes to existing tests.

## 20. Browser

Headed Chrome 159.0.8154.113 on macOS 27.2.1, Apple M1 ANGLE Metal, WebGL 2, DPR 2, viewport 1200 × 581, canvas 2256 × 836. Thirty checks listed in the register. 67 ms sample still waiting, seven reacted by 202 ms, eight by 351 ms. Completed state frozen at about 17.4 s. Actual tab switch invalidated the session. Reduced motion held 2,631 frames as time advanced. Context restoration resumed rendering. Widths 390/768/1440 were emulated. No unexpected console or resource errors recorded.

## 21. Resource stability

Initial stadium 28 geometries and 3 textures. After opening the existing neutral preview the warmed formation retained 42 geometries and 3 textures. Before, during and after 20 browser cycles, 145 draws, 40,438 triangles, 8 visible and 8 authoritative athletes in comparable formation samples. Retained preview resources are distinct from per-reset growth. Whole scene counts and listener duplication were not independently instrumented. Coarse browser heap readings cannot exclude leaks.

## 22. Performance

5.3 s warm-up each. 1,812 frames per session, median 16.7 ms, no frames above 50 ms, three replays per session. Stable 28 geometries and three textures before opening neutral preview. Sampled root mismatches zero. Prior TASK-020 about 60.031 FPS and P95 17.3 ms. This run counts frame intervals excluding the initial boundary. Camera culling changes draw cost. No rendering optimization inferred.

View | Duration s | Active s | Idle s | FPS | P95 ms | Max ms | Calls | Triangles
---|---:|---:|---:|---:|---:|---:|---:|---:
Side | 30.2006 | 29.8508 | 0.3498 | 59.9988 | 17.3 | 17.7 | 146 | 63382
Track | 30.2015 | 29.8516 | 0.3499 | 59.9970 | 17.4 | 17.8 | 147 | 70198
Follow | 30.2019 | 29.8518 | 0.3501 | 59.9962 | 17.7 | 17.8 | 27 | 36026

## 23. Build

npm ls --depth=0, npm audit --json and npm run build exited 0. Three.js 0.188.0, Vite 8.4.6, zero reported vulnerabilities. 35 modules, HTML 1,794 B, CSS 4,754 B, JS 578,595 B, total 585,143 B, JS gzip 148.26 kB. Pre-existing local dist and rebuilt contents matched byte for byte. TASK-020 records confirm sizes but lack separate historical artifact hashes. Production preview excluded diagnostics even with query flags.

## 24. Integrity

700 original files, 695 unchanged, five authorized documentation and ignore-rule changes. All 629 original private files preserved. TASK-020 603 entries plus eight public and 89 private additions reconciled. Previous 333/333 integrity recovery preserved. No staging, publication or production edits.

## 25. Issues and watches

ISSUE-001–014 resolved by owner. ISSUE-003 transient DNS failure cleared on one authorized retry. ISSUE-014 verification passed. A verification journal check compared Python tuples with JSON arrays. Reopening with normalized arrays confirmed the record. WATCH-001 retains the 500 kB warning. WATCH-002 continues tracking rendering resources.

## 26. Limitations

Finite samples cannot establish continuous collision freedom. Lateral containment has a conservative basis because all departure rotations are about Z and root translation is along X. No interval enclosure was established for all moving triangles against all equipment. Fixed drive pose, suspension and foot sliding remain accepted visualization limitations. Physical timing, visual latency and biomechanics remain unverified. No new simulator acceptance test was claimed.

## 27. Recommendation

Recommend owner review for CP03 closure. Technical 23/74 and CP03 6/6. Formal 22/74 and CP03 5/6. No CP04 work authorized or started.
