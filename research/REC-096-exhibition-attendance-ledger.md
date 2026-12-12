# REC-096 — The Great Exhibition's conflicting attendance ledgers (1851)

Date: 2026-12-11. Status: completed bounded source-audit pilot; official-return reconciliation open.

## Question and scope
Can the conflicting attendance totals for the Crystal Palace exhibition be reconciled using the contemporary daily ledger? Chosen independently as a history-of-public-access investigation. Repository inspection: main, 301 research directory entries, README, no open issues or pull requests; no indexed duplicate located. Avoid conflating entries and unique people.

## Sources and provenance
- A: *Illustrated London Almanack for 1852*, printed p. 71 and facing/continuation page, PDF pages 9 and 10 (one-based), https://www.victorianvoices.net/ARTICLES/ILA/1852-GreatExhibition.pdf . Both page images visually inspected on 2026-12-11. Daily table signed James Wade, Registrar; table heading explicitly includes staff and exhibitors in police estimates. Monthly summary and cumulative table coexist in same publication. The data refer to 1851, not the almanac's publication year.
- B: Royal Commission modern brochure, pp. 4–5, PDF page 3, https://royalcommission1851.org/uploads/publications/1851_brochure_v15_text_issuuv2-2.pdf . Image inspected; 6,039,195, 141 days, maximum 109,915 on 7 October.
- C: *The illustrated catalogue of the industrial department* (1862 exhibition), printed p. 29, https://upload.wikimedia.org/wikipedia/commons/7/72/The_illustrated_catalogue_of_the_industrial_department_%28IA_dli.ministry.03004%29.pdf#page=44 . Search-index text only; page-image retrieval failed. Gives 5,265,429 door admissions + 773,766 season-ticket admissions, explicitly notes unknown repeat visits. Treat as textual witness, not original accounting return.
- D: Victorian Web, https://victorianweb.org/history/1851/wenham.html , ticket sales table (attributed to Gibbs-Smith p. 24). Text checked; season admissions printed 773,776. Secondary witness; book not examined.
- E: Royal Collection Trust, First Report to Parliament, 1852, RC/F/3/1/1, RCIN 6004603, https://www.rct.uk/group/381/content/collections/royal-commission-for-the-exhibition-of-1851/reports-to-parliament-and/first-report-to-parliament-1852 . Catalogue located, original numerical pages not examined.
- F: Stephen P. Walker, *Managing a shower of silver: Accounting, control and audit at the Great Exhibition, 1851*, https://journals.sagepub.com/doi/abs/10.1177/10323732231174904 . Published research on controls and counting; source references First Report pp. li, 85–91. Reports season admissions included staff and jurors. Do not claim novelty for the history of accounting.
- G: BIE, https://bie-expo.bie-paris.org/site/en/1851-london , public dates May 1 to October 11 and conventional total.
- H: *The Economist*, 12 July 1851, vol. 9 issue 411, PDF p. 13, https://upload.wikimedia.org/wikipedia/commons/4/41/The_Economist_1851-07-12-_Vol_9_Iss_411_%28IA_sim_economist_1851-07-12_9_411%29.pdf#page=12 . Search-index text suggests discrepancies for July 7–9, but full PDF retrieval failed; not relied upon for numerical conclusions.

## Month-end reconstruction
Subtract successive cumulative totals in A. For non-week-end dates, add daily entries to the previous week's running total. This is not a complete daily re-transcription.

| Month | Printed monthly summary | Reconstructed month-end cumulative | Derived monthly count |
|---|---:|---:|---:|
| May | 734782 | 734782 | 734782 |
| June | 1133116 | 1867898 | 1133116 |
| July | 1314176 | 3182074 | 1314176 |
| August | 1023435 | 4205509 | 1023435 |
| September | 1155240 | 5360749 | 1155240 |
| October 1–11 | 841107 | 6063986 | 703237 |
| Total | 6201856 | | 6063986 |

Anchors: June 28 1815019 + June 30 52879; July 26 2930177 + July 28–31 (67170,68496,58382,57849); September 27 5222861 + September 29–30 (68542,69346). October 1–4 daily totals 59071,64298,31951,29640 and October 6–11 totals 107815,109915,109760,90813,46913,53061. Their sum is 703237 independently of the cumulative subtraction. September 29–October 4 week 322848, final week 518277.

Verified printed discrepancy: the first five monthly counts agree exactly, while the October summary exceeds the October daily total by 137870. Holding the first five months and daily grand total fixed, the unique one-cell monthly repair is 703237. The original readings remain preserved.

Hypothesis: the monthly compiler included the full week starting September 29 in October, duplicating two September days (137888). The two-week sum 841125 exceeds the printed October number by 18, so this hypothesis is only an approximate explanation; no editorial workflow or actual correction is recovered.

## Positive control: July 7–12
From the same daily table, all six attendance equalities (paid + ticket-estimated = total) and six receipt equalities (paid × fee = receipt, using 240 old pence/£ and 12 pence/shilling) hold. Week totals 265319 paid + 23108 ticket-estimated = 288427; receipts £16425 5s 6d. Code embeds all six rows. Does not imply all other daily rows are internally consistent.

## External reconciliation and limits
Modern commission headline 6039195 differs from A daily police-estimate total by 24791 (about 0.41% of headline). A explicitly includes staff and exhibitors; C and F show categories/definitions differ or may overlap. No attribution of the discrepancy to any single group; no identification of distinct visitors. Note A's maximum on October 7 matches B exactly despite different grand totals. May 1–October 11 inclusive except Sundays gives 141 calendar days, consistent with B and G; not evidence that each day was open independently.

The secondary price-class breakdown D (1042 at £1; 245389 at 5s; 579579 at 2s6d; 4439419 at 1s) adds to 5265429, matching C. D's season value 773776 instead gives total 6039205, 10 above its own stated total. Subtraction and C support 773766 as a candidate transcription correction, not authenticated against Gibbs-Smith or the original report. The quoted 80 one-shilling days and their admissions refer to entries rather than distinct people. No causal inference about price elasticity or social class.

## Reproducibility and next steps
Run `node research/rec096_exhibition.js` (standard JS, no dependencies). Audit function executed successfully in V8 before upload. No standalone Node execution in this run. Next: inspect RC/F/3/1/1 pp. li and 85–91, especially the final reconciliation of police estimates, ticket holders, exhibitors, staff and jurors; compare James Wade's ledger to the daily table in John Timbs's 1851 *Year-book of facts* (Smithsonian catalogue https://www.si.edu/object/year-book-facts-great-exhibition-1851-its-origin-and-progress-construction-details-building-most%3Asiris_sil_1100411 ). Transcribe all daily rows and verify suspect fields against a second facsimile. Scholarly novelty unestablished; this is a reproducible audit, not a claim to have discovered 137870 missing visitors.
