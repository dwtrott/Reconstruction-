# REC-012 — Cavendish's electrical tube comparisons: geometry, attribution, and identification

Date: 2026-12-06. Status: bounded pilot; secondary transcription, historical editorial claim checked in indexed text; primary observation pages not yet verified.

## Question and provenance

I selected early electricity after closing the Smeaton load-sweep pilot. The README at entry contains REC-001 through REC-011C; no open PRs were returned. The question is what numerical inference survives the well-known dispute over whether Cavendish anticipated Ohm's law.

Sources (accessed 2026-12-06):
- H. Cavendish, *Electrical Researches*, J. Clerk Maxwell ed., Cambridge, 1879, introduction pp. lvii–lx, especially lix; arts. 574, 575, 629, 686. Indexed extract: https://upload.wikimedia.org/wikipedia/commons/c/c8/The_electrical_researches%2C_written_between_1771_and_1781_%28IA_electricalresear00caveiala%29.pdf#page=60 . Maxwell's four reported exponents are 1.08, 1.03, 0.976 and 1.00. Full scan record: https://commons.wikimedia.org/wiki/File:The_electrical_researches,_written_between_1771_and_1781_(IA_electricalresear00caveiala).pdf . Original observation pages 294, 333–334, 337 were not retrieved; screenshot of introduction failed.
- I. Falconer, *Editing Cavendish: Maxwell and The Electrical Researches of Henry Cavendish*, April 2015 preprint, pp. 15–17, particularly p.16, https://clerkmaxwellfoundation.org/Editing_Cavendish.pdf . Page 16 inspected visually. All numeric experimental inputs below are from this secondary source, which cites the 1879 edition's observation pages. Falconer already identifies a reversal in the interpretation of ratios and the dependence of the four reported values. No novelty claim for those historical findings.
- J. C. Shedd and M. D. Hershey, *The History of Ohm's Law*, Popular Science Monthly 83 (1913), https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_83/December_1913/The_History_of_Ohm%27s_Law . Earlier critique of the attribution; distinguishes geometry from current-voltage proportionality.
- Cavendish 1775 manuscript L&P/6/152, Royal Society, published 1776 DOI https://doi.org/10.1098/rstl.1776.0013 ; archive catalogue https://makingscience.royalsociety.org/items/l-and-p_6_152/paper-some-attempts-to-imitate-the-effects-of-the-torpedo-by-electricity-by-henry-cavendish . Related contemporary source, not source of numerical inputs.

## Geometric reconstruction

Define a = narrow/wide cross-sectional area ratio, estimated by fluid mass per unit length; r = narrow/wide length at reported subjective equivalence. The 1773 calibration used 44 versus 250 grains over the same 37-inch length. The 1781 calibration uses narrow 7.7 grains in 11.55 inches, wide 489 grains in 42.1 inches. Keep the 1773 later recalibration (1.03) in the attribution record but do not reconstruct it without its raw measurements. It is not another independent observation. The 1781 two lengths are repeated readings, not independent experimental series.

| Reading | a | narrow length (in) | wide length (in) | geometric p=log(r)/log(a) | narrow length predicted if r=a (in) | r/a |
|---|---:|---:|---:|---:|---:|---:|
| 1773 initial | .176000 | 6.8 | 44.25 | 1.078089 | 7.788000 | .873138 |
| 1781 first | .057396 | 2.75 | 41.9 | .953077 | 2.404894 | 1.143501 |
| 1781 repeat | .057396 | 2.85 | 41.9 | .940579 | 2.404894 | 1.185083 |

The 1773 exponent rounds to the reported 1.08. The two 1781 geometric exponents calculated from Falconer's stated inputs do not reproduce .976 and 1.00. For the same lengths and this convention, those reported exponents would require area ratios .06138064 and .06801909 respectively, 6.94% and 18.51% above the stated calibration. This is a reconciliation lead, not a verified historical error: different calibrations, intermediate calculations, the historical convention or transcription could explain it. In particular this audit does not resolve Falconer's discussion of the historical reversal; our geometric convention is consistently defined and is not a transcription of Cavendish's own definition.

## Modern conditional model and nonidentification

For a uniform hypothetical conductor with E=k J^p, k>0 and p>0, V=k L(I/A)^p. At equal voltage drop across the test conductors, r (q/a)^p=1, with q=I_n/I_w. If q=1, then r=a^p, giving the reconstructed exponents above. Equal subjective sensation does not establish equal voltage drop or equal current, particularly with transient discharges and unknown electrode/body effects. For any chosen p>0, the model can exactly reproduce any positive r,a by setting q=a r^(-1/p), so the geometry alone does not identify p without a constraint on q (even granting equal voltage). This constructive result is algebra, not a recovered physical discharge waveform. In particular at p=1, the required current ratios at equal sample voltage are 1.145294, .874507, .843823. These are countermodel values, not measured currents. The geometric ratios r/a would equal the ratio of sample resistances for uniform Ohmic material with the same resistivity. No human electrical exposure experiment is proposed.

## Reproducibility and limits

Run node research/rec012_cavendish.js. Equivalent arithmetic and countermodel identities were executed in JavaScript; exact committed script can be run with Node. No uncertainty estimates, independent reading, historical calibration reconciliation, or actual waveform data. This is a quantitative pilot building on prior critiques, not a discovery of Ohm's law or a refutation of it. Next: retrieve original pages 294, 333–334, 337 and articles 574, 575, 629, 686, compare all calibrations and intermediate arithmetic, and independently check the manuscript attribution. If inaccessible, shift to other sources; do not invent values.
