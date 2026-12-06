# REC-008B — The French pitch standard as a collection of physical objects

Date: 2026-12-06. Status: bounded completed pilot; cross-entry discrepancy requires independent review. Builds on REC-008, without redoing its harmonic table.

## Evidence and provenance

- Alexander J. Ellis, *The History of Musical Pitch*, read 3 March 1880, corrected private reprint, printed pp.323–324 and 329 (PDF pages 37–38 and 43, one-based), [facsimile](https://s9.imslp.org/files/imglnks/usimg/d/d9/IMSLP665113-PMLP1067345-The_History_of_Musical_Pitch.pdf). Page images visually inspected on 2026-12-06, manual single-reader transcription. All frequencies below are complete vibrations per second (Hz).
- Ellis, [Mons. A. Cavaillé-Coll on Musical Pitch, the French Diapason Normal, Scheibler's Tuning-Forks, &c.](https://doi.org/10.1038/018381b0), Nature 18, 381–383, 8 August 1878. [Digitized issue, indexed page 6](https://dbc.wroc.pl/Content/14949/PDF/16820.pdf#page=6) reports the 439 Hz measurement of Broadwood's 1859 copy and approximate reduction of 1 in 123. Full page retrieval failed; these values are provisional indexed-text readings, not independently image-verified.
- The 1877 original paper is in [Journal of the Society of Arts 25(1279), 25 May 1877](https://www.jstor.org/stable/41335396), issue pp.659–688. The PDF request redirected to metadata; no direct table transcription achieved.
- Ellis, [Koenig's Tuning-Forks and the French “Diapason Normal”](https://doi.org/10.1038/016085a0), Nature 16, 85, 31 May 1877, documents his earlier confidence in the Appunn instrument. Modern historical context: Fanny Gribenski, *Tuning the World*, [chapter 1](https://doi.org/10.7208/chicago/9780226823270.003.0002), on creation and dissemination of the 1859 standard; consulted summary, not full text. The distinction between the prescribed norm and physical artifacts is established history.

## Matched copy and calibration chain

The p.323 entry for the 1859 Secretan fork supplied to Broadwood explicitly identifies it as Ellis's earlier reference, and gives A=435.3. The 1878 indexed text gives 439 for that copy (retrospective, not a direct 1877 table reading). Conditional on this identity match, the observed revision is -3.7 Hz. Applying the 1880 factor 0.9924 to 439 gives 435.6636; residual above the later measurement is 0.3636 Hz. It accounts arithmetically for 90.17% of the revision in Hz, not a causal decomposition. The earlier provisional 1-in-123 rule gives 435.4309. Do not infer a universal correction from this single copy. Temperature, measurement method and fork state may matter. The older 435.875/439 ratio discussed in the 1878 text is a separate proposed scale.

The p.329 Crystal Palace entry (A=454.1) explicitly distinguishes its identity from a fork mistakenly attributed to the Philharmonic in 1877, and describes a separate lost fork measured by Appunn as 458, with published corrected estimate 454.6. Applying 0.9924 gives 454.5192 from the displayed 458. If 458 was rounded to whole Hz, the published 454.6 is compatible with rounding. The lost fork cannot be remeasured; do not treat 454.1 as a matched remeasurement of the lost fork.

## Recovered physical copies

The p.323 table lists eight Secretan copies and four other copies. Recovered table values (retain printed table readings, rather than substitute rounded catalog entries):

| Maker group | Copy | Hz |
|---|---|---:|
| Secretan | Berlin | 435.50 |
| Secretan | Society of Arts Paris purchase | 435.50 |
| Secretan | Broadwood 1859 | 435.30 |
| Secretan | Broadwood 1867 | 435.50 |
| Secretan | Baden | 434.49 |
| Secretan | Ellis modele | 434.97 |
| Secretan | Ellis larger copy | 435.79 |
| Secretan | Stone | 434.95 |
| Other | Munich | 435.06 |
| Other | St Petersburg | 435.74 |
| Other | Koenig | 434.95 |
| Other | Goumas | 435.49 |

Ellis excluded Baden as too flat. The seven retained Secretan copies average 435.35857, reproducing printed 435.36; all eleven retained copies average 435.34091, reproducing printed 435.34. Including Baden gives 435.27, so the exclusion increases the overall mean by 0.07091 Hz. The retained spread is 0.84 Hz; median 435.49. These are descriptive statistics of a selected collection, not a random sample or uncertainty interval for the original.

Ellis's estimate for the original physical standard is 435.4, distinct from its nominal 435 and the average of copies. He reports two alternative estimates derived from Cavaillé-Coll's reference forks: 439.59−4.125=435.465 and 434.44+0.875=435.315. He reports another estimate 435.53 from his son's comparisons and 439.5−4.1=435.4 from Hipkins. The mean of the first three is 435.43667, rounding to 435.4. These estimates share calibration links and are not four independent replicates; the first two are alternative reference hypotheses.

## Candidate cross-entry discrepancy

The Munich copy in the p.323 table is transcribed as 435.06. On p.324 the Munich copy stamped at the government office and sent to the Society of Arts in 1869 is listed as A=436.1. The descriptions suggest the same physical artifact, but the apparent 1.04 Hz difference needs independent visual verification, including possible editorial correction or different observations. Substituting the catalog value in the table changes the eleven-copy mean to 435.43545 (435.44 rounded), inconsistent with the printed mean of 435.34. This independently checks the table transcription as a set; it does not prove which individual reading is right. Preserve both entries. No priority claim.

## Reproducibility and next steps

Run node research/rec008b_pitch_standard.js. Exact committed audit function fetched and executed, all assertions passed; standalone Node invocation not tested. No third-party dependencies. Full 1877 paper and 1878 page image remain inaccessible; independent reading of the Munich entries and modern scholarship remain outstanding. The matched-copy claim is conditional on the indexed 1878 reading. No original instruments or raw beat observations were accessed. Next: inspect the later January 1881 corrections (Journal 29, pp.109–113) or a later Ellis edition for explicit resolution of the Munich discrepancy; avoid additional large-scale transcription unless reliable pairings are available.
