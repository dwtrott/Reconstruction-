# REC-028 — Graunt's life table and the lost distinction between cohort and population

Date: 2026-12-08. Status: completed mathematical pilot; archival transcription provisional. No novelty claim.

## Question and provenance

The repository index was reviewed through REC-027B; no open issues or PRs were returned. This new investigation concerns demographic stock reconstruction rather than the prior census reconciliation or duration surveys.

- John Graunt, *Natural and Political Observations Made upon the Bills of Mortality* (first published 1662), chapter XI §§9–11, printed pp. 84–85 in the fifth-edition numbering, as transcribed with editorial notes: https://en.wikisource.org/w/index.php?title=Natural_and_Political_Observations_Made_upon_the_Bills_of_Mortality_(Graunt_1676)/Chapter_11&oldid=7496000 . The historical text's death sequence is 36,24,15,9,6,4,3,2,1; corresponding survivors at ages 0,6,16,26,36,46,56,66,76,86 are 100,64,40,25,16,10,6,3,1,0. The transcription brackets the final 'six' in eighty-six; do not silently treat the final age as settled.
- D. V. Glass, “Graunt's Life Table,” JIA 76 (1950), 60–64, https://www.actuaries.org.uk/system/files/documents/pdf/0060-00640.pdf . Visually checked pp. 60 and 63. Glass gives the terminal age as 80 and explicitly identifies the historical substitution of survivorship l_x for remaining person-years T_x. The error is established scholarship; this pilot quantifies its implications without assuming uniform deaths within age bins.
- Graunt, chapter II §§12–13 and editorial notes 4–7, https://en.wikisource.org/w/index.php?title=Natural_and_Political_Observations_Made_upon_the_Bills_of_Mortality_(Graunt_1676)/Chapter_2&oldid=7496112 . The editorial annotations are a separate source channel, not Graunt's own prose.
- A digitized first edition is catalogued at https://wellcomecollection.org/works/ear22f7e (public-domain scan; catalogue notes two missing tables). Its page images were not inspected in this run.

## 1. What is observed and what is inferred?

The published life table is itself a conjectural reconstruction from cause-of-death counts, not observed age-specific mortality. In chapter XI Graunt subtracts 6 survivors at age 56 from 40 survivors at age 16 to estimate 34% of the contemporary male population aged 16–56. He applies that figure to his estimate of 199,112 males, reporting 67,694. A cohort's fraction dying in an age range and the fraction of a cross-sectional population currently in that range are different.

For a stationary closed population with constant entry rate b and a time-invariant survivorship curve l(a) (radix 100), age density is proportional to b*l(a). We treat the table's time zero as an abstract entry point; its historical 'quick conceptions' cannot be equated automatically to live births. Let A = integral from 16 to 56 of l(a), B = integral over the complementary ages. The stock fraction is A/(A+B), not (l(16)-l(56))/100.

## 2. Exact interval identification without interpolation

For adjacent ages x_i,x_{i+1} and monotone l, interval person-years L_i=(x_{i+1}-x_i)*l(x_{i+1}) and U_i=(x_{i+1}-x_i)*l(x_i) bound the integral. Every intermediate integral is realizable (or arbitrarily approximable under continuity/right-continuity conventions) by moving the within-bin decrement between the boundaries. Choices are independent across bins given the fixed endpoint counts. Thus the sharp infimum and supremum of A/(A+B) are A_min/(A_min+B_max) and A_max/(A_max+B_min), since the ratio increases in A and decreases in B. These are bounds in a relaxed model, not confidence intervals.

For terminal age 86, A ranges 570–910, B ranges 824–1340. Hence 570/1910 <= stock fraction <= 910/1734 = approximately 29.8429%–52.4798%. For terminal 80 the lower fraction is 570/1904 = 29.9370%; upper unchanged. Linear interpolation gives 740/1822 = 40.6147% (86), or 740/1819 = 40.6817% (80). The reported 34% is compatible with both endpoint scenarios, but is not identified. Multiplying by 199,112 merely illustrates conditional counts, about 59,421–104,494 (86), not a census estimate.

There is a stronger internal contradiction if the *entire* survivorship profile is interpreted as the population fraction above each threshold, as in the general statement in §11. At age 76 the table has one survivor per 100. Earlier ages contribute at least 1394 person-years per radix 100, while ages 76 onward contribute at most 10 (86 terminal) or 4 (80 terminal). Thus the largest possible stock share at 76 is 10/1404 = 0.71225% or 4/1398 = 0.28612%, both strictly below 1%. No monotone interpolation can realize all of Graunt's stock-profile equalities in either stationary closed model. This is an exact conditional certificate, not evidence that actual London's population was stationary.

The executable independently checks all 512 vertices for each terminal age using exact integer cross products; coordinate monotonicity proves that vertices suffice even for continuous interval integrals. Total person-years imply mean duration bounds 13.94–22.50 years (86) or 13.94–22.44 (80) for this abstract cohort; not a historical life expectancy estimate for live births.

## 3. Source sensitivity of the 36% childhood anchor

Graunt's chapter II records total deaths 229250, first cause group 71124, second group 12210; he supposes all first group and half second group occurred below six and refers to 16000 plague deaths (expanded from the shorthand by the editor). Under the inferred non-plague denominator convention, (71124+12210/2)/(229250-16000) = 36.21524%.

Hull's editorial notes report different table totals: first group 69816 (sum of 211,9073,3681,14236,8559,32106,1421,529); second 12220 (57,10576,757,830); plague 16384. Reconstructing with those editorial figures gives 35.66845%. Both round to 36% at whole-percentage precision. The discrepancies are already flagged by the editor; no new printing error is claimed. The table itself was not visually checked and these are two reported channels, not independent measurements.

For exact 36%, the required assumed child fraction q of the second cause group is (0.36*(229250-P)-A)/B: approximately 0.4624 for prose and 0.5578 for editorial figures. This illustrates sensitivity to unobserved ages. The aggregate death composition is not a cohort mortality probability absent additional assumptions; plague exclusion, cause classification, migration, population change, and prenatal losses are substantive confounders.

## 4. Reproducibility and decisions

Run `node research/rec028_graunt.js`. The audit function was executed in a JS runtime before commit; standalone Node invocation was not separately tested. All 1024 endpoint configurations and the two source-channel totals passed. The proof is elementary fractional optimization; the stock/cohort distinction is explicitly documented by Glass. No claim of novelty for the bounds until a more extensive literature search.

I selected the topic and the stationary closed model independently. The model is a diagnostic countermodel, not a historically justified characterization of London. Next: obtain the 1662 page images and cause table, trace the first-edition terminal-age variant, and seek actual age-at-death records for an external control (e.g. Halley's Breslau material). Do not infer actual population composition from these conditional bounds.
