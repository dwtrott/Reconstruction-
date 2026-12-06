# REC-011B — Overshot waterwheels and comparable power boundaries

Date: 2026-12-06. Bounded historical engineering pilot; no claim of scholarly novelty.

## Provenance
John Smeaton, Philosophical Transactions 51 (1759), https://doi.org/10.1098/rstl.1759.0019. Visually inspected Table II, printed p.129 (zero-based PDF page 31), and the worked reduction and interpretation pp.128–130 (indices 30–32), in the [journal facsimile](https://commons.wikimedia.org/wiki/File:An_Experimental_Enquiry_concerning_the_Natural_Powers_of_Water_and_Wind_to_Turn_Mills,_and_Other_Machines,_Depending_on_a_Circular_Motion._By_Mr._J._Smeaton,_F._R._S._(IA_paper-doi-10_1098_rstl_1759_0019).pdf). Cross-checked selected cells in the [separate printing](https://aviation-history.com/early/An_experimental_enquiry.pdf), printed pp.31–33 (indices 29–31), and inspected its specimen load-speed table p.30 (index 28). The 16 rows preserve whole descent, two printed power denominators, effect and both printed ratio columns, not all original columns. The 27 undershot rows are reused from REC-011, not a new independent transcription. Two printings are not independent experiments; both checked by one reviewer.

## Comparable boundaries
For overshot wheels define eta_full=E/P_whole, eta_wheel=E/P_wheel. The 24-inch wheel height D is documented on p.128. If both powers are exactly computed from the same water expenditure Q, P_whole=QH and P_wheel=QD, so eta_full=eta_wheel*D/H. Printed values have discrepancies, so use printed P_whole as the primary denominator and the geometric substitution as a sensitivity analysis. For undershot use E/(QH) for whole cistern head, E/P for printed effective-head power. E includes corrected mechanical resistance in Smeaton's calculations and is not a modern certified delivered-shaft efficiency.

| Boundary | Undershot (27) mean | Overshot (16) mean |
|---|---:|---:|
| Whole descent / cistern head | 19.9084% | 65.9487% |
| Local printed reference (different physical definitions) | 30.2772% | 82.7987% |

Ratio of unweighted means: 3.31262 on full boundary; 2.17817 when overshot whole-descent is compared with undershot effective-head. Smeaton explicitly used the latter type of comparison in his approximate factor-of-two rule (p.130). The matched accounting does NOT establish a causal factor of 3.31; groups have different flow and head distributions, apparatus designs, selected optimized operating points and sample sizes. At shared nominal total falls 27, 30 and 33 inches the respective overshot mean full ratios are 71.8937%, 65.4412%, 61.9139% vs undershot 15.9122%, 15.9426%, 15.5482% (one undershot row per fall). These are not matched-flow or matched-device experiments.

Observed full-reference ranges: undershot 15.5482–24.7222%, overshot 52.0426–76.2745%; no overlap in these records, even using the overshot geometric substitution (mean 65.9299%, min 52.0926%). This is a finite table comparison, not an uncertainty interval or universal performance guarantee.

| Whole descent (in) | n | Overshot whole ratio mean (%) | Wheel-only ratio mean (%) |
|---|---:|---:|---:|
| 27 | 5 | 71.894 | 80.837 |
| 28.5 | 2 | 69.213 | 82.095 |
| 30 | 3 | 65.441 | 81.801 |
| 33 | 3 | 61.914 | 85.132 |
| 35 | 3 | 58.407 | 85.201 |

The full ratio declines across these head groups even as the local ratio is roughly steady to increasing. The wheel-height fraction declines mechanically. It does not measure the disposition of the remaining energy or identify a physical loss mechanism.

## Numerical discrepancies
Both printings show the following. Assume nearest-integer rounding of printed powers/effect, exact nominal heads for geometric checks, and nearest-last-printed-digit rounding of ratio numerators (integer entries assigned +/-0.5 conservatively). These assumptions are conditional; no historical rounding or truncation protocol has been established.

- Table II row 3 wheel ratio printed 10:8.4, calculated 10:8.58088 from 1167/1360; not rounding compatible. Independent nominal load/speed check (12.5 lb * 20.75 rpm * 4.5 in/rev = 1167.1875 lb-in/min) supports the printed effect. A ratio of 10:8.6 would be arithmetically consistent; original readings retained.
- Row 14 whole ratio printed 10:6.5, calculated 10:6.44396; narrowly outside the stated rounding bounds. Treat as lower-severity discrepancy.
- Rows 4, 6, 16 whole powers 1710, 2090, 5728 vs geometric equivalents 1714.5, 2094.75, 5722.5 using the printed wheel powers. Not compatible under stated exact-head/integer-power assumptions. Historical rounding, nominal head uncertainty, or arithmetic may explain; no repair asserted.

## Validation and next steps
Run `node research/rec011b_overshot.js`. The exact audit function was executed in a JavaScript runtime and passed assertions before commit; standalone Node wrapper was not separately run. No independent transcription review, original laboratory notebook, uncertainty calibration, or matched-flow experiments were recovered. REC-011 already screened modern literature (Quaranta & Revelli 2018, https://doi.org/10.1016/j.rser.2018.08.033; Morris 2018, https://doi.org/10.1177/0073275317745455). The basic superiority of these overshot designs and distinction between local and full power are known and explicitly discussed by Smeaton; novelty of this particular numerical audit is unestablished.

A bounded subsequent task would recover the specimen load-speed table and quantify the difference between useful lifted load and friction-adjusted effect, including unstable operating points. Avoid treating selected maxima as independent raw trials.
