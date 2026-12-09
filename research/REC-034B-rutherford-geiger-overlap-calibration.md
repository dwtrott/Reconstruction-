# REC-034B — Recalibrating Snow's comparison of staggered Poisson histograms

Date: 2026-12-08. Status: completed conditional computational pilot, not recovery of original chronology. Follow-up to REC-034, selected after checking README and open issue/PR lists (both empty). No historical claim of new decay physics.

## Source audit

- Rutherford, Geiger and Bateman, 1910, Philosophical Magazine 20, 698–707, [DOI](https://doi.org/10.1080/14786441008636955); [facsimile including Snow's 1911 note](https://jhanley.biostat.mcgill.ca/Rutherford/RutherfordGeigerBateman1910.pdf). Visually rechecked printed pp. 701–704 (PDF indices 4–7) and Snow p. 200 (index 14). The paper explicitly defines A as A+B, C+D, etc., and B as B+C, D+E, etc. The two long-window histograms reuse short observations. Observations were collected in interrupted sessions (pp. 699–700), so exact boundary treatment is unknown. The four reported tape parts have 792, 596, 632, 588 short windows.
- Snow reports Pearson statistics 13.9826 (short) and 14.9953 (pooled long), with respective historical tail probabilities .173 and .31, and interprets these as better agreement at the longer scale. His tail grouping/rounded expected counts are not fully reproduced here. A larger p-value is not in itself evidence of a better physical model.
- Modern context: [Hudecová, Hušková & Meintanis, 2021](https://doi.org/10.3390/econometrics9010010) discusses goodness-of-fit testing for dependent count time series and resampling. Dependence-aware tests are established methodology; novelty of this historical application is not established.

## Exact covariance under a declared null

Let X_i be iid Poisson(lambda), Y_i=X_i+X_(i+1), mu=2 lambda. For a fixed partition of counts into bins, p is the Poisson(mu) bin probability vector, and J_ab=Pr(Y_i in a,Y_(i+1) in b). Conditional on their shared X_(i+1)=z, the two counts are independent shifted Poisson(lambda). Thus J=sum_z Pr(X=z) v_z v_z^T, with v_z the shifted bin probability vector. Nonadjacent windows are independent (apart from circular wrap). For a circular block of length >=4, covariance of the normalized histogram count vector is exactly C=diag(p)-pp^T+2(J-pp^T); independent windows omit the last term. Independent circular blocks give the same C when combined.

If mu is estimated by the ungrouped mean, the asymptotic fitted residual covariance becomes R=C-2 mu p' p'^T: Cov(indicator,Y) at lag zero is mu p', at each adjacent lag lambda p', giving long-run cross-covariance 2 mu p'; long-run variance of Y is 2 mu. Linearizing p at the fitted mean gives R. The Pearson statistic has a limiting weighted chi-square distribution with weights the eigenvalues of diag(p)^(-1/2) R diag(p)^(-1/2), not a single scalar inflation factor. This is a finite-dimensional CLT/delta-method result under the ideal model, not a claim about the actual tape. With long bins <=1, 2 through 14, >=15 and lambda=10097/2608, the numeric trace is 13.811893, largest eigenvalue 1.483630, one normalization zero and one small positive eigenvalue 0.002463 (mean estimated from ungrouped data). J marginal identities checked numerically; tail handled exactly in the probability formula, no arbitrary truncation.

## Reproducible conditional calibration

Use the observed bins from REC-034, fit mean from all count values, group short as 0..9 and >=10, long as <=1, 2..14 and >=15. These choices retain adequate expected tail counts and differ from Snow's historical computation. Compare 20,000 seeded replicates each of (i) independent short Poisson windows, (ii) overlapping long windows constructed by circularly wrapping each of the four reported block lengths, (iii) equally many independent long Poisson windows. Refit each replicate mean. Circular boundaries are a deliberate surrogate enabling equal A and B counts, not inferred historical behavior. Short rate fixed for generation at 10097/2608, the observed short mean. All 98 conditional repairs in REC-034 are carried into the long-statistic sensitivity. Raw long N=2609 is only a descriptive sensitivity threshold compared with null N=2608; repaired histograms have N=2608.

| Statistic / diagnostic | Independent long null | Circular overlapping long null |
|---|---:|---:|
| Mean Pearson statistic |12.970654|13.823848|
| 95th percentile |22.310066|23.947345|
| Rejection at nominal chi-square(13) 5% cutoff |0.04925|0.07530|
| Tail area at raw long statistic 14.858188 |0.31285|0.37460|
| Tail area at lowest repair statistic 14.228960 |0.35565|0.41605|
| Tail area at highest repair statistic 15.905246 |0.24975|0.30695|

Short statistic 12.872616, simulated tail .17050. Circular mean is within 0.012 of the analytical trace. Monte Carlo standard error at a probability p is sqrt(p(1-p)/20000), at most .00354. Simulation tail ranges across repairs are monotone in statistic. Under both modeled calibrations all 98 repairs remain above .05; this does not verify the actual historical null. The nominal false-rejection rate increases by 2.605 percentage points, roughly 53% relatively. Overlap changes the statistic's sampling distribution even after fitting its mean. Do not compare these results as independent tests: short and overlapping long statistics are computed from the same replicates.

## Reproduction, limitations, next steps

Run `python research/rec034b_overlap.py` with NumPy/SciPy. Standalone run completed with assertions passing; independent analytic covariance trace versus simulated mean provides a numerical cross-check, not an independent code implementation. Historical data remain single-reader; circular surrogate and fixed homogeneous rate omit session gaps, fatigue, rate heterogeneity and any re-tallying errors. No original tapes found. The 98 repairs only preserve printed A totals, not all short-block totals. A real historical p-value or a claim of better fit cannot be recovered from this pilot. No new archival discovery asserted. Pause this line pending item-level chronograph evidence, rather than indefinitely refining unverified boundary models.
