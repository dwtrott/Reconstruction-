# REC-009 — What the forgetting curve actually measures

Date: 2026-12-06. Status: completed numerical pilot; source ambiguity identified and independently reproduced, not a new discovery. Chosen after closing the Munich audit. This investigation examines historical psychological measurement and a modern replication, not the recovery of an unpublished manuscript.

## Provenance

- Hermann Ebbinghaus, *Über das Gedächtnis* (1885), English translation by H. A. Ruger and C. E. Bussenius (1913), chapter VII §§27–30, especially the summary on printed p.76. [York University transcription](https://psychclassics.yorku.ca/Ebbinghaus/memory7.htm); [page-level Wikisource transcription](https://en.wikisource.org/wiki/Page:Memory_(1913).djvu/84). Original German manuscript and detailed historical tables not inspected; PDF retrieval failed. The seven historical summary values agree with the later replication's Table 3.
- J. M. J. Murre and J. Dros, *Replication and Analysis of Ebbinghaus' Forgetting Curve*, PLOS ONE 10 (2015), e0120644, [DOI](https://doi.org/10.1371/journal.pone.0120644), CC BY. Tables 1–3, published PDF pp.8–10, all three page images inspected; data transcribed from [PMC HTML](https://pmc.ncbi.nlm.nih.gov/articles/PMC4492928/) and checked against the PDF. Table 2 contains 69 learning/relearning time pairs (one fewer observation at nine hours). Each pair has an accompanying published savings score. The article's archived raw data link [OSF](https://osf.io/6kfrp/) could not be opened in this run.
- Prior independent secondary discussion: [Forgetting Curve: It Measured Relearning, Not Recall](https://feedbackandforgetting.com/learning-memory/forgetting-curve/) explicitly notes the Table 1/3 match and six-day zero; found during follow-up search. It rules out a claim that these inconsistencies are newly discovered here. Our row-level audit and comparison of estimators are independently reproducible, but novelty is not established.

## Historical measurement

Ebbinghaus's 1879–80 experiments used himself as the subject. The 1885 text reports savings in work to regain a learning criterion, not the fraction of syllables spontaneously recalled. In §28 he subtracts estimated recitation overhead from the denominator and applies time-of-day adjustments where necessary. The formula for eight series is Q = 100D/(L-85), where D is the difference in learning and adjusted relearning times. This is not identical to the unadjusted ratio of times. The historical comparison is therefore descriptive; differing procedures, languages and subjects are confounded.

## Arithmetic audit

For each list with original learning time L and relearning time R, compute q=(L-R)/L. Every one of the 69 reported list-level Q entries agrees with ordinary three-decimal rounding. For an interval there are at least two plausible summaries:

- Equal-list mean, A = sum(q)/n.
- Pooled time savings, B = 1 - sum(R)/sum(L) = sum(L*q)/sum(L).

The latter weights lists by original learning time. In general B-A = Cov(L,q)/mean(L), with covariance defined using denominator n. It need not vanish.

The following values are percent savings (rounded here to three decimals):

| Delay | Historical Ebbinghaus | Equal-list A | Pooled time B | 2015 Table 2 printed summary | Table 3 Dros | From Table 1 repetition means |
|---|---:|---:|---:|---:|---:|---:|
| 20 min | 58.2 | 42.137 | 42.092 | 42.1 | 47.2 | 47.156 |
| 1 h | 44.2 | 33.287 | 33.523 | 33.5 | 37.3 | 37.272 |
| 9 h | 35.8 | 27.317 | 27.131 | 27.1 | 27.6 | 27.647 |
| 1 d | 33.7 | 31.243 | 31.470 | 31.5 | 31.7 | 31.678 |
| 2 d | 27.8 | 23.697 | 23.925 | 23.9 | 23.0 | 23.011 |
| 6 d | 25.4 | 18.135 | 18.455 | 0 | 16.8 | 16.789 |
| 31 d | 21.1 | 8.695 | 8.999 | 9.0 | 4.1 | 4.110 |

Historical short intervals are nominal labels, not exactly matched effective delays. The 2015 paper explains the historical timing discrepancies in Methods.

Six of seven Table 2 interval summaries agree with pooled time savings at the table's usual three-decimal precision. The six-day aggregate is printed as 0 in both the PDF and HTML, but the underlying ten pairs yield 0.184546. All ten six-day individual ratios are positive. A zero is compatible with rounding to an integer, but inconsistent with the three-decimal convention of the neighboring savings entries. Do not silently amend the source.

The Results text describes Table 3 as time-based. Yet every Dros entry in Table 3 is reproduced to three decimals by 1 minus the ratio of the printed average repetition counts in Table 1; none matches either of our time aggregations to three decimals. This is strong numerical evidence for a repetition-based summary (or an equivalent calculation), not proof of the original analysis pipeline. Fig. 2's Dros 31-day plotted point is consistent with the Table 3 value. Source code and raw data remain unexamined.

## Consequences for historical comparison

The 9-hour to 24-hour increase survives both measurement choices: +4.34 percentage points for pooled time, +3.93 points for equal-list mean, and +4.1 points for the published Table 3 values. This is a descriptive local increase in one participant, not a causal estimate of sleep or a universal shape constraint. The authors already discuss this phenomenon and model-fitting evidence.

The 31-day discrepancy with the historical 21.1% changes materially: 17.0 percentage points using Table 3 (4.1%) versus about 12.1 points using pooled time (9.0%). The short-delay discrepancy at 20 minutes also changes from 11.0 points using Table 3 to 16.1 points using pooled time. Changing the observable changes the interpretation of the relative shape, not just its scale. The paper separately discusses a learning-time drift correction; we have not reproduced that correction and do not combine it with our results.

A common nonnegative fixed overhead h, subtracted from both time measures, yields pooled savings (sum(L)-sum(R))/(sum(L)-nh), which must increase for positive savings and admissible h. The Table 3 series lies above pooled time at early intervals and below it at later intervals. Thus a common positive overhead alone cannot explain the full contrast. This does not exclude other preprocessing.

## Reproduction and next steps

Run `node research/rec009_savings.js` (standard JavaScript only). The 69 list-level and seven repetition comparisons were executed in JavaScript during this investigation, including both time summaries; standalone Node invocation not executed. Preserve the original printed values alongside recomputed values. Independent transcription review and raw OSF data access are outstanding. No population-level inference, clinical conclusion, or new experimental data. The targeted next step is to recover the original Ebbinghaus §28 detailed tables or archival replication files and compare their explicitly defined denominators; if blocked, close this pilot rather than repeat the published arithmetic.
