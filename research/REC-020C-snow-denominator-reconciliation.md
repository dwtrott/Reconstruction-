# REC-020C — Snow and Simon: reconciling the 10,000-person discrepancy

Date: 2026-12-07. Follow-up to REC-020 and REC-020B. Status: facsimile-level reconciliation and conditional sensitivity analysis; not a new causal identification result.

## Sources and method

* John Simon, *Report on the Last Two Cholera-Epidemics of London*, 1856, Table II pp. 20–21, Table III pp. 22–25, Table IV pp. 26–27. [IA b24399395](https://archive.org/details/b24399395); [facsimile PDF](https://upload.wikimedia.org/wikipedia/commons/8/80/Report_on_the_last_two_cholera-epidemics_of_London%2C_as_affected_by_the_consumption_of_impure_water_%3B_addressed_to_the_Rt._Hon._the_President_of_the_General_Board_of_Health_%28IA_b24399395%29.pdf). Visually inspected zero-based PDF pages 24–26, 28, 30.
* John Snow, “Cholera and the Water Supply in the South Districts of London in 1854,” *Journal of Public Health and Sanitary Review* (October 1856), pp. 239–257; Tables I–V pp. 251–255. [IA b30477013](https://archive.org/details/b30477013); [facsimile PDF](https://upload.wikimedia.org/wikipedia/commons/d/de/Cholera_and_the_water_supply_in_the_south_districts_of_London_in_1854_%28IA_b30477013%29.pdf). Visually inspected zero-based PDF pages 12, 14, 16. Cross-check [Gutenberg 66507](https://www.gutenberg.org/cache/epub/66507/pg66507-images.html), Tables III–VI. Simon and Snow are not independent observations of the supplied population: Snow explicitly uses the Board of Health data.
* Context: Koch & Denike (2006), [Social Science & Medicine 63, 271–283](https://www.medicine.mcgill.ca/epidemiology/hanley/c609/material/SnowCholera/koch-denike-ssm-2006.pdf); Thomas S. Coleman (2024), [doi:10.1016/j.socscimed.2024.116612](https://doi.org/10.1016/j.socscimed.2024.116612), [abstract](https://pubmed.ncbi.nlm.nih.gov/38308960/), explicitly disputes Koch & Denike's criticism of Snow's methods and altered data. This is important counterevidence to the framing in REC-020. The Coleman full paper was not independently audited here. No novelty claim.

## Reconciliation

Simon Table II p.21 and Table IV p.27 print 44,982 S&V-supplied people in Lambeth district (8,077 houses). Table II prints 257,625 aggregate S&V population. Snow Tables III–V print 54,982 and 267,625 respectively, with identical house counts and Lambeth Company populations. The other nine entries in the district population column (including unidentified houses) agree. These are actual printed differences, not merely electronic transcription artifacts.

Simon's own earlier-level Table III p.23 contains the following component estimates; the labels are on p.22. Kennington 1's leading digit is faint, but the house count and 6.1 occupancy, plus Snow Table I's clear 15,775, corroborate the reading. Preserve the printed 7,874 for Kennington 2 rather than silently repairing it.

| Subdistrict / stratum | S&V houses | S&V estimated persons | Lambeth houses | Lambeth estimated persons |
|---|---:|---:|---:|---:|
| Waterloo 1 | 438 | 3548 | 1474 | 11939 |
| Waterloo 2 | 864 | 7171 | 1510 | 12533 |
| Lambeth Church 1 | 415 | 3113 | 2117 | 15878 |
| Lambeth Church 2 | 1124 | 7868 | 2289 | 16023 |
| Kennington 1 | 2586 | 15775 | 444 | 2708 |
| Kennington 2 | 1206 | 7874 | 986 | 5620 |
| Brixton | 310 | 1922 | 1509 | 9356 |
| Norwood | 0 | 0 | 160 | 1066 |
| Streets without deaths | 1134 | 7711 | 1274 | 8663 |
| Sum | 8077 | 54982 | 11763 | 83786 |

All four component sums match Snow's district summary exactly. The S&V district total of 54,982 is therefore supported by Simon's own printed components, including the otherwise omitted zero-death street stratum. The 44,982 total is inconsistent with that aggregation by exactly 10,000; the same difference propagates to Simon's overall total. Correcting just the district subtotal reconciles both levels. This is strong evidence of a subtotal error and its propagation, not proof of which person made it or whether the component population estimates were accurate. Table IV repeats the discrepancy in its restricted five-district summary. No original worksheets or contemporary correction were obtained.

REC-020's two candidate printed rates are also visible in Snow's Table III facsimile p.253: Lambeth district S&V 32.8 with 176/54,982 (recomputed 32.01 per 10,000); Wandsworth district Lambeth Company 3.3 with 1/3,870 (2.58 per 10,000). They are arithmetically inconsistent with the displayed counts and denominators, not necessarily with an undocumented calculation method. The first rate does not imply 44,982 either. Do not silently alter those counts or rates.

## New robustness result

Use REC-020's fixed classified and unclassified counts (early S&V 1263, Lambeth 98, unknown 22; late 2443, 313, 601). For each denominator pair (p=S&V, q=Lambeth), the exact worst-case ratio bounds are q*a/[p*(b+u)] and q*(a+u)/(p*b). Compare early and late using independently chosen denominator pairs from four documented alternatives. The supplementary Simon estimates (p=268171, q=166906) are included as a stress test, not evidence that the population actually changed in this way.

| Denominator source | p | q | Early bounds | Late bounds |
|---|---:|---:|---:|---:|
| Simon printed | 257625 | 171528 | 7.00760–8.73020 | 1.77961–6.47511 |
| Snow district total | 267625 | 171528 | 6.74575–8.40399 | 1.71311–6.23317 |
| Registrar-General, reported by Snow | 266516 | 173748 | 6.86149–8.54818 | 1.74250–6.34011 |
| Simon supplementary estimate | 268171 | 166906 | 6.55062–8.16088 | 1.66356–6.05286 |

All 16 cross-period denominator choices satisfy early lower > late upper, using exact integer cross-products. The smallest early lower bound (6.5506175) exceeds the largest late upper bound (6.4751127). Thus even under independent selection of the historical denominator pairs and adversarial unknown-source allocation, relative disparity must fall by at least 1.1526%. For a single fixed denominator ratio, REC-020's stronger 7.60% bound still applies. Neither is a statistical confidence interval. This finite sensitivity analysis does not cover arbitrary denominator error, misclassified known exposures, changing occupancy, source selection, or causality. Alternative denominator estimates are not independent samples.

## Reproduction and next steps

Run `node research/rec020c_snow_denominators.js` with Node supporting BigInt and Array.at. The component sums and all 16 exact cross-products were executed in an equivalent JavaScript verification; the standalone Node script was not separately run in this session. The source images were inspected by one reader; independent transcription and original worksheets remain desirable. The faint leading digit has cross-source corroboration rather than pristine legibility. Scholarly novelty unestablished; Coleman (2024) is a priority before any manuscript claim. Close the bounded subtotal question pending new evidence, rather than infer historical intent.
