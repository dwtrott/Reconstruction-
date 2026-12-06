# REC-007C — Illegible cells and the limits of a census reconstruction

Date: 2026-12-06. Status: verified printed-cell comparison; household reconstruction remains open; novelty unestablished.

## Scope and provenance

Continues [REC-007B](REC-007B-vermont-three-editions.md), which localized the 84-person signed net difference between the 1872 and 1907 aggregate versions of the 1791 Vermont census. Read the current README and REC-007B before selecting this follow-up. The present work examines the four town leads at category level and looks for direct evidence of information loss in the household transcription, rather than assuming all differences represent missing people.

Sources visually inspected (PDF pages one-based):
- 1793 London reprint, *Return of the Whole Number of Persons*, printed p. 5, PDF p. 4: https://www2.census.gov/prod2/decennial/documents/1790a.pdf . This supplies earlier town categories, not original manuscript values.
- Census Bureau, *Heads of Families ... Vermont* (1907), printed p. 9, PDF p. 2: https://vermonthistory.org/client_media/files/Learn/Census%20Records/1791-Census.pdf . Supplies later town category totals; first column is number of heads of families, NOT an additional population count.
- Same 1907 volume, household listings, printed pp. 14, 16–17, PDF pp. 4, 6–7: https://vermonthistory.org/client_media/files/Learn/Census%20Records/1791HoHAddisonToOrange.pdf . Shoreham occupies the center and right panels on p. 14; Bennington begins in the left panel of p. 16 and ends in the center panel of p. 17. These are printed transcriptions, not schedule images. The asterisk footnotes explicitly indicate illegibility. Machine-extracted text is garbled; use the page images.

## Recovered town category vectors

Historical census categories, in printed order: free white males aged 16+, free white males under 16, free white females, all other free persons, enslaved persons (historical labels do not establish actual status). A blank/dotted summary cell is represented as zero in this table, not a flagged illegible household cell.

| Town | 1793 categories | 1907 categories | Earlier minus later, net |
|---|---|---|---:|
| Shoreham | 213,167,336,5,0 | 198,161,337,5,0 | 20 |
| New Haven | 182,220,321,0,0 | 180,218,319,0,0 | 6 |
| Bennington | 639,604,1114,11,9 | 628,601,1101,20,0 | 27 |
| Pownal | 419,499,825,2,1 | 418,498,815,1,0 | 14 |

All eight sums equal the published town totals. Combining the last two historical categories prevents a simple transfer between them from masquerading as a population change. The four-town earlier-minus-later grouped differences are [29,12,24,2], totaling 67. In Bennington, the nine-unit increase in the other-free category exactly offsets the nine-unit decrease in the enslaved category, consistent with a category transfer at aggregate level; this does not identify individuals or establish legal status. The remaining 27-unit difference lies in the three white-population categories (11,3,13). Pownal has a net two-unit difference across the combined last two categories, not just a transfer.

## Direct evidence of illegibility

Shoreham's 1907 household table, printed p. 14, right panel, has ten visually identified asterisks in the adult-male column and three in the younger-male column. The ten affected printed names, in reading order, are Wait, Henry; West, Barton; Peck, Isaac; Carpenter, Amos; Barnum, Stephen; Beebe, Joseph; Lost, Jordan; Colender, Reuben; Treat, John; Palmer, Wm. The three younger-male marks occur in the Wait, West and Beebe rows. Names are reading aids, not independently verified spellings or identities. No female-column asterisk was identified in the Shoreham panels on this visual pass. The counts and names require independent review.

Bennington p. 16, right panel, also has an explicit illegibility mark in the adult-male column for Webster, Samuel. This is a lead, not a full census of marked cells in Bennington. The p. 17 continuation is accessible as well.

The presence of explicit illegibility marks confirms that the 1907 editors did not print numerical values for every field. It does not establish whether the marks were excluded from the summary, whether the original values survive on microfilm, or whether manuscript deterioration caused the differences.

## Conditional inverse problem

Shoreham's earlier-minus-later differences are [15,6,-1,0,0]. Suppose the later male totals exclude all marked male fields, the earlier totals are correct, and no other male counts changed. Then the ten adult unknowns have sum 15 and the three younger unknowns sum 6. No individual value is identified.

Under nonnegative integer counts, the stars-and-bars formula gives C(24,9)*C(8,2) = 36,610,112 possible assignments. Even imposing the additional, unsupported condition that each missing count is strictly positive leaves C(14,9)*C(5,2) = 20,020 assignments. These are counts of hypothetical solutions to the two sum constraints alone, not counts of plausible historical households; no ages or genealogy constraints imposed. The model cannot explain the entire town difference by merely adding nonnegative omitted entries, since the later female total is one higher than the earlier total. Additional editing, arithmetic, classification, or an error in the earlier edition is required under this hypothesis. In particular 21 male units could be absent in the later totals while one additional female unit is present, yielding a 20-unit net difference. This is a candidate decomposition, not a recovered set of people.

## Alternate source paths and blockers

- USGenWeb inventory https://www.us-census.org/inventory/vermont.htm credits Linda Talbott and Robert E. Lane for Addison transcription/proofreading and Linda Talbott for Bennington. The directory indexes https://us-census.org/pub/usgenweb/census/vt/addison/1790/ and https://us-census.org/pub/usgenweb/census/vt/bennington/1790/ were accessible, listing shoreham.txt and pgs-01-to-24.txt respectively. Direct retrieval of both files failed in this environment, including www variants. Provenance of the underlying transcription is not yet inspected; it may use the printed edition.
- NARA https://www.archives.gov/research/census/1790 identifies M637 microfilm, with the state schedules available through genealogy services. FamilySearch collection https://www.familysearch.org/en/search/collection/1803959?collectionNameFilter=true is a documented alternative, but no relevant manuscript images were accessed. The USGenWeb state index identifies M637 roll 12 for Bennington.
- Scott A. Bartley's *Vermont Families in 1791* project has archival research records MSA 232–239 at VHS (finding aid https://vermonthistory.org/documents/findaid/vfp.pdf). This is selective genealogical research, not a complete independently transcribed census. The finding aid was located through indexed text, not visually inspected; do not treat it as corroboration of any household counts.

## Reproduction and next steps

Run `node research/rec007c_vermont.js`. The audit function was executed in a JavaScript environment before committing and verified eight town totals, the grouped four-town net, the mark count and the conditional combinatorial calculation. The standalone Node wrapper was not independently executed. No full household summation or independent manuscript transcription was completed. Do not interpret the conditional solutions as imputations.

Next: transcribe the entire Shoreham page from a higher-resolution scan and sum its legible numerical cells by column, keeping marked fields unknown. That directly tests whether the summary equals the legible sum. Seek the accessible USGenWeb or M637 image for each marked row and compare it, keeping the distinct source chain explicit. If unable to obtain those records, pause the town mechanism investigation rather than treating hypothetical allocations as findings. A parallel negative-control town with no marked values could test the editorial summation hypothesis. No claim of scholarly priority.
