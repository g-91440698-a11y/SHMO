# SHMO Dimensional Verification Report V1.0

SHMO-100M · SHMO-TASK-014-REPORT · CP02.06 · 2027-01-02 · local Blueprint V1.25

**Technical PASS pending owner acceptance.** Independent audit of the static integrated environment CP02.01–05. Excludes surveying, biomechanical fit, certification, athletes, signals, timing and original simulator tests. See the [browser register](checkpoints/CP02.06/REGISTER.md).

## World Athletics requirements and retrieval

| Source | Retrieval and location | Classification and consequence |
| --- | --- | --- |
| [Competition and Technical Rules 2026](https://worldathletics.org/download/download?filename=e7faf2e8-0385-4686-bbd0-acdb5d958e8f.pdf&urlslug=Competition+and+Technical+Rules+%E2%80%93+2026+Edition) | Indexed PDF after direct URL error. 2026 edition. TR14.3–4 pp100–101, TR15 pp102–103, TR16 pp104–105, TR18–19 pp110–116 including TR19.14 | Mandatory far start and near finish edges, 1.22 ±0.01 m including right line, white 50 mm lines, blocks for 100 m within lanes clear of start. Photo finish patches confined to intersections and first 20 mm. SIS conditional under TR15.3. Cannot verify locks, anchorage, shoe compatibility or SIS. |
| [Track and Field Facilities Manual 2019, ch 1–3](https://worldathletics.org/responsive/download/downloaddirect?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=track+and+field+facilities+manual+2019+edition+-+chapters+1-3) | Indexed PDF after direct URL error. 1 November 2019 per matrix. §§2.1.1.1, 2.2.1.6, 2.2.2.1 pp26, 36–37, 42–43 | Facilities minima 3 m and 17 m. Running length band 0 to +0.0001L (+10 mm). Combined hurdles layout excluded. Optional finish numbers ≥0.50 m high. SHMO selects 1 × 0.60 m and 0.50 m gap. |
| [Starting Guidelines](https://worldathletics.org/download/download?filename=c026ec66-6739-4792-b977-d63362fff3fc.pdf&urlslug=Starting+Guidelines) | December 2022, Spanish PDF retrieved, §5.1 PDF p8, matrix pp4,6–9 | Crouch start procedures. Pedal dimensions are SHMO choices. |
| [CR and TR Amendments](https://images.worldathletics.org/image/private/fl_attachment/prd/ujmghlaweb2pc6piwjo2.pdf) | December 2026, official PDF retrieved, pp1–9 | TR17.14 concerns intermediate times. No relevant geometry change found. |
| [Matrix V1.2](../WA_COMPLIANCE_MATRIX.md) | Local 1 January 2027, WA01–06 and WA1–4 | Scope and evidence limits retained. |

[Book of Rules](https://worldathletics.org/about-iaaf/documents/book-of-rules) and [Technical Information](https://worldathletics.org/about-iaaf/documents/technical-information) returned limited portal text. Search found no later relevant change. Exhaustive currency and exact publication days beyond those available remain unverified. Gate PASS for digital dimensions only. No WA certification.

## World and integrated scene

DV01–12 rebuild the three scene branches as in main, update matrices, apply each instance matrix before the parent transform and measure BufferGeometry positions. Root transforms are identity. One unit represents one metre. +X runs from start to finish, +Y is up and +Z is right. Foundation bounds X −23…137, Y −1.200000048…0, Z −88…24. Four aperture corners coincide with the track. Upper area plus track is 17,920 m². All 2,649 architectural instances cleared the corridor in plan using transformed bounds. Sixteen infield strips end at Z −5. Fourteen tiers, 2,464 seats and 16 canopy components lie on negative Z. Four lamp heads reach 23.399999976 m.

Two upward terracotta triangles (#b65d47) fill the opening. Downward ray samples found one top hit each. Paint is coplanar at Y=0 with negative polygon offset, tiled without stacked interiors. No visible z-fighting in sampled views. Equipment supports intentionally touch the track.

## Dimension ledger

Metres unless noted. Δ is measured minus nominal. Bounds and projections use 5 µm for accumulated Float32 rounding, area uses 0.0001 m² for propagation over 120 m. The finish endpoint also has the tighter half-ULP check and exact nearest Float32 equality. Angular comparison uses 10⁻⁶ rad. These are software checks only. A dash indicates no separate regulatory tolerance applied. Shared parts appear once.

| Quantity | Nominal | Measured | Δ | Absolute Δ | Rule | Software | Method | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| X min | -3.000000000 | -3.000000000 | 0.000000000 | 0.000000000 | — | 0.000005 | world bounds | PASS |
| X max | 117.000000000 | 117.000000000 | 0.000000000 | 0.000000000 | — | 0.000005 | world bounds | PASS |
| Z min | 0.000000000 | 0.000000000 | 0.000000000 | 0.000000000 | — | 0.000005 | world bounds | PASS |
| Z max | 9.760000000 | 9.760000229 | 0.000000229 | 0.000000229 | — | 0.000005 | world bounds | PASS |
| Y | 0.000000000 | 0.000000000 | 0.000000000 | 0.000000000 | — | 0.000005 | world bounds | PASS |
| Centre X | 57.000000000 | 57.000000000 | 0.000000000 | 0.000000000 | — | 0.000005 | world bounds | PASS |
| Centre Z | 4.880000000 | 4.880000114 | 0.000000114 | 0.000000114 | — | 0.000005 | world bounds | PASS |
| Length | 120.000000000 | 120.000000000 | 0.000000000 | 0.000000000 | — | 0.000005 | world bounds | PASS |
| Width | 9.760000000 | 9.760000229 | 0.000000229 | 0.000000229 | — | 0.000005 | world bounds | PASS |
| Area m² | 1171.200000000 | 1171.200027466 | 0.000027466 | 0.000027466 | — | 0.0001 | triangle sum | PASS |
| Pre-start | 3.000000000 | 3.000000000 | 0.000000000 | 0.000000000 | ≥3 | 0.000005 | edge − min | PASS |
| Run-out | 17.000000000 | 17.000000000 | 0.000000000 | 0.000000000 | ≥17 | 0.000005 | max − edge | PASS |
| Start stripe | 0.050000000 | 0.050000001 | 0.000000001 | 0.000000001 | 50 mm | 0.000005 | centre cut | PASS |
| Finish stripe | 0.050000000 | 0.050003052 | 0.000003052 | 0.000003052 | 50 mm | 2⁻¹⁸ | centre cut | PASS |
| Inner stripe | 0.050000000 | 0.050000001 | 0.000000001 | 0.000000001 | — | 0.000005 | Z extent | PASS |
| L1 width | 1.220000000 | 1.220000029 | 0.000000029 | 0.000000029 | ±0.01 | 0.000005 | outer edges | PASS |
| L1 centre | 0.610000000 | 0.610000014 | 0.000000014 | 0.000000014 | — | 0.000005 | midpoint | PASS |
| L1 right stripe | 0.050000000 | 0.050000072 | 0.000000072 | 0.000000072 | 50 mm | 0.000005 | Z extent | PASS |
| L1 digit width | 0.600000000 | 0.600000024 | 0.000000024 | 0.000000024 | — | 0.000005 | stencil bounds | PASS |
| L1 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| L2 width | 1.220000000 | 1.220000029 | 0.000000029 | 0.000000029 | ±0.01 | 0.000005 | outer edges | PASS |
| L2 centre | 1.830000000 | 1.830000043 | 0.000000043 | 0.000000043 | — | 0.000005 | midpoint | PASS |
| L2 right stripe | 0.050000000 | 0.049999952 | -0.000000048 | 0.000000048 | 50 mm | 0.000005 | Z extent | PASS |
| L2 digit width | 0.600000000 | 0.600000143 | 0.000000143 | 0.000000143 | — | 0.000005 | stencil bounds | PASS |
| L2 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| L3 width | 1.220000000 | 1.220000029 | 0.000000029 | 0.000000029 | ±0.01 | 0.000005 | outer edges | PASS |
| L3 centre | 3.050000000 | 3.050000072 | 0.000000072 | 0.000000072 | — | 0.000005 | midpoint | PASS |
| L3 right stripe | 0.050000000 | 0.050000191 | 0.000000191 | 0.000000191 | 50 mm | 0.000005 | Z extent | PASS |
| L3 digit width | 0.600000000 | 0.599999905 | -0.000000095 | 0.000000095 | — | 0.000005 | stencil bounds | PASS |
| L3 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| L4 width | 1.220000000 | 1.220000029 | 0.000000029 | 0.000000029 | ±0.01 | 0.000005 | outer edges | PASS |
| L4 centre | 4.270000000 | 4.270000100 | 0.000000100 | 0.000000100 | — | 0.000005 | midpoint | PASS |
| L4 right stripe | 0.050000000 | 0.050000191 | 0.000000191 | 0.000000191 | 50 mm | 0.000005 | Z extent | PASS |
| L4 digit width | 0.600000000 | 0.600000143 | 0.000000143 | 0.000000143 | — | 0.000005 | stencil bounds | PASS |
| L4 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| L5 width | 1.220000000 | 1.219999790 | -0.000000210 | 0.000000210 | ±0.01 | 0.000005 | outer edges | PASS |
| L5 centre | 5.490000000 | 5.490000010 | 0.000000010 | 0.000000010 | — | 0.000005 | midpoint | PASS |
| L5 right stripe | 0.050000000 | 0.049999714 | -0.000000286 | 0.000000286 | 50 mm | 0.000005 | Z extent | PASS |
| L5 digit width | 0.600000000 | 0.599999905 | -0.000000095 | 0.000000095 | — | 0.000005 | stencil bounds | PASS |
| L5 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| L6 width | 1.220000000 | 1.220000267 | 0.000000267 | 0.000000267 | ±0.01 | 0.000005 | outer edges | PASS |
| L6 centre | 6.710000000 | 6.710000038 | 0.000000038 | 0.000000038 | — | 0.000005 | midpoint | PASS |
| L6 right stripe | 0.050000000 | 0.050000191 | 0.000000191 | 0.000000191 | 50 mm | 0.000005 | Z extent | PASS |
| L6 digit width | 0.600000000 | 0.600000381 | 0.000000381 | 0.000000381 | — | 0.000005 | stencil bounds | PASS |
| L6 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| L7 width | 1.220000000 | 1.219999790 | -0.000000210 | 0.000000210 | ±0.01 | 0.000005 | outer edges | PASS |
| L7 centre | 7.930000000 | 7.930000067 | 0.000000067 | 0.000000067 | — | 0.000005 | midpoint | PASS |
| L7 right stripe | 0.050000000 | 0.050000191 | 0.000000191 | 0.000000191 | 50 mm | 0.000005 | Z extent | PASS |
| L7 digit width | 0.600000000 | 0.599999428 | -0.000000572 | 0.000000572 | — | 0.000005 | stencil bounds | PASS |
| L7 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| L8 width | 1.220000000 | 1.220000267 | 0.000000267 | 0.000000267 | ±0.01 | 0.000005 | outer edges | PASS |
| L8 centre | 9.150000000 | 9.150000095 | 0.000000095 | 0.000000095 | — | 0.000005 | midpoint | PASS |
| L8 right stripe | 0.050000000 | 0.050000191 | 0.000000191 | 0.000000191 | 50 mm | 0.000005 | Z extent | PASS |
| L8 digit width | 0.600000000 | 0.599999428 | -0.000000572 | 0.000000572 | — | 0.000005 | stencil bounds | PASS |
| L8 black depth | 0.020000000 | 0.019996643 | -0.000003357 | 0.000003357 | ≤0.02 | 0.000005 | X extent | PASS |
| Rail X | 0.900000000 | 0.900000006 | 0.000000006 | 0.000000006 | — | 0.000005 | bounds or face projection | PASS |
| Rail Z | 0.070000000 | 0.070000000 | 0.000000000 | 0.000000000 | — | 0.000005 | bounds or face projection | PASS |
| Rail Y | 0.049000000 | 0.048999999 | -0.000000001 | 0.000000001 | — | 0.000005 | bounds or face projection | PASS |
| Front length | 0.180000000 | 0.180000023 | 0.000000023 | 0.000000023 | — | 0.000005 | bounds or face projection | PASS |
| Rear length | 0.180000000 | 0.179999993 | -0.000000007 | 0.000000007 | — | 0.000005 | bounds or face projection | PASS |
| Both widths | 0.140000000 | 0.139999997 | -0.000000003 | 0.000000003 | — | 0.000005 | bounds or face projection | PASS |
| Front thickness | 0.020000000 | 0.020000014 | 0.000000014 | 0.000000014 | — | 0.000005 | bounds or face projection | PASS |
| Rear thickness | 0.020000000 | 0.020000008 | 0.000000008 | 0.000000008 | — | 0.000005 | bounds or face projection | PASS |
| Start gap | 0.200000000 | 0.200000003 | 0.000000003 | 0.000000003 | — | 0.000005 | bounds or face projection | PASS |
| Front ° | 45.000000000 | 45.000000000 | 0.000000000 | 0.000000000 | — | 0.000057296° | triangle normal | PASS |
| Rear ° | 60.000000000 | 60.000008207 | 0.000008207 | 0.000008207 | — | 0.000057296° | triangle normal | PASS |

## Lane and paint integration

DV13–36 reconstruct rectangles from indexed triangle pairs by extents and colour. Nine stripes run from −3 to 100.050003052 through transverse tiles. Only inner paint reaches Z −0.050000001. The previous stripe’s outer edge starts each interval and the next stripe’s outer edge ends it. Zero gap or interior overlap. The right stripe stays inside the nominal width. Lane 1 lies nearest the infield and 8 outermost. Black Z extents coincide with right stripes at X 100…100.019996643. Start paint spans 0…0.050000001. Numbers read toward +X, right toward +Z. Each covers X 98.5…99.5, height 1 and gap 0.5 exactly (both Δ 0). No start duplicates. Row codes encode three occupied columns from +X downwards.

| Lane | Z low | Z high | Centre | Width | Glyph rows | Result |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0.000000000 | 1.220000029 | 0.610000014 | 1.220000029 | 26227 | PASS |
| 2 | 1.220000029 | 2.440000057 | 1.830000043 | 1.220000029 | 71747 | PASS |
| 3 | 2.440000057 | 3.660000086 | 3.050000072 | 1.220000029 | 71717 | PASS |
| 4 | 3.660000086 | 4.880000114 | 4.270000100 | 1.220000029 | 55711 | PASS |
| 5 | 4.880000114 | 6.099999905 | 5.490000010 | 1.219999790 | 74717 | PASS |
| 6 | 6.099999905 | 7.320000172 | 6.710000038 | 1.220000267 | 74757 | PASS |
| 7 | 7.320000172 | 8.539999962 | 7.930000067 | 1.219999790 | 71222 | PASS |
| 8 | 8.539999962 | 9.760000229 | 9.150000095 | 1.220000267 | 75757 | PASS |

## Eight independent race distances

Each measured Z cuts painted tiles. Merge touching X intervals and take the lower X edge of each transverse stripe per TR14.3. Both edges run along Z, their parallel vertical planes have normal +X. No centres or run-out included. Nominal 100 m, software tolerance zero, facilities band 100…100.010 m.

| Lane | Z | Start X | Finish X | Distance | Δ | Absolute Δ | Method | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0.610000014 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |
| 2 | 1.830000043 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |
| 3 | 3.050000072 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |
| 4 | 4.270000100 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |
| 5 | 5.490000010 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |
| 6 | 6.710000038 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |
| 7 | 7.930000067 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |
| 8 | 9.150000095 | 0 | 100 | 100 | 0 | 0 | centre cut | PASS |

## Equipment and contacts

DV37–62 inspect eight instance matrices and named vertex subsets. One rail per instance, two plates including pad thickness, excluding raised grips. All X bounds −1.100000024…−0.200000003, Y 0…0.183884576. Rail, both shoes and both bases touch zero exactly. Component bounds form one connected set per assembly, a conservative screen for floating parts. Physical joints unverified. No negative Y. Each rail aligns with its lane. 23 indicators at 30 mm pitch. Nominal clearances in headings, deviations within 5 µm. Right paint reduces usable right gap by about 50 mm.

| Lane | Z min | Z max | Start .20 | Back 1.90 | Left .418 | Right .418 | Previous .836 | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0.418000013 | 0.802000016 | 0.200000003 | 1.899999976 | 0.418000013 | 0.418000013 | — | PASS |
| 2 | 1.638000041 | 2.022000045 | 0.200000003 | 1.899999976 | 0.418000013 | 0.418000013 | 0.836000025 | PASS |
| 3 | 2.857999951 | 3.241999954 | 0.200000003 | 1.899999976 | 0.417999893 | 0.418000132 | 0.835999906 | PASS |
| 4 | 4.077999979 | 4.461999983 | 0.200000003 | 1.899999976 | 0.417999893 | 0.418000132 | 0.836000025 | PASS |
| 5 | 5.297999769 | 5.681999773 | 0.200000003 | 1.899999976 | 0.417999655 | 0.418000132 | 0.835999787 | PASS |
| 6 | 6.518000036 | 6.902000040 | 0.200000003 | 1.899999976 | 0.418000132 | 0.418000132 | 0.836000264 | PASS |
| 7 | 7.737999827 | 8.121999830 | 0.200000003 | 1.899999976 | 0.417999655 | 0.418000132 | 0.835999787 | PASS |
| 8 | 8.957999617 | 9.341999620 | 0.200000003 | 1.899999976 | 0.417999655 | 0.418000609 | 0.835999787 | PASS |

An inward ray from 10 mm above each metadata centre hits the named pad first on the intended instance. Projection onto triangle tangent, normal and lateral axes gives these face centres. Front left X −0.48, rear right −0.78, lateral offsets ∓0.113 m. Normals face forward and up. Unit length within 10⁻¹² for metadata, basis agreement within 10⁻⁶, finite matrix and frozen records verified. Residual is Euclidean distance to metadata in µm.

| Lane | Plate | X | Y | Z | Normal X | Normal Y | Residual µm | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | front | -0.479999997 | 0.095781751 | 0.497000014 | 0.707106781 | 0.707106781 | 0.0156 | PASS |
| 1 | rear | -0.780000001 | 0.105942286 | 0.723000014 | 0.866025475 | 0.499999876 | 0.0142 | PASS |
| 2 | front | -0.479999997 | 0.095781751 | 1.717000043 | 0.707106781 | 0.707106781 | 0.0434 | PASS |
| 2 | rear | -0.780000001 | 0.105942286 | 1.943000043 | 0.866025475 | 0.499999876 | 0.0428 | PASS |
| 3 | front | -0.479999997 | 0.095781751 | 2.936999952 | 0.707106781 | 0.707106781 | 0.0480 | PASS |
| 3 | rear | -0.780000001 | 0.105942286 | 3.162999952 | 0.866025475 | 0.499999876 | 0.0478 | PASS |
| 4 | front | -0.479999997 | 0.095781751 | 4.156999981 | 0.707106781 | 0.707106781 | 0.0199 | PASS |
| 4 | rear | -0.780000001 | 0.105942286 | 4.382999981 | 0.866025475 | 0.499999876 | 0.0192 | PASS |
| 5 | front | -0.479999997 | 0.095781751 | 5.376999771 | 0.707106781 | 0.707106781 | 0.2289 | PASS |
| 5 | rear | -0.780000001 | 0.105942286 | 5.602999771 | 0.866025475 | 0.499999876 | 0.2290 | PASS |
| 6 | front | -0.479999997 | 0.095781751 | 6.597000038 | 0.707106781 | 0.707106781 | 0.0387 | PASS |
| 6 | rear | -0.780000001 | 0.105942286 | 6.823000038 | 0.866025475 | 0.499999876 | 0.0381 | PASS |
| 7 | front | -0.479999997 | 0.095781751 | 7.816999828 | 0.707106781 | 0.707106781 | 0.1717 | PASS |
| 7 | rear | -0.780000001 | 0.105942286 | 8.042999828 | 0.866025475 | 0.499999876 | 0.1718 | PASS |
| 8 | front | -0.479999997 | 0.095781751 | 9.036999619 | 0.707106781 | 0.707106781 | 0.3814 | PASS |
| 8 | rear | -0.780000001 | 0.105942286 | 9.262999618 | 0.866025475 | 0.499999876 | 0.3816 | PASS |

## Tests and correction

| Command | Exit | Tests | Passed | Duration ms |
| --- | --- | --- | --- | --- |
| `node --test tests/world-config.test.js` | 0 | 18 | 18 | 117.824458 |
| `node --test tests/track-geometry.test.js` | 0 | 20 | 20 | 80.725084 |
| `node --test tests/lane-geometry.test.js` | 0 | 32 | 32 | 73.181041 |
| `node --test tests/marking-geometry.test.js` | 0 | 38 | 38 | 82.609167 |
| `node --test tests/starting-block-geometry.test.js` | 0 | 46 | 46 | 105.640333 |
| `node --test tests/dimensional-verification.test.js` | 0 | 66 | 66 | 404.971458 |
| `node --test tests/*.test.js` | 0 | 220 | 220 | 467.70625 |

Historical 154/154. DV63–66 correctly rejected wrong units, NaN, a displaced finish and an isolated corridor obstruction. Initial DV38, 41, 44, 47, 50, 53, 56 and 59 failed (58/66). The harness assumed shoe width 156 mm instead of the wider 158 mm pivot. Lane 1 measured 0.418000013 vs 0.419 m. Correct nominal half span is 113 + 79 = 192 mm. Thus 610 − 192 = 418 mm and adjacent clearance 1220 − 384 = 836 mm. Corrected harness only, same tolerance. Original output preserved. No application defect found.

## Browser, production and evidence

[24 checks, seven viewport results and five runs](checkpoints/CP02.06/REGISTER.md). Hardware Chrome passed with mean 59.9983 FPS. npm run build exited 0, Vite 8.4.6 transformed 14 modules in 126 ms vs 130 previously. HTML 1,667 bytes (gzip 0.77 kB), CSS 3,261 (1.17 kB), JS 558,192 (140.21 kB). Total 563,120 bytes, unchanged. WATCH-001 MONITORING above 500 kB. A separate wc glob included subdirectories and was repeated on files. Relative ./assets paths served successfully on localhost preview. All seven production views exercised. No deployment.

Local evidence only, 46 PNG and 14 JSON including the protected digest comparison. 196 previous files unchanged, 256 total private files. JSON inventory includes checks.json, console.json, environment.json, footplate-contacts.json, frames.json, initial-test.json, integrated-spatial-checks.json, lane-dimensions.json, marking-dimensions.json, race-distances.json, starting-block-dimensions.json, track-dimensions.json, world-geometry.json and integrity.json. Eligible files screened for personal data, credentials, local paths, student or school information, machine identifiers and external assets. No sensitive material identified. Public links are references. Raw diagnostics remain ignored.

## Repository and owner boundary

Verified SHMO root, main tracking origin/main at https://github.com/g-91440698-a11y/SHMO.git. HEAD, upstream and live main eb874173f14cb9a1fa2c4cd764f1f5322cb44d5d. Three commits, 17 tracked, 8 modified, eligible new files 17 → 20, zero staged. SHA-256 compared 222 protected files including 196 old captures, six registers and five prior suites. No source or dependency edits. Owner approval closes CP02.05, accepts the 17 prototype decisions and prior audit limitations. LOG-037–038 recorded. ISSUE-001–009 RESOLVED.

Auditor choices include projected bounds, centre cuts, sampled rays, glyph occupancy codes, numerical thresholds, emulated sizes and 10 s observations. No formal hardware or regulatory approval implied. Local V0.2 in development, GitHub V0.1 / Blueprint V1.19. Technical 17/74 (23.0%), approved 16/74 (21.6%). CP02 6/6 technical, 5/6 approved. Simulator V0.0, original tests 0/15 NOT RUN. Recommend owner review before formal closure. CP03 NOT STARTED.

## Subtask decisions

| ID | Subtask | Result |
| --- | --- | --- |
| DV-S01 | Repository preflight | PASS |
| DV-S02 | Master Blueprint V1.25 synchronization | PASS |
| DV-S03 | LOG-037 and LOG-038 synchronization | PASS |
| DV-S04 | Issue register and owner approvals | PASS |
| DV-S05 | Protected checksum inventory | PASS |
| DV-S06 | World Athletics verification gate | PASS |
| DV-S07 | Independent measurement methodology | PASS |
| DV-S08 | Coordinate-system verification | PASS |
| DV-S09 | Stadium integration | PASS |
| DV-S10 | Track dimensional verification | PASS |
| DV-S11 | Eight-lane verification | PASS |
| DV-S12 | Official markings verification | PASS |
| DV-S13 | Eight independent race-distance measurements | PASS |
| DV-S14 | Starting-block verification | PASS |
| DV-S15 | Foot-contact metadata verification | PASS |
| DV-S16 | Integrated spatial consistency | PASS |
| DV-S17 | Independent automated verification suite | PASS |
| DV-S18 | Historical automated regression | PASS |
| DV-S19 | Browser and lifecycle verification | PASS |
| DV-S20 | Performance and production validation | PASS |
| DV-S21 | Dimensional Verification Report V1.0 | PASS |
| DV-S22 | Evidence, privacy and final Git audit | PASS |

## Acceptance decisions

| Criterion | Evidence | Result |
| --- | --- | --- |
| 01. Correct repository root. | Repository and Blueprint | PASS |
| 02. Approved third commit preserved. | Repository and Blueprint | PASS |
| 03. Existing local development changes preserved. | Repository and Blueprint | PASS |
| 04. Master Blueprint V1.25 synchronized. | Repository and Blueprint | PASS |
| 05. LOG-037 and LOG-038 recorded. | Repository and Blueprint | PASS |
| 06. Current Project Owner authorization recorded. | Repository and Blueprint | PASS |
| 07. All seventeen TASK-013 decisions preserved. | Repository and Blueprint | PASS |
| 08. ISSUE-001 through ISSUE-009 recorded as RESOLVED. | Repository and Blueprint | PASS |
| 09. WATCH-001 remains MONITORING. | Repository and Blueprint | PASS |
| 10. All protected checksums unchanged. | Repository and Blueprint | PASS |
| 11. World Athletics verification gate completed. | WA matrix above | PASS |
| 12. Relevant amendment status documented. | WA matrix above | PASS |
| 13. Mandatory rules distinguished from project choices. | WA matrix above | PASS |
| 14. Regulatory tolerances distinguished from numerical tolerances. | WA matrix above | PASS |
| 15. No unsupported certification claim. | WA matrix above | PASS |
| 16. Metric coordinate system verified. | DV01–12, 22–36 | PASS |
| 17. Running direction verified. | DV01–12, 22–36 | PASS |
| 18. Ground reference verified. | DV01–12, 22–36 | PASS |
| 19. Stadium foundation verified. | DV01–12, 22–36 | PASS |
| 20. Corridor clearance verified. | DV01–12, 22–36 | PASS |
| 21. No unintended track obstructions. | DV01–12, 22–36 | PASS |
| 22. Actual minimum X verified. | DV01–12, 22–36 | PASS |
| 23. Actual maximum X verified. | DV01–12, 22–36 | PASS |
| 24. Actual minimum Z verified. | DV01–12, 22–36 | PASS |
| 25. Actual maximum Z verified. | DV01–12, 22–36 | PASS |
| 26. Actual surface Y verified. | DV01–12, 22–36 | PASS |
| 27. Actual total length verified. | DV01–12, 22–36 | PASS |
| 28. Actual nominal width verified. | DV01–12, 22–36 | PASS |
| 29. Actual surface area verified. | DV01–12, 22–36 | PASS |
| 30. Pre-start length verified. | DV01–12, 22–36 | PASS |
| 31. Run-out length verified. | DV01–12, 22–36 | PASS |
| 32. Track centre verified. | DV01–12, 22–36 | PASS |
| 33. Continuous track surface verified. | DV01–12, 22–36 | PASS |
| 34. Exactly eight lanes verified. | DV13–36 | PASS |
| 35. Individual nominal lane widths verified. | DV13–36 | PASS |
| 36. Applicable lane-width tolerance verified. | DV13–36 | PASS |
| 37. Individual lane centrelines verified. | DV13–36 | PASS |
| 38. Lane numbering and orientation verified. | DV13–36 | PASS |
| 39. Right-hand boundary inclusion verified. | DV13–36 | PASS |
| 40. No unintended lane gaps or interior overlaps. | DV13–36 | PASS |
| 41. Actual longitudinal marking widths verified. | DV13–36 | PASS |
| 42. Actual starting-line width verified. | DV13–36 | PASS |
| 43. Actual finish-line width verified. | DV13–36 | PASS |
| 44. Actual starting measurement edge verified. | DV13–36 | PASS |
| 45. Actual finish measurement edge verified. | DV13–36 | PASS |
| 46. Measurement-plane orientation verified. | DV13–36 | PASS |
| 47. Eight independent race distances verified. | DV13–36 | PASS |
| 48. Lane-number dimensions verified. | DV13–36 | PASS |
| 49. Lane-number placement verified. | DV13–36 | PASS |
| 50. Intersection-mark dimensions verified. | DV13–36 | PASS |
| 51. Approved marking geometry preserved. | DV13–36 | PASS |
| 52. Eight assemblies verified. | DV37–62 | PASS |
| 53. Eight central rails verified. | DV37–62 | PASS |
| 54. Sixteen footplates verified. | DV37–62 | PASS |
| 55. Approved rail dimensions verified. | DV37–62 | PASS |
| 56. Approved footplate dimensions verified. | DV37–62 | PASS |
| 57. Actual footplate inclinations verified. | DV37–62 | PASS |
| 58. Lane-centre placement verified. | DV37–62 | PASS |
| 59. Starting-line clearance verified. | DV37–62 | PASS |
| 60. Lane-boundary clearance verified. | DV37–62 | PASS |
| 61. Adjacent-assembly clearance verified. | DV37–62 | PASS |
| 62. Ground contact verified. | DV37–62 | PASS |
| 63. No unintended surface penetration. | DV37–62 | PASS |
| 64. Sixteen contact metadata records verified. | DV37–62 | PASS |
| 65. Actual contact-surface correspondence verified. | DV37–62 | PASS |
| 66. Normal-vector and orientation consistency verified. | DV37–62 | PASS |
| 67. Integrated spatial verification passed. | DV37–62 | PASS |
| 68. Historical regression 154/154 passed. | Test ledger | PASS |
| 69. At least 40 meaningful new verification tests passed. | Test ledger | PASS |
| 70. Negative-control verification passed. | Test ledger | PASS |
| 71. At least 194 combined automated tests passed. | Test ledger | PASS |
| 72. Actual hardware-accelerated browser verified. | Browser register and build | PASS |
| 73. All 24 browser checks passed. | Browser register and build | PASS |
| 74. Seven responsive viewports passed. | Browser register and build | PASS |
| 75. Reduced-motion and diagnostic lifecycle passed. | Browser register and build | PASS |
| 76. Actual WebGL fallback and recovery passed. | Browser register and build | PASS |
| 77. Zero unexpected browser or resource errors. | Browser register and build | PASS |
| 78. Three baseline performance runs passed. | Browser register and build | PASS |
| 79. Additional performance observations recorded. | Browser register and build | PASS |
| 80. Production build passed. | Browser register and build | PASS |
| 81. Production preview passed. | Browser register and build | PASS |
| 82. WATCH-001 warning retained. | Browser register and build | PASS |
| 83. Dimensional Verification Report V1.0 completed. | Inventory and integrity audit | PASS |
| 84. At least 24 genuine screenshots preserved. | Inventory and integrity audit | PASS |
| 85. At least 12 valid JSON evidence files preserved. | Inventory and integrity audit | PASS |
| 86. All 196 historical private evidence files preserved. | Inventory and integrity audit | PASS |
| 87. New raw evidence ignored by Git. | Inventory and integrity audit | PASS |
| 88. Sanitized verification register completed. | Inventory and integrity audit | PASS |
| 89. Privacy audit passed. | Inventory and integrity audit | PASS |
| 90. No unauthorized source or dependency changes. | Inventory and integrity audit | PASS |
| 91. Original 74-task baseline preserved. | Inventory and integrity audit | PASS |
| 92. Original simulator tests remain NOT RUN. | Progress and scope audit | PASS |
| 93. No athlete, race or signal implementation. | Progress and scope audit | PASS |
| 94. No staging, commit or push. | Progress and scope audit | PASS |
| 95. All 22 subtasks passed. | Progress and scope audit | PASS |
| 96. CP03 remains NOT STARTED. | Progress and scope audit | PASS |
