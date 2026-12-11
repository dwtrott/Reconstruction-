# REC-072 — Du Bois's family-size denominators and lost co-residence links

Date: 2026-12-10. Status: bounded pilot; primary table visually checked; footnote checked in later reproductions; no recovery of individual assignments.

## Question and prior work

W. E. B. Du Bois, *The Philadelphia Negro: A Social Study* (Philadelphia, 1899), chapter XI, section 27, pp. 164–165, distinguishes family units from residential groups containing lodgers. Can the reported family-size distribution support the comparison to city census families when household links are absent? This differs from REC-029/029B (Georgia visualizations) and REC-014 (Eaton's separate domestic-service report).

## Provenance

- Original edition bibliographic record: https://www.loc.gov/item/05033530/ (LCCN 05033530).
- Printed p. 164, visually read from scan page 218: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/The_Philadelphia_Negro_A_Social_Study.djvu/page218-1920px-The_Philadelphia_Negro_A_Social_Study.djvu.jpg . The page visibly gives all 15 counts, the grouped percentages, and three means. Wikisource OCR is explicitly problematic and corrupts several counts (https://en.wikisource.org/wiki/Page:The_Philadelphia_Negro_A_Social_Study.djvu/218); it is not the numerical authority.
- Schocken 1967 text rendered by Alexander Street, PDF pages 57–58 and 67 (one-based), visually checked: https://blackfreedom.proquest.com/wp-content/uploads/2020/09/dubois8.pdf#page=57 ; comparison on p. 58; notes 143–144 on p. 67. Note 144 gives 1675 directly rented homes and explains ambiguity of sub-renting. The 1996 edition's CUNY digital chapter (note 2) independently corroborates that reading: https://cuny.manifoldapp.org/read/the-philadelphia-negro/section/293c8a0c-8891-4586-b11f-3404cd39c1c3 . These editions may share a common source and are not independent measurements.
- Original scan p. 165 (page 219) and two Archive.org PDF URLs could not be opened. Hence original footnote glyph verification is pending; do not call the 5.08 discrepancy a conclusively established first-edition arithmetic error.
- Prior scholarship: Boddie and Hillier (2022), "The Making and Re-making of The Philadelphia Negro," Digital Humanities Quarterly 16(2), https://rlskoeser.github.io/dhqwords/vol/16/2/000609/ ; https://www.dubois-theward.org/Narrative/Recreate . The researchers report that original individual and household records are not known to survive and reconstruct the neighborhood with the 1900 census and property maps. Their work is prior, distinct, and useful external evidence; 1900 is a proxy, not a recovery of 1896 links. See also https://www.dubois-theward.org/Explore/Mapping . A broader quantitative study: https://www.cambridge.org/core/journals/du-bois-review-social-science-research-on-race/article/quantitative-inquiry-in-the-early-sociology-of-w-e-b-du-bois/2EECBC6F5801A6565AAEEF87B47A3674 .

## Recovered numerical table and closure

Family size 1–15 respectively: 171, 1031, 470, 327, 183, 106, 76, 28, 25, 13, 2, 4, 3, 1, 1. All 15 family-count times size products agree with the printed member column, summing to 7751 across 2441 family units (including 171 singletons). Adding 1924 single lodgers gives 9675 surveyed people. Lodging families were counted as family units rather than single lodgers. These are the study's counts, not a complete independent census of all city residents.

| Statistic | Printed | Recomputed |
|---|---:|---:|
| Members/family units | 3.18 | 3.175338 |
| Including single lodgers/family units | 3.96 | 3.963540 |
| Population/directly rented homes (note 144) | 5.08 | 5.776119 |

At fixed numerator 9675, the complete positive integer denominators compatible with 5.08 under nearest-hundredth rounding (half-up) are 1903, 1904, 1905, 1906; none equals 1675. This is a conditional conflict between the original printed mean and the later reproduced note, not a proposed correction. Check original p. 165 and the chapter XV housing tables before deciding between a denominator typo, mean typo or differing coverage.

Grouped percentages: the actual counts for sizes 1, 2, 3–6, 7–10, 11+ are 171, 1031, 1086, 142, 11. Recalculated percentages 7.0053, 42.2368, 44.4900, 5.8173, 0.4506; the original gives 7.0, 42.2, 44.3, 5.8, 0.7. Two fail nearest-tenth rounding (44.3 vs 44.5; 0.7 vs 0.5). These are verified printed discrepancies, not necessarily independent data errors; the published percentages sum to 100, as do the recalculated rounded percentages. Keep counts and printed percentage channels separate. The original printed table is internally consistent at the count level.

## Constructive co-residence nonidentification

Du Bois himself cautioned that his comparison of family units with census-family groups exaggerates the relative prevalence of small families. The mathematical question here is whether the direction of the large-group contrast is identified by the selected surviving aggregates. It is not. Conditional model: exactly 1675 nonempty residential groups, each containing at least one entire original family unit; no splitting of family units, all 1924 singleton lodgers assigned to these groups, occupancy at most 15 (illustrative, not a measured historical cap). No use of address-level data, rent categories, family relationships, room counts or other historical constraints; these might rule out the constructions. Residential groups are a simplified surrogate for census families, not a claim about the historical census definition.

Both witnesses use identical initial family assignments: pair 470 size-two with size-three units; pair 31 singleton with size-two units; pair 530 remaining size-two units into 265 pairs; place every other family unit alone. Exactly 766 mergers, 1675 groups and 7751 members. Thus the base occupancy histogram is [140,0,31,592,653,106,76,28,25,13,2,4,3,1,1] for sizes 1–15.

- Low: assign singleton lodgers to groups below seven, up to six occupants, in deterministic order. 153 groups of seven or more (9.1343%).
- High: select 500 largest groups below seven; bring them to seven using singleton lodgers, then distribute remaining lodgers among groups already at seven or more, up to 15. 653 groups of seven or more (38.9851%).
- Final histograms (sizes 1–15): low [0,0,0,261,184,1077,76,28,25,13,2,4,3,1,1]; high [140,0,31,592,259,0,447,28,25,13,2,4,4,1,129].

Both exactly preserve family-size counts, all persons and lodgers, group count, and the stipulated maximum occupancy. Both have the same mean 9675/1675. They lie on opposite sides of the city's published 23.42% census-family share at size >=7 (21.09+2.33, from p. 165 as reproduced in Alexander Street PDF p. 58). The original family-unit share from counts is 153/2441=6.2679%. This is a witness of nonidentification under the selected relaxed constraints, not sharp bounds, representative samples, or an assertion that either scenario occurred. The high witness concentrates residual lodgers in some already-large groups and the low witness leaves no groups smaller than four, further emphasizing their synthetic nature. Other recorded housing constraints have not been imposed. No inference about racial differences or causal claims follows.

## Reproduction and next steps

Run `node research/rec072_dubois_families.js`. The exact integer rounding checks and constructive assertions ran in a JS runtime before upload. Standalone Node was not used. The script enumerates denominator candidates and checks inventory conservation, occupancy cap, totals and reversal. No statistical confidence intervals are claimed. Scholarly novelty of this particular arithmetic/witness audit is not established.

Next: obtain original printed p.165; cross-check chapter XV rent and crowding counts and its definition of directly rented homes; investigate whether WARD's GIS/census data permit a separate 1900 validation under explicitly harmonized definitions. Do not infer named 1896 residents or fabricate lost links. Stop at this pilot until additional evidence is available.
