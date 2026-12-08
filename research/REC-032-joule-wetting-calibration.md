# REC-032 — Joule's wetting-control calibration (1850)

Date: 2026-12-08. Status: completed bounded pilot; no claim of scholarly novelty.

## Question and provenance
James Prescott Joule, "On the Mechanical Equivalent of Heat," Philosophical Transactions of the Royal Society of London 140 (1850), 61–82, [JSTOR 108427](https://www.jstor.org/stable/108427). [Scanned facsimile](https://www2.lawrence.edu/fast/STONEKIM/COURSES/Joule_1850.pdf), PDF pages 14–16 and 24 (one-based; printed pp. 72–74 and 82), visually examined. The manuscript survives as [Royal Society PT/37/3](https://makingscience.royalsociety.org/items/pt_37_3/paper-on-the-mechanical-equivalent-of-heat-by-james-p-prescott-joule), catalogued as 36 pages dated 4 June 1849; manuscript not examined. No overlap in the repository research directory or open issues/PRs at start. We selected the mercury apparatus heat-capacity calibration, rather than the famous headline equivalent, to quantify how a control experiment affects the recovered physical parameter.

## Data and verification
Tables III and IV each contain 20 experiments, with four temperature endpoints and two signed differences per row. All 240 numerical cells are transcribed in rec032_joule.js in thousandths of a Fahrenheit degree, with loss of apparatus positive and gain negative. All 80 endpoint differences and all four printed means reconcile in independent local Python Fraction arithmetic. Table III: water gain 3.13145, apparatus loss 20.300; IV: water gain -0.0016, apparatus loss -0.03155. Table IV was designed to account for the heat associated with wetting the vessel; these are signed net changes, not pure heat-of-wetting measurements.

## Reproduction and counterfactual
External water vessel equivalent capacity C=143430 grains of water (p.74). Let G,L denote means of water gain and apparatus loss in III, and g,l their signed means in IV. Joule's correction is C*(G-g)/(L-l). Ignoring the wetting controls gives C*G/L.

| Calculation | Water-equivalent grains |
|---|---:|
| Uncorrected | 22125.3139655 |
| With controls | 22102.2677317 |
| Difference | -23.0462338 |
| Final operating capacity after +21.41 -52 (p.74) | 22071.6777317 |

The last two corrected capacities round to Joule's printed 22102.27 and 22071.68. The wetting adjustment reduces calibration by 0.1041623%. Holding the published second-series work and temperature rise fixed, and replacing only the operating capacity, gives a counterfactual equivalent of 772.954916 rather than the published 773.762 foot-pounds per pound-degree Fahrenheit in air (Table IX, p.82). This is a sensitivity calculation from the rounded published equivalent, not a corrected modern physical constant. The change is about 0.8071 in historical units.

## Robustness to missing control trials
All denominators remain positive for any nonempty subset of controls: the primary mean loss is 20.300 F and every control loss is between -0.798 and 0.386 F. Therefore the correction decreases capacity exactly when G and L satisfy L*g-G*l>0. Let Gs,Ls be the sums of the integer thousandth-degree primary gains/losses (62629,406000), and let r_i=Ls*g_i-Gs*l_i, using integer control differences. The sign of the sum of r_i over retained rows determines the correction direction, since all other factors are positive.

To minimize the residual sum after deleting k rows, delete the k largest residuals (exchange argument). The first nonpositive sum occurs at k=4; a witness is rows 17,3,4,20. Exhaustive independent BigInt enumeration confirms:
| Deleted | Subsets tested | Nonpositive residual sum |
|---:|---:|---:|
|0|1|0|
|1|20|0|
|2|190|0|
|3|1140|0|
|4|4845|5|

Total 6196 subsets. The correction direction survives any three deletions, but not every four. Across the 20 leave-one-out control estimates, corrected capacity ranges from 22095.24535 (omit row 18) to 22109.16176 (omit row 17); all are less than the no-control capacity. This is an exact conditional deletion robustness statement, not a confidence interval or evidence that any trial is invalid. Treating the controls as a common additive pair of signed temperature changes is Joule's arithmetic procedure, not a uniquely identified physical model.

## Reproduction
Run node research/rec032_joule.js. The Python Fraction implementation independently checked printed endpoints, means, rounded capacities, leave-one-out estimates, and sorted deletion threshold locally. A separate BigInt implementation in a JS runtime enumerated all 6196 subsets. The committed JS wrapper was not independently launched with Node at time of writing.

## Limitations and next steps
Single-reader transcription; facsimile rather than original manuscript. No historical uncertainty calibration or physical model fit, no claim about actual historical loss of rows, and no claim of scholarly novelty. A second PDF (Rowland's later comparative study) was inaccessible for visual inspection; no numerical results from it used. Next: compare the independent manuscript and printed Table III/IV, then trace whether later reductions retained the wetting adjustment. The full friction series and other calibration corrections are outside this pilot.
