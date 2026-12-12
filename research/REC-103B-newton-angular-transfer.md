# REC-103B — Newton's angular law: does the soap-bubble table identify the air-ring correction?

Date: 2026-12-12. Status: textual-witness pilot; conditional numerical identification, not a new physical law.

## Provenance and scope

Follow-up to REC-103, which concerns a different table (Book II Part II, cross-medium thickness at fixed colour). README, REC-103, open issues and PRs checked; no indexed angular-law audit found. First-edition facsimile retrieval was attempted but blocked (Wilbourhall PDF, Wellcome/Internet Archive b30412316 and LOC item 46039060). New investigation uses the following primary-text transcriptions, not authenticated images:
- [1704 Book II Part I, Observations VII and XIX, pp. 11–12, 24–25](https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00035).
- [1718 Book II Part I, Observations VII and XIX, pp. 179–180, 193–194](https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00047).
- [1704 Book II Part IV, Observation VIII, pp. 99–101](https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00038): Newton's explicit arithmetic example uses 11+6/106, supporting denominator 106 rather than the alternative interpretation 107.
- [1704 Book II Part III, Proposition XV, p. 83](https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00037) and [1718 counterpart, p. 258](https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00049).

The 1718 witness adds a sentence in Observation XIX explicitly transferring the correction from the air experiment to water; Proposition XV also adds the nineteenth observation to its supporting references. These are textual comparisons within the same editorial project; source independence and printed attribution require images. The seven water rows agree across editions; the 13 air rows differ in one thickness reading at 85 degrees (84 1/10 versus 84 1/15). For diameter 29, D^2/10 = 84.1, consistent with the 1704 witness; not proof of printing error.

## Model

Both tables normalize thickness to 10 at perpendicular incidence. Let a be the angle in the external-to-film medium, b the angle in the film (degrees); for air this is glass incidence and air refraction, for water air incidence and water refraction. Evaluate T(k)=10/sqrt(1-[sin(b)+k(sin(a)-sin(b))]^2), 0<=k<=1. This interpolates the sine as in Newton's empirical rule. k=1/106 is supported by his arithmetic example; k=1/107 is a sensitivity variant. k=0 is the simple secant relation, as expected for fixed wavelength/index and phase in an ideal thin film. It is singular at air b=90 degrees. Use printed angles as fixed rather than independently recalculating them with refractive indices.

With error tolerance e in normalized thickness units, monotonic inversion gives sqrt(1-(10/max(10,T-e))^2) <= sin(b)+k(sin(a)-sin(b)) <= sqrt(1-(10/(T+e))^2), provided T+e>=10. For each row divide by the sine difference (reverse inequality if negative), intersect with [0,1], then intersect across rows. Zero-angle rows impose no restriction. This gives sharp intervals under the stated numerical model; floating-point endpoints below are approximate. Bisection on e gives minimax residual; no optimizer package needed.

## Results

| Table | Max error k=0 | Max error k=1/106 | Max error k=1/107 |
|---|---:|---:|---:|
| Air, 1704, 13 rows | infinite (90 deg) | .277173 | .404301 |
| Water, 7 rows | .150870 | .181202 | .180917 |

At the air grazing row, k=1/106 predicts 122.329592 against 122.5 reported. Water's grazing prediction is 15.178056 against 15.2 (simple secant 15.116472).

Illustrative, post-hoc tolerances:
- Air e=.3: k in [.00936170348549,.00945159302701]. This includes 1/106 and excludes 1/107. Replacing 84.1 by the 1718 variant gives [.00936170348549,.00945401586168], same inclusion/exclusion.
- Water e=.2: k in [0,.01523336090485]. Contains both historical denominator conventions and zero. Thus this water table can agree with the air correction but does not separately identify it.
- Air e=.3, excluding the grazing row: [.00916412386753,.00945159302701], now includes 1/107. Grazing row alone [.00936170348549,.00945401586168]. Denominator discrimination is endpoint-sensitive.
- Air minimax error .27671247818 at k~.00944031979338. Water minimax error .15086999891 at k=0. Joint unweighted minimax error equals the air-only optimum because all water errors fit within that floor at the air optimum. This is descriptive (different media have different ranges), not statistical model selection.

Water detailed predictions:

| incidence deg | reported | simple secant | 1/106 |
|---:|---:|---:|---:|
|0|10|10|10|
|15|10.25|10.193559|10.194819|
|30|10.8|10.786616|10.792182|
|45|11.8|11.796074|11.810637|
|60|13|13.150870|13.181202|
|75|14.5|14.505181|14.555902|
|90|15.2|15.116472|15.178056|

The diameter-derived air thickness D^2/10 also has residuals up to .4 (60 degree row, D=14, T=20); the source calls these approximate measurements and partly derived. No independent measurement uncertainty or experimental repetitions were recovered. No implication that the empirical correction is a modern law or that the grazing measurement was directly made at an ideal 90 degrees. Newton's own reported water table is partly inferred using earlier observations, so the transfer is not a blind independent experimental replication.

## Reproduction and next steps

Run `node research/rec103b_newton_angles.js` (no dependencies). The same audit function was executed with assertions before committing. Original page images and laboratory records are unverified; the tolerances are analytical choices, not confidence bounds or historical rounding intervals. The model treats printed angles as exact; angle errors and rounded normalization could change the bounds. No claim of scholarly novelty. Next: authenticate the 85-degree row and the added 1718 passage against original images, locate raw measurements for near-grazing rays, and compare sensitivity under uncertain angles and phase-index assumptions. The prior REC-103 blue-cell facsimile issue remains unresolved.
