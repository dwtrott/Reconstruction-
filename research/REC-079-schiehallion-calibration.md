# REC-079 — Schiehallion: temperature-unit reconstruction and paired-star audit

Date: 2026-12-11. Status: completed bounded pilot, facsimile-checked; mechanism is a hypothesis, not a newly discovered historical error attribution.

## Scope and provenance

Maskelyne's 1774 gravitational experiment measured astronomical latitude differences on opposite sides of the mountain, compared with a terrestrial survey. This pilot audits the 1775 preliminary reduction and the 1778 Hutton calibration, not the entire experiment. The repository index and open issues/PRs were checked; no existing Schiehallion investigation was found.

Primary sources:
- Nevil Maskelyne (1775), *An account of observations made on the mountain Schehallien for finding its attraction*, Phil. Trans. 65, 500–542. https://www.jstor.org/stable/106220 ; page images inspected at https://mctoon.net/wp-content/uploads/2019/07/an-account-of-observations-made-on-the-mountain-schiehallion-for-finding-its-attraction.pdf (printed pp. 528–531; zero-based PDF pages 28–31).
- Charles Hutton (1778), *An account of the calculations made from the survey and measures taken at Schehallien*, Phil. Trans. 68, 689ff. https://doi.org/10.1098/rstl.1778.0034 ; page images inspected at https://upload.wikimedia.org/wikipedia/commons/a/a6/An_Account_of_the_Calculations_Made_from_the_Survey_and_Measures_Taken_at_Schehallien,_in_Order_to_Ascertain_the_Mean_Density_of_the_Earth._By_Charles_Hutton,_Esq._F._R._S._(IA_jstor-106344).pdf (pp. 704, 706, 709, 710; zero-based PDF pages 14,16,19,20). The alternate searchable rendering at https://mctoon.net/wp-content/uploads/2019/07/an-account-of-the-calculations-made-from-the-survey-and-measures-taken-at-schehallien.pdf#page=22 is useful but has extraction errors.

## 1. Baseline thermal reduction

All lengths in feet; temperature differences in degrees Fahrenheit. Maskelyne p.530 reports north base 5897.119, subtract thermal 16.721 and wear 0.327, resulting 5880.071. P.531 reports south corrected base 3011.684. Hutton pp.709–710 reports north base 5897.120, subtract thermal 1.394 and wear 0.327, resulting 5895.399. Hutton p.704 reports south uncorrected 3011.56017, adds 0.024 for thermal correction, subtracts 0.167 wear, resulting 3011.417.

Hutton's p.704 explicitly gives coefficient 232/(1800000*12) = 29/2700000 per degree. His p.706 chain and p.709 partial rod calibration are independent arithmetic controls: 4183*23.5*c rounds to 1.056; 4185*22*c rounds to 0.989. For the full north base 5897*22*c = 1.393439259..., whereas 12 times this = 16.721271111..., rounding to Maskelyne's exact printed thermal deduction. Hutton prints 1.394 rather than the literal formula's nearest 0.001 (1.393); retain this small residual rather than altering the original.

For the south base, 3011.56*0.75*c = 0.024259789..., matching Hutton's 0.024; multiplying by 12 gives 0.291117467.... Applying this to Hutton's rounded unreduced 3011.560 and printed wear 0.167 yields 3011.684117..., rounding to Maskelyne's printed 3011.684. Both directional temperature adjustments are consistent with the same missing divisor of 12. North/south use different sign because the north base was calibrated at 40 F and the south at 62.75 F, both referenced to 62 F.

**Evidence status:** the printed discrepancies and numerical matches are verified; omission of inch-to-foot conversion is a strong candidate explanation, not documented intent or established attribution. The 1768 calibration cited by both authors and original manuscript computations remain uninspected. Hutton's alternate text misreads numerator 29 as 20 on p.710, and denominator 18000 as 1800 in some wear calculations; the inspected page images resolve these. Maskelyne's p.530 says 40 preliminary observations, not 48 as in one structured searchable extraction, and the printed page number is 530, not 538. Forty refers to the observations underlying the 20 star/orientation differences, not all field observations.

## 2. Paired astronomical reductions

Maskelyne pp.528–529, source order; arcseconds:

| Facing west | Difference | Facing east | Difference |
| --- | ---: | --- | ---: |
| beta Cas | 54.1 | beta Cas | 54.5 |
| alpha Cas | 54.7 | alpha Cas | 52.3 |
| eta Cas | 54.0 | epsilon UMa | 56.8 |
| iota Dra | 55.4 | beta Dra | 53.5 |
| eta Dra | 55.0 | 39 Dra | 54.5 |
| beta Dra | 55.0 | 46 Dra | 57.2 |
| 39 Dra | 52.2 | omicron Dra | 56.1 |
| 45 Dra | 54.0 | 49 Dra | 55.3 |
| 46 Dra | 54.3 | 53 Dra | 54.1 |
| 53 Dra | 53.1 | 23 Cyg | 55.1 |

The literal means are 54.18 west and 54.94 east; balanced 54.56, which rounds to the historical 54.6. The east mean is printed as 55 (later 55.0); 54.94 rounds to 54.9 at one decimal, but uncertainty of half the last displayed digit in the inputs admits 55.0. The east extreme 52.3 is 2.64 below the computed mean, versus the author's approximate statement of 2 seconds. No corrections imposed.

Maskelyne explicitly describes reversing the instrument so that collimation change cancels when opposite orientations are averaged. But star composition differs. Six stars appear in both orientations; E-W differences are +0.4, -2.4, -1.5, +2.3, +2.9, +1.0. Unmatched mean half-gap = 0.38; matched half-gap = 0.225; equal-weight mean of six within-star means = 54.125. The latter is 0.435 lower than 54.56; this is sensitivity to sample composition, not a preferred physical estimate. The six differences are not compatible with a single exact orientation offset under a star-fixed-effect model unless individual observations can move by at least (2.9 - (-2.4))/4 = 1.325 arcsec. Proof: each E-W difference can change by at most twice the cell allowance, so the range can contract by at most four times it. Choose midpoint common difference 0.25 and split each discrepancy equally between E and W to attain the bound. This is a descriptive minimax bound on a restricted model, not a bound on actual instrument noise.

## 3. Fixed-angle sensitivity only

Maskelyne p.531 uses 4364.4 ft terrestrial meridional separation and 101.64 ft per arcsecond. Literal ratio = 42.9397875 arcsec. Holding all angles and the north-only geometry fixed, replacing 5880.071 with 5895.399 scales this separation uniformly by their ratio, giving 43.0517217 arcsec, a change of +0.1119342 arcsec. With the balanced stellar mean fixed at 54.56, the apparent excess changes from 11.6202125 to 11.5082783 arcsec (about 0.96% reduction). This is not Hutton's actual survey solution, which uses both bases and further adjustments. No new Earth density estimate is claimed.

## 4. Prior work, open evidence, next steps

Rann, Fairbairn & Southern (2019), https://doi.org/10.5194/ica-abs-1-307-2019, and the associated contour reconstruction article https://doi.org/10.1080/17445647.2019.1582439 already address reconstruction of Hutton's missing map. Smallwood (2009), https://doi.org/10.1144/SP317.16, describes Playfair's later lithological model. This pilot does not claim priority over historical scholarship; novelty of the factor-12 audit has not been established.

Royal Society manuscripts L&P/6/130 (Maskelyne, 41 pages) and L&P/7/44 (Hutton, 65 pages) are catalogued:
https://makingscience.royalsociety.org/items/l-and-p_6_130/paper-observations-on-schiehallien-by-nevil-maskelyne
https://makingscience.royalsociety.org/items/l-and-p_7_44/paper-calculations-from-the-survey-and-measures-taken-at-schiehallion-in-order-to-ascertain-the-mean-density-of-the-earth-by-charles-hutton
Next: inspect 1768 calibration pp.313,324,326 and manuscript reduction pages for an explicit unit conversion or contemporaneous correction, then test full later astronomical reductions if available. Do not re-create contour maps without consulting existing work.

Reproduction: `node research/rec079_schiehallion.js`. The same audit function was executed in a JavaScript runtime before upload; standalone Node was not separately invoked. Source screenshots inspected on eight printed pages; some PDF retrieval attempts failed before alternate scans succeeded. No raw field notebooks or independent density calibration have been examined.
