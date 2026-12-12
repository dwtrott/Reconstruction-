# REC-104 — Aitken's dust counts: numerical transmission and sample-retention limits

2026-12-12. Historical atmospheric science. Status: textual-witness pilot, not facsimile-authenticated. Companion: [rec104_aitken.js](rec104_aitken.js).

## Research question
Can we recover the early quantitative record of airborne condensation nuclei when a widely reproduced table changes its outdoor values? Does the observed wet/fair contrast survive plausible measurement loss? Aitken's method made subvisible particles observable by condensing water onto them. This is an audit of reported number concentration, not particulate mass or a modern health-risk estimate.

## Sources and precise locators
Accessed 2026-12-12; all numeric readings below are extracted text, not fresh measurements.
- A: John Aitken, "On the Number of Dust Particles in the Atmosphere," read 6 February 1888, Transactions of the Royal Society of Edinburgh 35 (1889), 1–19, [DOI](https://doi.org/10.1017/S0080456800017592). [Scan, printed p.18, PDF page 34](https://upload.wikimedia.org/wikipedia/commons/c/ca/Transactions_of_the_Royal_Society_of_Edinburgh_%28IA_transactionsofro3511889ro%29.pdf#page=34), table and immediately following prose.
- N: Aitken, Nature 37 (1 March 1888), 428–430, [DOI](https://doi.org/10.1038/037428a0), [digitized issue PDF page 22, printed p.430](https://dbc.wroc.pl/Content/16563/PDF/18538.pdf#page=22). All ten cells agree with A. Includes warnings about settling and temperature/pressure corrections. Same author's report, not independent physical replication.
- C: Cassell's Family Magazine, The Gatherer (1888), printed pp.380–381, [PDF page 3](https://www.victorianvoices.net/ARTICLES/CFM/Gatherer/CFM1888-Gatherer06.pdf#page=3). Five imperial values agree.
- R: W. J. Russell, Address to Section III, printed pp.238–239, [PDF page 8](https://www.niph.go.jp/toshokan/koten/Britain/PDF/100717040005.pdf#page=8). Catalogue issue date not authenticated here. Two outdoor and one room value.
- M: Alexander Macfarlane, "On Rainmaking," read 31 December 1892, Transactions of the Texas Academy of Science vol. I, [printed p.74 / PDF page 86](https://upload.wikimedia.org/wikipedia/commons/f/fd/Transactions_of_the_Texas_Academy_of_Science._%28IA_transactionsofte1189texa%29.pdf#page=86). Five imperial values.
- B: New American Supplement to the Encyclopaedia Britannica, vol. XXVI, twentieth century edition, Werner, 1902, [PDF page 141](https://upload.wikimedia.org/wikipedia/commons/3/33/The_Encyclopaedia_Britannica%3B_..._A_dictionary_of_arts%2C_sciences_and_general_literature_%28IA_encyclopaediabri26kell%29.pdf#page=141). Five imperial values.
- L: Canada Lancet vol.28, [printed p.91 / PDF page 103](https://upload.wikimedia.org/wikipedia/commons/b/b3/The_Canada_lancet_%28IA_canadalancet28torouoft%29.pdf#page=103), 1895 running header. Both outdoor numbers and room/flame match; ceiling only given approximately (>80 million).
- Background: Ian Colbeck, [Aerosol Pioneer: John Aitken](https://iara.org/wp-content/uploads/2023/01/00AerosolPioneerEditedAugAitken.pdf), references include Coulier (1875) and Podzimek (1989); established historical work, novelty of this audit not established.

PDF page numbering is 1-based in links. PDF opens/screenshots of A, N, R, M, B and C failed or returned inaccessible pages in this run (M/B/C text accessible); no visual authentication claimed. Shared copying paths and possible OCR errors remain unresolved.

## Recovered table (A and N)
| Source | per cubic cm | per cubic inch |
|---|---:|---:|
| Outdoor after rain | 32000 | 521000 |
| Outdoor fair | 130000 | 2119000 |
| Room at four feet | 1860000 | 30318000 |
| Room near ceiling | 5420000 | 88346000 |
| Bunsen flame sample | 30000000 | 489000000 |

A attributes the room counts to two burning gas flames. The rain reading is from 25 January after a wet night, whereas fair is a dry-day average; no sample size, matching protocol or raw time series recovered. The flame sample is a concentrated combustion sample, not room exposure.

## Unit redundancy
All five imperial readings equal floor(16.3 * metric / 1000) * 1000. Four are exactly 16.3 times metric; the rain reading is 600 below the product. Treating displayed metric numbers as exact and postulating truncation to 1000, the sharp common conversion interval is [16.3, 489001000/30000000), or [16.3,16.3000333333). A common factor under nearest-1000 rounding is impossible: the flame lower bound 16.2999833333 exceeds the rain upper bound 16.296875. The modern exact factor 16.387064 is not the historical table's effective factor. Truncation is a compatible numerical model, not proof of the author's actual calculation or precision.

## Transmission crosswalk (particles per cubic inch)
| witness | rain | fair | fair/rain |
|---|---:|---:|---:|
| A | 521000 | 2119000 | 4.06718 |
| N | 521000 | 2119000 | 4.06718 |
| C | 521000 | 2119000 | 4.06718 |
| R | 119000 | 521000 | 4.37815 |
| M | 521000 | 119000 | 0.228407 |
| B | 119000 | 521000 | 4.37815 |
| L | 521000 | 2119000 | 4.06718 |

R and B share both alternative outdoor readings; M has those same two numbers in opposite order. M therefore reverses Aitken's descriptive contrast. The five-entry table in M and B preserves the exact three indoor/combustion readings, supporting a transmission relationship to the original table rather than independent measurements. R preserves the room value and attributes the outdoor numbers to Aitken. One candidate explanation is loss of the leading '2,1' from 2,119,000 yielding 119,000 (equivalently loss of two leading digits in the unformatted number), plus a label swap in R/B or M. The operation order, source genealogy, historical-print versus OCR origin and possible distinct Aitken outdoor observations have not been resolved. C and L serve as non-author transmission controls, not independent experiments. Do not estimate error frequency from this targeted search.

## Partial identification with sample loss
Aitken warned that handling caused particle loss and N reports that roughly half the particles settled out in the gasometer over one hour. A also says flask values were generally lower than gasometer values.

In a simplified multiplicative-only model, reported y_i=q_i*C_i, true concentration C_i, retention q_i in [a,1]. No additive contamination, matched sensitivity or time dependence is claimed. The true fair/rain ratio is (130000/32000)*(q_rain/q_fair), so its sharp interval is [65a/16,65/(16a)]. Endpoint choices (a,1) and (1,a) attain the bounds. Strictly higher fair concentration is guaranteed iff a>16/65 (~24.615%). For a=.5 the interval is [2.03125,8.125]; for a=.1 it is [.40625,40.625], admitting reversal. The observed room/fair and ceiling/room ratios are 14.3077 and 2.91398, respectively; no causal effect or general household distribution follows.

For illustration only, a common exponential settling model with one-hour half-life gives q_i=2^(-t_i), t_i in hours. A wet-sample storage time longer than the fair sample by log2(65/16)=2.02237 hours would erase the descriptive contrast at equality and reverse it for larger gaps. No historical delay measurements recovered; the exponential model is not calibrated from a full curve. The ratio bounds are mathematical conditional identification results, not uncertainty intervals derived from field data.

## Reproduce / validate
Run node research/rec104_aitken.js. The audit function was executed in a JavaScript runtime before commit; conversion, rounding-model contradiction, sign reversal and threshold assertions passed. Standalone Node invocation was not performed.

## Next steps / counterevidence
Authenticate original page images, including the two alternative outdoor readings; locate Russell's full bibliographic record and check whether Aitken ever reported 119000 per cubic inch in a different experiment. Search the later repeated-station series ([Part II, DOI](https://doi.org/10.1017/S008045680003249X)) and [Ben Nevis systematic observation funding notice, Nature 41 (1890)](https://doi.org/10.1038/041518a0). The [1906 Sonnblick report, p.27](https://opac.geologie.ac.at/ais312/dokumente/Sonnblick-Verein_JB015_1906.pdf#page=30) is a lead for monthly and diurnal Ben Nevis summaries, not validated here. The [1891 cloud-passage study](https://doi.org/10.1038/044279a0) shows a different sampling context that should not be merged with the wet/fair table. Obtain paired timing, humidity, method and repeat counts before claiming meteorological or causal effects.

Selection of this topic, witness inclusion and mathematical models were independent research decisions. Repository README, 317 research-directory entries and open PR/issue searches were reviewed; no indexed duplicate found. No exhaustive file-content or scholarly novelty audit.
