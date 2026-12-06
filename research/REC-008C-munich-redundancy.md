# REC-008C — Redundant numerical fields and the Munich fork

Date: 2026-12-06. Status: printed discrepancy verified in the accessible facsimile; actual frequency unresolved. Bounded follow-up to REC-008B; pause until original records or January 1881 corrections are accessible.

## Evidence

Primary source: Alexander J. Ellis, *The History of Musical Pitch*, corrected private reprint (1880), [facsimile](https://s9.imslp.org/files/imglnks/usimg/d/d9/IMSLP665113-PMLP1067345-The_History_of_Musical_Pitch.pdf), printed pp.323, 324, 336 (PDF pp.37, 38, 50, one-based). All three page images visually reinspected this run. The Munich copy is explicitly described as sent to the Society of Arts in 1869 in both entries and as officially stamped. The summary on p.336 identifies Munich, 1869, sent to the Society of Arts. The identity match is strong but lacks an accession identifier.

| Object | p.323 copy list A | Detailed catalog A | Catalog equal-tempered C | Catalog S in cents | p.336 summary A |
|---|---:|---:|---:|---:|---:|
| Berlin | 435.5 | 435.5 (p.324) | 517.9 | 282 | 435.5 |
| Baden | 434.49 | 434.5 (p.323) | 516.7 | 278 | 434.5 |
| St Petersburg | 435.74 | 435.7 (p.324) | 518.2 | 283 | 435.7 |
| Munich | 435.06 | 436.1 (p.324) | 518.6 | 285 | 436.1 |

The catalog and geographic summary are not independent measurements; derived fields may have been generated from the same value. In particular, repetition of the higher Munich reading does not establish its accuracy.

## Redundant-field constraint test

Ellis defines S relative to ideal A=370 (Art.5 and p.315). In modern notation s=1200 log2(A/370) cents; equal-tempered C above A is A*2^(3/12). For a printed value x with d decimals, allow a closed rounding interval x ± 0.5*10^(-d), conservative at endpoints. Map each printed C and S interval back to A, intersect with the catalog and summary A intervals. Then intersect with the original copy-table interval. These are rounding-compatibility sets, not measurement uncertainty or confidence intervals. No claim that Ellis used exactly modern rounding throughout.

| Object | Catalog-compatible A range (Hz) | Also compatible with copy list? |
|---|---|---|
| Berlin | 435.458209–435.542298 | Yes |
| Baden | 434.450000–434.533223 | Yes |
| St Petersburg | 435.710478–435.750000 | Yes |
| Munich | 436.084769–436.130926 | No |

For Munich, the copy list implies A in [435.055,435.065]; at its printed center the derived values are C=517.37645 and S=280.42693 cents, versus catalog C=518.6 and S=285 cents. At A=436.1 the derived values are C=518.61322 and S=284.56046 cents, consistent with both catalog fields. The two printed A centers differ by 4.13353 cents (1.04 Hz). Thus this is not merely ordinary rounding of the same latent frequency under the stated model. The three controls pass. These controls are purposively selected matched objects, not a representative sample.

## The competing mean constraint

Using the 11 retained copy-table values from REC-008B, preserve the original precision: four values at one decimal and seven at two decimals. The possible arithmetic mean range under independent rounding is [435.319545,435.362273] Hz, consistent with the printed mean 435.34 (rounding interval [435.335,435.345]). Replace only Munich with 436.1 at its printed precision: the resulting mean range is [435.410000,435.460909], disjoint from the printed mean interval. Hence each publication section is internally consistent with a different Munich value. Neither is a reliable independent vote for the physical frequency. The discrepancy may involve a source-value error propagated through derived fields, two observations, an editorial change, or another mechanism. Do not silently overwrite either.

## Later evidence and unsuccessful search

The May 1, 1880 postscript at the foot of p.336 reports Koenig's determination of the original French standard at the Conservatoire: 435.45 Hz at 59 F, 0.05 Hz above Ellis's displayed estimate 435.4. It is not a Munich measurement. Ellis's later appendix in Helmholtz, *On the Sensations of Tone*, second English edition (1885), Appendix XX, sections B (p.442) and H (pp.498, 510), repeats Koenig's measurement and omits the individual Berlin and Munich copies from the detailed list while mentioning their adoption of French pitch in the geographical index. Consulted [modern transcription of the 1895 reprint](https://emend.press/helmholtz.html), not its facsimile; later omission is not a correction. Section H Art.5 explains the reference at 370 Hz and that the revised tables are selective.

January 7, 1881 postscript, *Journal of the Society of Arts* 29, pp.109–113: [archive volume 29](https://archive.org/details/journalsocietya00bellgoog) located through [UPenn serial listing](https://onlinebooks.library.upenn.edu/webbin/serial?id=jrsaukj). Oxford University copy digitized by Google. Direct text retrieval and [Google Books page 109](https://books.google.com/books?id=_GIFAAAAQAAJ&pg=PA109) were inaccessible; postscript contents not verified. A [Japanese library catalog](https://ci.nii.ac.jp/ncid/BA8594304X) also records a private reprint with January 1881 addendum. Neither catalog establishes the presence or absence of a Munich correction.

Related scholarship: Fanny Gribenski, [Words and Numbers: The Many Languages of Nineteenth-Century Pitch Standardization](https://pure.mpg.de/rest/items/item_3136088_9/component/file_3328125/content), 2021, p.20, documents the Society's 1869 diplomatic collection of forks including Munich. Consulted indexed excerpt, not full paper. This is established context; no novelty claim for the discrepancy or the generic redundancy method.

## Reproducibility and decision

Run node research/rec008c_pitch_redundancy.js (no dependencies beyond Node standard library). Committed script read back; identical numerical formulas and assertion logic independently executed in a JavaScript environment, all checks passed. The standalone Node invocation was not executed. No external independent reader, original fork, beat observations, or January 1881 page images were available. Preserve both values as conflicting source representations. Close this bounded numerical audit; reopen the artifact-specific investigation if the 1881 addendum or the Society's 1869–1880 records can be obtained. Prefer a new pilot rather than further repetitions of the same evidence.
