# REC-012B — A calibration-independent compatibility test for Cavendish's 1781 repetitions

Date: 2026-12-06. Status: completed conditional arithmetic pilot; primary observation pages remain unavailable.

## Provenance and scope

REC-012 reconstructed a single geometric exponent from each reported pair of lengths. This follow-up asks whether a *single revised calibration*, or the reciprocal exponent convention, could reconcile both 1781 results at once. README and open-PR search checked at entry (no open PRs returned). No new experimental measurements are claimed.

- I. Falconer, *Editing Cavendish*, April 2015 preprint, pp. 15–16, https://research-repository.st-andrews.ac.uk/bitstream/handle/10023/11531/FalconerMaxwell_CavendishPreprint.pdf?sequence=1 — visually rechecked both pages. Page 16 gives tube 15: 7.7 grains in 11.55 inches; tube 5: 489 grains in 42.1 inches; the matched lengths are 2.75 and 2.85 inches versus 41.9 inches. Falconer already documents the reversal of the historical velocity-ratio interpretation and the dependence of the reported series. These are secondary transcriptions, not verified manuscript readings.
- H. Cavendish, *Electrical Researches*, Maxwell ed., Cambridge 1879, p. lix, footnote arts. 574, 575, 629, 686. A second digitized copy (Osmania University, IA electricalresear031645mbp) has accessible indexed introduction: https://upload.wikimedia.org/wikipedia/commons/2/27/The_Electrical_Researches_%28IA_electricalresear031645mbp%29.pdf#page=10 . The editorial list is 1.08, 1.03, 0.976, 1.00, consistent with the previously indexed copy. Printed pages 294, 333–334 and 337 were not obtained: direct archive, Commons file and Google Books page requests failed; attempted screenshots of second scan also failed. The 1921 Larmor revision is another lead: https://doi.org/10.1017/CBO9780511722417.021 (chapter, pp. 311–334); no observation pages obtained. Do not treat separate scans or editions of the same work as independent experimental evidence.

## Algebraic certificate

Let a in (0,1) be a common narrow/wide area ratio, and r_i the corresponding matched length ratios. Under the direct convention p_i=log(r_i)/log(a), the ratio p_2/p_1=log(r_2)/log(r_1) is independent of calibration. Under the reciprocal convention p_i=log(a)/log(r_i), p_2/p_1=log(r_1)/log(r_2). Both are positive.

Nominally r_1=2.75/41.9 and r_2=2.85/41.9. The reported exponent increases from 0.976 to 1.00. For the direct convention the second exponent must decrease, regardless of a; anchoring 0.976 predicts 0.963201. For the reciprocal convention it increases, but anchoring 0.976 predicts 0.988969, not 1.00.

## Conservative rounding model

Assume each stated dimension and mass is rounded to its last displayed digit (including 489 to nearest unit); take the printed exponents 0.976 and 1.00 as rounded to 0.001 and 0.01 respectively. These are analytical assumptions, not known Cavendish uncertainty or manuscript precision. In particular the qualitative conclusion that resistance was directly proportional need not mean an estimate rounded to 1.00.

Use closed half-unit intervals. Allow the denominator 41.9 to vary independently for each repetition, enlarging the feasible set even if the actual quantity was shared. Thus this is a conservative incompatibility test.

| Quantity | Lower | Upper |
|---|---:|---:|
| Area ratio a | .056872823 | .057921630 |
| r1 | .065435042 | .065830346 |
| r2 | .067818832 | .068219833 |
| Direct p1 | .948982736 | .957184486 |
| Direct p2 | .936546330 | .944623515 |
| Reciprocal p1 | 1.044730681 | 1.053759950 |
| Reciprocal p2 | 1.058622810 | 1.067752836 |

The interval extrema follow from monotonicity of positive ratios and logarithms on these domains, not sampling. All four exponent intervals are disjoint from their respective reported intervals.

Even dropping the measured area interval entirely, a common calibration still cannot fit both rounded reported exponents under either convention. The direct ratio is less than one. In the reciprocal convention the maximum possible ratio from the lengths is 1.015522196, below the minimum reported ratio .995/.9765 = 1.018945212. Consequently the second exponent can be at most .991657424 if the first is within the stated rounding interval. To allow reconciliation under the reciprocal convention with this conservative rounding model, a symmetric tolerance around 1 would have to be at least .008342576 (necessary, not asserted sufficient with measured calibration).

## Interpretation and reproducibility

This eliminates a single common recalibration as the sole explanation *within these two explicit geometric conventions and rounding assumptions*. It does not eliminate different calibrations, unrecorded intermediate calculations, a different historical model, a qualitative approximation, secondary-source transcription error, or other experimental uncertainties. It is not a claim that Ohm's law is false or that a specific historical error has been identified. Falconer's historical critique is prior work; novelty of the numerical compatibility certificate has not been established.

Run `node research/rec012b_calibration.js`. The identical audit function was executed in a JS runtime and its assertions passed before commit. Standalone Node invocation not separately tested. No statistical confidence intervals, no experimental replication, no original page verification. Next: pause this line until the original pages or 1921 revised edition become accessible; retain this falsifiable compatibility test as a guide to interpreting them.
