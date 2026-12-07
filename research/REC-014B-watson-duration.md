# REC-014B — Watson's Philadelphia household-employment survey: duration versus turnover

Date: 2026-12-07. Bounded primary-source pilot following REC-014. Not an estimate of actual historical turnover.

## Provenance

Amey E. Watson, *Household Employment in Philadelphia*, U.S. Department of Labor, Women's Bureau Bulletin 93, 1932. Survey undertaken in 1928; agency conference in March 1930. FRASER facsimile: https://fraser.stlouisfed.org/files/docs/publications/women/b0093_dolwb_1932.pdf . Visually inspected printed pp. 1–2 (PDF pages 9–10, one-based), 46 (54), 47 (55), 51 (59), 53–55 (61–63). Table 20 p.46 is the primary quantitative source. The annual director report also reports the 1,103 denominator and over two-fifths at two years or more: https://fraser.stlouisfed.org/files/docs/publications/arwb/ar_dolwb_1931.pdf#page=20 ; same survey, not independent replication.

The employer questionnaires were circulated through women's organizations; the author explicitly warns against treating respondents as representative. Table 20 is an employer-report cross-section of women with tenure reported in five occupations, not a cohort of new hires. Employee questionnaires were distributed separately and yielded 76 responses (74 women). Page 54 reports 48 reasons for leaving a prior job, including 12 wage complaints, 6 illness and 6 layoffs. These are separate data, without a link to Table 20. Page 55 describes a placement agency serving Black workers that reported average job duration a little over a month, with desire for free evenings, better jobs and unreasonable demands among the reasons for changing. Agency placements and surveyed ongoing jobs are different samples, not matched observations.

## Transcription

Current time with employer, in years. All 15 interior counts and totals visually checked. Occupation names lightly normalized.

| Occupation | Under 0.5 | 0.5 to under 2 | At least 2 | Total |
|---|---:|---:|---:|---:|
| Cook | 91 | 126 | 176 | 393 |
| General houseworker | 86 | 116 | 139 | 341 |
| Chambermaid | 28 | 49 | 61 | 138 |
| Waitress | 25 | 36 | 67 | 128 |
| Child's nurse | 20 | 49 | 34 | 103 |
| Total | 250 | 376 | 477 | 1103 |

All row and column totals reconcile. 477/1103 = 43.2457% (printed 43.2%). Watson interprets this as evidence of employment stability. It describes ongoing elapsed tenure, not completed job length. Eaton's 1899 mixture of previous and current reported episodes is not harmonized with this table, so do not infer a historical trend by comparing the means.

## Mathematical identification: conditional on stationary incidence and unbiased sampling of active jobs

Let T>0 be completed duration of a newly started job, with finite mean mu. Assume constant incidence, time-invariant distribution of T, exact reporting, and equal inclusion probability for active jobs. The equilibrium age A has density S_T(a)/mu (standard renewal/length-bias identity; see e.g. https://pmc.ncbi.nlm.nih.gov/articles/PMC4142657/ and grouped-current-duration literature https://pubmed.ncbi.nlm.nih.gov/24862959/). This follows by counting active jobs started a units before a cross-section: their expected number is proportional to P(T>a). Normalization is integral S_T=mu.

Treat the printed empirical bin proportions p=(250,376,477)/1103 as exact population targets *only for the mathematical exercise*. Since S_T<=1, p0=P(A<0.5)<=0.5/mu. Therefore mu<=1103/500 years=2.206 years. This is not a confidence bound for the historical population.

Sharpness and nonidentification: choose a three-point distribution for completed duration T on (e,2,4) years, 0<e<=0.5. Let the current-stock mixture weights be w=(374,73,2862)/3309. Conditional on a duration t among active jobs, A is uniform on (0,t). The three age-bin probability vectors are (1,0,0), (1/4,3/4,0), (1/8,3/8,1/2), respectively. Their weighted sum is exactly p. Define incident job probabilities q_i=(w_i/t_i)/Z, with Z=sum(w_i/t_i). These sum to one and their mean mu=1/Z; their length-biased stock weights are exactly w. Thus every member of the family reproduces the three aggregate bins, including the tail of 43.2457%.

At e=1/2, mu=1103/500, attaining the upper bound. As e decreases to zero, mu decreases continuously to zero (not attained for positive T). Hence the exact identified set under these assumptions and aggregate targets is (0,2.206] years. No positive lower bound exists without further restrictions on short jobs.

For e=1/12 year, the mean is 7.57786 months. For e=w0/(12-w1/2-w2/4), approximately 3.504 days (365-day convention), the mean is exactly one month. The latter is an intentionally extreme countermodel, with about 98.106% of newly started jobs lasting only e, 0.092% lasting two years, and 1.802% lasting four years. It demonstrates logical compatibility of an aggregate current-age distribution with a very short incident mean, not historical plausibility or evidence that the agency and employer populations are identical. No reconstruction of actual microdata is claimed. The witness matches pooled bins, not the occupational breakdown jointly.

## Validation and next steps

Run python research/rec014b_watson.py (standard library only). Standalone execution succeeded locally; exact Fraction assertions verify row/column totals, mixture weights, all age-bin probabilities, the attained upper bound and the one-month witness. The standard length-bias theory is established; novelty of its historical application is unverified. No assumption of survey representativeness or stationarity is justified by the source. Further work: inspect the original questionnaire and seek agency placement registers, entry cohorts, exit dates or minimum job durations before estimating turnover; retain separate reporting channels. The employer and employee narratives could support a distinct source-linked study of working conditions.
