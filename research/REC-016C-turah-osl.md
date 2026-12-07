# REC-016C — Independent physical measurements of the Turah ceramic sequence

2026-12-07. Follow-up to REC-016 and REC-016B. Status: completed descriptive pilot; not a validation of specific Petrie 1901 W-type ranges.

## Primary measurement source and provenance

A. G. E. Hood, E. C. Köhler, E. G. Highcock, J.-L. Schwenninger, "Luminescence as a Relative Dating Tool: Part B – Application", Ancient TL 37(2), 14–20 (2019 issue; Oxford repository records publication 31 January 2020). DOI [10.26034/la.atl.2019.535](https://doi.org/10.26034/la.atl.2019.535). [Publisher PDF](https://www.ancienttl.org/article/download/6799/5909/13142), CC BY 4.0. Visually inspected Figure 1 (printed p15), Table 1 (p17), Figure 3 (p18), and cross-checked against [Oxford repository](https://ora.ox.ac.uk/objects/uuid%3Ad75901ae-d1de-4ac4-8e85-7961e688208c) text. Publisher PDF adds a cover sheet. The paper explicitly discusses the observed discrepancy and measurement failures; our contribution is a transparent rank and uncertainty sensitivity audit, not discovery of the discrepancy.

The paper uses relative numerical optically stimulated luminescence (OSL), not absolute calendar dating, because external dose rate information is missing. The Turah vessels lack exact find-context records and original sediment. The companion theoretical paper is [Highcock et al., 2019, DOI 10.26034/la.atl.2019.534](https://doi.org/10.26034/la.atl.2019.534). OSL is a different measurement channel than morphology, but the selection, reference and interpretation are not independent of archaeological knowledge. No specific mapping from these specimens to Petrie's 1901 W numbers has been established; do not claim validation of those intervals.

## Data

All seven W/cylindrical vessels in Figure 1, in its stated oldest-to-youngest typological order:

| Vessel | Combined OSL ratio (Table 1) | Phase (Figure 3, where available) |
| --- | --- | --- |
| X5483 | no acceptable result | not assigned here |
| X5486 | 1.00 ± 0.06 | IIIA1/2 |
| X5482 | 1.18 ± 0.09 | IIIB |
| X5488 | 1.02 ± 0.15 | IIIB |
| X5487 | no acceptable result | not assigned here |
| X5485 | no acceptable result | not assigned here |
| X5484 | 0.86 ± 0.19 | IIIC1 |

The three wine jars are separately retained for a sensitivity comparison: X5490 (0.98 ± 0.09, IIIB), X5489 (0.88 ± 0.04, IIIC1), X4112 (0.66 ± 0.06, IIIC1; Hierakonpolis). The first two are from Turah. Ratios are relative to X5486; higher means older. Three failures are explicit missing outcomes, not zeros. X5488's Table 1 places aliquot count and equivalent dose in the coarse-grain column but dose rate and ratio in the fine-grain columns; visually confirmed as printed. This is a candidate metadata inconsistency only; the combined value is used as published, and original laboratory records are required for resolution.

## Ordering and uncertainty

For the four successful W vessels, the central ratio rank (oldest first) is 5482, 5488, 5486, 5484 versus typological order 5486, 5482, 5488, 5484. Four of six pair directions agree. Using phase comparisons only, excluding same-phase pairs, three of five agree. Adding the three wine jars yields 13 of 15 cross-phase central comparisons in agreement. This is descriptive and the broader group is not an independent replication.

Interpret the printed uncertainty as an artificial rectangular sensitivity set, NOT a joint confidence region, probability statement or model of measurement independence. For each expected older-younger pair, label agreement if older lower endpoint exceeds younger upper endpoint, reversal if older upper endpoint is below younger lower endpoint, otherwise unresolved.

| Comparison | Pairs | Central agrees | Entire bands agree | Entire bands reverse | Overlap |
| --- | ---: | ---: | ---: | ---: | ---: |
| W fine order | 6 | 4 | 1 | 1 | 4 |
| W phases | 5 | 3 | 1 | 1 | 3 |
| All measured vessel phases | 15 | 13 | 7 | 1 | 7 |

The strictly reversed pair is X5486 versus X5482: [0.94,1.06] versus [1.09,1.27]. The authors themselves discuss an anomalous aliquot for X5482 and warn against precise chronological interpretation. X5484 has only 1/8 accepted coarse-grain aliquots.

## Sharp conditional repair threshold

Let each published central ratio and half-width be m_i and s_i. Introduce a common expansion k >= 0 and ask whether there exists a weakly ordered vector in the bands [m_i-k*s_i,m_i+k*s_i], satisfying every older-before-younger relation. For each comparable pair a older than b, necessity is m_a+k*s_a >= m_b-k*s_b. It is also sufficient when every comparable pair is included: assign each node the largest lower endpoint among itself and its descendants; this lies below its upper endpoint by the pair conditions and is isotonic. Thus the sharp k is max over pairs of max(0,(m_b-m_a)/(s_a+s_b)), for positive denominators (zero denominators need separate feasibility handling). The current data have positive denominators even with the reference fixed.

The threshold for each of the three comparison sets is k=6/5, driven by X5486/X5482. At threshold their bands touch at 1.072; strict order requires k>6/5. If we instead enforce the exact self-ratio of the anchor X5486=1 (rather than treating its displayed uncertainty as a free coordinate), the threshold is k=2, at which X5482 can reach 1. The sensitivity result does not calibrate a statistical confidence level, nor does it establish which physical measurements are biased. Shared denominator covariance and environmental-dose assumptions remain unresolved.

## Missing ranks

Condition on the central OSL ordering of the four successful W vessels, and impose no constraints on the three failed vessels' hypothetical physical ranks. Enumerate all 7!/4!=210 rank completions. Full seven-vessel concordance against Figure 1 ranges from 6/21 to 19/21, i.e. 28.57% to 90.48%. Extremes are witnessed by (oldest first) 5485,5487,5482,5488,5486,5484,5483 and 5483,5482,5488,5486,5487,5485,5484. This is a finite combinatorial identification region conditional on the observed central ranks, not a sampling confidence interval or an assumption that completions are equally likely. 15 of 21 pairs involve at least one failed measurement; the measured order cannot establish full sequence accuracy.

## Validation and next steps

The companion Python script uses exact rational arithmetic and exhaustive permutations, and was executed standalone locally with assertions passing. No raw aliquot-level data, covariance matrix, calibrated external dose rates or historical W-ID crosswalk were obtained. Scholarly novelty of the mathematical audit is not established. The original Petrie page images remain pending from earlier runs. I independently chose the published OSL study and a conservative partial-order approach rather than fitting a calendar scale or discarding anomalous measurements. Close this bounded investigation pending either a primary historical W-type crosswalk or raw dose/covariance data; diversify into another archive if those remain unavailable.
