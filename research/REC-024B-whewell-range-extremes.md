# REC-024B — Tidal-range extremes, source disagreement and observation-window bias

Date: 2026-12-08. Status: completed bounded digital-extraction pilot; historical facsimile confirmation pending.

## Scope and provenance

Following REC-024, choose a new field rather than reusing the cotidal calculations: Table X, printed p. 324, of William Whewell, *Researches on the Tides—Sixth Series*, Philosophical Transactions 126 (1836), 289–341, [JSTOR 108036](https://www.jstor.org/stable/108036). The page runs from district 60b Mannin Bay through 68b Ballintrae. Include all 57 named rows, including blanks, without selection by result. The first extraction is [Wikimedia/JSTOR scan, indexed page 65](https://upload.wikimedia.org/wikipedia/commons/6/6b/Researches_on_the_Tides._Sixth_Series._On_the_Results_of_an_Extensive_System_of_Tide_Observations_Made_on_the_Coasts_of_Europe_and_America_in_June_1835_%28IA_jstor-108036%29.pdf#page=65). The second is the ETH-Bibliothek copy [doi:10.3931/e-rara-112728, PDF page 37](https://www.e-rara.ch/download/pdf/29050449.pdf#page=37), machine-readable table rows (the rendered indexed extraction was accessed in full). Direct page screenshot attempts for both failed. Thus neither digital extraction is authoritative, and both may share errors. The row-level alternatives in the accompanying script preserve numeric readings, not dates or commander names. Station labels are aligned by row sequence and abbreviated names, not modern geographic coordinates.

In section 20, p. 300, Whewell already notes that 1835 greatest ranges generally exceed 1834 and anticipates differences from lunar declination/parallax. This pilot does not claim discovery of that historical observation. It quantifies a related statistic, the spread of recorded range extrema, and the sensitivity to digital extraction disagreement. See [section 20](https://upload.wikimedia.org/wikipedia/commons/6/6b/Researches_on_the_Tides._Sixth_Series._On_the_Results_of_an_Extensive_System_of_Tide_Observations_Made_on_the_Coasts_of_Europe_and_America_in_June_1835_%28IA_jstor-108036%29.pdf#page=12).

## Method and results

Let G_y and L_y be greatest and least recorded within-tide ranges (high minus low) in year y, in integer inches. Define S_y=G_y-L_y, and D=S_1835-S_1834. This is a spread of observed ranges, not mean sea level or a harmonic constituent. Blanks remain missing. Complete-case counts:

| Statistic | Wikimedia extraction | ETH extraction |
|---|---:|---:|
| Complete rows | 48 | 53 |
| Greatest range increased | 43 | 46 |
| Least range decreased | 47 | 51 |
| Spread increased | 47 | 52 |
| Spread decreased | 1 | 1 |
| Median spread change (inches) | 32 | 32 |
| Sum of spread change (inches) | 1474 | 1678 |

There are 29 of 57 aligned rows with differing numeric readings or missingness. Of 25 identical complete rows, 24 have D>0. All comparisons are calculated from the preserved alternatives, not repaired or averaged.

Downing's Bay is the only negative complete row in each extraction: (G34,L34,G35,L35)=(158,68,138,69) inches, giving D=-21 inches. This agreement is a priority facsimile-check lead, not independently authenticated historical evidence.

Several disagreement patterns are consistent with row assignment or digit errors rather than real contradictions in the printings. For example the first extraction assigns (6 ft 9 in, 3 ft 8 in, 7 ft 2 in, 2 ft 3 in) to Moville, while the second assigns it to Couldaff Glebe. The next two quadruples also shift by a row between the labels. Old Head and Bellmullet have complete pairs in ETH but not Wikimedia. No historical correction is adopted. Dates were not reconciled; do not use this dataset for timing or geographic mapping.

## Exact conditional robustness

Among 47 rows complete in both extractions, 46 have strictly positive D under either choice of whole row even with independent +/-0.5 inch perturbation of each of the four readings. The error in D is at most 2 inches by the triangle inequality. Treating all 10 remaining rows as unresolved (including one common negative row among the 47 shared, hence 11 rows not guaranteed positive in the full 57), at least 46/57 = 80.70% of page labels are positive under this model. This is a deterministic conditional bound, not a confidence interval. It allows independent choice of whole extraction per label, not arbitrary cross-cell combinations or unconstrained shifts.

For the shared 47 rows, choose each row's D from either extraction independently. Exact sums of minima and maxima are 1377 and 1534 inches. Including the independent half-inch perturbations, the mean D is constrained to [(1377-94)/47, (1534+94)/47] = [27.2979,34.6383] inches. These bounds are conditional on label alignment and the error model. They do not guarantee physical validity of the original numbers.

## Observation-window counterexample

The primary source introduction says the June 1834 campaign lasted a fortnight, while the scheduled June 1835 observations spanned June 8–28 (21 calendar days). Per-station completeness and exact endpoints are not established. If A is a finite set of ranges and B contains A, max B >= max A and min B <= min A, so spread(B) >= spread(A). A constructed example: A={60,120} inches; B=A union {48,140}; the spread increases from 60 to 92 inches (+32), with no change to the underlying process required. For two separate random samples of sizes n<m from an identical distribution, a nested iid coupling proves stochastic dominance of the larger sample's spread: use the first n draws versus all m draws. Actual tides are temporally dependent and the surveys are not nested, so this coupling is an illustration of a sampling mechanism, not a fitted model. The observed 32-inch median is not evidence of a physical year-to-year change without matched windows and lunar/environmental controls.

## Archive trail and limits

Whewell's p. 307 records deposition of both original coastguard registers, foreign returns and derivative tables at the Admiralty [primary source](https://upload.wikimedia.org/wikipedia/commons/6/6b/Researches_on_the_Tides._Sixth_Series._On_the_Results_of_an_Extensive_System_of_Tide_Observations_Made_on_the_Coasts_of_Europe_and_America_in_June_1835_%28IA_jstor-108036%29.pdf#page=48). However the [UKHO 2019 archive catalogue, printed p. 214](https://assets.publishing.service.gov.uk/media/5d2dc667e5274a14e426cff3/20171221_Collections_level_catalogue_by_Welsh_and_Webb.pdf#page=214) (page image inspected) reports very limited survival of original pre-1950 tidal observations and identifies HH, OD and SFD 8 as possible series. This is evidence of a preservation obstacle, not confirmation the specific registers were destroyed. A genuine surviving related raw-data lead is [Royal Society MA/156/1](https://makingscience.royalsociety.org/items/ma_156_1/tidal-observations-at-liverpool-england-by-henry-mangles-denham), Denham's Liverpool 1834 journal with half-hourly entries and monthly abstracts; catalogue only, not the Whewell Irish registers. Next: prioritize image verification of Table X and Tables III/V, then a matched-window analysis on surviving raw data, starting with Denham as a methodological control. No archive contact sent. The 2019 review [doi:10.1029/2018RG000636](https://doi.org/10.1029/2018RG000636) already calls for historical tidal data archaeology. Scholarly novelty of the particular audit and bounds is unestablished.

## Reproduction

Run `node research/rec024b_whewell_ranges.js`. The audit function was executed before committing; standalone Node execution not separately tested. The code contains both provisional extractions, integer-inch conversion, complete-case summaries and exact source-choice bounds. Do not interpret as modern navigational or tidal prediction data.
