# REC-042 — Cattell's colour naming and the limits of transferring reaction-time calibrations

Date: 2026-12-09. Status: bounded historical pilot; not a novel cognitive theory.

## Source and provenance

James McKeen Cattell, “The Time Taken Up by Cerebral Operations,” Mind os-XI(44), 524–538, published 1 October 1886, DOI https://doi.org/10.1093/mind/os-XI.44.524. Publisher metadata: https://academic.oup.com/mind/article-abstract/os-XI/44/524/2878394 . The York transcription labels part 4 as 1887; prefer the publisher's issue date. Primary table reproduction inspected directly: https://psychclassics.yorku.ca/Cattell/Time/table38.JPG (Table XXXVIII, p. 532; ten colours; two observers, two registration arrangements, R and corrected R' columns). Context: https://psychclassics.yorku.ca/Cattell/Time/part4.htm . Table XL image: https://psychclassics.yorku.ca/Cattell/Time/table40.JPG . Independent machine-text channel: https://pure.mpg.de/pubman/item/item_2309363_5/component/file_2309498/CATTELL_1886_%2BTime_taken_Part4.pdf#page=9 . Full PDF screenshot retrieval failed; the York table image was accessible, but its resolution is modest. No original notebooks inspected.

The experiment records speech onset when naming coloured stimuli. The earlier sessions (9–30 January) use a second observer, whose sound reaction time was subtracted by Cattell as described for the method; later sessions (5–25 February) use the sound-key. Therefore registration mechanism and practice/session time are confounded. The original author explicitly discussed practice, especially for less frequently named colours. Each colour is summarized from 13 determinations; R' is the author's corrected statistic, not an independent replication. This is a transcription of 80 reported timing cells, not 80 individual trials; variation columns are outside scope.

The 80 cells are preserved in rec042_cattell.js in the table's order. Visual readings that differ from the PDF text include B sound-key pink R=503 (text 603), C sound-key black R=515 (text 615), B sound-key brown R'=515 (text 615), C sound-key red R'=559 (text 659), and yellow R'=575 (text 675). They are candidate OCR errors, corroborated by column means, not claims of errors by Cattell. Computed means in column order: 591.7, 584.4, 733.3, 726.3, 494.0, 489.6, 601.0, 590.5. These are all within one millisecond of the displayed A entries (592, 584, 733, 726, 494, 489, 601, 591); averaging rounded cell estimates need not exactly reproduce the underlying average. The table XL image also reads 150/150 ms for simple light reaction, whereas PDF machine text reads 160/160; this is a separate candidate OCR discrepancy. The third part of Cattell's paper states the approximate 150 ms baseline: https://psychclassics.yorku.ca/Cattell/Time/part3.htm .

## Familiarity contrast recovered

Use the author's grouping: common = blue, green, red, black, yellow; other = pink, violet, gray, brown, orange. Define gap as other minus common unweighted mean, in ms. Positive values in all eight columns:

| Registration and observer | R | R' |
|---|---:|---:|
| Second observer, B | 61.8 | 72.4 |
| Second observer, C | 193.4 | 173.4 |
| Sound-key, B | 59.2 | 44.8 |
| Sound-key, C | 107.6 | 106.6 |

Equal-weight average of the two raw contrasts is 60.5 (B), 150.5 (C), within half a millisecond of the prose values 61 and 150. Corrected equivalents are 58.6 and 140.0. The raw pooling is a plausible reconstruction of the prose, not a verified account of how Cattell calculated it. C's gap falls by 85.8 ms raw and 66.8 ms corrected between the earlier and later sessions; B's falls by 2.6 and 27.6 ms respectively. These are descriptive associations, not causal estimates of practice or word frequency.

## Exact conditional calibration obstruction

Let a_i and b_i be earlier and later colour-specific timing summaries. Suppose a common additive shift k (separately for each observer and statistic) transfers the later vector to the earlier one. Then the residual is d_i-k with d_i=a_i-b_i. The sharp maximum absolute residual minimized over k is half the range of d, since the extreme residuals differ by the range, and their midpoint attains this bound for every d_i.

| Observer/statistic | min shift | max shift | optimal offset | minimax residual | strict rank reversals of 45 pairs |
|---|---:|---:|---:|---:|---:|
| B R | 11 | 168 | 89.5 | 78.5 | 9 |
| C R | 62 | 353 | 207.5 | 145.5 | 4 |
| B R' | -13 | 160 | 73.5 | 86.5 | 16 |
| C R' | 48 | 387 | 217.5 | 169.5 | 6 |

Units ms. In corrected B the red difference is -13 and gray +160; in corrected C violet +48 and brown +387. No universal additive offset can absorb these shifts. Even with independent rounding to nearest millisecond of each printed cell, every d_i can shift by at most 1, so the sharp nominal residual lower bound drops by at most 1 ms (85.5 and 168.5 for corrected B and C). Strict reversals exclude ties, and the rank counts are on the printed data, not asserted robust to rounding. A monotone transformation cannot reproduce a strict rank reversal exactly. These are algebraic properties of historical summaries, not evidence that the instrument itself was biased by these amounts. Time, practice, procedure, and observer-dependent speech registration are all alternative explanations.

## Verification and limitations

The integer sums, gaps, minimax bounds, and reversal counts were independently checked in Python; the JS data sums also checked during commit. No trial-level distribution, variance inference or population extrapolation is made. Cattell's broader historical speculative claims are not endorsed. Novelty of this exact audit has not been established; reaction-time subtraction and practice effects have extensive literature. This is distinct from REC-041's prior-shift model and REC-002's confidence work.

Next: compare Table XXXIII (letters) and XXXIX (pictures) for matched method/session comparisons, preserving each distinct experimental block. Look for a higher-resolution original p. 532 and laboratory notes before assigning causes or treating tentative digits as definitive. Search the modern literature for retrospective audits before claiming novelty.
