# REC-051 — Somerville's 1825 solar-magnetism experiments: endpoint and allocation audit

Date: 2026-12-09. Status: bounded historical pilot, not a rehabilitation of the solar-magnetization hypothesis. The current main README, REC-050, and open issue/PR searches were inspected; no overlapping Somerville entry or open item was found.

## Sources and provenance

* M. Somerville, *On the Magnetizing Power of the More Refrangible Solar Rays*, Philosophical Transactions 116 (1826), pp. 132–139, read 2 February 1826. https://www.jstor.org/stable/107805. Original text and page scans: https://en.wikisource.org/wiki/On_the_Magnetizing_Power_of_the_More_Refrangible_Solar_Rays . Inspected images for printed pp. 134, 136, 137, 138, corresponding to DjVu pages 3, 5, 6, 7. For example https://en.wikisource.org/wiki/Page:Somerville_On_the_Magnetizing_Power_of_the_More_Refrangible_Solar_Rays.djvu/7 . Each image was retrieved via the page's image link. The dated data below were checked visually against pp. 137–138. The experiments were in 1825; the paper appeared in 1826.
* Historical counterevidence: J. W. Draper's 1835 experiments, subsequently reprinted in *Scientific Memoirs*, memoir XII p. 191 onward, https://archive.org/details/scientificmemoir00draprich . The indexed opening page reports failed reproduction and cites Riess and Moser's reservations about magnetic-state measurement; complete facsimile not reviewed here. Secondary confirmation: https://www.scielo.org.mx/scielo.php?pid=S0187-893X2013000200006&script=sci_arttext .
* Retrospective reporting: obituary reproduced at https://mathshistory.st-andrews.ac.uk/TimesObituaries/Somerville/ describes universal success of violet exposures, then credits Riess and Moser with disproving the interpretation. The universal-success claim is inconsistent with p. 134, which explicitly reports only most needles becoming magnetic; p. 136 also acknowledges intermittent failure. Distinguish reported polarity from proven direct photomagnetism.
* Historical controversy continued: 1871 Nature letter, https://doi.org/10.1038/004069a0 , challenges a contemporary lecture's use of Somerville's result after Riess and Moser. This is a historical letter, not a replication.
* Archive lead: https://library.some.ox.ac.uk/2025/06/06/mary-somerville-collections/ ; papers held at Bodleian, unpublished correspondence has reuse restrictions. A 1825 notebook on sunlight/magnetism is mentioned in https://www.gefnpress.co.uk/about/essays%26downloads/THE%20COLOPHON%20copy.pdf (p. 24, item 49); the exact notebook shelfmark has not been verified. Recent scholarship on her mathematical notebooks: B. Stenhouse (2025), https://doi.org/10.1080/00029890.2025.2476932 . Neither notebook nor dissertation has been fully audited.

## Recovered cohort

Each row is a reported specimen-exposure outcome, not necessarily a distinct specimen. Reuse is explicitly documented on August 31. The pilot includes the six dated batches with explicit denominators before September 20; the latter is excluded because the total count is unspecified. The undated experiments are not silently counted. Outcome 1 means reported acquisition of detectable polarity at the observation endpoint, not necessarily durable or independently validated magnetization. The noon thermometer reading is retained as printed (presumably Fahrenheit); no steel temperature is given. White means unfiltered white light (including the direct-sun September 1 batch), not the white glass in the separate photographic-paper test.

| Date 1825 | Noon reading | Material | Blue glass | Violet ribbon | Green glass | Green ribbon | White |
|---|---:|---|---:|---:|---:|---:|---:|
| Aug 26 | 66 | clock spring | 1/1 | — | 1/1 | — | — |
| Aug 31 | 68 | previously heated clock spring | — | 1/1 | — | 1/1 | — |
| Sep 1 | 70 | same steel | — | — | — | — | 0/3 |
| Sep 2 | 68 | white steel | — | — | — | 1/1 | — |
| Sep 3 | 68 | spring | 1/1 | 1/1 | — | — | 0/1 |
| Sep 4 | 68 | two-inch sewing needles | 1/1 | 1/1 | 0/1 | 0/1 | 0/1 |
| Total | | | 3/3 | 3/3 | 1/2 | 2/3 | 0/5 |

Total 9/16 positives; filtered 9/11 versus white 0/5. Green is not a negative control in general (3/5 positives). Mixed outcomes at the same noon reading rule out a deterministic common outcome solely as a function of that recorded reading, but do not rule out differences in local temperature, exposure, specimen properties or measurement.

## Matched-day conditional calculation

Only Sep 3 and Sep 4 have both filtered and white treatments within date, with the same nominal material and noon reading within each date. No evidence of randomization or blinding. Two post hoc contrasts:
- Narrow: blue glass or violet ribbon versus all other treatments. Four positives in four narrow exposures, zero in four comparators (including green).
- Broad: any coloured filter versus white light. Four positives in six filtered, zero in two white.

Conditional on the observed number of positives on each date, suppose all assignments of those positives to that day's exposures are equiprobable independently across dates. This is a hypothetical permutation reference, not an established experimental sampling mechanism. For the narrow contrast, the maximum statistic (four positives in narrow exposures) has probability 1/C(3,2) * 1/C(5,2) = 1/30. For the broad contrast, the same statistic has probability C(2,2)/C(3,2) * C(4,2)/C(5,2) = 1/5. Full distributions by total positives in target exposures (0..4), numerator counts with denominator 30: narrow [0,6,15,8,1], broad [0,0,8,16,6]. Neither is a confirmatory p-value; contrasts chosen retrospectively and multiple possible comparisons exist.

For illustration under the sharp no-effect hypothesis and a conditional biased-treatment-allocation model, assign each potential pair of narrow exposures weight proportional to the product of individual allocation odds, with responders having odds gamma times those of nonresponders. Within-day pair counts: Sep 3 one pair of responders, two mixed; Sep 4 one pair of responders, six mixed, three nonresponder pairs. Independent strata imply probability of both perfect separations
P(gamma) = gamma/(gamma+2) * gamma^2/(gamma^2+6 gamma+3).
P(1)=1/30, P(1.25)=0.04982065; P reaches 0.05 at gamma approximately 1.25259328. This is a modeled susceptibility-allocation association, not an estimated historical confounder. A mild violation of the uniform-assignment benchmark can erase the nominal 5% threshold.

Even if the eight matched exposures were distinct units, with consistency, no interference, and well-defined binary treatment (itself an abstraction), the unobserved binary potential outcomes yield a sharp finite-cohort average causal effect interval [0,1]. For the no-effect witness set each missing potential outcome equal to the observed one; for the upper endpoint all units respond only to the narrow treatment. Both produce identical records. All 256 counterfactual assignments were checked. The result is conditional on treating blue/violet as one treatment and all alternatives as another; no actual specimen-level causal effect is identified.

## Selective reporting sensitivity

Add a hypothetical omitted narrow failure (a) or comparator success (b). These are the adverse additions most efficient at erasing the observed crude rate difference. For the matched eight, require 4/(4+a) <= b/(4+b), equivalent to ab >= 16. Minimum a+b=8, attained at (4,4). For the full dated cohort, require 6/(6+a) <= (3+b)/(10+b), equivalent to a(3+b) >= 42. Minimum a+b=10, attained at (6,4) or (7,3). For total <=9 the maximum of a(12-a) is 36; with total=10 the integer maximum of a(13-a) is 42. These are sharp pooled-count arithmetic bounds for this particular omission model; they do not bound confounding or the number of actually omitted experiments. No omitted outcomes are inferred.

## Endpoint dependence and historical interpretation

Printed p. 136 describes three needles becoming weakly magnetic after 3–4 hours under blue glass, then losing the detectable property by the next day. A subsequent six-hour exposure reportedly yielded a detectable effect persisting nearly six months. Do not count the latter as three new independent needles: the text does not establish specimen identity or a new denominator. The episode shows that immediate and persistent outcomes differ, with a possible time/order/carryover confound. The same paper records two comparisons of blue and white glass using silver-chloride darkening with no discernible difference (p. 137). Colour is not a calibrated spectral dose.

The original paper therefore preserves both positive and negative observations; a later universal-success summary discards the latter. The historical failures to replicate are prior scholarship, not this project's discovery. The new contribution is the small transparent dated dataset and conditional mathematical sensitivity audit. No new physical effect, mechanism, or scholarly priority is claimed.

## Reproduction and next step

Run node research/rec051_somerville.js. It contains all 16 exposure rows with page numbers, exact integer hypergeometric counts, exhaustive omission witnesses and counterfactual enumeration; the biased allocation threshold uses numerical bisection. The audit function was executed in JavaScript before commit; standalone Node not separately run. Page images of the 1826 original were verified; Draper and the 1825 notebook need full source inspection. The attempted alternative Philosophical Magazine PDF retrieval failed. Next: recover Draper's detailed measurement protocol and original Somerville notebook, particularly denominators, ordering, repeated testing, material histories and pre/post magnetic assessment. Pause quantitative claims until then.
