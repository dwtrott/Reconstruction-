# REC-009C — Facsimile verification and constrained numerical repair

2026-12-06. Follow-up to REC-009B. The historical printed inconsistencies are now visually confirmed; the original experimental values are not recovered.

## Provenance

Hermann Ebbinghaus, *Über das Gedächtnis* (Leipzig: Duncker & Humblot, 1885), §28, printed pp.94–103, §29 p.106. A different physical copy from the previous LOC scan, digitized from the Charles Myers Library/Wellcome collection, IA accession b28111710: [Wikimedia facsimile](https://commons.wikimedia.org/wiki/File:%C3%9Cber_das_Ged%C3%A4chtnis_-_Untersuchungen_zur_experimentellen_Psychologie_(IA_b28111710).pdf), [direct PDF](https://upload.wikimedia.org/wikipedia/commons/9/94/%C3%9Cber_das_Ged%C3%A4chtnis_-_Untersuchungen_zur_experimentellen_Psychologie_(IA_b28111710).pdf). Visually inspected zero-based pages 107–116 and 119 (printed 94–103 and 106). Focused independent manual re-entry of 32 rows on pp.95,97,100, not a second full transcription of all 163 trials. Page 94 specifies Q=100 delta/(L-85) for eight series. Six-series overhead 63.75 s remains a proportional inference; results below also round as stated with 64 s.

The [1913 translation, §27–29](https://psychclassics.yorku.ca/Ebbinghaus/memory7) confirms the method and the author's own caveats. The 1880 antecedent was typeset in 1983, edited by Werner Traxel, ISBN 3922016359; [publisher listing](https://www.duncker-humblot.de/buch/urmanuskript-ueber-das-gedaechtniss-1880-9783890194509/) lists a print edition at EUR 39.90 when checked; [bibliographic record](https://books.google.com/books/about/Urmanuskript_Ueber_das_Ged%C3%A4chtniss_1880.html?id=DMOGoAEACAAJ). No accessible text located, no purchase made. Direct IA PDF and LOC page access failed, but alternate Wikimedia facsimile succeeded.

## 1. One-hour mean verified in print

p.95 has 16 rows; the arithmetic mean of the visibly printed Q values is 44.78125%, whereas the printed mean is 44.2%, repeated on pp.103 and 106. All 16 printed deltas equal L-WLk. Means of L, WL, WLk, delta are 1105.6875, 680.75, 646.875, 458.8125 seconds and all round to the published 1106, 681, 647, 459. The pooled overhead-adjusted estimate is 44.95132%, also not 44.2%. Conditional on equal-test averaging and nearest-tenth rounding, the Q mean and reported aggregate intervals are disjoint by at least 0.48125 pp. This is a confirmed printed arithmetic inconsistency under the stated aggregation, not proof of the correct historical score or the source of the discrepancy. The book itself identifies the one-hour value as correction-sensitive.

## 2. A more strongly constrained one-day repair hypothesis

p.97, one-day time B row 6 reads L=863, WL=761, delta=122, Q=14.9. The first two numbers imply delta=102. The printed column means of this eight-row block are 853,599,254,32.6. Re-entered column means are 850.125,598.5,254.125,32.575. The learning-time mean is incompatible even allowing half a second rounding of both rows and aggregate.

Assume exactly one of the four cells in the row is wrong, printed integer time arithmetic is exact, all other rows and aggregate values are correct within rounding, and six-series overhead is 63.75 s. Changing Q alone cannot fix the delta identity. The other three single-cell candidates are exhaustive under exact integer delta:

| Candidate | Recomputed Q | Mean L | Mean WL | Mean delta | All four means and Q match? |
|---|---:|---:|---:|---:|---|
| L=883 | 14.8917 | 852.625 | 598.5 | 254.125 | Yes |
| WL=741 | 15.2643 | 850.125 | 596 | 254.125 | No |
| delta=102 | 12.7620 | 850.125 | 598.5 | 251.625 | No |

Thus L=883 is the unique nominal one-cell repair in this model, and it differs in one digit. This supersedes REC-009B's tentative WL=741 hypothesis, which satisfies delta but not Q or aggregate constraints. Original printed 863 is retained in the data. The working one-day corrected mean would increase by 0.08191 pp (roughly 33.589 to 33.671), closer to published 33.7. This is inference, not a recovered manuscript value; multiple errors or nonstandard aggregation remain possible.

## 3. Six-day inconsistency propagated into published aggregates

p.100, group C row 3 visibly reads L=1293, WL=939, delta=354, Q=21.0. All eight group deltas check and the means of the time columns round to the published values. The row implies Q=29.30464%; allowing +/-0.5 seconds in L and delta with fixed h=85 gives [29.25114,29.35818], disjoint from the printed Q's rounding interval. The printed eight Q values average 24.8875%, reproducing the printed 24.9. Replacing only 21.0 by its nominal computed rounded value 29.3 would give 25.925% for C and change the 26-trial mean of printed Q from 25.37308% to 25.69231%, rounding to 25.7 rather than 25.4. The aggregate appears consistent with the anomalous printed Q, not its corresponding time arithmetic. This does not identify whether time measurements or Q were wrong; do not alter original scores.

## 4. Digital transcription faults distinguished from print

Visual readings confirm p.99 two-day C row 6 delta=384 (not 884); p.102 31-day C row 3 WL=893 (not 898) and row 5 delta=363 (not 863). p.96 one-day A row 4 Q=39.9 (English digital 39.4); p.100 six-day C row 3 WL=939 (English digital 393). These five readings resolve conflicts for this printed edition. No inference about the original notebooks follows.

## Reproducibility and status

Run `node research/rec009c_facsimile.js`. The exact audit function was executed successfully in JavaScript, including constraints, candidate enumeration and rounding checks; standalone Node wrapper not executed. Preserve REC-009B as a historical record of the earlier audit. No silent replacements. Scholarly novelty not established; author-only visual re-entry. Close the bounded 1885 facsimile audit; revisit only if the 1880 text or independent scholarly audit becomes available. Future work may use other accessible primary sources rather than repeatedly searching for the same unavailable manuscript.
