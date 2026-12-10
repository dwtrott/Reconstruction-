# REC-059 — Maxwell's colour-top equations: competing printed sectors and exact rounding witnesses

Date: 2026-12-10. Status: bounded pilot, not a discovery of trichromacy or a recovered laboratory notebook.

## Evidence and provenance

James Clerk Maxwell, *Experiments on Colour, as perceived by the Eye, with remarks on Colour-Blindness*, Transactions of the Royal Society of Edinburgh 21 part II, read 19 March 1855, pp. 275ff. [Facsimile](https://www.jimworthey.com/archive/Maxwell_1855_OCRtext.pdf), zero-based PDF pages 3,4,6,7 (printed 277,278,280,281), visually inspected. [Parallel scan/OCR](https://wucj.lab.westlake.edu.cn/Others/Maxwell_1855_OCRtext.pdf) appears to reproduce the same scan, not an independent witness. [Publisher record](https://www.cambridge.org/core/journals/earth-and-environmental-science-transactions-of-royal-society-of-edinburgh/article/abs/xviiiexperiments-on-colour-as-perceived-by-the-eye-with-remarks-on-colourblindness/5E589C9929D114B96CB9325E8FF0CAB3).

Numbers below are sector divisions out of 100, not measured RGB or modern spectral sensitivities. V=vermilion, U=ultramarine, EG=emerald green, PC=pale chrome, SW=snow white, Bk=ivory black, C=carmine.

| Source | Outer sectors | Inner sectors |
|---|---|---|
| p277 eq1, March 6 daylight | V37 U27 EG36 | SW28 Bk72 |
| p277 eq2 | PC34 U55 EG12 | SW37 Bk63 |
| p280 repeated eq2 | PC33 U55 EG12 | SW37 Bk63 |
| p277/p281 eq3, March 5 | PC39 U21 Bk40 | V59 EG41 |
| p281 calculated eq3 | PC39 U22 Bk39 | V58 EG42 |
| p278 carmine daylight | C44 U22 EG34 | SW17 Bk83 |
| p278 carmine Edinburgh gaslight | C47 U8 EG45 | SW25 Bk75 |

p280 also prints **.32 PC** in the prose assigning reduced intensity .65; p281 explicitly divides 65 by 33 to obtain 1.97. All three variants are visible in the original scan. The raw .34 equation sums to 101, .33 to 100, and .32 would sum to 99 if substituted. The 1890 *Scientific Papers*, vol I pp129,132–133, [digital extraction](https://upload.wikimedia.org/wikipedia/commons/1/19/The_Scientific_Papers_of_James_Clerk_Maxwell%2C_Cambridge_University_Press%2C_1890%2C_vol._1.pdf#page=189), retains .34 and .33 in the two equations but gives .33 in the prose instead of .32. Reprint facsimile retrieval failed: this last comparison is provisional, not a verified editorial correction. Original notebook unavailable. The 33 is favored by closure and Maxwell's own arithmetic, but the exact underlying observations are not uniquely recoverable.

## Exact linear reconstruction

Take black as the affine origin and V,U,EG as basis vectors of differences from black. This requires three independent reference differences and an affine mixture rule, fixed observation conditions and complete sector partitions; no assumption of literally zero black reflectance is needed. With equation 1 outer fractions (a,b,c) and white fraction w, and equation 2 outer (p,u,g), white z, all in divisions, the PC vector is (X,Y,Z)/p where X=za/w, Y=zb/w-u, Z=zc/w-g. The uniquely predicted equation 3 sector divisions (PC,U,Bk,V,EG) are

100/(X+Z) times (p,-Y,X+Z-p+Y,X,Z).

At the printed 33 center the exact prediction is (39.069767,22.875264,38.054968,57.885835,42.114165), with max absolute error 1.945032 divisions relative to the observed eq3. Maxwell's graphical result differs by at most one division; our exact calculation uses central printed inputs rather than assuming his rounded graphical calculation was exact. The raw 34 calculation yields (40.253700,22.875264,36.871036,57.885835,42.114165) but is not a physical partition of the calibration ring. Normalizing the 101-sector side proportionally is another explicit hypothetical repair; its prediction is (39.799165,22.199322,38.001513,57.804524,42.195476).

## Can the third observation adjudicate the .33 vs .34 reading?

No, within a conditional ordinary nearest-integer rounding model. The following two distinct exact rational witnesses satisfy all calibration ring sums and lie strictly inside the half-division rounding cells of their corresponding first and second equations. They predict all five reported coefficients of the independent third equation strictly within their rounding cells too.

| reading | a | b | c | w | p | u | g | z |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 33 |37.250|27.125|35.625|27.625|33.000|54.625|12.375|37.000|
| 34 |37.490|27.000|35.510|27.760|33.510|54.510|11.980|37.180|

Their predicted equation 3 sectors respectively are (38.718155,21.464739,39.817107,58.536456,41.463544) and (39.059762,21.386585,39.553653,58.527575,41.472425). Maximum deviations 0.464739 and 0.472425. The 34 witness has three true outer sectors summing to 100 although their separately rounded values sum to 101. Exact assertions use integer-scaled fractions in the companion JS. Separate witnesses do not imply the two printed readings describe the same latent measurement; the 32,33,34 occurrences taken together need at least one division symmetric tolerance even ignoring other constraints. A single deterministic nearest-integer rounding cannot produce all three from one value. No witness is a recovered historical measurement. The 34 witness is deliberately close to rounding boundaries; its existence is not a likelihood or evidence that 34 is equally probable.

The third equation is a real holdout in the sense that the central prediction uses equations 1 and 2 only; the rounding witnesses are constructed retrospectively using eq3 and are feasibility certificates, not predictive validation. Maxwell himself performed the graphical comparison on p281.

## Illumination change: an independent control

Carmine outer ring changes (3,-14,11) divisions from daylight to gaslight, total variation 14 divisions (half the L1 distance of the normalized sector vectors, expressed in percentage points). Inner white changes 8 divisions. Half-division rounding implies lower bounds of 13 and 7 respectively; the change in U alone gives the outer bound because both sector vectors sum to 100. These are lower bounds on changes in experimental settings, not on perceived color distance. They do not identify spectra or isolate illumination from all other conditions. Maxwell explicitly noted illuminant dependence; this is a quantitative restatement, not a novel physical discovery.

## Related work / objects / next steps

- [National Museums Scotland: Maxwell's explorations in colour](https://www.nms.ac.uk/discover-catalogue/edinburgh-physicist-james-clerk-maxwells-explorations-in-colour), surviving discs T.1984.61 and T.1999.363.2, illuminant and observer dependence discussed. No object-level match to the 1855 trial pigments established.
- [Cambridge Digital Library, colour wheel PH-CAVENDISH-P-02000](https://cudl.lib.cam.ac.uk/view/PH-CAVENDISH-P-02000).
- [Strutt 1871, Some Experiments on Colour](https://doi.org/10.1038/003234a0) documents related six-disc testing; [2010 historical review](https://doi.org/10.1002/col.20566) surveys disk mixture. Scholarly novelty of this exact rounding audit is unestablished.
- Maxwell's later 1856 six-colour experiments, published in his collected papers pp264–265 onward, are a natural independent replication dataset. The Royal Society holds his 1860 manuscript PT/60/4 [catalogue](https://catalogues.royalsociety.org/CalmView/Record.aspx?id=PT%2F60%2F4&src=CalmView.Catalog).
- Next: inspect independent 1890 page images and surviving notebooks if locatable, then use repeated six-colour records to test a common affine relation space without assuming the three-equation pilot proves trichromacy. Do not infer original pigment spectra or simulate historical colours using arbitrary screen RGB.
