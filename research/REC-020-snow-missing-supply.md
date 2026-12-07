# REC-020 — John Snow's 1856 water-supply analysis under missing classifications

Date: 2026-12-07. Status: bounded transcription pilot; established epidemiological context, novel contribution not established.

## Question and sources

Can the reported early-to-late decline in the relative mortality contrast survive adversarial assignment of cases whose water supply was not ascertained? This examines the historical data, not contemporary medical guidance or a new causal estimate.

Primary text: John Snow, "Cholera and the Water Supply in the South Districts of London in 1854," Public Health and Sanitary Review, October 1856, pp. 239–257. [Project Gutenberg transcription, ebook 66507](https://www.gutenberg.org/cache/epub/66507/pg66507-images.html), Tables III (printed reprint page 15), IV (16), and V (17), and discussion immediately before Table I (reprint pp. 7–10). Accessed 2026-12-07. A separately typeset [McGill transcription](https://www.med.mcgill.ca/epidemiology/hanley/c609/material/SnowCholera/Snow1856.pdf) corroborates the discussion; screenshot retrieval failed, and original table facsimiles were not inspected. The two transcriptions are not guaranteed independent.

Prior scholarship: T. Koch and K. Denike (2006), Social Science & Medicine 63, 271–283, [article PDF](https://www.medicine.mcgill.ca/epidemiology/hanley/c609/material/SnowCholera/koch-denike-ssm-2006.pdf). They already identified serious denominator and predictive-model problems in Snow's 1856 work, including omissions of streets without deaths. This pilot does not repeat their predictive correction or claim discovery of those defects. Snow himself explicitly discussed omitted streets, spatial attribution errors, and proportional allocation of unclassified cases.

## Data and method

The companion script transcribes the six districts with positive estimated populations and positive observed deaths for both companies in both periods, plus the published aggregate, from Tables III and IV. S = Southwark and Vauxhall; L = Lambeth. The periods are the first seven and last ten weeks of the epidemic. The aggregate includes other districts, not merely the six selected. Known other water sources are left unchanged. Early totals: 1263 S, 98 L, 22 unknown; late: 2443 S, 313 L, 601 unknown. Table III/IV aggregate denominators are 267625 and 171528; they are estimated populations, not observed individual exposure or person-time. Table V gives separate Registrar-General estimates 266516 and 173748.

For counts a,b,u and fixed positive denominators p,q, assign x of the unknown cases to S and the remainder to L. Then R(x) = q(a+x)/(p(b+u-x)). Since b>0 and a>0 here, R is strictly increasing in x and exact attainable endpoints are R(0), R(u). Allowing some unknown cases to have other water sources cannot enlarge these endpoints. For fixed denominators in both periods, the late/early ratio is independent of p,q and its sharp extreme values are late_min/early_max and late_max/early_min. These are identification bounds, not confidence intervals, and the model assumes the recorded classified cases are correct. The exact same total denominator ratio in both periods is necessary for the cancellation.

## Results

| District | Early R bounds | Late R bounds | Late/early R bounds |
|---|---:|---:|---:|
| St Saviour | 6.5152–7.0721 | 3.3229–3.4601 | 0.4699–0.5311 |
| St George | 5.5173–6.4870 | 1.8223–3.6801 | 0.2809–0.6670 |
| Newington | 12.5170–14.9837 | 1.4393–10.6545 | 0.0961–0.8512 |
| Lambeth | 5.1577–6.5562 | 1.6314–9.3037 | 0.2488–1.8038 |
| Wandsworth | 13.0473–13.0473 | 0.9424–8.6281 | 0.0722–0.6613 |
| Camberwell | 8.2585–9.2257 | 1.0354–3.9990 | 0.1122–0.4842 |
| Published aggregate | 6.7458–8.4040 | 1.7131–6.2332 | 0.2038–0.9240 |

All six district directions survive arbitrary allocation early; five survive late. Wandsworth can reverse late in the extreme allocation. The aggregate relative contrast decreases in every allocation; five of six individual district contrasts must decrease, but Lambeth's direction of change is unidentified. Exhaustive exact enumeration of 23 × 602 = 13,846 aggregate allocation pairs matches analytic extrema. Substituting the Registrar-General denominators gives early 6.8615–8.5482, late 1.7425–6.3401, and identical change bounds. Absolute rates can rise even when the relative contrast falls; unequal period durations preclude interpreting these as weekly rates.

## Candidate source discrepancies

Table III prints 32.8 deaths per 10,000 for S in Lambeth (176/54982 × 10000 = 32.0105) and 3.3 for L in Wandsworth (1/3870 × 10000 = 2.5840). These exceed half a unit at the printed one-decimal precision. No silent corrections; compute from transcribed counts and populations. These might be transcription, arithmetic, or denominator issues, not confirmed original printing errors. Snow also noted that household counts exclude no-death streets at the subdistrict scale and sometimes misassign streets near registration boundaries. Table II separately reports 4500 S and 3643 L households in such streets, subsequently included in the overall totals. This is why the within-district results remain conditional on published district denominators.

## Reproduction and limitations

Run python research/rec020_snow.py (standard library). Exact Fraction arithmetic; endpoint and enumeration assertions; numerical discrepancy checks. The script was executed locally successfully. This audit handles unknown labels, not arbitrary misclassification, changing supplier populations, biased ascertainment, denominator errors, household dependence, or socioeconomic confounding. The small Camberwell late lower margin is especially vulnerable to such changes. No causal conclusion follows from this audit alone. Original facsimile and an independent manual transcription remain outstanding; historical novelty of this specific partial-identification analysis is unverified.

Next: obtain Simon's 1856 report and actual table images, compare district denominator correction and exposure-attribution procedures before expanding the pilot. Do not infer individual histories from the aggregate bounds.
