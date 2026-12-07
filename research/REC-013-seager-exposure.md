# REC-013 — D. W. Seager's 1840 photographic exposure guide

Date: 2026-12-06. Bounded primary-source pilot; not a claim of historical priority or novel mathematical theory.

## Provenance and scope

Primary source: *A Full Description of the Daguerreotype Process: As Published by M. Daguerre*, extracted from the American Repertory edited by J. J. Mapes, New York, sold by J. R. Chilton, 1840, printed p. 16 (PDF index 23). Harvard Fine Arts Library copy, digitized by Google, Internet Archive identifier AFullDescriptionOfTheDaguerreotypeProcess. [Facsimile](https://upload.wikimedia.org/wikipedia/commons/1/15/A_Full_Description_of_the_Daguerreotype_Process_-_As_Published_by_M._Daguerre_%28IA_AFullDescriptionOfTheDaguerreotypeProcess%29.pdf#page=24). Cover (PDF index 6) and table visually inspected. The editorial note attributes the table to D. W. Seager, not Daguerre. It explicitly combines observations and analogy, limits applicability to October–February, and describes ordinary city views. It also notes that scene brightness matters. The entries are recommendations, not 35 independent measured exposures.

Context: [Library of Congress timeline](https://www.loc.gov/pictures/collection/dag/timeline.html); [Metropolitan Museum on early American photography](https://www.metmuseum.org/essays/the-daguerreian-era-and-early-american-photography-on-paper-1839-1860). A later reproduction of the same table appears in [Trummer, Light Meters in the Digital Age, p. 13](https://asofp.com/assets/images/ea_files/Trummer_EA.pdf#page=13), whose indexed numeric text agrees (not an independent archival witness; image not inspected). [Humphrey, American Hand Book, 5th ed., 1858, ch. I](https://www.gutenberg.org/files/167/167-h/167-h.htm) independently describes subject reflectance, illumination and plate sensitivity as determinants of exposure; it does not validate the earlier numbers. No scholarly novelty established. No chemical experimentation attempted.

## Recovered table

Weather descriptions below are abbreviated, and times are in minutes. The final time-of-day category is genuinely a range, not a point. All 35 cells were checked against the original printed image by one reader.

| Weather | 8 | 9 | 10 | 11 to 1 | 1 to 2 | 2 to 3 | 3 and after |
|---|---:|---:|---:|---:|---:|---:|---|
| Brilliant clear | 15 | 8 | 6 | 5 | 6 | 7 | 12–30 |
| Clear, slight vapor | 16 | 12 | 7 | 6 | 7 | 8 | 15–40 |
| Hazy sunshine | 25 | 18 | 14 | 12 | 14 | 16 | 25–40 |
| Light clouds | 30 | 20 | 18 | 16 | 15 | 20 | 35–50 |
| Quite cloudy | 50 | 30 | 25 | 20 | 20 | 30 | 50–70 |

At 11–1 the quite-cloudy recommendation is four times the brilliant-clear one (20 vs 5 min), but at 8 the ratio is 50/15. The 8-to-midday time multiplier varies across the rows: 3, 8/3, 25/12, 15/8, 5/2.

## Separable exposure model and exact finite-table minimax result

Test the modern descriptive approximation P_ij = a_i b_j, all factors positive, in which weather and time of day exert independent multiplicative effects. This is our hypothesis, not an assertion by Seager. Define symmetric multiplicative loss F = max_ij max(P_ij/T_ij, T_ij/P_ij) over the 30 scalar cells.

A rank-one table has cross-ratio P_ij P_kl / (P_il P_kj) = 1. If every cell is within factor F, any observed cross-ratio or its reciprocal is at most F^4. The brilliant-clear and light-cloud rows at 8 and 11–1 give (15*16)/(5*30) = 8/5. Another rectangle (clear slight vapor and light clouds, 9 and 11–1) attains the same value. Enumerating all 150 rectangles confirms 8/5 is the largest reciprocal-symmetrized ratio.

Therefore F >= (8/5)^(1/4). This need not generally be sharp for arbitrary tables; here an explicit witness attains it. Set f=(8/5)^(1/4), a=(5f,6f,56/5,16/f,201/10), b=(3/f^2,2/f^2,23/20,1,223/200,133/100). For every scalar cell, (a_i b_j/T_ij)^4 lies between 5/8 and 8/5, as verified using exact rational arithmetic. Hence the exact optimum is f = 1.12468265038, or 0.1695179763 photographic stops of maximum absolute log2 error. At least one cell must be underpredicted by a factor f or overpredicted by a factor f. This is not a confidence interval or a measurement error estimate. It quantifies the best separable approximation to the printed advice.

The late range column can also be accommodated without increasing this optimum: extend b by 3. Its five predictions are 16.870,20.244,33.600,42.679,60.300 minutes, respectively, all within their printed ranges. These are feasible modeled values, not recovered point observations.

## Rounding sensitivity

Even if each scalar entry is allowed to vary by half a minute, the first rectangle has minimum cross-ratio (14.5*15.5)/(5.5*30.5) = 899/671 > 1. Consequently exact separability still fails under that assumption, and the symmetric factor relative to any such latent table must be at least (899/671)^(1/4) = 1.07586875. This lower bound is not claimed sharp for the rounded-data problem. Historical rounding conventions are unknown.

## Interpretation, reproducibility, next steps

The printed guide is already a compact representation of expert practice. The reconstruction shows that a single weather adjustment and a single time adjustment cannot reproduce all the advice exactly, but an independent-factor model can compress it to a worst-case factor of about 1.125. This does not prove a physical interaction: varying scenes, plate chemistry, weather descriptions, subjective adequacy criteria, analogical interpolation and rounding may all contribute.

Run python3 research/rec013_seager.py (standard library only). The standalone local copy passed all exact assertions and its Git blob hash matched the committed file f9c39894202292d78caa1221d436339656f4b762. No new experimental data; no independent reviewer. The original notebook or underlying observations are not located. Weather labels, separable model and loss function are modern analytical decisions. Next: compare another early photographer's independently documented exposure guide or controlled comparisons, maintaining explicit differences in scene, equipment and process. Do not treat later reprints as independent replication.
