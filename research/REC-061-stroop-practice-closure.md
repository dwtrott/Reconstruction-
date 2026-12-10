# REC-061 — Stroop's 1935 practice experiment: mean closure and lost paired outcomes

Date: 2026-12-10. Status: facsimile-checked pilot; conditional mathematical results, not a new cognitive mechanism.

## Provenance and scope

J. R. Stroop, "Studies of Interference in Serial Verbal Reactions", Journal of Experimental Psychology 18 (1935), 643–662, DOI https://doi.org/10.1037/h0054651. Primary printed page images 653–657 (PDF zero-based pages 10–14) inspected at https://csusm.diehr.com/psyc393/readings/CogLab/Stroop-1935.pdf ; Table V and VI (654–655) also checked in https://neuropsicoclinic.com/wp-content/uploads/2017/03/Studies-of-interference-in-serial-verbal-reactions-Stroop-1935.pdf . These are two digital copies of the same publication, not independent experiments. York transcription https://psychclassics.yorku.ca/Stroop/ corroborates narrative and schedule. Context: C. M. MacLeod, 1991 integrative review, https://doi.org/10.1037/0033-2909.109.2.163 . The practice-induced reverse interference is established historical evidence; no claim of novelty for Stroop's finding or elementary moment inequalities. A targeted search did not establish prior discussion of the specific closure discrepancies; novelty remains unknown.

The existing project index through REC-060 was checked; Cattell timing and Ebbinghaus learning are related but this experiment is not listed. No open issues or PRs returned. Scope restricted to Experiment III rather than the famous Experiment II. Table V reports 17 male and 15 female participants, four half-sheets of 50 reactions averaged daily, 8 training days (200 responses/day), two weekend breaks, error-adjusted times. RCNb=read black words; RCNd=read discordant words; NC=name nonword colours; NCWd=name ink colour of discordant words. The prose describes exclusions but is not unambiguous about the initial recruitment denominator; use the printed table counts conditionally, not as reconstructed enrollment.

## Table V mean closure

See companion Python for all 42 manually transcribed mean cells (14 conditions times 3 columns). If the two subgroups exhaust the same 32 participants, the pooled mean is (17 M + 15 F)/32. With independent rounding to nearest tenth, closure requires |weighted displayed subgroup means - displayed pooled mean| <= 0.1 seconds (closed intervals, conservative). Eleven conditions pass; three fail in both scans:

| Condition | M | F | Printed pooled | Recomputed central | Minimum residual allowing rounding |
|---|---:|---:|---:|---:|---:|
| Practice day 5 |36.3|32.8|34.9|34.659375|0.140625|
| Practice day 8 |33.4|31.5|32.8|32.509375|0.190625|
| Final NC |25.9|23.6|24.7|24.821875|0.021875|

Table VI repeats both endpoint conflicts; it is derived from Table V, so repetition is not independent corroboration. Even letting the male count vary while total remains 32, these three rows permit disjoint counts (19–20, 21–23, 14–16 respectively). No fixed alternative composition can repair them. This does not determine which cells are wrong; changing attendance/weights, an unstated aggregation convention, or printing mistakes could explain the discrepancy. Retain both channels, do not silently replace historical values.

## Preserved findings

Printed pooled NCWd times: 49.6,40.5,37.1,35.7,34.9,33.2,32.6,32.8. Training endpoint gain 16.8 s/50; unconflicted initial and conflicting endpoint subgroup recombination gives 17.096875. NC gain printed 4.0, subgroup recombination 3.85625. RCNd initial 19.4, first post 34.8, repeat 22.0; corresponding cost 15.4, next-day reduction 12.8 (83.1% of excess relative to initial). These directions survive both channels and rounding; no randomized causal counterfactual established. The NC gain is descriptively 4/16.8=23.81% of NCWd gain, not a causal decomposition. The original notes the relative gain/loss correlation .016 and absolute .262 (p.657); cannot infer individual paired trajectories from mean equality.

Table V pooled NCWd SD falls 7.1 to 6.1 s while CV rises from 7.1/49.6=0.14315 to 6.1/32.8=0.18598. Both directions survive rounding. Thus relative dispersion grows while absolute dispersion contracts; the historical variability language must retain the choice of scale. Table VII first row (p.657) shows CV difference .05, probable error .034, ratio 2.60; even favorable rounding gives at most .055/.0335=1.6418, inconsistent. Prose (p.656) reports .012 and .015 component probable errors; their independent root-sum-square is .01921, giving .05/.01921=2.603. This is a plausible arithmetic source for 2.60, not a correction of the historical record or a valid modern paired inference.

## Recovering a bound on paired outcomes without individual records

Conditional on the printed pooled channel being the same 32 people and SDs representing marginal scores, define G=initial NCWd minus final NCWd; L=post RCNd minus initial RCNd. For either change with positive mean mu and population SD s, if k of n values are nonpositive, their centered sum is at most -k mu. The other n-k centered values sum to at least k mu. Cauchy–Schwarz on both groups gives s^2 >= mu^2*k/(n-k), hence k <= n*s^2/(s^2+mu^2). k=n is impossible for positive mean. Marginal SD triangle inequality bounds the change SD without paired covariance. Use conservative rounding: G mean >=16.7, SD <=7.15+6.15=13.3; L mean >=15.3, SD <=3.05+11.75=14.8. A sample SD convention only makes these upper bounds more conservative for population SD. Thus at least 20 trained-task improvements and at least 17 reverse-task slowdowns, and at least 5 people in both sets by inclusion-exclusion. These are valid lower bounds, not claimed sharp jointly or estimates of prevalence in other cohorts. Because mean-closure errors remain, these are explicitly conditional on accepting the pooled marginal channel and a complete common cohort. No individual observations are invented.

## Reproduction and next steps

Run python research/rec061_stroop.py (standard library, exact fractions). Local execution before upload passed. Next priority: compare 1992 reprint facsimile (DOI 10.1037/0096-3445.121.1.15), locate dissertation or original participant worksheets, and check Experiment II grouping independently. Until paired records are located, do not infer individual causal trade-offs or reconstruct actual trajectories. No independent peer review or exhaustive novelty search completed.
