# REC-073 — Recovering the original Yerkes–Dodson endpoints (1908)

Date: 2026-12-10. Status: completed descriptive pilot; no new behavioral law or causal claim.

## Sources and provenance

- R. M. Yerkes and J. D. Dodson, "The Relation of Strength of Stimulus to Rapidity of Habit-Formation," Journal of Comparative Neurology and Psychology 18 (1908), 459–482, DOI https://doi.org/10.1002/cne.920180503.
- York University's Classics in the History of Psychology edition, https://www.yorku.ca/pclassic/Yerkes/Law/ . Visually inspected the eight detail-table images covering tables 3–14 and the summary table 15 (printed p. 479), and Figure 5 (p. 480). Image names: table3.JPG, table4.JPG, table5.JPG, table6.JPG, tables7-8.JPG, tables9-10.JPG, tables11-12.JPG, tables13-14.JPG, table15.JPG, figure5.JPG, relative to the edition URL. Original article PDF at https://zenodo.org/records/1426769 was located but direct PDF retrieval failed. The table images are reproduced printed tables, not original laboratory logs.
- Prior scholarship: K. H. Teigen (1994), "Yerkes-Dodson: A Law for all Seasons," https://doi.org/10.1177/0959354394044004; P. A. Hancock and H. C. N. Ganey (2003), "From the Inverted-U to the Extended-U," https://doi.org/10.7771/2327-2937.1023. Both explicitly critique the familiar modern generalization; that critique is not our discovery. This pilot is a numerical endpoint and robustness audit, not a literature-exhaustive novelty claim.

## Recovered data and endpoint

The experiment measured animal visual discrimination learning under aversive electrical stimulation, not human arousal or productivity. The authors defined the trial score as ten times the number of the last nonzero daily error block preceding three error-free blocks. For the four incomplete animals the last observed block still contains errors, making that last observed block a conservative lower bound on any eventual score in the same training sequence (if achieved). It is not a completed learning time. The study contained 40 animals in 12 stimulus-by-condition cells, with 4 censored scores.

All 40 summary-table values match the independently read last-error block in tables 3–14. All 36 completed records have exactly three subsequent zero-error blocks before termination. The four incomplete cases terminate at the last-error block. The first row mean is printed as 187+ although its lower-bound arithmetic mean is 187.5; this may be truncation rather than an error. Set III at 135 has a mean printed as 255 without a plus, despite individual 300+ and 210 scores. This conceals its lower-bound status if the mean is read alone. In Figure 5, the prose and caption interchange ordinate and abscissa descriptions; the graphic itself places stimulus horizontally and tests vertically.

| Set | Stimulus | Individuals (male(s), female(s); + = incomplete) | Mean of lower bounds |
|---|---:|---|---:|
| I | 125 | 150, 200+, 200+, 200+ | 187.5 |
| I | 300 | 80, 90, 80, 70 | 80 |
| I | 500 | 150, 130, 140, 200 | 155 |
| II | 135 | 40, 70, 150, 70 | 82.5 |
| II | 195 | 80, 70, 60, 50 | 65 |
| II | 255 | 30, 50, 40, 80 | 50 |
| II | 375 | 30, 90, 50, 50 | 55 |
| II | 420 | 40, 50, 30, 50 | 42.5 |
| III | 135 | 300+, 210 | 255 |
| III | 195 | 130, 110 | 120 |
| III | 255 | 160, 150 | 155 |
| III | 375 | 160, 230 | 195 |

Set I's nominal stimulus values are approximate; we restrict the matched-level comparison to calibrated sets II and III.

## Exact interaction certificate

At 195 to 375 units the easy-condition mean changes by -10 trials (65 to 55); the difficult-condition mean changes by +75 (120 to 195). Difference-in-differences is 85 trials. No censored score participates. This is a descriptive contrast, not a causal estimate, significance test, or population conclusion. Apparatus and condition may vary together; group sizes are 4 and 2 and the endpoint is retrospective.

For an additive approximation m(set,s)=a(set)+b(s), define d(s)=mean(III,s)-mean(II,s). At the three complete common levels (195,255,375), d=(55,105,140). If all cell errors have absolute magnitude <=e then |d(s)-(a(III)-a(II))|<=2e. Thus e>=range(d)/4=21.25 trials. Sharpness: choose c=(55+140)/2=97.5 and b(s)=mean(II,s)+(d(s)-c)/2, a(II)=0, a(III)=c. Both cell residuals have opposite sign and magnitude |d(s)-c|/2.

Including 135, its gap is >=172.5 conditional on a finite eventual score >=300. The resulting additive uniform-error lower bound is 29.375 trials, sharp in the relaxed completion taking that score equal to 300; this is not a recovered observation. If eventual learning never occurs the uncapped mean is not finite. The complete-cell bound does not depend on this assumption.

## Capped-score sensitivity

Define the retrospective capped score min(T,H), not an observed prospective confirmation time. With H=200 (at or below all incomplete last-error lower bounds), all 40 capped scores are identified. Means by set are I=(187.5,80,155), II=(82.5,65,50,55,42.5), III=(200,120,155,180). The best tested stimulus remains 300,420,195 respectively, not a continuously optimized dose.

More generally, the opposing 195-to-375 directions hold for every real H>110, independently of incomplete cases. Proof: for H>110 all easy scores are below the cap (maximum 90), so the change is -10. The sorted difficult pairs are (110,130) and (160,230). After capping each coordinate is weakly larger in the latter pair and the first is strictly larger, yielding a strictly positive change. This rules out the interpretation that the matched-level reversal is purely an artifact of uncapped long endpoints. It does not establish causal mechanisms. The script checks integer caps 111–300 and the analytic argument covers the full real range.

## Reproduction, limits and next steps

Run `node research/rec073_yerkes_dodson.js`. It contains the summary scores, independently read last-error and terminal block numbers, assertions, sharp witnesses, and capped sensitivity. Executed successfully in a JavaScript runtime prior to upload; no independent Node process test. Does not encode all daily errors, confirm animal identities across experiments, or infer trial-level error order. For a further pilot, independently transcribe complete daily histories and compare alternative stopping rules (already explored by Hancock and Ganey; credit rather than rediscover). Do not use this paper as evidence for a universal human stress-performance curve. The original 1908 authors themselves limited the easy-condition conclusion to their tested range; modern scholarship has long recognized the mismatch. Pause this pilot pending new documentary material or a carefully differentiated endpoint study.
