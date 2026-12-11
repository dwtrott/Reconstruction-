# REC-084 — Rayleigh's organ-pipe coupling measurements (1879)

Date: 2026-12-11. Status: facsimile-verified pilot; conditional mathematical model audit, not a new discovery of synchronization.

## Provenance and scope

J. W. Strutt (Lord Rayleigh), "Acoustical Observations. II.", Philosophical Magazine, series 5, volume 7 (March 1879), pp. 149–162, section on mutual influence of organ pipes, pp. 156–159. [Digitized original](https://soundandscience.net/wp-content/uploads/2026/11/367_Rayleigh1879_ObservationsII_text.pdf#page=10). Printed pp. 157–159 visually inspected, all 23 numeric readings on p. 158 match the searchable text. Alternate Zenodo and Wikimedia scan retrieval failed; no independent physical witness verified.

Rayleigh counted beats over 20 s against a higher harmonium reference. Pipes were kept in position; to silence one he used cotton wool or a stopper, the latter changing its resonant frequency. This is therefore a comparison of experimental configurations, not guaranteed measurements of uncoupled intrinsic frequencies. The report describes higher combined pitch and motivates it by the reduced effective end correction of the opposed-phase mode. This is his established finding, not ours. The individual phases, absolute reference frequency, observation sequence, air pressures, and exact uncertainty are not supplied in these tables.

## Data (beats/s, p. 158)

| Row | Date in paper | Geometry | A alone | B alone | Both |
|---|---|---|---|---|---|
| I | Sept 23 | Blown ends close | 4.5, 4.5 | 5.0, 4.8 | 3.2, 3.1 |
| II | Sept 23 | Unblown ends close | 4.8 | 5.1 | 3.8 |
| III | Sept 25 | Parallel, about 14 inches apart | 5.15, 5.20 | 5.30, 5.45 | 5.00, 5.15 |
| IV | Sept 26 | Unblown ends close | 5.80, 5.85 | 7.15, 7.50, 7.45 | 5.35, 5.50, 5.45 |

All readings are integer multiples of 0.05 Hz, consistent with 20-second count resolution, but the implied integer tallies are not independent recovered observations. Use arithmetic means per condition, not pooled across pipes. Row V (p. 159) is a qualitative bottle control: at sufficient separation the beats had about four-second period. It is not a fifth row of this numerical design.

## Exact conditional model audit

Write a,b,c for the three mean beat rates. If the harmonium frequency H is common within a row and above all observed frequencies, the corresponding pitch coordinates are H-a,H-b,H-c. Define g=min(a,b)-c and s=(a+b)/2-c. A positive g places combined pitch above both solo pitches; s quantifies elevation above their arithmetic mean.

| Row | a | b | c | g | s | min independent mean adjustment to convex hull | min adjustment to exact average |
|---|---:|---:|---:|---:|---:|---:|---:|
| I | 4.5 | 4.9 | 3.15 | 1.35 | 1.55 | .675 | .775 |
| II | 4.8 | 5.1 | 3.8 | 1 | 1.15 | .5 | .575 |
| III | 5.175 | 5.375 | 5.075 | .1 | .2 | .05 | .1 |
| IV | 5.825 | 7.366666... | 5.433333... | 47/120 | 93/80 | 47/240 | 93/160 |

For arbitrary independent changes bounded by epsilon to the three means, g can shrink by at most 2 epsilon. Equality is attained by reducing both solo beat rates by g/2 and increasing the joint beat rate by g/2. Thus the exact L-infinity distance to an arbitrary convex blend is g/2. Likewise the exact distance to the arithmetic-mean constraint is s/2, with the same witness using s/2. These are deterministic compatibility radii, not estimated instrument uncertainty. Across all four rows the uniform radii are .675 and .775 Hz respectively; for every row to remain strictly incompatible requires epsilon below .05 and .1 Hz respectively. A common additive reference offset cancels; differential reference drift does not.

At the level of individual printed values, compare each joint reading to every solo reading within its own row. Of 33 comparisons, 32 joint beat rates are strictly smaller and one is equal (III). The min(solo)-max(joint) gaps are 1.30, 1.00, 0 and .30 Hz. Strict all-replicate separation survives perturbations smaller than half these gaps in rows I, II and IV. This does not count comparisons as independent trials. The weakest mean gap (.1 Hz) survives an illustrative half-count resolution error (.025 Hz) on every mean, but actual accuracy is unknown.

A standard symmetric phase-only model with an odd interaction G has phase velocities fA+G(delta) and fB-G(delta), in cycles/s. Summing shows that any common locked frequency equals (fA+fB)/2. Under the assumptions above and treating solo pitch as the natural-frequency proxy, all four rows contradict this model. The result also excludes any convex combination of the two proxies, not all coupled-oscillator models. Phase lag, changed resonant boundary conditions, amplitude dependence, pressure shifts or reference drift could evade the test; the surviving data do not distinguish them. For example adding a common frequency shift s to both phase equations permits an exact locked average with appropriate antisymmetric coupling. This is a countermodel, not a recovered mechanism. Rayleigh's own end-correction account already anticipated an out-of-range collective frequency.

## Validation and archive

The executable audit [rec084_rayleigh_pipes.js](rec084_rayleigh_pipes.js) stores integer beat rates times 20, computes means on an exact integer lattice, asserts all four gaps and explicit sharpness witnesses, and checks all 33 comparisons. Executed before upload in a JavaScript runtime; independent Python Fraction arithmetic confirmed all mean values and repair radii. Standalone Node not run separately.

Related modern work: Abel, Bergweiler and Gerhard-Multhaupt (2006), [doi:10.1121/1.2170441](https://doi.org/10.1121/1.2170441), and Fischer, Bader and Abel (2016), [doi:10.1121/1.4964135](https://doi.org/10.1121/1.4964135), document and model organ-pipe synchronization. The latter uses nonlinear aeroacoustic coupling. Scholarly novelty of this particular deterministic reanalysis is unestablished.

Archival lead: USAF Academy McDermott Library, MS 63, Series One, Books 5 (1870–1878) and 6 (1878–1889), both explicitly include organ-pipe notes; microfilm in Box One. [Finding aid p. 4](https://usafa.insigniails.com/Library/DigitalMedia/Finding%20Aid_MS%2063-Rayleigh%2C%20Robert%20and%20JohnDigital9737727c5706456f99e2fe5ea18ad808ab3981525e19423e9d8ece75914b6a66.pdf#page=4), visually inspected. [AIP microfilm catalogue](https://history.aip.org/catalog/icos/1224.html). Neither notebook itself inspected. Prioritize dated September entries and Rayleigh's Dec. 2, 1878 Musical Association paper cited on p. 159. Verify reference drift, exact pipe configurations, phase observations and the difference between silenced-neighbor and physically isolated measurements before fitting any dynamical model. No further inference about geometry is warranted from four nonrandomized series.

Decision: selected independently after reviewing main README and open issue/PR lists. REC-036 concerns Rayleigh's argon work, not this data; no organ-pipe coupling audit in the index. Chose means and L-infinity sensitivity as explicit mathematical conventions.
