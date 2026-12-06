# REC-007B — Locating the Vermont census discrepancy across three editions

Date: 2026-12-06. Status: county-level reconciliation complete; town-level mechanism remains open; novelty unestablished.

## Selection and provenance

Follow-up to [REC-007](REC-007-vermont-census-reconciliation.md). Read the existing report, README, research directory, and checked for open issues/PRs (none returned). The previous run could not inspect the 1793 or Ninth Census page images. This run found a working alternate Census Bureau scan of the 1793 London reprint and inspected both the intermediate county tables and their explanatory notes. The purpose is to locate the residual, not to assert the existence of omitted persons.

Sources (page locators are PDF one-based unless stated otherwise):
- *Return of the Whole Number of Persons within the Several Districts of the United States*, London reprint, J. Phillips, 1793, title page and printed pp. 5–11, PDF pages 1 and 4–10: https://www2.census.gov/prod2/decennial/documents/1790a.pdf . Visually inspected the title and seven Vermont pages. Use printed p. 11 for all original county totals; the alternate indexed URL https://www2.census.gov/library/publications/decennial/1790/number-of-persons.pdf gives some inconsistent machine-extracted category values. Do not use indexed category counts to override the images. The title page identifies this copy as the London reprint, not a manuscript or the original Philadelphia printing.
- Ninth Census (1870 enumeration, historical tables published 1872), *Statistics of the Population*, Table II, printed pp. 67–68, PDF pages 29–30: https://www2.census.gov/prod2/decennial/documents/1870a-04.pdf#page=29 . Visually inspected both images; transcribed the 1790 aggregate and two category columns (white and free colored, historical labels); p. 68 footnote b names 20 towns across five counties, attributes the variance to addition errors, and says the corrected results are correct. Footnote c discusses reclassification; see REC-007 for why its broader historical assertion about enslavement is unwarranted.
- Bureau of the Census, *Heads of Families at the First Census ... Vermont* (1907), printed pp. 8–10, PDF pages 1–3: https://www.flowofhistory.org/wp-content/uploads/2021/02/1790-Census-Summar-Vermont.pdf . All three pages re-inspected; alternative institutional copy https://vermonthistory.org/client_media/files/Learn/Census%20Records/1791-Census.pdf appears to be the same scan. The p. 8 footnote repeats the 85,425 historical correction while pp. 9–10 print the lower county totals. Some indexed town cells disagree with legible scans; this pilot restricts town comparisons to four clear totals, not a full town census.
- National Archives enumeration chronology: https://www.archives.gov/research/census/1790 . The Vermont enumeration occurred in 1791. Related official and modern accounts use 85,425; see REC-007. Search for the specific 85,341/85,425 residual found the editions themselves, not a definitive scholarly explanation; no claim of priority.

## Three-edition accounting

All county names use the historical geography as printed. Rows are printed county totals, not totals inferred from uncertain individual cells.

| County | 1793 | 1872 | 1907 | 1872 minus 1793 | 1907 minus 1872 |
|---|---:|---:|---:|---:|---:|
| Addison | 6449 | 6449 | 6420 | 0 | -29 |
| Bennington | 12254 | 12254 | 12206 | 0 | -48 |
| Chittenden | 7301 | 7295 | 7287 | -6 | -8 |
| Orange | 10529 | 10526 | 10526 | -3 | 0 |
| Rutland | 15565 | 15591 | 15590 | +26 | -1 |
| Windham | 17693 | 17570 | 17572 | -123 | +2 |
| Windsor | 15748 | 15740 | 15740 | -8 | 0 |
| Sum | 85539 | 85425 | 85341 | -114 | -84 |

The first difference reconciles precisely to the published correction and occurs only in the five counties named by the 1872 footnote. The second difference is fully localized to county rows: 29 + 48 + 8 + 1 - 2 = 84. In particular Addison and Bennington account for 77/84 (91.67%) of the net later discrepancy, yet neither appears in the 1872 list of corrected towns, and both have unchanged earlier totals. This materially changes the next search priority. The +2 in Windham partly offsets losses elsewhere; shares are shares of a signed net difference, not fractions of a population of missing people.

### Classification accounting

| County | 1872 white | 1872 free colored | 1907 white | 1907 other free |
|---|---:|---:|---:|---:|
| Addison | 6412 | 37 | 6383 | 37 |
| Bennington | 12218 | 36 | 12173 | 33 |
| Chittenden | 7272 | 23 | 7264 | 23 |
| Orange | 10485 | 41 | 10485 | 41 |
| Rutland | 15560 | 31 | 15558 | 32 |
| Windham | 17512 | 58 | 17514 | 58 |
| Windsor | 15695 | 45 | 15695 | 45 |
| Sum | 85154 | 271 | 85072 | 269 |

All fourteen county-by-edition aggregate identities are exact. In the later comparison the white subtotal falls by 82 and the residual historical category by 2. Pure relabeling cannot explain a net population difference. These administrative labels do not establish a person's actual legal status; no individual identities are assigned. Do not infer that changes represent actual population movement between 1872 and 1907: both describe the same early enumeration.

## Four tractable town leads

A targeted first pass compared unambiguous total cells from printed pp. 5 (1793) and 9 (1907). The four rows were selected for conspicuous differences after the county comparison, not a random sample.

| Town | County | 1793 total | 1907 total | Difference (later minus earlier) |
|---|---|---:|---:|---:|
| Shoreham | Addison | 721 | 701 | -20 |
| New Haven | Addison | 723 | 717 | -6 |
| Bennington | Bennington | 2377 | 2350 | -27 |
| Pownal | Bennington | 1746 | 1732 | -14 |

These four earlier-to-later town differences total -67, while their two counties together have a net -77 across the same endpoints. They supply specific locations for investigating most of the net county difference. We do not have the intermediate town-by-town 1872 counts, so cannot attribute all four changes to the 1872–1907 interval. Unchanged county aggregates can conceal compensating town changes. We also do not claim 67 uniquely identifiable individuals. No ambiguous town total was imputed from the county sum.

## Reproduction, limitations, next actions

Run `node research/rec007b_vermont.js` from the repository root. The identical audit function was executed in JavaScript before committing, checking three state totals, fourteen aggregate/category row identities, all category sums and signed differences, and the selected-town net. The Node command itself was not executed in this environment at commit time. No second transcriber. No manuscript schedules inspected. The 1872 table gives county aggregates, not intermediate counts for the four selected towns. No hypothesis about the reason for the additional edits has been confirmed. Evidence is about successive representations of one census, not independent enumerations.

Next: prioritize Shoreham and the town of Bennington; obtain the full 1907 household listings from the Vermont Historical Society's https://vermonthistory.org/vt-census-records and sum household category counts without counting heads of household twice. Compare printed town aggregates to both household sums and original M637 images if accessible. Then extend to all towns in Addison and Bennington, retaining uncertain cells explicitly and only then revisit the twenty towns in the original correction. Search for the editorial history of the 1907 compilation to distinguish new transcription, changed source, and arithmetic correction. Close the county-localization subproblem; keep the underlying cause open.
