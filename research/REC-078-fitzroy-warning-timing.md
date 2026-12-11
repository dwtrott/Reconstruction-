# REC-078 — FitzRoy storm-warning timing bins and scoring sensitivity
Date: 2026-12-11. Status: primary-publication digital extraction pilot; facsimile confirmation pending.

## Question and provenance
The 1866 *Report of a Committee appointed to consider certain questions relating to the Meteorological Department of the Board of Trade* (Galton, Evans, Farrer; HMSO) reviewed early British storm warnings. Distinguish district warnings, local reports following warnings, and days with warnings. The Met Office dates the first storm warning to February 1861; this pilot concerns force-8-or-higher local reports in 1863–65, including reports after FitzRoy's death. Existing Reconstruction index was checked (no FitzRoy storm-warning audit); open issues/PR searches returned none.

Primary document, UCL Galton papers 2/2/1/1, digital extraction:
- printed p. 27, section 29, district counts: https://pdf.galton.org/books/1866-Board-of-Trade/galton-1866-met-board-marked-up-ocr.pdf#page=28
- printed pp. 30–31, sections 30–31, port counts and score definitions: https://pdf.galton.org/books/1866-Board-of-Trade/galton-1866-met-board-marked-up-ocr.pdf#page=31 and https://pdf.galton.org/books/1866-Board-of-Trade/galton-1866-met-board-marked-up-ocr.pdf#page=32
- Appendix 14, printed p. xxxiv (December controls): https://pdf.galton.org/books/1866-Board-of-Trade/galton-1866-met-board-marked-up-ocr.pdf#page=80
- Appendix 15, printed p. xxxv (three port tables): https://pdf.galton.org/books/1866-Board-of-Trade/galton-1866-met-board-marked-up-ocr.pdf#page=81
- printed p. 33, missing unwarned-weather denominator: https://pdf.galton.org/books/1866-Board-of-Trade/galton-1866-met-board-marked-up-ocr.pdf#page=34
- Royal Society letter, 15 June 1865, appendix p. iii: https://pdf.galton.org/books/1866-Board-of-Trade/galton-1866-met-board-marked-up-ocr.pdf#page=47
- Later debate, 19 July 1867, Colonel Sykes: https://hansard.parliament.uk/commons/1867-07-19/debates/b2eb4bb3-f7ed-4a7a-bed8-f8380e2905fb/StormWarnings%E2%80%94Resolution
- independent archive catalogue MET/2/1/1/9: https://library.metoffice.gov.uk/Portal/Default/en-GB/recordview/index/623735
- modern context: https://www.metoffice.gov.uk/research/library-and-archive/archive-hidden-treasures/robert-fitzroy ; historical scholarship https://doi.org/10.1002/geo2.70018 (discussion of 1866 revision; not a claim of priority).

PDF screenshot retrieval for pp. 27, 30, 31 and xxxv failed. Met Office digital copy link also failed to open. Numeric evidence below is provisional extraction, not a verified reading of the original print. The source digital extraction labels Table 1's date oddly (December 1 to January 31, 1863); the appendix introduction and section 30 identify the cohort as the year 1863. Preserve both observations. The official Hansard online text explicitly warns of possible typographical errors.

## Reconciliation
Run `node research/rec078_fitzroy.js` (function executed successfully in JavaScript before commit; standalone Node not yet executed). Data are 21 port-year rows, each with a denominator, below-force-8 total and 11 ordered timing cells. No imputed individual weather records. All 21 row totals close. Counts are reports, not distinct storm events or independent trials; no pooling of overlapping December and annual cohorts.

Digital Appendix 15 headers appear as time of hoisting, 4, 8, 12, 16, 20, 24, 30, 36, 48, 60 h. Using these labels would yield 85,60,79 future reports within 36 h. Section 30 instead gives 73,52,65. In each year the difference is exactly the bin at extracted label 36 h (12,8,14). The unique contiguous split of positive-time bins that reproduces each published early total is after bin 7; all remaining 3 bins reproduce the late totals. Appendix 14's independently labeled sequence is hoisting,4,8,12,16,20,24,36,48,60,72. Its three December total rows also reproduce all four categories in section 30 using exactly this split. Thus candidate reconstruction of Appendix 15 labels is the Appendix 14 sequence, NOT an assertion that the original print was wrong. A common editorial classification convention rather than a digitization error cannot yet be excluded. Keep ordered cells and both label vectors.

| Year | Reports | Future <=36h (summary split) | Future >36 to 72h | Gale already present | Below force 8 |
|---|---:|---:|---:|---:|---:|
|1863|254|73|28|31|122|
|1864|171|52|18|8|93|
|1865|236|65|42|8|121|

All categories sum to 661; early 190, late 88, already 47, below 336. The 1865 summary's 46% future success is 107/236 = 45.34%, not ordinary nearest-integer rounding; summing displayed 28% + 18% explains 46%. For 1864, 8/171 = 4.68% versus displayed 4%. Balanced rounding or extraction error possible; no correction without facsimile.

## Endpoint sensitivity (exact conditional arithmetic)
For a common endpoint utility, award 1 for early future gale, w in [0,1] for later gale, v in [0,1] for already-present gale, zero otherwise. Score=(early+w*late+v*already)/reports. This is not a historical loss function or model skill estimate. With v=0, 1865 passes 1863 at w=359/2030 and 1864 at w=1157/2934; 1864 exceeds 1863 throughout [0,1] (affine difference positive at both endpoints). Hence best year switches at w=1157/2934 (~0.39434). At (w,v)=(0,0) rank 1864,1863,1865; at (1,0) rank 1865,1864,1863; at (1,1) rank 1863,1865,1864. All rankings strict. Exact counts, not rounded percentages, used.

A separate approximate district-level assessment in section 29 counts 305/405 (75.3%) including gales present at issue; joint direction and force 155/405 (38.3%). It cannot be directly compared with the port-report scores. Hansard's 1867 account gives 52% direction success for 1863–64 where the section 29 extraction gives 48% right and 52% wrong; it gives 129 warnings for 1864–65 where section 29 gives approximately 120. These are candidate transmission/quotation discrepancies, not verified historical errors. The same overall 75% and 38% appear. Royal Society appendix letter uses still another day-level channel: 29 justified, 8 failed, 3 late among 40 days, and five acknowledged omitted-warning cases; not interchangeable with port-level rows.

## Limits and next steps
Section 33 itself recognizes missing continuous weather records. Conditional precision among warnings cannot establish recall, specificity, skill over climatology, or lives saved. The selected ports and changing warning distribution can affect year comparisons; no causal performance inference. Modern endpoint scores are illustrative choices, not evidence of historical preferences. The historical debate and missing denominator are known; novelty of the numerical reconciliation is unestablished. No facsimile was visually inspected. Next: compare original Appendix 15 header and Table 1 dates using the MET/2/1/1/9 digital copy or Galton Papers; inspect original Hansard printed pages and Appendix 9 Shields/Plymouth calendars to test paired warning/no-warning definitions before any skill analysis.
