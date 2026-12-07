# REC-014 — Isabel Eaton's domestic-service tenure records (1899)

Date: 2026-12-07. Status: bounded pilot; arithmetic verified conditional on published subgroup summaries, not a recovered microdata set.

## Why this investigation

After REC-013D, diversify from photographic artifacts to the work and lives of Black domestic workers in Philadelphia's Seventh Ward. Isabel Eaton authored the special report appended to W. E. B. Du Bois's 1899 *The Philadelphia Negro*. Historian Tera W. Hunter's historical note (1996 edition, pp. 425–426) explicitly notes the neglect of Eaton's contribution. No claim of scholarly novelty for the audit below.

## Provenance and access

- 1899 bibliographic record: Library of Congress LCCN 05033530, https://lccn.loc.gov/05033530 .
- Eaton, special report, section VII, pp. 474–489, Tables XVII, XIX and XXI and the passage following Table XXIV. CUNY Manifold transcription of the 1996 edition, with embedded printed table images and footnote 17: https://cuny.manifoldapp.org/read/the-philadelphia-negro/section/eed2b3ff-fd73-4007-ba87-b35f2c1f164d .
- Visual checks of the Alexander Street/ProQuest 1967-edition text export, PDF pages 151–153 (one-based), https://blackfreedom.proquest.com/wp-content/uploads/2020/09/dubois8.pdf#page=151 . It is a typeset export, not an original 1899 facsimile. The CUNY text agrees; these are reproductions of the same work, not independent field observations.
- Printed table images inspected via CUNY: XVII https://cuny.manifoldapp.org/api/proxy/ingestion_sources/05f4d153-0607-4cd4-bdf1-c6abc4153ccc ; XIX https://cuny.manifoldapp.org/api/proxy/ingestion_sources/e20efd6c-849f-4cd3-b5a2-252693c007ef ; XXI https://cuny.manifoldapp.org/api/proxy/ingestion_sources/1149f1e1-a4df-4316-ac92-cb8cbd0af4bb .
- Hunter, historical note: https://www.jstor.org/stable/j.ctt3fhpfb.27 .
- Original scan lead: https://archive.org/details/philadelphianeg04eatogoog/page/474/mode/2up (retrieval unsuccessful in this session).
- Lucy Maynard Salmon, *Domestic Service*, second edition (1901), preface pp. vii–xii and pp. 109–110: https://www.gutenberg.org/files/73921/73921-h/73921-h.htm . The first edition (1897) is cited by Eaton; the second is used here to verify the continued presence and context of the comparison, not as a direct facsimile of the first edition.

## Recovered summary data

| Report stratum | Records | Reported mean (months, nominal) | Ascertainment |
|---|---:|---:|---|
| Men, direct interview records | 213 | 54 | Uniform tenure question; text adds some days |
| Men, volunteered family-schedule records | 71 | 137 | Proxy testimony, explicitly recognized as exceptional |
| Women, shorter service | 413 | 42 | Derived count 591-178; duration split |
| Women, longer service | 178 | 80 | Five years or more; text also gives five years as upper limit of shorter group |

The women include six volunteered records whose individual durations and subgroup assignment are unknown. Do not equate the male and female long-service labels: they use different selection rules. The men's proxy records span 2–41 years. Table XVII's five bins (1–5, 6–9, 10–15, 16–20, over 20 years) contain 20,22,7,12,10, totaling 71.

Crucial footnote 17 (293 in the combined numbering of the export) says the investigators began asking about the previous position partway through fieldwork. It links the 875 records to 616 personally interviewed people and warns that exceptional durations raise the mean. The prose also specifies proxy records. Exact person-to-record linkage is not available, so 875 is not a verified count of distinct workers, and the 616 cannot be treated as the denominator of an independent sample of 875 observations. The unit is a reported service period; current and previous employment episodes may have different censoring and selection.

## Results: aggregation and ascertainment

With counts treated as weights for their corresponding reported means, nominal reconstructed male mean = (213*54+71*137)/284 = 299/4 = 74.75 months, versus the reported combined 73 months. Women's mean = 31586/591 = 53.445 months, compatible with the printed 53 months. All four strata produce exactly 5.03 years, versus the printed 4.96 years.

A conservative nearest-month rounding model gives [74.25,75.25] for the reconstructed male mean, disjoint from [72.5,73.5] for the reported male mean. Even if the other three subgroup means are rounded, the 54-month-plus-days wording cannot lower the bound. For all strata the nearest-month interval is [4.988333,5.071667] years, disjoint from [4.955,4.965] for 4.96 rounded to hundredths. These are arithmetic compatibility intervals, not confidence intervals. Unknown original conventions, varying valid denominators, or a transcription/printing issue remain possible. Do not silently correct the printed text.

The reported sex-level means do reproduce 4.96: (284*73+591*53)/(875*12) = 4.957619 years. This localizes the candidate inconsistency to the subgroup-to-sex aggregation, especially the male mean, rather than necessarily the final pooled calculation. It does not establish how Eaton actually computed it.

Reporting-channel sensitivity: the 71 volunteered male records are exactly one quarter of male records. Their mean of 137 months versus 54 months for direct reports raises the reconstructed male mean by 20.75 months (38.43%). Keeping all female records but excluding the 71 male proxy records produces 4.466003 years for 804 records, versus the nominal full 5.03. This is an exclusion sensitivity calculation, not an unbiased population estimate; six female proxy reports remain. Selection effects were explicitly recognized by Eaton herself, not newly discovered here.

Positive arithmetic control: the 20 coachmen and 51 private waiters in the volunteered male group have reported weekly averages $10.74 and $8.10 (Table XIX). Their weighted mean $8.843662 rounds to the published $8.84. Table XXI reports $8.58 and $6.14 and an overall $6.55 for the direct group; wage-response denominators are not given in that table. The observed wage contrasts cannot identify the effect of wages on tenure or service quality.

## Comparator and interpretation

Eaton compares 4.96 years with Salmon's under-1.5-year figure. Salmon's 1901 edition repeats that figure, but its preface documents mailed schedules distributed via college graduates, professional societies and clubs in 1889–90; 1,025 of 5,000 employer sets were returned, a 20.5% crude return fraction, reporting on 2,545 employees. This is not demonstrably a probability sample or a harmonized service-period estimand. The comparator cannot establish a population-level threefold tenure advantage. Eaton's period-specific racial stereotypes and interpretations of length of service as quality are not endorsed: tenure can reflect restricted alternatives, conditions, compensation, employer decisions and survey selection. A worker's own account in section VII also identifies disagreeable employers as a reason to leave.

## Reproduction and next steps

Run `node research/rec014_eaton.js`. Exact integer inequalities certify nonoverlap of rounding intervals; nominal decimal displays are for convenience. The same audit function was executed in a JavaScript runtime before committing; standalone Node execution has not yet been checked. No new microdata inferred. Next: seek first-edition images and survey schedules; reconcile the actual units and denominator, and examine Salmon's tenure statistic and schedule questions. Also compare the 1932 Women's Bureau study of Philadelphia household employment (https://fraser.stlouisfed.org/files/docs/publications/women/b0093_dolwb_1932.pdf#page=54), which explicitly tabulates time with the present employer. Historical originality of this numerical audit has not been established.
