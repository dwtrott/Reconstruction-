# REC-039 — Chadwick's 1839 mortality summaries: recovering age-band contrasts

2026-12-09. Conditional pilot, not a life-table reconstruction.

## Sources and provenance

- Edwin Chadwick, *A Supplementary Report on the Results of a Special Inquiry into the Practice of Interment in Towns*, London, W. Clowes, **1843** (not the 1842 general sanitary report), §37 pp. 42–43, appendix pp. 247–248. [Project Gutenberg 54646](https://www.gutenberg.org/files/54646/54646-h/54646-h.htm). The table at p. 42 describes 1839 metropolitan mortuary registrations; the appendix repeats it with an additional mean above age 21 and compares Hereford. The old Gutenberg version is not an independent edition.
- [Volume 2 scan](https://upload.wikimedia.org/wikipedia/commons/6/65/Report_to_Her_Majesty%27s_principal_secretary_of_state_for_the_Home_Department_from_the_Poor_Law_Commissioners%2C_on_an_inquiry_into_the_sanitary_condition_of_the_labouring_population_o_%28IA_b33283977_0002%29.pdf): extracted text at p. 42 agrees with Gutenberg. The catalogue title encompasses 1842, but the supplement title page is dated 1843. Direct page screenshot requests for this and the [Japanese NIPH scan](https://www.niph.go.jp/toshokan/koten/Britain/PDF/100716740001.pdf) failed. No visual verification claimed. [Wellcome copy](https://wellcomecollection.org/works/axyqcdbz) is an alternative archival lead.
- James Hanley (2002), “Edwin Chadwick and the Poverty of Statistics,” *Medical History* 46:21–40, [doi:10.1017/S0025727300068721](https://doi.org/10.1017/S0025727300068721). Historians and contemporaries already documented the age-structure confounding of mean age at death; Chadwick himself explains the high pauper mean by age composition and workhouse selection on p.43. This pilot does not claim novelty of that criticism or establish causal effects.

## Numerical audit

The companion Python file preserves ten class rows (five for each locality) with adult count (interpreted as age >=10 because the other bin is under 10), child count, total, epidemic-category deaths and rounded all-age mean. Historical labels are classifications of decedents, not modern socioeconomic definitions.

London p.42 totals reproduce 23,806 + 21,471 = 45,277 and 8,715 epidemic-category deaths. Appendix p.248 reads 3,970 tradesmen aged >=10 rather than 3,979, but the row total 7,682 minus 3,703 children demands 3,979, and the metropolitan subtotal agrees. The Hereford appendix prints/transcribes 512 children, but the five rows sum to 542, which equals 1,779 minus 1,237; preceding prose p.247 also reports 542. These are two candidate source/transcription discrepancies, not authenticated printing mistakes. Only the supported alternatives enter the model. Hereford epidemic count sums to 123. The weighted rounded class means are 26.546216 and 39.252389 years (compatible with the reported overall 27 and 39); these are not exact original unrounded means.

## Age-band identification

For class total N=A+C, with A deaths at ages >=10 and C below 10, let m be the printed integer all-age mean, x the missing child mean and y the missing >=10 mean. Model the true all-age mean as m +/- 1/2 (rounding convention assumed), x in [0,10] (closed relaxation of the strict cutoff), and y>=10. Then N*M=A*y+C*x and the following closed envelope holds:

    max(10,(N*(m-1/2)-10*C)/A) <= y <= N*(m+1/2)/A.

The bounds are exact rational outer bounds from the selected class rows alone; they do not impose the additional above-21 mean or pooled mean simultaneously. No assumptions on age distributions within the bands are necessary. Rounding is a conditional model rather than verified historical practice.

| Group | All-age mean | >=10 lower | >=10 upper |
|---|---:|---:|---:|
| London gentry | 44 | 53.779292 | 58.154582 |
| London trades | 25 | 37.994220 | 49.231214 |
| London undescribed | 28 | 43.627336 | 54.764519 |
| London labour | 22 | 34.756746 | 48.437111 |
| London paupers | 49 | 55.956074 | 59.086381 |
| Hereford gentry | 45 | 57.877551 | 63.142857 |
| Hereford farmers | 47 | 54.512195 | 57.926829 |
| Hereford labour | 39 | 49.585234 | 54.863745 |
| Hereford paupers | 51 | 67.634615 | 73.288462 |
| Hereford undescribed | 30 | 51.987903 | 65.673387 |

Subtract independent outer envelopes: London gentry minus labour >=5.342182 years (upper 23.397837); Hereford labour minus London labour >=1.148123 (upper 20.107000). London paupers minus gentry ranges from -2.198508 to 5.307089 in this relaxation. The first two inequalities survive even arbitrary mean ages of deceased children within the stated model. The last interval alone does not prove reversal feasibility under all appendix constraints. The appendix actually reports above-21 means 60 vs 49 for London gentry/labour and 58 vs 49 for Hereford/London labour; these are separate age thresholds, consistent in direction with the first two conditional results.

## Common decedent composition

For a chosen common child fraction w, define T(w)=(1-w)y+w*x. Substituting y gives T=(1-w)N*M/A + [w-(1-w)C/A]x. The extrema follow by the sign of the coefficient of x. Using the pair-pooled share of child deaths (not population shares) yields the following conservative difference intervals:

| Contrast | Common w | Difference interval (years) |
|---|---:|---:|
| London gentry minus labour | 0.511443 | [4.109070, 9.932065] |
| Hereford labour minus London labour | 0.524569 | [2.395069, 7.710276] |
| London pauper minus gentry | 0.189912 | [-0.212134, 2.730358] |

Thus two observed death-age gradients cannot be explained solely by the difference in proportions of under-10 decedents, conditional on two age bands, classifications and rounding. This is not adjustment for finer ages, not a mortality-rate comparison, not a causal estimate, and not life expectancy. The underlying living-population age distributions and class denominators are absent here. The aggregate numbers are deaths, not birth cohorts. Above-21 means are recorded only as a cross-check, not constraints in the optimization.

## Reproduction and next steps

Run `python research/rec039_chadwick.py` (standard library only). Exact Fraction arithmetic and assertions on all ten row totals, both column sums and two sign certificates executed locally on 2026-12-09. Code also prints standardized bounds. No original register identities recovered. Data are single-reviewer; independent facsimile and historical rounding checks remain needed. Scholarly novelty of this numerical application has not been established. The next archival step is to verify the two candidate digit discrepancies against p.248 in another copy, then audit district-level tables pp. 260 onward (locate exact folios before extraction) and seek age-by-class living-population denominators. Pause this line if those cannot be recovered; do not interpret the derived intervals as evidence for a causal intervention.
