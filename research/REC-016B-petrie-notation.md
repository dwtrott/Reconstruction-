# REC-016B — The information lost by flattening Petrie's W-ware date notation

2026-12-07. Follow-up to REC-016. Status: provisional transcription audit, not independent archaeological validation.

## Sources and scope

Primary source: W. M. F. Petrie with A. C. Mace, *Diospolis Parva: The Cemeteries of Abadiyeh and Hu, 1898–9* (London: Egypt Exploration Fund, 1901), printed p. 8 (notation), p. 10 section 13 (complete W-ware table), pp. 11–12 section 17 (worked examples). [Digitized copy, archive identifier diospolisparvace00petr](https://archive.org/details/diospolisparvace00petr); [structured rendering, PDF p. 24](https://upload.wikimedia.org/wikipedia/commons/6/66/Diospolis_Parva_-_the_cemeteries_of_Abadiyeh_and_Hu%2C_1898-9_%28IA_diospolisparvace00petr%29.pdf#page=24); [Petrie Project transcription](https://www.petrieproject.com/book/diospolis-parva-the-cemeteries-of-abadiyeh-and-hu), scans 22, 24–26. The latter's OCR loses several labels and standalone values but corroborates many of the ranges and comma-separated numbers. Attempts to inspect page images failed again. All individual labels and readings remain provisional pending facsimile verification.

Petrie distinguishes continuous reported ranges, isolated reported grades, exceptional observations appended to ranges, and parentheses indicating one grave of uncertain age. The W table has no parenthetical entries in this rendering. A date grade is ordinal, not a fixed number of years. Reconstructing the printed representation is not reconstructing all actual historical occurrences.

## Method

Read all 31 W-type entries from the structured rendering, expanding abbreviated suffixes within each column (e.g. 55a then b). Retain source notation in the companion script. Define three encodings of each type's documented grade support:
- core: expand hyphen ranges inclusively, retain explicitly listed grades, exclude exceptional W25 grade 73;
- literal: same, including exceptional W25 grade 73;
- hull: fill every integer from earliest to latest listed grade, including exceptional grades.

For each encoding enumerate all 31 choose 2 = 465 unordered distinct-type pairs; call a pair compatible if its encoded grade sets intersect. This is a support-overlap calculation on hypothetical co-occurrences, not an inventory of excavated graves. Ranges denote compatibility, not evidence of an excavated specimen at each interior grade.

## Results

| Encoding | Type-grade cells | Pairs with nonempty intersection |
| --- | ---: | ---: |
| Core | 144 | 114 |
| Literal | 145 | 119 |
| Hull | 196 | 136 |

15 plain ranges, 10 comma-only lists, 5 single grades and one range plus exceptional grade. Hull conversion creates 51 additional type-grade cells relative to literal (35.17% increase relative to 145), and 17 additional compatible pairs (14.29% increase relative to 119; 17/465 = 3.66 percentage points across all pairs). Including the exceptional W25 observation alone adds five compatible pairs relative to core: W51a, W51b, W55a, W55b and W61, each via grade 73. Hull W25/W54 intersects at 72, a grade not in W25's literal representation; W8/W31 intersects at 65 only after filling the gap between W8's two recorded grades 52 and 68. These are examples of interpolation silently becoming a claim of documented compatibility, not proof that such combinations never occurred.

## Reconcile the worked examples

Two preliminary cross-reference issues deserve separate attention: section 16 L17e is rendered 56–78 while section 17 chi20 uses 51–78 (the earlier bound does not change chi20's 72–74 intersection); section 15 R65c and R65d already include upper grades 73 and 72, which section 17 explains as updates. Therefore the published catalogue is not an immutable pre-update training table. Section 16 also renders L43 as 60,69, whereas section 17 X79 has L43a at 60–69. Section 14 D24 and following suffix b are rendered 61–63 and 72, whereas section 17 X59 uses D24 at 61–72. The latter two may reflect pooled identifiers, OCR or table conventions; do not silently normalize them. In particular replacing X79's L43a range with the literal two grades would destroy its date 68, but this is conditional on a disputed identifier match. No corrections to REC-016's worked-example transcription are justified without the page images.

## Validation and next steps

Independent Python enumeration in this run reproduced the cell and pair totals and the 17/5 added-pair counts; companion Node script provides a repeatable audit (standalone execution of committed JS not performed in this run). No physical excavation records consulted. The historical date ranges were constructed using seriation, so matching them is not independent validation. [Hood et al., Ancient TL 37(2), 2019](https://ora.ox.ac.uk/objects/uuid%3Ad75901ae-d1de-4ac4-8e85-7961e688208c/files/s5712m652h) provides a promising genuinely independent measurement direction: luminescence study of seven wavy-handled vessels from Turah. [Recent historical discussion of artifact lineages](https://link.springer.com/article/10.1007/s13752-025-00491-x) confirms the established role of W-ware in Petrie's method. Scholarly novelty of the notation audit is not established.

Next: obtain readable original pages and extract independently measured Turah vessel results, keeping numerical age uncertainties separate from ordinal typological ranks. Do not train or tune on the test vessels and then label the comparison independent. The decision to focus on representation loss rather than the desired held-out grave test was made because a complete small table is accessible in transcription but an adequately dated held-out inventory was not yet obtained.
