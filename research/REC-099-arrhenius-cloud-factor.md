# REC-099 — Arrhenius's 1896 cloud correction and hemispheric aggregation

Date: 2026-12-12. Status: primary-print audit and conditional arithmetic reconstruction; no claim of modern climate inference or scholarly priority.

## Question and provenance

Svante Arrhenius, "On the Influence of Carbonic Acid in the Air upon the Temperature of the Ground," Philosophical Magazine 41 (1896), 237–276, [DOI](https://doi.org/10.1080/14786449608620846). Original printed pages 265–267 (baseline zonal model), 275–276 (addendum). [Public-domain scan hosted at UMass Lowell](https://cpb-us-w2.wpmucdn.com/sites.uml.edu/dist/d/73/files/2018/09/Arrhenius1896-v2tk1i.pdf), PDF pages 16, 17, 21, 22 (one-based), visually inspected. Page 264 also examined. [Exeter textual extraction, p. 275](https://empslocal.ex.ac.uk/people/staff/gv219/classics.d/Arrhenius96.pdf#page=40) independently repeats the anomalous southern row; [Wikisource p. 275](https://en.wikisource.org/w/index.php?title=Page:On_the_Influence_of_Carbonic_Acid_in_the_Air_upon_the_Temperature_of_the_Ground.pdf/40&oldid=14625236) and [p. 266](https://en.wikisource.org/w/index.php?title=Page:On_the_Influence_of_Carbonic_Acid_in_the_Air_upon_the_Temperature_of_the_Ground.pdf/31&oldid=14625221) are secondary transcription witnesses, not independent measurements.

Historical background: Elisabeth Crawford, "Arrhenius' 1896 Model of the Greenhouse Effect in Context" (1997), [copy](https://courses.seas.harvard.edu/climate/eli/Courses/EPS281r/Sources/Greenhouse-effect/Arrhenius/3-optional-Crawford-1997.pdf); [AIP history of radiation calculations](https://history.aip.org/climate/Radmath.htm). Earlier work and modern climate science are not replaced by this audit. The original paper explicitly cautions that K >= 2 is extrapolated; the addendum reports spatially varying cloud cover for K=.67 and 1.5 only.

## Method

The printed latitude numbers bound bands, not point samples. Transcribed land percentage and three reduction-factor columns for all 13 bands, 70–60 N to 50–60 S (52 numeric cells); selected twelve annual K=1.5 values from Table VII; also the K=.67 mean and four corrected land/ocean temperature values for 20–30 S. Use a nominal linear land/ocean mixture m=p*a+(1-p)*b, where p is the fraction of the band occupied by land. All nominal factor products are computed in integer millionths in the companion JavaScript. Trailing zeros normalized to three decimal places for the nominal comparison; the anomalous row has three printed decimal places in all factors.

| Band | Land % | Land factor | Ocean factor | Printed mean | Recomputed mean |
| --- | ---: | ---: | ---: | ---: | ---: |
| 60–70 N | 72.1 | .899 | .775 | .864 | .864404 |
| 50–60 N | 55.8 | .924 | .763 | .853 | .852838 |
| 40–50 N | 52.9 | 1.057 | .813 | .942 | .942076 |
| 30–40 N | 42.9 | 1.177 | .939 | 1.041 | 1.041102 |
| 20–30 N | 38.8 | 1.296 | 1.009 | 1.120 | 1.120356 |
| 10–20 N | 24.2 | 1.308 | 1.017 | 1.087 | 1.087422 |
| 0–10 N | 23.3 | 1.031 | .903 | .933 | .932824 |
| 0–10 S | 24.2 | .97 | .867 | .892 | .891926 |
| 10–20 S | 22.5 | 1.056 | .932 | .96 | .959900 |
| 20–30 S | 23.3 | 1.279 | .979 | .972 | 1.048900 |
| 30–40 S | 12.5 | 1.152 | .958 | .982 | .982250 |
| 40–50 S | 2.5 | .86 | .837 | .838 | .837575 |
| 50–60 S | .9 | .749 | .719 | .719 | .719270 |

12/13 nominal means match within .0005. The exceptional printed .972 is below both constituents, so no convex weighting of the stated factors gives it. Allow independent closed rounding intervals of half the final printed unit for each input: p in [.2325,.2335], land [1.2785,1.2795], ocean [.9785,.9795]. Monotonicity gives the exact feasible mean range [1.04825,1.04955]; it is disjoint from [.9715,.9725] by .07575. Rounded nominal repair 1.049 is a candidate, not an authenticated historical correction.

Independent within-document cross-check: the original uncorrected annual values -3.2 and 3.27 for this band, multiplied by 1.279 and .979, yield -4.0928, -3.1328, 4.18233, 3.20133. All four round to the published addendum values -4.1,-3.1,4.2,3.2. This supports the constituent factors rather than the printed mean, but is not independent physical evidence. For K=1.5 the implied combined band change using the printed mean is 3.17844 degrees C; reconstructed mean gives 3.429903 degrees C (difference .251463).

## Propagation into the published result

Weight each ten-degree band by spherical area, sin(upper latitude)-sin(lower latitude); normalize over the reported coverage 0–70 N and 0–60 S separately. No missing temperature is imputed; the final southern band supplies a factor but not an annual temperature. The printed factor aggregation reproduces both of Arrhenius's p. 276 means to three decimals. Replacing only .972 by 1.049 changes the southern mean; recomputing all 13 factors yields nearly the same result.

| Scenario | N mean | S mean | S reduction relative to N |
| --- | ---: | ---: | ---: |
| Printed factors | .995701753 | .906994932 | 8.90898% |
| Only anomalous mean repaired | .995701753 | .921041228 | 7.49828% |
| All nominal factors recomputed | .995844595 | .921000608 | 7.51563% |

The paper's rounded 9% contrast is consistent with propagation of the printed anomaly, rather than merely a modern transcription defect. This is evidence for a historical numerical dependency, not proof of the author's exact working sequence. The qualitative southern reduction persists. These factors are historical model multipliers over different geographic coverage, not modern estimates of warming, attribution, or climate sensitivity.

## Transmission control

Wikisource's p. 275 row for 40–50 S instead repeats the following row's land fraction and three factors (.9, .749, .719, .719). The facsimile and Exeter extraction both support 2.5, .86, .837, .838. Retain the digital divergence; do not silently overwrite third-party text. Neither this nor the 20–30 S printed inconsistency establishes a new scientific discovery.

## Reproduction and limits

Run `node research/rec099_arrhenius.js`. The function was executed in a JavaScript runtime before upload and assertions passed; standalone Node execution was not separately done. No complete radiation-transfer recalculation, source chart inspection, or notebook/errata audit. The README index showed no Arrhenius entry; open PR/issue searches returned empty. The research subdirectory has no separate README at the requested path (404). The project root index was inspected; no exhaustive full-text search of all files. Candidate next source: the full original Swedish Academy memoir mentioned on p. 263, and Teisserenc de Bort's cloud charts, to locate the original arithmetic and determine whether an erratum exists. Novelty unestablished.
