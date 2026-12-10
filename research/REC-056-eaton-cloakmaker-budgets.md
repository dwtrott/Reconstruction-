# REC-056 — Isabel Eaton's cloakmaker budgets: aggregation and calendar conventions

**Date:** 2026-12-10. **Status:** bounded textual-source pilot; page-image verification pending. Related to REC-014 (same investigator, different survey) and REC-044 (household budgets); this is a distinct study. No claim of scholarly priority.

## Provenance and source checks

Isabel Eaton, “Receipts and Expenditures of Cloakmakers in Chicago, Compared with Those of That Trade in New York,” in Residents of Hull-House, *Hull-House Maps and Papers* (New York: Thomas Y. Crowell, 1895), printed pp. 79–88. Library of Congress [LCCN 04003818](https://lccn.loc.gov/04003818). University of Illinois scan, [pp. 79–87, PDF p. 95–103](https://libsysdigi.library.illinois.edu/oca/Books2008-08/hullhousemapspap00newy/hullhousemapspap00newy.pdf#page=95); [p. 82](https://libsysdigi.library.illinois.edu/oca/Books2008-08/hullhousemapspap00newy/hullhousemapspap00newy.pdf#page=98). Northwestern digitization: [p. 81](https://homicide.northwestern.edu/docs_hc/pdf/Hull-House-Maps-and-Papers-1895.pdf#page=91), [p. 82](https://homicide.northwestern.edu/docs_hc/pdf/Hull-House-Maps-and-Papers-1895.pdf#page=92), [p. 83](https://homicide.northwestern.edu/docs_hc/pdf/Hull-House-Maps-and-Papers-1895.pdf#page=93), [p. 87](https://homicide.northwestern.edu/docs_hc/pdf/Hull-House-Maps-and-Papers-1895.pdf#page=97). Both accessible textual extractions agree on the p. 82 numerical table and p. 87 deficit inputs. Direct PDF retrieval/page screenshots failed, so printed discrepancies remain candidates until images are checked. Different OCR channels are not independent historical witnesses. Alternative scan: [Open Library OL14013937M](https://openlibrary.org/books/OL14013937M/Hull-House_maps_and_papers), Internet Archive hullhousemapsan00unkngoog; not inspected visually.

Context: [2022 historical assessment, Font-Casaseca](https://doi.org/10.1093/oxfordhb/9780197544518.013.13); [Northwestern Florence Kelley project](https://fk-sandbox.library.northwestern.edu/historical/hullhouse/). These sources establish the broader survey context, not the arithmetic results below. Search for the exact numbers did not establish whether the specific audit has appeared before.

## Observations

Eaton distinguishes wages during an employed week from annual income divided by 52. Her NY summary is based on 150 schedules; Abram Bisno's Chicago account refers to 250 union wage record books, and the later Hull-House October 1894 schedule sample has 100 records. The populations, periods, and kinds of income are not necessarily equivalent.

p. 79: NY regular weekly wage 11.65, annual family income 323.07, annualized weekly income 6.21; depression values 4.92, 127.92, 2.46 respectively. The ratio annual income/weekly wage is 27.73 and 26 respectively, NOT identified mean weeks worked because income sources and aggregation differ. p. 81: annual food 291.20, clothing 56.24, rent 123.72; family size 4.4. p. 82 Chicago table, dollars:

| Group | Annual income | Employed-week wage | Annualized weekly income |
|---|---:|---:|---:|
| Machine workers | 430.00 | 12.28 | 8.27 |
| Hand workers | 325.00 | 9.29 | 6.25 |
| Girl finishers | 236.25 | 6.75 | 4.54 |
| Reported overall | 330.42 | 9.44 | 6.35 |

p. 81 describes the first two annual means as approximate and p. 82 calculates the finishers' annual income from a weekly wage. It is not established that all three categories were present in the 250 wage books, or that the weekly and annual entries were calculated independently.

The p. 83 digital reading of present wage is 0.59 in Illinois extraction versus 9.59 in Northwestern extraction; both agree on 335.65 annual. 9.59 × 35 = 335.65, supporting (not proving) the latter if the 35-week convention is intended. Other p. 83 OCR headings/values remain ambiguous (e.g. 1.38 versus 4.38); do not repair them without image. At p. 82, 430/35 = 12.285714..., which would round to 12.29 rather than 12.28; approximate annual mean or truncation may explain it. No authorial-error claim.

## Aggregate reconstruction

All three reported overall columns match the rounded *unweighted* mean of the three displayed occupational means (330.4167, 9.44, 6.3533). Equal weights cannot correspond to integer counts in a 250-person population. But this does NOT prove an unweighted averaging procedure.

Conditional on a common cohort of 250 and three disjoint exhaustive groups, treat displayed subgroup means as exact and aggregate figures as rounded half-up to cents. With integer counts a,b,c, a+b+c=250, enumerate all C(252,2)=31,626 assignments, including zeros as a conservative superset. In integer cents the aggregate column j satisfies 250(2t_j-1) <= 2 sum(n_i v_ij) < 250(2t_j+1). Exactly two assignments satisfy all three columns:

| Machine | Hand | Finishers | Annual mean (dollars) |
|---:|---:|---:|---:|
| 56 | 143 | 51 | 330.415 |
| 67 | 119 | 64 | 330.420 |

If subgroup and aggregate entries are both nearest-cent rounded, each column's latent weighted mean can shift by up to half a cent. The necessary and sufficient intersection criterion under independent latent column means is abs(sum(n_i v_ij)-250t_j) < 250, adding (78,95,77), with displayed weighted annual mean 330.425. This relaxed result does not enforce common annual/weekly derivations or integer individual payroll totals. Both enumeration results are conditional, not recovered employment counts; original descriptions of approximate means make cent precision an especially strong assumption.

## Household budget and calendar audit

NY cost 291.20+56.24+123.72=471.16; subtract 323.07 gives deficit 148.09 (agrees with p. 87). The Chicago p. 82 expenditure for family men is 440.04; p. 87 gives weekly food/clothing 7.15, monthly rent 8.47, monthly total 37.07, and annual deficit 114.42. The same text uses 330.42 as the income comparator.

| Chicago interpretation | Annual costs | Deficit | NY deficit minus Chicago deficit |
|---|---:|---:|---:|
| p. 82 reported annual family expenditure | 440.04 | 109.62 | 38.47 |
| p. 87 monthly total × 12 | 444.84 | 114.42 | 33.67 |
| 52 weeks of 7.15 plus 12 months of 8.47 | 473.44 | 143.02 | 5.07 |

37.07=4×7.15+8.47 exactly. Annualizing that monthly estimate counts only 48 weeks of food/clothing: 28.60 dollars less than a 52-week year. The two historical expenditure channels differ by 4.80 dollars; whether the underlying budgets or rounding conventions differ is unresolved. Neither the corrected annualization nor the historical arithmetic is an observed Chicago household budget.

Additional explicit sensitivity: assume linear per-person transfer of NY food/clothing cost 347.44/year to the Chicago family size 4.77 from 4.4 (not necessarily Eaton's actual procedure), plus Chicago annual rent 101.64. Chicago deficit becomes 147.876545..., only 0.213455 below NY. At fixed NY family size 4.4 the comparison crosses at Chicago size 4.7727032. Allowing the displayed family sizes to stand for ordinary rounded values (4.765–4.775 and 4.35–4.45), holding dollars fixed, gives limiting Chicago deficits 143.254067 and 152.605287; both orderings attainable inside the intervals. Not a sampling confidence interval; linear scaling is a deliberately simple sensitivity assumption, not equivalence-scale science. Household size and sample discreteness are not enforced here.

## Consequence and limits

The historic conclusion about a Chicago budget advantage is highly dependent on calendar arithmetic and cost-transfer assumptions. The reported employed-week wage ranking (NY 11.65 > Chicago 9.44) is opposite the reported annual income ranking (NY 323.07 < Chicago 330.42); these are different measurement endpoints and cohorts, not an identified city treatment effect. The archival record preserves a useful distinction between earnings rates, employment duration, and annual household resources. Holbrook's map notes (pp. 7–9, [Northwestern p. 7](https://homicide.northwestern.edu/docs_hc/pdf/Hull-House-Maps-and-Papers-1895.pdf#page=17)) likewise explicitly annualize employment-adjusted earnings, then sum family members. Her map proportions do not encode total population density. Do not infer family counts or wage distributions from colored geographic area alone.

## Reproduction and next steps

Run `node research/rec056_cloakmakers.js`. The exact integer enumeration and budget assertions were executed in a JavaScript runtime before upload; no separate standalone Node invocation was performed. Recover original images of pp. 79–87 (IU Indianapolis [catalogue](https://cdm17475.contentdm.oclc.org/digital/collection/PRO/id/25785/) and alternate scan above). Verify p. 83's headings and figures, distinguish wage-book composition from constructed table, and search surviving Bisno/union records or schedules for actual group denominators. The [1894 federal slum report](https://www.loc.gov/item/04018110/) is a separate promising primary source for the map survey, not a substitute for the cloakmaker schedules. Avoid merging their cohorts. Pause this pilot pending stronger archival evidence.
