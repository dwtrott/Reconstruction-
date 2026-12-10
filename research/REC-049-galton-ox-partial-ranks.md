# REC-049 — Galton's ox: recovery from the surviving partial rank list

Date: 2026-12-09. Status: bounded pilot, verified printed arithmetic and partial-rank analysis. No claim of a new historical discovery or a general law of crowd forecasting.

## Provenance and scope

- Francis Galton, "Vox Populi", Nature 75 (7 March 1907), pp. 450–451, https://doi.org/10.1038/075450a0 ; scanned page 450 at https://gwern.net/doc/statistics/prediction/1907-galton.pdf . Visually inspected table and adjacent prose. The competition had 787 retained entries, after 13 cards were excluded.
- Galton, "The Ballot-Box", Nature 75 (28 March 1907), pp. 509–510, https://doi.org/10.1038/075509f0 . Publisher text confirms reported mean 1197 lb and Hooker's approximate 1196 lb.
- Kenneth F. Wallis, "Revisiting Francis Galton's Forecasting Competition", Statistical Science 29 (2014), 420–424, https://doi.org/10.1214/14-STS468 ; https://warwick.ac.uk/fac/soc/economics/staff/kfwallis/publications/galton_statistsci_14.pdf . Visually inspected pp. 421–422, in particular Fig. 1, a photographic extract of Galton's worksheet. Wallis already established the corrected outcome 1197 lb and median 1208 lb (rank 394), rather than printed 1198 and 1207. Wallis reports correct quartiles 1162 (rank 197), 1236 (rank 591). These corrections are prior scholarship, not our discoveries. The original organiser's letter and whole worksheet were not personally examined.
- UCL Special Collections, GALTON/2/10/7/6, Judging the Weight of Livestock, 1906–1907, 29 folios, https://archives.ucl.ac.uk/CalmView/Record.aspx?id=GALTON%2F2%2F10%2F7%2F6&src=CalmView.Catalog . Catalogue record inspected, not the entire archival item.

## Printed table audit

All 19 rows were read from the 1907 page image; the vectors of estimates, deviations, normal deviations and excess magnitudes are preserved in the accompanying script. Eighteen of the 19 observed deviations equal estimate minus the printed median 1207. At the 90th percentile the estimate is 1267 and deviation +52, but 1267-1207=60. All 19 excess entries equal the absolute observed deviation minus absolute normal deviation, including the 90th row: 52-70=-18. Hence either 1259 was intended (one cell changes), or +60 and -10 were intended (two cells change); other original errors are possible. The data do not identify which value is authentic. The discrepancy is visible in print, not introduced by OCR. Prior recognition of this specific discrepancy has not been established; the 2014 paper discusses other errors.

The prose following the table also switches the directions of the 45 and 29 lb quartile deviations: 1162 is below 1207 and 1236 above. This is independently apparent on the same page. These are source-level contradictions, not verified repairs.

Recomputing Hooker's midpoint approximation with the printed 5th, 15th, ..., 95th percentile estimates gives 1196.2 lb; it rounds to his reported 1196. The 90th row discrepancy cannot affect this particular estimator. The original sample mean is reported to whole pounds, so exact equality with the true weight at higher precision is not established here.

## Partial worksheet reconstruction

Fig. 1 of Wallis reproduces a worksheet segment with 90 ranked entries, ranks 266–355. Reading consecutive weights 1180–1199 lb, the frequencies are:

5, 9, 7, 6, 3, 3, 8, 5, 3, 8, 8, 4, 5, 9, 2, 2, 0, 1, 0, 2.

The consecutive rank ranges provide an internal check on the transcription. In particular x306=1186, x307=1187, x352=1195, x353=1197, x354=x355=1199. By monotonic ordering there are exactly 352 retained estimates below the corrected outcome, one equal, and 434 above (55.146%). Even if all 13 excluded cards could be assigned valid numerical guesses below the true value, the 434 known overestimates still exceed half of the 800-card cohort (54.25%). This is a conditional hypothetical count, not a claim that the excluded cards represent valid estimates.

The median's absolute error is 11 lb. An individual is strictly closer to truth than the median precisely when its estimate is strictly between 1186 and 1208. All 49 ranks 307–355 satisfy this. Rank 306 and earlier cannot, and rank 394 and later cannot (median 1208). The remaining 38 ranks 356–393 are unresolved in the partial worksheet. Therefore the number of individual estimates strictly outperforming the median is between 49 and 87, or 6.226–11.055% of the retained sample.

These bounds are sharp **relative only to the partial rank segment, the corrected quartile/median anchors, positivity, integer pounds, and even an imposed exact mean of 1197**. To verify sharpness construct two sorted synthetic arrays filling ranks 356–393 with 1208 or 1199 respectively, fill other unknown ranks with adjacent anchor values, and adjust the outer 196 entries to match the total 787*1197. The script constructs both arrays and verifies every retained constraint, including the exact mean and endpoints. Their support and quantiles outside the anchors are not intended to match the remaining printed percentiles; the witnesses are deliberately relaxed countermodels and not reconstructions of the actual distribution. The inequalities themselves hold for any further constraints compatible with the recovered ranks; the sharpness claim does not extend to them.

No inference about independence, forecasting quality on future tasks, or expertise follows. This is a single competition and the occupations of entrants were not recorded in a form Galton could analyse (his March reply). Historical context: Galton also promoted discredited eugenics; this narrow audit does not endorse that project or his political extrapolations.

## Reproduction and next step

Run `node research/rec049_galton_ox.js`. The exact audit function was executed before commit with all assertions passing. Standalone Node execution and full archive transcription remain pending. The next priority is to obtain GALTON/2/10/7/6 and transcribe the whole ranked list, especially ranks 356–393 and the 90th percentile neighborhood, reconcile Galton's quantile interpolation convention, and establish the exact rather than rounded mean. If a full transcription already exists, compare rather than duplicate it. No new claim of scholarly novelty.

