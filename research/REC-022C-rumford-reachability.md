# REC-022C — Rumford's warming trajectories: bounded-input reachability

Date: 2026-12-07. Status: completed exact conditional audit; historical transcription provisional. Extends REC-022B's endpoint-only transfer test by allowing an entirely new fitted constant rate in the warming phase.

## Evidence and archive status

Benjamin Thompson, "An enquiry concerning the nature of heat, and the mode of its communication," Phil. Trans. 94 (1804), 77–182, DOI https://doi.org/10.1098/rstl.1804.0009, experiment 26, printed pp. 127–128. Data and two OCR alternatives are inherited verbatim in numerical content from REC-022B, not independently transcribed here. The scans cited there are two digital copies of the publication, not independent measurements. A fresh attempt to retrieve the 26-hour register on p. 83 and screenshot the PDF failed; the data from that register are NOT used. Printed p. 90 independently identifies that register as the March 11, 1803 linen experiment, distinct from experiment 26: https://upload.wikimedia.org/wikipedia/commons/7/70/Philosophical_Transaction_Of_The_Royal_Society_Part-i%281804%29_%28IA_dli.ernet.26955%29.pdf#page=107 . Newly located manuscript: Royal Society Archives L&P/12/71, 1803, 88 pages, catalogued with IIIF images at https://makingscience.royalsociety.org/items/l-and-p_12_71/paper-an-enquiry-concerning-the-nature-of-heat-and-the-mode-of-its-communication-by-benjamin-thompson . Manuscript catalog verified; images not examined.

## Question and model

Can a single positive rate k per vessel explain all 12 warming readings, even if cooling calibration is discarded? Model dT/dt=k(A(t)-T). Allow arbitrary bounded measurable environmental forcing A in [63.875,65.125] F, a deliberately generous envelope inherited from REC-022B. Allow each observed temperature an independent symmetric error delta; times exact. For single-vessel feasibility, the ambient path may be chosen independently for each vessel and transcription. This is a relaxation of the physical shared-room constraint, not a claim of different actual room temperatures. Continuous ambient bounds are hypothetical; four sampled ambient temperatures do not establish them. We do not impose additional ambient smoothness or sampled values on interval means.

For t_j>t_i, a=exp(-k(t_j-t_i)), any such path satisfies
a T_i+(1-a) A_min <= T_j <= a T_i+(1-a) A_max.
The upper and lower inequalities give necessary lower and upper rate bounds respectively when the relevant excesses are positive.

For bare metal, at delta=1/8 F, the 150–210 minute readings 58.25,60.5 require exp(60k)>=27/19. The 120–150 minute readings 57.5,58.25 require exp(30k)<=13/11. But 27*121=3267 > 19*169=3211. Hence no positive k exists, even with arbitrary bounded ambient forcing. This exact three-reading certificate avoids the contested bare 60-minute cell, so applies to both transcriptions.

## Exact reachability and certified brackets

For fixed q=exp(-15k), all observation intervals are integer multiples of 15 min. Let [l,h] be the current reachable set, a=q^((t_j-t_(j-1))/15). Next reachable set is [a*l+(1-a)*A_min, a*h+(1-a)*A_max] intersected with the observation window. This recursion is exact: every point in the Minkowski sum can be attained with a constant ambient on the interval. Backward selection reconstructs one feasible latent trajectory and piecewise constant ambient. The script uses BigInt fractions, checks all 12 temperature windows, 11 ambient bounds and exact transitions. Reported rates are floating-point descriptions of rational q witnesses.

| Bare transcription | Certified infimum delta F | feasible q at upper bound |
|---|---|---|
| 54.375 F at 60 min | (0.1417, 0.1419] | 0.917278 |
| 54.125 F at 60 min | (0.2418, 0.2420] | 0.917160 |

Lower certificates compare the rate intervals from (150,210) and (120,150) for the first reading; (60,75) and (45,60) for the alternate. Cross-power comparisons avoid logarithmic error. Upper certificates are exact reachability witnesses. Monotonicity in delta certifies the bracket on the infimum, without asserting that it is attained.

The covered vessel DOES admit a single-rate solution at delta=1/8 F in each transcription, with q=0.855560 (k approximately 0.01039994/min) and q=0.856300 (k approximately 0.01034230/min) respectively. The witnesses use separate allowed ambient paths; no claim of joint feasibility at relaxed errors follows. At delta=1/8 F joint feasibility is already impossible because the bare trajectory is infeasible even independently. This is a constructive negative control, not a physical estimate of covered-vessel rate or ambient history.

## Interpretation

REC-022B rejected transfer from cooling to warming; the new result rejects even a freely refitted bare-vessel constant rate under the declared envelope, while the covered series can be accommodated in the same relaxed model. The alternative bare 60-minute reading substantially changes the minimum necessary temperature tolerance but not rejection at 1/8 F. The numerical bounds are deterministic and conditional, not confidence intervals, instrument accuracy estimates, or proof of any microscopic mechanism. Larger measurement errors or unobserved ambient excursions remain possible. Rumford's qualitative clothing result is historical, not new; see also Goldfarb's historical reassessment https://www.cambridge.org/core/journals/british-journal-for-the-history-of-science/article/abs/rumfords-theory-of-heat-a-reassessment/CC1EAFE437BC8DE86E00DED3D912CE9D . Scholarly novelty of this specific mathematical audit is unverified.

## Reproduce / next step

Run node research/rec022c_rumford_reachability.js (standard JavaScript, BigInt). Exact assertions and all four constructive witnesses executed in a JS runtime before commit; standalone Node invocation not separately tested. The historical observation set is unchanged; no synthetic witness is a recovered historical reading. Pause this branch pending facsimile/manuscript inspection of pp. 83,127–128 and the two disputed cells. Do not fit more complex physical models to the provisional transcription as if uniquely identified.
