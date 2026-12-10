# REC-055 — Tyndall's 1861 absorption tables: calibration direction and shape constraints

Date: 2026-12-10. Status: bounded pilot complete; archival attribution and prior recognition open.

## Sources and provenance
John Tyndall, Bakerian Lecture, Philosophical Transactions 151 (1861), 1–36, DOI https://doi.org/10.1098/rstl.1861.0001 . Visually checked printed pp. 24–27 (PDF indices 24–27, https://hannahlab.org/papers/Tyndall_1861.pdf) against the reprint in Philosophical Magazine series 4 vol. 22 (1861), pp. 194, 274–275 (PDF indices 13,15, https://geosci.uchicago.edu/~archer/warming_papers/tyndall.1861.gases_IR.pdf). Both printings agree on the selected 9 tube rows and 34 pressure rows, including calculated values. The duplicate printings are transmission checks, not independent experiments. Section 4, original p. 7, explains that galvanometer degrees beyond about 36 require conversion to absorption; use absorption columns, not raw deflections. The high-pressure supplementary CO and CO2 tables are deliberately excluded from the shape audit to keep the four named uniform-grid series separate.

## A direction reversal in the printed prose
Table XVIII reports bright-tube readings at 0.5 inches tension and blackened-tube readings at 0.3 inches tension. In every one of nine rows the blackened reading exceeds the bright reading. The third column exactly equals the bright reading multiplied by 4.5 and rounded to nearest integer with halves upward. Yet the adjoining prose attributes the larger quantity to the bright tube. Both printings contain this conflict (original p.25, reprint p.194). A transposition in the prose is a plausible repair, not a verified authorial correction. Of 36 unordered pairs, 35 strict bright-tube orders agree with blackened-tube orders; one bright tie is resolved by the blackened tube. The subsequent paragraph explicitly gives rank reversals among four additional vapours, so do not generalize the selected nine rows to all substances. Tyndall also reports markedly different absorption for two methyl-alcohol samples (84 and 203), noting purity differences.

### Sharp conditional proportional-transfer error
Let x be the bright reading and y the blackened reading. Fit y approximately k*x, minimizing max |k*x/y-1|. With r=y/x, r_min=300/79 (iodide of methyl) and r_max=178/35 (chloroform). For a feasible relative error e, the intervals [(1-e)r_i,(1+e)r_i] must intersect. Therefore the exact optimum e=(r_max-r_min)/(r_max+r_min)=1781/12281=14.5021%, at k=53400/12281=4.34818. The printed factor 4.5 has worst relative error 18.5%. Under independent favorable rounding of bright readings by +/-0.05 and blackened by +/-0.5, the extreme ratio bounds are l=242/63 and h=590/117; the analogous optimum is 246/1819=13.5239%, attained by choosing ratios nearest the optimal k within each row's interval. This is a numerical transfer comparison at the recorded different pressures and configurations, not an estimate of an intrinsic optical coefficient, uncertainty interval or cause.

## Pressure-series shape audit
In a fixed-spectrum, fixed-temperature and fixed-geometry idealization, absorption A(p)=a+integral w(s)*(1-exp(-s*p)) ds with w>=0 and s>=0 is nondecreasing and concave. This allows arbitrary nonnegative mixtures of fixed absorption coefficients. Actual pressure-dependent line shapes, emission, impurity, instrumental response and other changes may invalidate these assumptions.

For equally spaced pressures, define D=max(0, max_{i<j<k} [((k-j)y_i+(j-i)y_k)/(k-i)-y_j]). Every concave fit with uniform error epsilon satisfies D<=2*epsilon by the chord inequality. The least concave majorant L of the samples at a grid point is the maximum of its own value and all bracketing chords (upper convex-hull boundary). L-y lies in [0,D]; subtracting D/2 yields a concave fit attaining the lower bound. For these increasing data the witnesses are nondecreasing. Thus D/2 is sharp for unrestricted concavity on the observed grid, but only a lower bound for the more restrictive exponential-mixture model. No constraint at zero is imposed.

| Gas | Rows | Maximizing pressure triple (inches) | Exact minimax error | Remaining after favorable +/-0.05 absorption rounding |
|---|---:|---|---:|---:|
| CO | 7 | 1.5, 2.5, 3.5 | 0.375 | 0.325 |
| CO2 | 7 | 0.5, 1.5, 3.0 | 0.610 | 0.560 |
| H2S | 10 | 0.5, 1.5, 2.5 | 0.450 | 0.400 |
| N2O | 10 | 3.5, 4.0, 5.0 | 0.400 | 0.350 |

The 0.05 assumption applies to printed absorption values only; pressure is held fixed. It is not an experimental accuracy estimate. The rounding-adjusted errors are lower bounds (also attainable for relaxed concavity by clipping the original residuals). The four local violations do not contradict established modern spectroscopy or climate science. Tyndall explicitly anticipated saturation and requested repetition of the H2S measurements because of possible contamination (original p.27).

### Calculated-column conflict
Of 34 calculated entries, 33 exactly follow their table-specific proportional slopes 5,7,12,29. N2O at 2.5 inches instead prints 71.5 in both editions; the line predicts 72.5, also 5 times the first 14.5 value. Even independent half-last-digit rounding of the anchor and target cannot reconcile the gap. Preserve 71.5 as source data, annotate 72.5 as candidate arithmetic repair only; the observed 41.0 is unaffected.

## Reproduction, limits and next steps
Run python3 research/rec055_tyndall.py. Standard library fractions, exhaustive triples, exact scaling certificates and concave fit witnesses. The independent Python scratch calculation verified the extrema; the repository script includes additional assertions. No new physical experiment, manuscript reading or exhaustive novelty search. Established qualitative science: https://climateprimer.mit.edu/climate-science/ . The Royal Society catalogues a 99-page manuscript PT/63/1 at https://makingscience.royalsociety.org/items/pt_63_1/paper-on-the-absorption-and-radiation-of-heat-by-gases-and-vapours-and-on-the-physical-connexion-of-radiation-absorption-and-conduction-by-john-tyndall . Next: inspect original manuscript and 1862 second memoir (https://www.jstor.org/stable/108823) for direction wording, arithmetic and repeat measurements. Do not label the conflicts as new scholarly discoveries without checking prior literature.
