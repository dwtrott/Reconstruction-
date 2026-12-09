# REC-044C — A missing baseline recovered indirectly, with conflicting values
Date: 2026-12-09. Status: bounded follow-up to REC-044B. The README and open issue/PR searches were checked; no overlapping follow-up. Aim: recover study 31 without pretending to have read its original report, and cross-check two printed household budgets.

## Primary evidence and access
Atwater and Bryant, USDA OES Bulletin 116 (1902), [facsimile](https://upload.wikimedia.org/wikipedia/commons/4/43/Dietary_studies_in_New_York_city_in_1896_and_1897_%28IA_dietarystudiesin00atwa%29.pdf). Printed pp. 16–17, 19–20, 22–24, 36–37, 74–76 inspected as page images (zero-indexed PDF pages 21–22, 24–25, 27–29, 41–42, 79–81). The explicit repeat links on pp.22 and 36 link 31, 166, 180. Earlier Bulletin 46 (Atwater and Woods, 1898) still not retrieved; new attempts at [Google Books](https://books.google.com/books?id=GiPQAAAAMAAJ), USDA historical PDF candidate, and IA djvu text failed. [Google Play catalog](https://play.google.com/store/books/details/Wilbur_Olin_Atwater_Dietary_Studies_in_New_York_Ci?id=GiPQAAAAMAAJ) provides a second locator. The [1998 dietary-study bibliography](https://jn.nutrition.org/article/S0022-3166%2822%2907270-4/fulltext) independently catalogs Bulletin 46; no claim of new historical discovery. The National Agricultural Library's [Atwater papers finding aid](https://archivesspace.nal.usda.gov/repositories/4/resources/727) is an archival lead, not proof the original study schedules survive.

## Two conflicting channels for study 31
Page 24 retrospective prose explicitly reports the preceding study's 23 cents, 148 g protein and 3825 Cal/day. Table 45 p.75, row 31, instead reports 23 cents, 151 g protein, 154 g fat, 459 g carbohydrate, 3935 Cal/day. Both are printed in the same 1902 publication and both refer to the same household according to explicit links. The detailed 1898 source remains missing. This resolves the previous note's quantitative omission but not the underlying conflict. Retain both as separate branches; do not average them or choose truth from internal consistency.

| Study / channel | Cents | Protein g | Fuel Cal |
|---|---:|---:|---:|
|31, prose p.24|23|148|3825|
|31, Table 45 p.75|23|151|3935|
|166, Table 10 p.23|20.7|126|3625|
|180, Table 20 p.37|19.6|121|3590|

All values are per historical adult-male-equivalent day. Both branches show monotonically decreasing cost, protein and energy. The study 31 date and denominator are still not recovered; no total expenditure or consumption inferred for that observation.

Page 76 explicitly gives the old energy factors 4.1 Cal/g protein and carbohydrate, 9.3 Cal/g fat. Applying these to the Table 45 macros yields 3933.2 Cal. With independently nearest-gram macro rounding the compatible energy lies in [3924.45,3941.95], consistent with printed 3935 under nearest-five-Cal rounding. It is not consistent with 3825 if the same macros and factors are assumed. This is an internal check, not independent proof of the earlier numbers. Prose and table may represent different calculations or a printing error; original needed.

## Branch-invariant efficiency contrast
For a normalized quantity q and cost c, q/c is invariant to a common change of the equivalent-day denominator if both derive from the same unrounded totals. From study 31 to 180, energy per cent increases 7.06–10.14% across the two printed branches, while protein per cent decreases 4.06–5.97%. Nominal normalized spending falls 14.78%; normalized energy falls 6.14–8.77% and protein falls 18.24–19.87%. These are discrete scenario extrema, not confidence intervals or bounds on every possible original value.

Illustrative rounding sensitivity: allow baseline cost ±0.5 cents, endpoint cost ±0.05 cents, protein ±0.5 g, energy ±2.5 Cal, independently. For the energy-per-cent ratio final/baseline, the lower bound is (3587.5/19.65)/(3937.5/22.5)>1; for protein-per-cent the upper bound is (121.5/19.55)/(147.5/23.5)<1. Thus both directions survive both channels under this particular uncertainty model. This does not establish diet adequacy, individual intake, or causal effects of income and prices.

## Itemized cost cross-check for washerwoman
Printed line items on pp.17,19–20 were re-read, including 159 onions 4 cents and canned salmon 40 cents; OCR has misleading digits. Study 161 Table 8 (p.20) corroborates pork chops 25, crackers 14, green vegetables subtotal 17 excluding canned corn, and potatoes 22. Best provisional item transcription, in order within each food group, is in the companion script. Study 159 sums to 490 cents (animal 259, vegetable 231); study 161 sums to 492 cents (animal 286, vegetable 206). The 161 string-bean cell is visually soft; a 6-cent alternate OCR reading raises the total to 493. Table 8 supports the 5-cent reading; alternate pork chop OCR 26 conflicts with Table 8's 25. The 159 totals give 16.333 cents/equivalent day and the 161 preferred total 14.471; both reproduce printed 16.3 and 14.5 to nearest tenth. Raw printed item totals therefore independently support the modest upward direction previously inferred from rounded daily cost products (489 to 493), not its exact magnitude: preferred increase 2 cents, alternate bean reading 3 cents. This is not a receipt audit: whole-cent reported items can already be rounded. Other households' item totals not certified in this run. Do not generalize the result to cash income or individual consumption.

## Reproduction and next step
Run `node research/rec044c_atwater_baseline.js`. The script preserves both baseline readings, exact integer comparisons for the rounding model, and the itemized cost vectors. Next: obtain Bulletin 46 p. containing study 31; compare original macronutrients, energy convention and equivalent meal counts. If access remains blocked, close this line provisionally and pursue a different archival question. No claim of novelty, personal identity, or recovered raw records.
