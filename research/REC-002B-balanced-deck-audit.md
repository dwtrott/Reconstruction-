# REC-002B — Balanced randomization, feedback and unexpectedly stable errors (1885)

Date: 2026-12-05. Follow-up to REC-002. Status: descriptive archival audit and exact counterfactual benchmark; no novelty or misconduct claim.

## Provenance

Peirce & Jastrow, "On Small Differences of Sensation," Memoirs of the National Academy of Sciences 3 (1885), 73–83. [Texas Tech facsimile](https://www.depts.ttu.edu/pragmaticism/collections/works/csp_ms/P00303.pdf), zero-index pages 4–6, printed pp.78–83; inspected all three page images. York University's [electronic edition](https://psychclassics.yorku.ca/Peirce/small-diffs.htm), independently checked its [daily table](https://psychclassics.yorku.ca/Peirce/small-diffs_files/image017.jpg), [signed errors table](https://psychclassics.yorku.ca/Peirce/small-diffs_files/image005.jpg), and [confidence table](https://psychclassics.yorku.ca/Peirce/small-diffs_files/image024.jpg). These are witnesses to the printed publication, not independent experimental records. [Government Printing Office copy](https://www.govinfo.gov/content/pkg/SERIALSET-02269_00_00-002-0069-0000/pdf/SERIALSET-02269_00_00-002-0069-0000.pdf#page=99) textual table also checked; not used to resolve ambiguous correct counts. Dates are 1884. Focus on Jastrow, groups 3 and 4, not Peirce's daily series.

## Observations

Page 82 footnote gives counts for each direction of error, six sittings of 50 per stimulus ratio, March 30–April 7. All 18 paired sums independently agree with the p81 daily table. Counts in rec002_deck_audit.js preserve the two error directions as nonnegative magnitudes; they are not signed arithmetic errors. 900 trials represented as aggregated counts, not reconstructed trial sequences.

| Pressure ratio | Daily total errors | Accuracy | Sample variance of minus | Sample variance of plus | Covariance | Sample variance of total | IID binomial plug-in variance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.020 | 11,10,11,9,12,7 | 80% | 4.30 | 8.30 | -4.70 | 3.20 | 8.00 |
| 1.010 | 16,15,17,18,15,15 | 68% | 3.10 | 6.70 | -4.10 | 1.60 | 10.88 |
| 1.005 | 21,21,21,20,21,17 | 59.67% | 5.77 | 6.80 | -5.00 | 2.57 | 12.03 |

For A,B the two error counts, Var(A+B)=Var(A)+Var(B)+2Cov(A,B). Observed correlations are -0.787,-0.900,-0.798. Variance ratios versus an illustrative independent Bernoulli reference are .400,.147,.213. These are descriptive, not p-values; only six repeated sittings per stimulus, fixed stimulus balance, possible fatigue, practice, serial dependence and response biases. The authors themselves noted unexpectedly low total-error variability in footnote 7 and suggested that the observer retained counts of the stimulus types. Our contribution quantifies the cancellation, not its discovery or cause.

## Reconciliation across tables

| Ratio | p81 group 3+4 daily error sum | p79 confidence-table errors | Difference |
| --- | --- | --- | --- |
| 1.020 | 137 | 137 | 0 |
| 1.010 | 202 | 222 | +20 |
| 1.005 | 200 | 204 | +4 |

p79 1.010 prints 192 and 30 wrong, while daily sums 106+96=202. At 1.005 the daily sums are 79+121=200; confidence table gives 203+1=204. p82 group means for 1.005 (20.7 and 20.8) also disagree with daily means 19.75 and 20.1667. No corrections imposed. The 1.020 confidence error sum matches, but this alone does not verify the entire row; printed correct counts not relied upon. The p78 footnote gives a further apparent inconsistency (594 mark-1 observations in one sentence, 504 in the next for the same large-difference group; 594 is consistent with the stated total 1975). Do not fit a joint confidence model until these discrepancies are reconciled. Original notes and any errata unlocated.

## Exact design-aware counterfactual

The protocol uses a 25-card pack containing 12 of one color and 13 of the other, with complementary counts across the two blocks of a stimulus at a sitting. Assuming uniform shuffling, a guesser with no sensory signal but exact knowledge of the initial composition and of every previous revealed label can maximize expected correct guesses by choosing the majority remaining color. Feedback after the guess does not depend on which guess was made; hence the greedy choice maximizes immediate reward without changing the future distribution. For a,b remaining cards:

V(a,b)=max(a,b)/(a+b)+a/(a+b)*V(a-1,b)+b/(a+b)*V(a,b-1), V(0,0)=0, omit zero-weight terms.

V(12,13)=15.2262015653, accuracy 60.9048063%. This is an expected optimum under specified information, not a deterministic upper bound on realized accuracy. No-information guesses averaged over the two complementary blocks give 50% if the guesser does not know which color is majority and has no feedback. If initial counts are known but no feedback is given, choosing the majority each block yields 52% in expectation.

Weakest stimulus group 4 actually gave 179/300=59.6667% correct, below the complete-feedback expectation. Therefore above-50% performance alone cannot distinguish a sensory signal from a hypothetical fully informed sequence tracker. **This is not evidence that Jastrow had such information**: the report describes shielding, not disclosure of labels after each guess. The observer may have had partial/no feedback; exact conditions and trial order are not recovered. The counterfactual also does not reproduce the observed signed-error correlations, and stronger-stimulus accuracies exceed the benchmark. Fixed balance does not by itself cause above-chance accuracy without access to relevant composition or feedback. A useful next experiment would compare independent draws, balanced draws with known counts and no feedback, and balanced draws with feedback, and record chronological labels/guesses/confidence.

## Prior work and validation

The optimal complete-feedback strategy is established, e.g. Diaconis & Graham (1981), "The Analysis of Sequential Experiments with Feedback to Subjects," Annals of Statistics 9, 3–23, https://mathweb.ucsd.edu/~ronspubs/81_16_feedback.pdf ; Knopfmacher & Prodinger (2000), "A Simple Card Guessing Game Revisited," https://doi.org/10.37236/1612. Cristalli & Jackson (2023), https://doi.org/10.1163/18253911-bja10066, reconstructed the apparatus and experimental method. Our design-specific comparison is an application of known mathematics; novelty unestablished.

Run node research/rec002_deck_audit.js. Calculation function executed before commit, all assertions passed (18 totals checked via three vector assertions, variance decomposition, conflict differences and DP sanity tests). Exact committed wrapper not separately run under Node. Independent transcription review absent.

## Next steps

Locate notebooks/errata, verify the conflicting printed cells against another scan, and if chronological trial data survive, apply design-aware sequential skill scoring (Diaconis & Graham). Otherwise treat this as a closed pilot rather than infer feedback strength from aggregated data. Consider a new archival domain for REC-003.
