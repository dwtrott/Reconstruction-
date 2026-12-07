# REC-018 — Leavitt's period–luminosity relation before and after the 1912 expansion

Date: 2026-12-07. Status: completed bounded retrospective pilot; established scientific result, no claim of novelty.

## Primary evidence and provenance

- Henrietta S. Leavitt, *1777 Variables in the Magellanic Clouds*, Annals of Harvard College Observatory 60 (1908), pp. 87–108, especially Table VI on printed p. 106 and the following discussion p. 107. ADS facsimile: https://adsabs.harvard.edu/pdf/1908AnHar..60...87L (PDF pages 20–21, one-based).
- HCO Circular 173 (1912), *Periods of 25 Variable Stars in the Small Magellanic Cloud*, pp. 1–2, Table I. NASA/ADS facsimile: https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/downloads/lessons/1929/leavitt_paper.pdf . The statement is attributed to Leavitt in the circular.
- All 25 IDs, periods and extrema in Table I were visually transcribed from its page image. All 16 shared rows' ID, period, and extrema match the 1908 printed Table VI numerically. The nine italic IDs in 1912 are 1413, 1460, 1422, 1492, 1355, 1610, 1365, 1351, 822. The first page defines italics as previously unpublished periods.
- The 1912 prose says seventeen prior and eight additional stars; the actual 1908 table and its following prose count sixteen, and the 1912 italic markers identify nine. This is a verified internal count mismatch relative to the cited table, not proof that no seventeenth period appeared elsewhere. No attempt to silently correct the original. Harvard's plate-stack history likewise describes sixteen: https://platestacks.cfa.harvard.edu/henrietta-swan-leavitt/variable-stars .

## Question and method

Could a modern analyst using only the previously published data predict the additional stars' provisional magnitudes? Split by actual publication membership, not by random sampling. Train ordinary unweighted least squares on the 16 1908 rows. Test without refitting on the nine additional 1912 rows. Compare magnitude = a+b log10(P/days), a+b P, and intercept only. Analyze maximum and minimum separately, plus their arithmetic midpoint (not a phase-averaged or intensity-averaged magnitude). Use root mean squared error (RMSE), in magnitudes. The choice of models is retrospective; the exercise is not a claim of a prospectively registered 1908 prediction. No modern measurements used for fitting.

## Results

| Target | 1908 log slope | 1908 fit RMSE | 1912 new-only test RMSE, log | Test RMSE, linear P | Test RMSE, constant |
| --- | ---: | ---: | ---: | ---: | ---: |
| Maximum light | -2.06229 | .27384 | .22544 | .48028 | .57112 |
| Minimum light | -2.13176 | .27807 | .28399 | .52622 | .52278 |
| Midpoint | -2.09703 | .22821 | .22151 | .48693 | .53275 |

Midpoint fit on the old data: m = 16.216125 - 2.097027 log10(P/days). Test RMSE is about 54.5% lower than linear period and 58.4% lower than the constant. All nine additions are within the old period range (new 2.17352–16.75 d; old 1.25336–127 d). Thus the pilot tests interpolation, not extrapolation.

The midpoint slope of the nine additional stars fitted separately is -1.657329; the combined 25-row slope is -2.033192. Restricting the original set to periods below 20 d (dropping three old long-period stars) yields -1.694410. This is a descriptive leverage/range sensitivity, not evidence of a physical slope break. The 1912 graphical slope described in prose corresponds approximately to -1/.48 = -2.0833 mag per decade.

## Deterministic rounding sensitivity

Conditional on fixed printed periods, let each printed extreme magnitude differ independently from its unrounded value by at most 0.05 mag. The midpoint then differs by at most 0.05. For a model with an intercept, training prediction at x* has linear weights w_i = 1/n + (x* - mean(x))(x_i - mean(x))/Sxx (or 1/n for the constant). Hence each test residual changes by at most d_j = .05(1+sum_i |w_i|). By the reverse triangle inequality, the absolute change in test RMSE is at most sqrt(mean(d_j^2)). This is a conservative bound, not a tight joint envelope or confidence interval.

| Midpoint model | RMSE | Conservative rounding envelope |
| --- | ---: | ---: |
| log period | .22151 | [.11939,.32364] |
| linear period | .48693 | [.38532,.58854] |
| constant | .53275 | [.43275,.63275] |

The log model wins against both alternatives for every perturbation in this rounding-only box (upper bound below both lower bounds). This is a mathematical result conditional on the assumptions; it is not a bound on photographic measurement error, extinction, crowding, period errors, or distance dispersion.

## Prior work and limitations

Breuval, Huang & Riess (2025), *The Legacy of Henrietta Leavitt: A Re-analysis of the First Cepheid Period-Luminosity Relation*, PASP 137, 044001, https://arxiv.org/html/2502.17438v2 , sections II–IV, already matches the 25 stars to modern catalogs, reconstructs notebook light curves, and reports short-period brightward bias and reduced scatter using modern methods. It explicitly describes 16 stars in 1908. We do not claim to recover previously unknown stars or rediscover the law. A prior descriptive full-table fit is also available at https://sebastianspicker.github.io/posts/leavitt-period-luminosity-distance/ . Novelty of the specific cohort/rounding exercise is unestablished.

Leavitt's 1908 p.107 discussion explicitly notes initial selection favoring brighter variables with more available observations and some later randomly selected faint variables; the nine additions cannot be assumed random or independent of the first sample (shared plates, observers, calibration). A model choice made with hindsight and the small restricted sample limit inference. Only printed extrema and periods were audited, not epochs or residuals, notebooks or original glass plates. No independent transcription reviewer. The rounding assumption concerns displayed precision only. This is not an absolute distance calibration or a modern physical inference.

## Reproduction and next steps

Run `python research/rec018_leavitt.py` (standard library). Includes the data, explicit ID set, fit, holdout errors, bounds and assertions. Local standalone execution passed; committed blob 65dabbf3a24ff0f3f35d9b83c0f96c868409f376 matches the executed file. The next bounded question is whether additional stars' photographic observations were already made before 1908, and whether notebook chronology can explain the printed 17/8 versus 16/9 count discrepancy. Harvard's PhAEDRA notebooks and the 2025 paper appendix are leads; avoid duplicating the modern light-curve reconstruction. Close if chronology is not distinguishable from available records.
