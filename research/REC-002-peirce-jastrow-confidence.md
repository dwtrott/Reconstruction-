# REC-002 — Confidence, discrimination and selective accuracy in 1885

Date: 2026-12-05. Status: quantitative pilot, not a discovery claim. Branching out from REC-001A–D (Scott's botanical experiments).

## Primary source and provenance

C. S. Peirce and J. Jastrow, "On Small Differences of Sensation," Memoirs of the National Academy of Sciences 3 (1885), 73–83, read 17 October 1884. [Texas Tech Institute for Studies in Pragmaticism facsimile](https://www.depts.ttu.edu/pragmaticism/collections/works/csp_ms/P00303.pdf), PDF page 5 (printed pp.78–79), PDF page 6 (pp.80–81). [York University electronic edition](https://psychclassics.yorku.ca/Peirce/small-diffs.htm); [table image](https://psychclassics.yorku.ca/Peirce/small-diffs_files/image023.jpg). Inspected both facsimile and table image. US Government Printing Office copy [GovInfo](https://www.govinfo.gov/content/pkg/SERIALSET-02269_00_00/pdf/SERIALSET-02269_00_00.pdf#page=99); attempted screenshot failed, so the TTU image is the visual witness. The following is a numerical transcription of only the second-group table (Jastrow as observer), not a reconstruction of individual trials. Confidence is ordinal 0–3, not a stated probability.

| Pressure ratio | 0 right/wrong | 1 right/wrong | 2 right/wrong | 3 right/wrong |
| --- | --- | --- | --- | --- |
| 1.015 | 110/66 | 51/17 | 3/2 | 1/0 |
| 1.030 | 106/35 | 72/11 | 23/1 | 2/0 |
| 1.060 | 86/8 | 75/1 | 54/2 | 24/0 |

Each row sums to 250 trials. Total wrong by ratio: 85,47,11; dividing by five gives exactly 17,9.4,2.2, the observed group-2 mean errors per 50 on p.81. This cross-check supports the transcription. Other groups not included; their table/summary counts need their own reconciliation. Do not silently correct apparent OCR discrepancies.

## Reanalysis

Run `node research/rec002_confidence.js`. The calculation function was executed in JavaScript before commit; all assertions passed; exact committed file not separately run via Node. For threshold t, retain marks >=t, compute retained fraction and correct fraction of retained. Type-2 AUC = probability of higher confidence on a randomly selected correct response than an incorrect response, awarding half credit for ties. This is a retrospective descriptive ranking statistic, not calibration to a numerical probability or a prospective classifier validation.

| Ratio | Overall correct | Correct at mark 0 | Mark >=1 coverage | Mark >=1 accuracy | Type-2 AUC |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1.015 | 66.0% | 62.5% (110/176) | 29.6% | 74.32% | .55376 |
| 1.030 | 81.2% | 75.18% (106/141) | 43.6% | 88.99% | .62200 |
| 1.060 | 95.6% | 91.49% (86/94) | 62.4% | 98.08% | .67916 |

Pooled, t=0,1,2,3 yield (coverage, accuracy) respectively (100%,80.93%), (45.2%,89.97%), (14.93%,95.54%), (3.6%,100%). The last is just 27 successes, not evidence of perfect future performance. Within the weakest ratio raising t from 1 to 2 actually reduces observed accuracy (74.32% to 66.67%, only six retained); at 1.060 a smaller reversal also occurs. Selection curves need not be monotone in finite samples.

Pooling all trials yields AUC .64530. Restricting comparisons to the same pressure ratio and weighting by correct–incorrect pair counts yields .59120 (cross-ratio pairs .66869). The .05410 difference is a descriptive contrast between estimands, not a causal decomposition. AUC depends on stimulus mix and how strata are weighted. Matching by stimulus guards against interpreting across-difficulty discrimination as purely within-difficulty metacognitive ability. Within each stratum AUC is still above .5 descriptively. No claim of significance: only one observer in these tables, repeated, constrained blocks; trial-level independence and generalization are not justified.

## Identification counterexample

The original authors already noted that discrimination can exceed chance at mark 0; this is not new. Their mark 0 means no noticed preference on the scale, not proof of absent awareness. A one-channel witness: for a positive stimulus let signed evidence E have probabilities .05,.15,.35,.45 at -2,-1,+1,+2 respectively; reflect the distribution for the negative stimulus. Answer sign(E); assign zero confidence whenever |E|=1 and higher confidence otherwise. Then zero-confidence accuracy is .35/(.35+.15)=.70 for either stimulus, using only a single evidence variable. No distinct unconscious discrimination channel is required. This is an illustrative logical counterexample, not a fitted account of the experiment. It does not disprove unconscious perception; it demonstrates non-identification by these observations alone.

## Related work / scope

- Cristalli & Jackson (2023), "From Postal Scale to Psychological Apparatus," Nuncius 38, 553–582. https://doi.org/10.1163/18253911-bja10066. Reconstructed apparatus and performed reenactment; do not claim first reconstruction.
- Shanks (2017), "Regressive research: The pitfalls of post hoc data selection in the study of unconscious mental processes," Psychonomic Bulletin & Review 24, 752–775. https://doi.org/10.3758/s13423-016-1170-y. Explicitly discusses Peirce/Jastrow and critiques selection-based inferences about unconscious processes.
- Mamassian (2020), "Confidence Forced-Choice and Other Metaperceptual Tasks," https://doi.org/10.1177/0301006620928010. Discusses the historical four-level ratings and type-2 ROC.

Novelty of these particular re-tabulations not established. The modern statistics are established methods, applied here as a historical control. No independent editorial or transcription review. The connection to contemporary model evaluation is methodological only: an abstention threshold changes the denominator, and pooled confidence discrimination need not equal within-difficulty discrimination. It is not evidence that AI and people have the same mechanisms.

## Next steps

Transcribe the daily totals on pp.80–82 and reconcile them with confidence tables and footnote totals (preserve competing readings). Compare group-specific confidence at common stimulus levels without conflating training, apparatus changes and stimulus context. Fit a prespecified single-evidence model and evaluate held-out groups only if sufficient compatible counts can be established; report lack of fit rather than inventing trials. Search for surviving notebooks and prior quantitative analyses before escalating novelty claims.
