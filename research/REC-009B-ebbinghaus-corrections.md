# REC-009B — Reconstructing the original forgetting curve, trial by trial

Date: 2026-12-06. Status: numerical transcription audit completed; facsimile verification outstanding. Follow-up to REC-009. No claim of a new psychological phenomenon.

## Source chain

- Hermann Ebbinghaus, *Über das Gedächtnis* (Leipzig: Duncker & Humblot, 1885), §28, printed pp.93–103, particularly pp.94–102 for the 163 tests and p.103 for the seven aggregates. [German transcription](https://projekt-gutenberg.org/authors/hermann-ebbinghaus/books/ueber-das-gedaechtnis/chapter/8/).
- [Library of Congress copy](https://www.loc.gov/item/e11000616/), digitized as IA berdasgedcht00ebbi; [Wikimedia PDF](https://commons.wikimedia.org/wiki/File:%C3%9Cber_das_Ged%C3%A4chtnis._Untersuchungen_zur_experimentellen_Psychologie_(IA_berdasgedcht00ebbi).pdf). The PDF's indexed OCR was retrieved for zero-based pages 107–116 (printed pp.94–103). Attempts to display every page image failed. OCR is corroboration, not facsimile verification.
- Ruger and Bussenius English translation (1913), [Wikisource chapter VII](https://en.wikisource.org/wiki/Memory:_A_Contribution_to_Experimental_Psychology/Chapter_7), §28. All table groups compared with German transcription; conflicts below. Digital text lineages may not be independent.
- Murre and Dros (2015), [DOI](https://doi.org/10.1371/journal.pone.0120644), already discusses Ebbinghaus's timing adjustments and potential 24-hour discontinuity; see also Ebbinghaus §29. Targeted search for a prior audit of the one-hour mean did not establish priority. [HistData](https://friendly.github.io/HistData/reference/Ebbinghaus.html) contains aggregate repetitions from Murre's working spreadsheet, a useful independent data lead, not inspected here.

## Method

Transcribe all 163 published tests, not individual syllables or participants. Each test covers several series. Preserve the German transcription's L (first learning time), WL (relearning time), WLk (where corrected), delta and Q. Working values use English WL=893 instead of German transcription 898 for 31-day C row 3, supported by source PDF OCR and arithmetic. All other raw L and WL are retained, including the questionable 1-day B row 6.

Compute equal-test mean of three measures:
- raw = 100(L-WL)/L;
- overhead adjusted = 100(L-WL)/(L-h);
- fully adjusted = 100(L-WLk)/(L-h), using printed corrected time where present.

The overhead h is 85 seconds for eight series, inferred proportional 63.75 seconds for six-series time B groups from day 1 onward. The source explains the different number of series; its exact six-series rounding convention is not independently established. These calculations are a sensitivity analysis, not an alternative validated psychological estimator. All measures refer to one subject.

| Delay | Tests | Raw | Overhead only | Both corrections | Mean of transcribed Q | Published summary |
|---|---:|---:|---:|---:|---:|---:|
| 19 min | 12 | 53.616 | 58.208 | 58.208 | 58.217 | 58.2 |
| 63 min | 16 | 38.273 | 41.470 | 44.799 | 44.781 | 44.2 |
| 525 min | 12 | 24.016 | 25.953 | 35.824 | 35.842 | 35.8 |
| 1 day | 26 | 31.075 | 33.589 | 33.589 | 33.685 | 33.7 |
| 2 days | 26 | 25.781 | 27.734 | 27.734 | 27.762 | 27.8 |
| 6 days | 26 | 23.851 | 25.695 | 25.695 | 25.373 | 25.4 |
| 31 days | 45 | 19.533 | 21.067 | 21.067 | 21.064 | 21.1 |

Percent units. The 28 corrected-time rows use factors 0.95 (63 min) and 0.88 (525 min). Twenty-six agree within 0.5 s of direct multiplication of printed WL; the other two differ by 0.55 and 0.52 s. All 28 are compatible with allowing both printed times to be rounded to integer seconds.

## Finding 1: local shape depends on the correction

Raw savings rise by 7.060 percentage points between 525 minutes and one day. Overhead adjustment alone increases the rise to 7.636 points. With the published time-of-day correction, the difference instead becomes -2.235 points. The 525-minute adjustment raises its mean by 9.871 points. This is a computational consequence of the calibration, not evidence of improved retention or of a flawed correction.

For fixed h and fractional reduction c applied to 525-minute relearning times, the group mean is exactly affine:

Q(c) = Q(0) + c * mean(100 WL/(L-h)).

Holding the one-day working rows fixed, the crossover occurs at c = 0.0927990 (9.28%). Below it the one-day point is higher; above it the one-day point is lower. The historical 12% exceeds the threshold. The exact calibration ratio from the source's stated reference learning times is (1173-1027)/1173 ≈ 12.45%, also above the threshold. This establishes sensitivity, not a statistical interval on the true correction. Time-of-day, sleep, delay, and experimental design are confounded. Ebbinghaus himself discusses the small 525-minute to one-day decline in §29, including possible sleep effects and experimental error. The 2015 replication and prior work already discuss non-smoothness. REC-009's modern raw-time rise remains a separate descriptive result.

## Finding 2: the one-hour aggregate is not reproduced

The 16 transcribed Q values at 63 min average 44.78125%, whereas the reported mean is 44.2% both in the group table and the final summary. The independently computed mean using printed corrected times is 44.79935%. If each Q is rounded to one decimal, the mean is in [44.73125,44.83125] (conservative closed bounds); the published aggregate is in [44.15,44.25]. Disjoint by at least 0.48125 points, conditional on the transcribed digits and an equal-test arithmetic mean. German and English texts and indexed original PDF OCR agree on these values. This remains a candidate historical numerical inconsistency until the page image and the 1880 antecedent can be checked. Do not silently replace the historically reported 44.2.

## Finding 3: distinguish transcription corruption from historical arithmetic

Four German-transcription delta fields differ from L minus WL or WLk. Three are contradicted by both English and original PDF OCR (German transcription vs corroborated alternate):

| Group / row (1-based) | Field | German transcription | English and PDF OCR |
|---|---|---:|---:|
| 2d C 6 | delta | 884 | 384 |
| 31d C 3 | WL | 898 | 893 |
| 31d C 5 | delta | 863 | 363 |

The 1d B 6 row reads L=863, WL=761, delta=122, Q=14.9 in all three text sources, while 863-761=102. Substituting WL=741 is an arithmetic hypothesis only, supported by the printed delta and Q, not a recovered reading. The working computation retains WL=761. Other cross-version differences: 1d A 4 Q 39.9 (German/PDF OCR) vs English 39.4; 6d C 3 WL 939 (German/PDF OCR) vs English 393. The latter's delta 354 supports WL=939, while printed Q=21.0 conflicts with the recomputed 29.30%. The program emits nine nominal Q flags exceeding 0.051 percentage points; some small flags may arise from rounding of observed times or overhead conventions. The flags are diagnostic, not confirmed errors. No ambiguous source field is silently repaired in the preserved data array.

## Reproducibility and next steps

Run `node research/rec009b_ebbinghaus.js`. The exact audit logic was executed in JavaScript: count checks, shape-reversal assertion and joint-rounding check passed. Standalone Node invocation not tested. An initial overly strict rounding assertion failed for the two rows above, then was replaced by the joint-rounding compatibility test. No fabricated row or source text. Further verification requires actual page images and Ebbinghaus's 1880 manuscript, which the 2015 authors say contains earlier versions of these measurements. This is a promising bounded archival comparison; if inaccessible, close the pilot. Independent transcription and scholarly novelty review remain outstanding.
