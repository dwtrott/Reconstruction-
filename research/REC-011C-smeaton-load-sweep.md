# REC-011C — Smeaton's load sweep: the maximum depends on the objective

Date: 2026-12-06. Status: bounded follow-up, no scholarly novelty claim.

## Sources and data
John Smeaton (1759), An Experimental Enquiry concerning the Natural Powers of Water and Wind to Turn Mills, Philosophical Transactions 51, https://doi.org/10.1098/rstl.1759.0019. Visually verified the specimen load sweep and reduction on journal pp. 110–112 (zero-based PDF pages 12–14 of https://archive.org/download/paper-doi-10_1098_rstl_1759_0019/paper-doi-10_1098_rstl_1759_0019.pdf, via Wikimedia Commons facsimile). Independently compared the separate printing pp. 13–15 (zero-based PDF pages 11–13, https://aviation-history.com/early/An_experimental_enquiry.pdf). Both agree on the following readings. Separate printing p.12 explains the correction method. Author-only visual transcription, not independent reviewer validation.

At the first sluice opening, 30-inch cistern head, 39.5 pump strokes/min, 86 rpm friction-compensated water-speed proxy. Smeaton gives 264.7 lb/min water expenditure, 15-inch effective head and 3970 lb-in/min effective input power. This is the worked specimen corresponding to Table I set 2 (see REC-011). The 9-inch winding cylinder and double line imply 4.5 inches of lift/revolution. Empty scale/pulley weighs 10 oz. Dry counterweight test at 30 rpm uses another 2 oz in that scale, so effective dry resistance equivalent is 12 oz. Another dry test gives 85 rpm with 1 lb 8 oz in the scale; this is not a complete friction curve.

| Added load (lb) | rpm | Printed product |
|---:|---:|---:|
| 4 | 45 | 180 |
| 5 | 42 | 210 |
| 6 | 36.25 | 217.5 |
| 7 | 33.75 | 236.25 |
| 8 | 30 | 240 |
| 9 | 26.5 | 238.5 |
| 10 | 22 | 220 |
| 11 | 16.5 | 181.5 |
| 12 | ceased working | not printed |

All eight printed products agree exactly with the nominal factors. The ninth row is a stall, not a measured steady-state rpm. Smeaton attributes the abrupt stop to accumulated water backing up into the opening when the wheel cannot clear the supplied water quickly enough. No reverse sweep or transient measurements are available; a bifurcation or hysteresis is not established.

## Three objectives
For added load L (lb) and speed n (rpm), payload work rate is 4.5*L*n; lifted scale plus payload gives 4.5*(L+0.625)*n. An inferred friction-compensated rate is 4.5*(L+0.625+F(n))*n, where F(n) is the dry resistance equivalent in lb. This is an estimate under Smeaton's dry-test method, not measured useful output. The measured dry equivalent at 30 rpm is F(30)=0.75. Smeaton selects the maximum of the raw payload product, then adds the corrections at that speed (see pp. 12, 15 separate printing). This ordering is important.

| Added load | Payload work | Scale-inclusive work | Constant-correction sensitivity |
|---:|---:|---:|---:|
| 4 | 810 | 936.5625 | 1088.4375 |
| 5 | 945 | 1063.125 | 1204.875 |
| 6 | 978.75 | 1080.703125 | 1203.046875 |
| 7 | 1063.125 | 1158.046875 | 1271.953125 |
| 8 | 1080 | 1164.375 | 1265.625 |
| 9 | 1073.25 | 1147.78125 | 1237.21875 |
| 10 | 990 | 1051.875 | 1126.125 |
| 11 | 816.75 | 863.15625 | 918.84375 |

All work rates in lb-in/min. Last column is explicitly a sensitivity scenario, applying F(30) at every speed; unmeasured at other sweep speeds. At 8 lb the reconstructed rate 1265.625 rounds to printed 1266. Using 3970 effective input, the three ratios at 8 lb are 27.204%, 29.329%, 31.880%; using 264.7*30 cistern-head input they are 13.600%, 14.663%, 15.938%. This is a concrete demonstration that the corrected E used in REC-011 and REC-011B is not useful payload output.

## Finite-set optimization and a conditional result
For a constant additive correction c, maximize (L+c)*n over the eight running observations. The difference between 7 and 8 lb is (33.75-30)c+236.25-240=3.75(c-1). All other lines lie strictly below the winning line at each endpoint of [0,1] and [1,1.375]; linearity extends the comparisons throughout each interval. Thus 8 lb wins for 0<=c<1; tie at 1; 7 lb wins for 1<c<=1.375. With c=1.375, 7 lb exceeds 8 lb by 6.328125 lb-in/min (0.5% of the latter). This is not a claim that the historical true maximum was 7 lb.

Without the constant-friction assumption, the 7-lb point beats the 8-lb point if F(33.75)>17/24 lb, or 11 1/3 oz. If dry resistance is nondecreasing between 30 and 33.75 rpm, F(33.75)>=0.75 and the 8-lb point cannot maximize the friction-compensated objective among the sampled loads. This is a conditional mathematical statement; the monotonicity assumption is not established by these data, and the actual corrected optimum is unidentified. No continuous optimum, repeatability or measurement-error bounds are claimed. The margins are small and the source does not report repeat runs for this specimen.

## Interpretation and next steps
Morris (2018), https://doi.org/10.1177/0073275317745455, discusses Smeaton's counterweight method and energy concepts; Quaranta & Revelli (2018), https://doi.org/10.1016/j.rser.2018.08.033, review historical and modern waterwheel efficiency. The correction and the physical stall were recognized by Smeaton himself; the objective sensitivity calculation is our contribution, not verified scholarly novelty. We chose the constant-correction scenario and monotonicity test for this pilot. The companion dependency-free JS function was executed with assertions before committing; standalone Node invocation was not tested at that point. Run node research/rec011c_load_sweep.js. Future independent review should recover dry calibration at each operating speed, repeat sweeps and uncertainty if available. Pause the waterwheel series pending additional observations; a different archival family is preferable to repeating these same tables.
