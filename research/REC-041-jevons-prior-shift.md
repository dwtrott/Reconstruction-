# REC-041 — Jevons's 1871 numerical discrimination: arithmetic and prior-shift audit

Date: 2026-12-09. Status: bounded pilot, secondary table corroborated, original summaries provisionally extracted. No new cognitive mechanism asserted.

## Provenance and motivation

- W. Stanley Jevons, "The Power of Numerical Discrimination," Nature 3, 281–282, 9 Feb 1871, https://doi.org/10.1038/003281a0. The author threw black beans into a white-lined box, guessed rapidly and then counted. He excluded some consciously bad trials and quantities above 15; the retained series contains 1,027 trials. The original article discusses potential bias toward frequently encountered quantities.
- Original issue scan, Lower Silesian Digital Library, https://dbc.wroc.pl/Content/2928/PDF/2946.pdf#page=1 (printed pp. 281–282; OCR retrieved through the indexed result at #page=20). OCR gave the absolute and signed error summaries and procedure. Both this scan and https://upload.wikimedia.org/wikipedia/commons/4/40/Nature_-_Volume_3.pdf resisted page-image retrieval in this run. The specific page anchor is not verified; use printed page numbers.
- Michael Friendly et al., HistData v1.1.1 Jevons documentation, https://friendly.github.io/HistData/reference/Jevons.html, examples showing the 13-by-13 actual/estimated frequency matrix and signed-error matrix. Crosschecked against Hans J. Gross, 2011, Table 1, https://pmc.ncbi.nlm.nih.gov/articles/PMC3204139/ (doi:10.4161/cib.4.5.16677). The two secondary channels agree on all 169 numeric cells (blank means zero; Gross's final "2t" read as 2, supported by the column total). They need not be genealogically independent. All 13 printed totals in Gross match the table, and grand total matches original prose. The full primary table remains unverified.
- Modern context: https://pmc.ncbi.nlm.nih.gov/articles/PMC3228256/ discusses small/large-number cognition; Samuel J. Cheyette's dissertation, https://escholarship.org/uc/item/5bq863vw (PDF indexed at https://escholarship.org/content/qt5bq863vw/qt5bq863vw.pdf#page=13), already discusses central tendency and the stimulus distribution. Prior dependence and MAP decoding are established ideas; no priority claim. Jevons himself identified the potential bias.

## Arithmetic audit

The executable companion stores the observed confusion matrix C[y,x], 50 nonzero cells, support x,y=3,...,15. Column totals: 23,65,107,147,156,135,122,107,69,45,26,14,11. Correct count is 678. For true x calculate conditional absolute error sum_y |y-x| C[y,x]/N_x, and signed error sum_y (y-x) C[y,x]/N_x. Three candidate rounding inconsistencies under nearest hundredth:

| x | summary | OCR reading | exact matrix calculation | rounded |
|---|---|---:|---:|---:|
| 7 | absolute | .27 | 43/156 | .28 |
| 7 | signed | +.05 | 7/156 | +.04 |
| 10 | absolute | .65 | 69/107 | .64 |

All other 23 comparisons are within half a last digit. For 10, .6448598 is only .0001402 below the boundary; for signed 7, .0448718 is only .0001282 below the boundary. Double rounding, historical rounding conventions, original print errors or secondary transcription could explain discrepancies; do not amend primary record without facsimile. Accuracy is not monotonically decreasing in the observed matrix: 8->9, 11->12, 13->14 reverse; finite samples, not population reversals.

## Prior-shift reconstruction

Treat the empirical channel K(y|x)=C[y,x]/N_x as fixed. Compare the historical stimulus prior N_x/1027 to a hypothetical uniform prior over 3..15. This is reweighting, not a new experiment with a uniform stimulus distribution. The optimal deterministic post-decoder d(y) for exact-count accuracy maximizes pi_x K(y|x) independently for each y, so its optimum is sum_y max_x pi_x K(y|x). Randomization cannot improve that optimum by linearity. Tie preference is identity, then smallest count.

| Decoder | Historical prior | Uniform prior |
|---|---:|---:|
| Identity | 66.01753% | 58.51625% |
| Historical-prior optimum | 66.21227% | 60.51425% |
| Uniform-prior optimum | 64.55696% | 60.52826% |

Historical-prior optimum changes 14 to 15; response 15 is tied between actual 14 and 15, and identity is retained. Uniform-prior optimum changes 11 to 12, 12 to 13, 14 to 15.

No decoder, even randomized, can attain both optima: for response 11, the empirical-prior unique maximum is true 11 (26 versus 17 for true 12); uniform prior instead gives true 12 (17/45 versus 26/69). Similarly for response 12, the maxima are true 12 (19 versus 11 for true 13) and true 13 (11/26 versus 19/45). These are strict but tiny margins under the uniform prior; one count could alter the choices. The incompatibility is exact conditional on the observed channel, not evidence of a robust population-level difference. The historical-to-uniform raw accuracy drop is 7.50 percentage points purely due to weighting. The uniform-optimal decoder yields 2.01 points improvement over identity on the reweighted table but loses 1.46 points on the original relative to identity. The historical-optimal decoder is nearly as good on the uniform table. All calibration results reuse the same data and must not be interpreted as out-of-sample improvements.

## Validation, limitations, next steps

Run python research/rec041_jevons.py (Python 3, no packages). Fractions verify exact arithmetic and the incompatible maximizing sets. A local equivalent Python calculation ran successfully; the committed script is to be independently read back. No trial order, reaction times, spatial configurations or excluded trials have been recovered. The retained observations are from one self-experimenter; the stimulus-generating procedure may itself have provided cues. Changing the distribution could change the channel; the fixed-channel assumption is a hypothetical exercise, not a claim of psychological invariance. Novelty is unestablished. Primary facsimile and the 1871 response letters (Nature 3, 367, 405) are the next targets; see https://doi.org/10.1038/003367b0 for one response. Recovering trial-order data, if it survives, would permit testing adaptation rather than merely reweighting. Pause extensions absent better primary evidence.

Independent direction selected after reviewing README and empty open-issue/PR results: historical cognitive measurement and evaluation-distribution sensitivity, complementary to REC-002 but not duplicative.
