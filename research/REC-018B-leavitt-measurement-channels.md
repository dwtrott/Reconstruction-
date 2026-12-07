# REC-018B — Which measurement channel limits Leavitt's historical prediction?

Date: 2026-12-07. Status: bounded retrospective pilot, not a new astrophysical calibration.

## Question and provenance

REC-018 established a historical publication split of 16 stars in the earlier table and nine newly marked in 1912. We keep that split fixed and exchange the period and photometry channels separately using measurements of the same stars. This tests a narrower question than the published modern reconstruction: whether updating periods materially improves predictions for the nine newly published stars, and whether lower training scatter after replacing photometry transfers to this cohort.

- Leavitt, *1777 Variables in the Magellanic Clouds*, Annals HCO 60, Table VI, printed p.106, bibcode 1908AnHar..60...87L: https://adsabs.harvard.edu/pdf/1908AnHar..60...87L . Cohort membership reused from REC-018, not independently retranscribed this run.
- Leavitt and Pickering, 1912, HCO Circular 173, Table I, printed p.2: https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/downloads/lessons/1929/leavitt_paper.pdf#page=2 . Page image rechecked against REC-018's period and extrema tuples; nine italicized identifiers remain distinct from the narrative count of eight.
- Breuval, Huang and Riess, 2025, PASP 137 044001, DOI 10.1088/1538-3873/adc5a1, author manuscript v2 dated April 21 2025, Table 1 and sections II, IV, Appendix A: https://arxiv.org/html/2502.17438v2 . Modern HV ID, OGLE period (days) and optical Wesenheit magnitude transcribed from the CC BY 4.0 HTML table. The two longest-period stars use V magnitudes from Henden et al. rather than OGLE, as the table footnote states. Modern periods printed to 0.001 d; original periods retain their original precision. No direct OGLE catalogue or raw notebook retrieval. The paper already investigates period agreement, biases and modern scatter; novelty is not claimed.

## Method

Join by HV identifier, never by rank or similar period. Check 25 unique identifiers in both tables and 16/9 cohort counts. Let p = historical period, q = OGLE period, y = midpoint of historical magnitude extrema, w = modern Wesenheit magnitude. Fit intercept and slope by ordinary least squares on the earlier cohort for each combination (log10(p), y), (log10(q), y), (log10(p), w), (log10(q), w). Evaluate RMSE on the unchanged nine added stars; also report the constant predictor trained on the same earlier cohort. No fitting or calibration against the nine test responses. This is a retrospective fixed-cohort comparison, not a historically possible use of modern data.

Three training sets: all 16; exclude HV 821 and 824 (mixed-source modern photometry); exclude all three with historical P > 20 d (13 stars). The last is a sensitivity test, not a selected optimal model: one test star at 16.75 d lies beyond its training maximum of 13.47 d. None of the tests removes any of the nine added stars.

## Results

| Training set | Channels | Slope (mag/dex) | Train RMSE | Test RMSE |
|---|---|---:|---:|---:|
| 16 | p,y | -2.0970 | 0.22821 | 0.22151 |
| 16 | q,y | -2.1014 | 0.22634 | 0.22368 |
| 16 | p,w | -3.4294 | 0.11623 | 0.22634 |
| 16 | q,w | -3.4354 | 0.11696 | 0.22393 |
| 14 | p,y | -1.8145 | 0.19717 | 0.19663 |
| 14 | q,y | -1.8250 | 0.19732 | 0.19889 |
| 14 | p,w | -3.2883 | 0.09515 | 0.18979 |
| 14 | q,w | -3.3065 | 0.09976 | 0.19019 |
| 13 | p,y | -1.6944 | 0.19481 | 0.20838 |
| 13 | q,y | -1.7072 | 0.19558 | 0.20950 |
| 13 | p,w | -3.1734 | 0.07852 | 0.16674 |
| 13 | q,w | -3.1969 | 0.08676 | 0.16727 |

All 300 pairwise period orderings agree between historical and modern tables; there are no period ties. 23/25 relative period differences are below 1% in absolute value. Largest relative discrepancies (100*(q/p-1)): HV 1446 +6.243%, HV 1646 -1.450%, HV 821 +0.943%, HV 1413 -0.898%. The original paper discusses HV 1446 and the possibility that HV 821's period has physically evolved, so differences must not all be labeled measurement error.

With historical photometry held fixed, modern periods shift the full training slope by only -0.00436 mag/dex and increase nine-star error by 0.00217 mag. Across three training sets and two photometry choices, replacing periods changes test RMSE by less than 0.0025 mag in absolute value. This is a descriptive small-sample sensitivity result, not evidence that historical periods are universally preferable.

For the full cohort, updating both channels roughly halves the training residual RMS (0.22821 to 0.11696) but does not halve the nine-star test RMS (0.22151 vs 0.22393). The two responses differ in dynamic range, wavelength, averaging convention, and reddening treatment; raw residual magnitudes are not a physically equivalent error measure. Relative to a constant trained on the earlier cohort, test RMSE ratios are 0.416 for historical/historical (baseline 0.53275) and 0.234 for modern/modern (baseline 0.95764). Thus the modern relation provides greater predictive improvement relative to its own baseline, despite similar absolute residual RMS. No uncertainty or significance claim is attached.

## Interpretation and limitations

The historical period channel robustly preserves ordering, and updating it alone has negligible effect on this particular prediction task. The larger channel change in fitted slope is associated with the different photometric response, but that difference includes real wavelength dependence as well as observational and methodological changes. It is not a causal decomposition of instrumental error. Updating photometry is not simply a universal correction to the original magnitudes. The published 2025 work already studies these differences and finds reasons for the original shallow slope; our cohort transfer experiment neither contradicts nor reproduces its geometry-corrected estimates.

The samples are small, selected, not random, and have unequal period ranges. The period estimates are not independent repetitions of a physically immutable quantity. No corrections for SMC geometry, crowding, selection, or correlated measurement uncertainties are made; no distance or Hubble constant inferred. No raw light curves or handwritten notebook pages examined. The prior 17/8 vs 16/9 prose discrepancy remains unresolved. Direct notebook chronology is still the best next target if suitable images can be obtained; otherwise close the line rather than redoing the published 2025 notebook analysis.

## Reproduction

Run `node research/rec018b_leavitt_channels.js`. The same JavaScript audit function was executed on the transcribed data before committing, including checks on identifier counts and exact REC-018 slope reproduction; its committed text was read back unchanged. Standalone Node invocation was not performed. The source table and the previous REC-018 tuples are embedded so results do not depend on online services.
