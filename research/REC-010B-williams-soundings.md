# REC-010B — Williams's thermometrical navigation: paired sounding audit

Date: 2026-12-06. Status: bounded facsimile-verified pilot; not a navigation method.

## Selection and provenance

REC-010 reconstructed Franklin's thermal records. This follow-up evaluates a specific empirical implication of Jonathan Williams Jr., *Memoir ... on the Use of the Thermometer in Discovering Banks, Soundings, &c.*, read 19 Nov 1790, printed in Transactions of the American Philosophical Society 3 (1793), pp. 82–100, [DOI 10.2307/1004854](https://doi.org/10.2307/1004854). [Public-domain facsimile](https://upload.wikimedia.org/wikipedia/commons/f/f9/Memoir_of_Jonathan_Williams%2C_on_the_Use_of_the_Thermometer_in_Discovering_Banks%2C_Soundings%2C_etc._%28IA_jstor-1004854%29.pdf). Visually inspected printed pp. 92–95 (PDF zero-based indices 13–16). Journal C is Falmouth to Halifax, D Halifax to New York, both on Chesterfield in 1790. Williams proposed shallower water was generally cooler, emphasizing relative temperature rather than an absolute threshold; he explicitly discussed exceptions and currents. The editorial note p. 90 says nautical particulars were suppressed in publication; this is not the original complete log. Neither soundings nor temperatures are independently calibrated here.

## Data and selection

Companion rec010b_williams.js records 10 journal C and 16 journal D paired surface-water temperatures (F) and reported bottom depths (fathoms) from the tables. Entries with notes clearly paired to a row or an explicit dated/time footnote are included; D July 26 03 uses ditto depth 32 from preceding midnight, corroborated by prose p. 95. D July 28 20 uses 65 as printed. D July 29 04, July 29 22, July 30 20 and July 31 03 use dated footnotes p. 94. D July 25 16 (55 F) has no explicit sounding, excluded. The two explicitly quantified no-bottom attempts associated with temperature rows (C July 12 20, 55 F, 110 fathoms of line; D July 24 18, 57 F, 80) are separately retained, not treated as exact depths or necessarily strict lower bounds (line angle, lead and current matter). Other attempts without a matched numeric pair, including the interrupted July 7 cast and suspect July 6 cast in the prose, excluded. No interpolated observations.

## Rank-order comparison

For each unordered pair, classify the product of differences in reported depth and temperature as positive (concordant), negative (discordant), or zero (tie). Report the fraction concordant among non-tied pairs; this is descriptive, not a p-value, accuracy, or independent-pair estimate.

| Journal | n | Concordant | Discordant | Tied | Concordance among non-ties |
|---|---:|---:|---:|---:|---:|
| C | 10 | 22 | 15 | 8 | 59.46% |
| D | 16 | 93 | 19 | 8 | 83.04% |
| Pooled | 26 | 194 | 96 | 35 | 66.90% |

Cross-journal pairs contribute 79 concordant, 62 discordant, 19 ties. Pooling changes the mix and may confound regional/seasonal differences. The same-direction tendency is present but far from deterministic. These voyages are selected and the measurements serially dependent. No inference that D's relationship is intrinsically stronger or that the hypothesis predicts unseen voyages.

## Constructive nonidentification

A deterministic estimate f(T) of reported depth from the recorded absolute temperature cannot fit all exact pairs. If the same input x occurs at outputs y_min and y_max, the triangle inequality gives max(|f(x)-y_min|, |f(x)-y_max|) >= (y_max-y_min)/2. The midpoint attains this bound for that group. In C, 53 F corresponds to 13, 35, 42 and 56 fathoms. Thus any deterministic absolute-temperature-only estimator has worst-case error >=21.5 fathoms (in recorded depth) on these observations alone. This is a finite-data minimax bound, not a physical depth uncertainty interval. Conversely, C has 47 and 54 F at 40 fathoms and D has 53, 56 and 60 F at 32 fathoms: any deterministic depth-only temperature model has worst-case error >=3.5 F in each journal. These bounds treat recorded values as exact and do not rule out a multivariate or local-gradient method.

D's same-depth example is particularly useful: July 25 midnight 60 F at 32 fathoms, July 26 03 53 F at the same reported depth, after tacking northward (p.95). Williams himself observed alternating temperature changes with tacks and little change in depth; he attributed them to proximity to the Gulf Stream. The quantitative bound is a modern restatement, not discovery of the physical observation. It does not identify the current as causal, and modern bathymetry, instruments and precise tracks were not examined. An absolute-temperature threshold also cannot separate the exact shallower C July 14 noon reading 61 F at 60 fathoms from the cooler 55 F at the July 12 no-bottom attempt; even the latter is an imperfect depth label. Williams explicitly disclaimed universal absolute thresholds, so this is not a refutation of his relative-temperature method.

## Table vs prose

C p.92 records 47 F July 8 18 without a sounding on that row, then 47 F at 40 fathoms July 9 08. P.93 associates the 40-fathom sounding with July 8; it may be a compressed account or different cast, not necessarily a typographical error. P.92 reports 61 F at noon July 14 and 60 fathoms, while p.93 describes 65 fathoms and the same depth at noon after 57 F earlier. Retain the printed table values; do not silently harmonize. D p.94 records 62 F at 50 fathoms July 26 16, while p.95 reports 62 F at 46 fathoms at approximately 5 pm; times differ, so these need not conflict. If swapping C July 14 depth from 60 to 65, rank result and repeated-input bound are unchanged (no other depth lies between 60 and 65). Swapping D July 26 depth from 50 to 46 likewise leaves rank and bound unchanged.

## Scope and next steps

The history and limitations of thermometric navigation are established, e.g. [Mapping Ocean Currents, Open Rivers](https://openrivers.lib.umn.edu/article/mapping-ocean-currents/); [William Strickland, 1802, On the Use of the Thermometer in Navigation](https://doi.org/10.2307/1004982) is a promising separate primary-source comparison. Novelty of these exact descriptive computations is unestablished. No claim of a new physical phenomenon. The 1786 Franklin disputed page remains unresolved; this run prioritized Williams's accessible facsimile. No full log or modern bathymetric match attempted; independent transcription review outstanding. Reproducibility: node research/rec010b_williams.js; fetched committed function executed with assertions passing in JS runtime, standalone CLI not separately run. No purchases. Next: inspect Strickland's counterevidence and compare explicit paired observations before treating temperature gradients as predictive.
