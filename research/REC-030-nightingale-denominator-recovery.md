# REC-030 — Recovering Nightingale's exposure denominators from redundant mortality rates

Date: 2026-12-08. Status: completed conditional numerical pilot; historical publication genealogy open.

## Question and provenance

Following REC-029B, I selected Florence Nightingale's monthly mortality table to test whether redundant printed rates could act as a numerical checksum for damaged exposure counts. The README was reviewed and open issues and PRs returned empty lists before selecting this new ID.

- Historical table headed Table K, Figure 1, covering April 1854–March 1856, visually transcribed from the facsimile in H. Granchetti, C. Ponteville and M. Nuñez, *Una imagen vale más que mil datos*, UNIÓN 51 (2017), printed p. 240, Fig. 1; the historical rose plate is on printed p. 241, Fig. 2. https://revistaunion.org/index.php/UNION/article/download/409/208/ (PDF pages 5–6, one-based). These are reproduced historical images, not the original physical volume. Both pages were visually inspected. Exact edition of Table K in this reproduction remains to be pinned down.
- Nightingale, *Notes on Matters Affecting the Health, Efficiency, and Hospital Administration of the British Army* (1858), Wellcome catalogue and digitization https://wellcomecollection.org/works/jxwtskzc ; the original book's table page was not independently viewed here.
- Modern comparison: Understanding Uncertainty, *Mathematics of the Coxcombs*, https://understandinguncertainty.org/node/214.html (indexed table, all 24 rows). The manually read table agrees with the modern numerical table. Blank wound cells are interpreted as zero. 
- Vega Datasets https://vega.github.io/vega-datasets/datasets/crimea/ attributes its data to Nightingale's 1859 *A Contribution to the Sanitary History of the British Army during the Late War with Russia*, Table II. This is a provenance lead, not a separately verified original.
- Prior art: Hugh Small, *Florence Nightingale's statistical diagrams*, https://www.york.ac.uk/depts/maths/histstat/small.htm discusses her earlier erroneous radial diagrams and the corrected area design; Understanding Uncertainty explains the area mathematics. Neither is evidence that the numerical audit below is historically novel. No claim of discovery of the rate formula.

## Numerical reconstruction

The companion rec030_nightingale.js stores 24 rows, each with strength N, three death counts d, and three printed annual rates q in integer tenths per thousand. For monthly exposure with equal month units, q should equal rounded 120000*d/N. All 72 rate cells (including six blank/zero wound cells) pass the exact integer check:

    2*abs(120000*d - q*N) <= N.

The check permits both half-rounding ties. It does not assume a particular historical tie convention. No ties occur at the computed extremal endpoints in the audited rows if the equality is not attained; the reported intervals are exact for the stated inclusive convention regardless of tie handling.

For d>0 and q>0, the exact compatible integer strengths lie between ceil(240000*d/(2*q+1)) and floor(240000*d/(2*q-1)). Intersect the three constraints. For d=0 and q=0 the rate is uninformative. All 24 printed strengths lie in their intersections; the script checks both endpoints and their immediately adjacent excluded integers. The intersection is an interval because each component is an interval.

Selected reconstructed intervals:

| Month | Printed N | Feasible N |
|---|---:|---:|
| July 1854 | 28,722 | 28,711–28,729 |
| August 1854 | 30,246 | 30,242–30,251 |
| November 1854 | 29,736 | 29,732–29,740 |
| January 1855 | 32,393 | 32,392–32,395 |
| February 1855 | 30,919 | 30,917–30,920 |
| March 1856 | 46,140 | 45,902–46,408 |

An automated text extraction of the UNIÓN facsimile rendered July 1854 as 26,722; an extraction of a second reproduced table in Khan and Howlader (2020), https://doi.org/10.1101/2020.05.23.20110866, rendered August 1854 as 30,426. Both are excluded even using only the printed disease rate. Visual review of the UNIÓN facsimile supports 28,722 and 30,246. These are extraction-channel discrepancies, NOT verified historical printing errors. The second PDF screenshot was inaccessible and its paper's underlying image was not checked. Other extraction anomalies were not promoted to historical claims.

The chart's footnote is visually consistent with January and February **1856**, not 1855 as some machine-extracted descriptions say. The corresponding disease and other-cause rates are relatively close but not identical (11.4 vs 13.0 and 6.6 vs 5.2), so the graphical coincidence is approximate; no quantitative precision claim is made about the historical drawing.

## Recovering the annual decline without the strength column

Let A and B be the first and second twelve-month periods, and S the sum of estimated monthly strengths (person-month proxy). The annualized pooled disease rate is 12000*sum(d)/S, not an equal-weight average of the monthly rates. Each strength interval can be independently selected under the relaxed model; hence the smallest and largest possible pooled rate ratio are exactly

    (D_B * S_A,min)/(D_A * S_B,max)
    (D_B * S_A,max)/(D_A * S_B,min).

The endpoint assignments themselves are witnesses. No assumption about stochastic sampling is required.

| Quantity | A | B |
|---|---:|---:|
| Disease deaths | 11157 | 3319 |
| Printed strength sum | 336072 | 503359 |
| Feasible sum lower | 335764 | 502640 |
| Feasible sum upper | 336299 | 504502 |
| Pooled rate per 1000 annualized | 398.378919 | 79.124442 |
| Equal-month mean of exact rates | 358.156778 | 84.855653 |

Count ratio 0.2974814; pooled rate ratio 0.1986160; equal-month mean ratio 0.2369232. Thus count reduction 70.2519%, pooled rate reduction 80.1384%, equal-month mean reduction 76.3077%. If every strength entry is lost but counts and rounded rates survive, the sharp relaxed ratio range is [0.1979844389, 0.1990344938], or an 80.09655% to 80.20156% pooled-rate reduction. This is numerical identifiability under the printed arithmetic convention, not a statistical confidence interval or independent validation of the counts.

## Consequences of confusing counts and rates

Across the 276 unordered month pairs, there are nine strict disease-count vs exact disease-rate ranking reversals. Comparing matching calendar months across the two years, four count increases versus three rate increases occur; July is the discordant case: 359 to 382 deaths, while annualized rate decreases from approximately 150.0 to 107.5. This is about 6.4% more deaths but 28.3% lower rate. Both years' April–June increased on both measures; August–March decreased on both. This is descriptive, not a causal estimate of sanitary reform. Earlier scholarship explicitly discusses competing causal explanations and chart design.

## Reproducibility and limits

Run node research/rec030_nightingale.js. The exact integer checks and interval endpoints were executed in a JavaScript runtime before writing the file; standalone Node invocation was not tested. The final ratio decimals are presentation approximations to rational endpoint formulas. Source transcription was single-reviewer; counts and rates come from the same table and are not independent observations. The estimated strengths are not exact person-time, and the equal-month convention ignores differing month lengths; historical annualization is reproduced rather than asserted to be epidemiologically optimal. The rowwise independence is a relaxed reconstruction assumption, not a claim of physically independent army strengths. No novel historical attribution is claimed.

Next: obtain the actual 1858 and 1859 printed pages, compare table numbering and whether any numerical changes occurred; if original high-resolution diagrams become available, calibrate geometric area against rates and counts rather than assuming the caption uniquely specifies the encoding. No further extension of the arithmetic alone is necessary.
