# REC-043 — Cotton workers' earnings, working hours and source transmission (1839–1859)

Date: 2026-12-09. Status: bounded primary-source pilot, not a novelty claim.

## Sources and transcription

* David Chadwick, “On the Rate of Wages in Manchester and Salford, and the Manufacturing Districts of Lancashire, 1839–59,” *Journal of the Statistical Society of London* 23 (March 1860), 1–36, DOI [10.2307/2338478](https://doi.org/10.2307/2338478). Read 20 December 1859. Appendix Table M, printed p. 23, [article facsimile](https://upload.wikimedia.org/wikipedia/commons/4/47/On_the_Rate_of_Wages_in_Manchester_and_Salford%2C_and_the_Manufacturing_Districts_of_Lancashire%2C_1839-59_%28IA_jstor-2338478%29.pdf#page=23), zero-based PDF page 22 visually inspected. Printed p. 2 describes the initial response rate below 10%, follow-up and selection of returns; p. 3 warns about incomplete working weeks.
* Carroll D. Wright, *Report on the Factory System of the United States*, Tenth Census (1880), vol. II, letter of transmittal dated 25 November 1882, printed census pp. 572–573 (report pp. 40–41), [US Census scan](https://www2.census.gov/prod2/decennial/documents/1880a_v2-11.pdf#page=43), zero-based PDF pages 42–43 visually inspected. Wright attributes the table to Chadwick. This is a derivative channel, not independent confirmation of workers' actual earnings. [Alternate digital copy](https://www2.census.gov/library/publications/decennial/1880/vol-02-manufactures/1880_v2-12.pdf#page=43) text inspected but screenshot failed.
* Context/counterevidence: [Learning From Ricardo and Thompson](https://doi.org/10.1146/annurev-economics-091823-025129) examines industrial displacement and wages (earlier Lancashire handloom series, not the same cohort). [The History of Wages in the Cotton Trade During the Past Hundred Years (1910), p. 26 of PDF](https://tradeshouselibrary.org/uploads/4/7/7/2/47723681/the_history_of_wages_in_the_cotton_trade_during_the_past_hundred_years_~_1910.pdf#page=26) discusses wage-list versus earnings distinctions and legislative/actual hours; its account of earlier hours differs from Chadwick's specific table. [Contemporary 1860 discussion](https://marxismo.school/archivo/marx-engels/originales/1860%20The%20State%20of%20British%20Manufacturing%20Industry) already discusses rising nominal wages despite shorter working hours; no novelty claim for that observation. These contextual sources were consulted as indexed text excerpts only.

Transcribed 36 Table M occupation rows (34 complete three-year rows plus two with missing wages) in the companion script. Old pence = 12 times shillings plus pence; US cents are historical printed values. Dittos in Chadwick inherit hours by column. For the 34 complete rows the hours are 69/60/60. No missing wage is imputed. The US page 573 machine-readable table erroneously normalizes the 1839 hours to 60 in all 21 complete rows on that page, whereas the page image reads 69. This is a digital extraction problem, not evidence that Wright printed different hours. Two extraction channels also differ on other entries; retain page-image readings. The screenshots are modest resolution, so individual ambiguous numerals merit a second reader.

## Cross-source arithmetic

The conversion rule is inferred internally: 102/105 nonmissing pairs satisfy US cents = 2 × UK old pence (24 US cents per shilling). It is not a current FX estimate. Three residuals using the present visual readings:

| Occupation/year | Original UK | Expected cents | Wright scan cents | Residual |
|---|---:|---:|---:|---:|
| Night watchmen 1839 | 16s | 384 | 389 | +5 |
| Throstle reelers 1839 | 9s | 216 | 210 | -6 |
| Gassers (young women) 1849 | 8s 6d | 204 | 102 | -102 |

The last is especially consequential: the 1849–1859 nominal growth for gassers from 8s6d to 9s6d is 2/17 = 11.76%, versus 21/17 = 123.53% from the derivative 102 to 228 cents. The readings are candidate historical transmission errors relative to the inferred rule, not evidence of actual changes in pay. The 1859 doublers' image reads 216 cents, despite both extracted text channels giving 210; this is not counted as a printed discrepancy. No origin of any error is assigned without intermediate editions.

## Conditional earnings reconstruction

Let W_i,t be printed net earnings per standard week and H_t the printed hours. Use R_i,t=W_i,t/H_t, the nominal earnings per reported standard hour (not an individual hourly wage).

| Period | Weekly increases / ties / decreases | Hourly increases / ties / decreases |
|---|---|---|
| 1839–49 | 26 / 8 / 0 | 34 / 0 / 0 |
| 1849–59 | 27 / 5 / 2 | 27 / 5 / 2 |
| 1839–59 | 30 / 4 / 0 | 34 / 0 / 0 |

The exact 1839–1859 individual hourly growth ratios range from 23/20 (dressers, beamers, pin winders and bobbin winders) to 23/15 (throstle overlookers). For any fixed nonnegative occupation mixture w, not all zero, the ratio of weighted hourly earnings is a convex combination of individual ratios with weights proportional to w_i R_i,1839. Thus the growth is between 15% and 53 1/3%, sharply (point masses attain endpoints). This is a mathematical statement about these rows, not a population estimate.

If the mixture can change, even the sign is not identified. A hypothetical two-occupation workforce with 90% carding overlookers and 10% girls doffing in doubling in 1839, with proportions reversed in 1859, has averages 458/115 and 73/50 old pence per reported hour respectively. Ratio 1679/4580 ≈ 0.3666: a decline of about 63.34% despite both groups' individual hourly gains. This witness is not an estimate of actual historical workforce shares. Under unrestricted shares on all 34 rows, the sharp endpoints are min(final)/max(initial)=1/(100/23)=23/100 and max(final)/min(initial)=6/(16/23)=69/8; these bounds can be attained with point masses. No claim that those scenarios are plausible.

## Validation, limitations and next step

Run `python research/rec043_chadwick_wages.py` (standard library). Equivalent local script was executed successfully with exact Fraction assertions on all three conversion residuals and growth endpoints. Results derive from the manually transcribed images; code does not authenticate source images. The comparison is restricted to Table M; hand-mule and loom tables have different machinery denominators and are not silently combined. No worker counts, prices, annual employment, or individual trajectories are recovered, and Chadwick's sample is not random. Nominal hourly earnings do not establish purchasing power, household welfare or a causal effect of industrial changes or legislation. Scholarly novelty is unestablished.

Next: compare Table N p.24 with Wright p.573 for spindle-count and conversion discrepancies, then investigate whether Chadwick's Table A mill staffing and census occupational totals can support defensible partial weights rather than arbitrary mixtures. Keep model-specific staffing separate from population counts. Seek higher-resolution verification of three candidate discrepant entries.
