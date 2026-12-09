# REC-044B — Four household observations, two lives in the historical record

Date: 2026-12-09. Status: bounded longitudinal pilot and attribution correction. Extends REC-044 rather than repeating the cross-sectional food-budget audit. Repository research directory, README, open issues and open PRs inspected; no overlapping follow-up found.

## Sources and evidence

W. O. Atwater and A. P. Bryant, *Dietary Studies in New York City in 1896 and 1897*, USDA OES Bulletin 116, 1902. [Library of Congress / BHL](https://doi.org/10.5962/bhl.title.36838), [scanned copy](https://upload.wikimedia.org/wikipedia/commons/4/43/Dietary_studies_in_New_York_city_in_1896_and_1897_%28IA_dietarystudiesin00atwa%29.pdf). Visually inspected printed pp.3,8,16–17,19–20,22–23,36–37 (zero-indexed PDF 8,13,21–22,24–25,27–28,41–42). Explicit repeat links on pp.19,22,36 establish identity within the report, not modern personal identity. The 1898 Bulletin 46 (Atwater and Woods), [catalog and scan locator](https://commons.wikimedia.org/wiki/File:Dietary_studies_in_New_York_City_in_1895_and_1896_(IA_dietarystudiesin46atwa).pdf), contains the earlier carpenter study 31; direct Commons current and historical PDF and IA PDF requests failed. Do not infer its detailed circumstances or include it in the quantitative comparison.

**Correction to REC-044:** the credited field investigator was Dr. Isabelle Delaney, not Isabelle Deane. Both the letter of transmittal (p.3) and introduction (p.8) visibly print Delaney; [second copy, transmittal](https://upload.wikimedia.org/wikipedia/commons/b/bc/Dietary_studies_in_New_York_City_in_1896_and_1897_%28IA_dietarystudiesin116atwa%29.pdf#page=6) corroborates. [Nutrition as a Social Question: 1835–1905, p.159](https://asset.library.wisc.edu/1711.dl/LGYYMGYHOSTFT8B/R/file-9a37f.pdf#page=167) discusses her medical and mission work with archival citations. The archival letters themselves were not examined; no novelty claimed for this attribution. The earlier note is corrected with an explicit audit trail.

## Recovered longitudinal records

Study 159 began July 21, 1896; study 161 began August 6, 1896. Each lasted ten days. A mother aged 38 supported children by washing and cleaning; a daughter living elsewhere contributed toward rent, and a short-term boarder also paid. Three children left during the first observation and the second followed their return. The precise participation roster changed; no assumption of the same eaters. Study 161 reports $5 income during its ten days; study 159 does not provide a comparable total income, so no income-change inference.

Studies 166 and 180 (September 3, 1896 and February 17, 1897) concern the same German-born carpenter family. In 166, the father's potential earnings with steady work were $10/week, the mother received housing for janitorial work, and older children earned wages. In 180, the father's actual earnings were at most $5/week; the son and daughter contributed $7 and $3/week respectively. This is a comparison of reported earning circumstances, not evidence that observed family income halved. The son's age is given as 18 in September and 20 in February; retain as a source inconsistency, not a corrected birth date.

| Study | Printed pages | Start | Equivalent meals | Printed equivalent days | Cost cents/day | Protein g/day | Energy Cal/day |
|---|---|---|---:|---:|---:|---:|---:|
|159|16–17|1896-07-21|90|30|16.3|119|3235|
|161|19–20|1896-08-06|102|34|14.5|101|3590|
|166|22–23|1896-09-03|118|39|20.7|126|3625|
|180|36–37|1897-02-17|123|41|19.6|121|3590|

Each printed day is an adult-male-equivalent unit, not a calendar day. The implied study-period food totals below multiply the published normalized quantities by the printed equivalent days. They are reconstructed products of rounded summaries, not independently verified sums of receipts or measures of individual intake. All observation windows are equal length.

## Results

| Pair | Normalized cost change | Implied total cost | Normalized energy change | Implied total energy change | Normalized protein change | Implied total protein change |
|---|---:|---|---:|---:|---:|---:|
|159→161|−11.04%|489→493 cents|+10.97%|+25.77%|−15.13%|−3.81%|
|166→180|−5.31%|807.3→803.6 cents|−0.97%|+4.11%|−3.97%|+0.96%|

The sign reversal for carpenter-family energy and protein arises because the number of equivalent days rises. Cost reduction per equivalent day does not imply reduced total outlay: for washerwoman, implied total increases. With an illustrative independent nearest-0.1-cent rounding model and fixed printed days, the implied cost change is +0.8 to +7.2 cents for 159→161, and −7.7 to +0.3 cents for 166→180. Thus the latter direction is not identified under this model. Under nearest-5-Cal rounding and fixed days, the carpenter's normalized energy change remains negative (−40 to −30 Cal/day) while implied total energy change remains positive (5615 to 6015 Cal). Protein sign reversal likewise survives nearest-gram rounding (normalized −6 to −4 g/day, implied total +7 to +87 g).

The 166 footnote counts the elder son's ten away lunches as five full-equivalent missed meals. The published equivalent meal total is 118, and its exact division by three is 39 1/3 days, not the printed 39. If each lunch instead counted as one full meal away, the total would be 113, or 37 2/3 days. At fixed total food amount, the exact-meal convention would raise the normalized rate by 118/113 ≈ 1.04425, relative to the half-lunch convention. Relative to the printed integer denominator 39, the factor would be 117/113 ≈ 1.03540. These are counterfactual normalizations, not estimates of what the son ate. The footnote is evidence that denominator construction includes investigator judgment.

## Interpretation and limitations

The observed sign reversals demonstrate that changes in normalized rates and reconstructed total food acquisition are distinct historical questions. The causal effects of employment, household membership, prices and meal patterns cannot be separated from these four records. No names, addresses, diagnoses or invented personal narratives are supplied. Rounded products are not raw household transactions; especially for study 166, the exact-vs-printed denominator convention can alter implied totals. The energy/protein sign-reversal conclusion above uses printed days, not a claim of robust direction under arbitrary normalization. Historical authors' judgments about thrift, adequacy or health are not independently established. No generalization to the city, no scholarly novelty claimed.

Next steps: recover Bulletin 46 study 31 from another catalog, audit raw food line-item totals against both denominator conventions, and extend explicit same-family linkage across the full bulletin; do not match by occupation alone. Reproduce arithmetic with `node research/rec044b_households.js` (no dependencies).

**Follow-up (REC-044C):** The 1902 retrospective prose and summary table yield conflicting numerical readings for study 31. Both are retained in [REC-044C](REC-044C-atwater-baseline-conflict.md), which also provisionally checks the washerwoman's two itemized budgets. The 1898 original remains unavailable; the earlier omission above describes the state of REC-044B, not the current state of the evidence.
