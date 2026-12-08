# REC-028B — Halley’s missing elderly age distribution and annuity consistency
Date: 2026-12-08. Follow-up to REC-028; working audit, not peer-reviewed.

## Provenance and established history
Edmond Halley, Philosophical Transactions (1693), DOI https://doi.org/10.1098/rstl.1693.0007. Facsimile https://www.stats.ox.ac.uk/~martin/BS3b/halley.pdf : printed pp. 600–604 (PDF pages 5–9) visually inspected. Transcribed 84 age-current counts, 12 seven-age block totals, elderly aggregate 107 and 15 annuity prices. Counts are estimated population stock, not raw individual cohort records. Age current 1 denotes first year of life. All computations use printed indices without silently shifting them.

D. R. Bellhouse (2011), A New Look at Halley's Life Table, https://doi.org/10.1111/j.1467-985X.2010.00684.x ; accessible https://jhanley.biostat.mcgill.ca/c609/material/BellhouseHalleyTable2011JRSS.pdf (Tables 1, 4, 5, pp.824,830–831 visually checked). Bellhouse already identified the age-5 and age-15 discrepancies, used the earliest possible 107-person tail as an upper bound, and proposed a conjectural 155-person tail. The present work extends that analysis with a symmetric sharp lower bound and exact simultaneous rounding constraints, not a claim to discover the missing-tail problem. Bellhouse's common-reference-age check rounds at age 1; our check instead respects each originally printed price's own precision.

## Verified transcription discrepancy
The original p.600 and Bellhouse Table 1 give age-current 14 as 634. The Society of Actuaries online table 2718 (https://mort.soa.org/ViewTable.aspx?TableIdentity=2718, accessed 2026-12-08) displays 624 despite its certification note. Substituting 624 creates an increase from 624 to 628 at age 15 and changes the ages 8–14 subtotal from the printed 4584 to 4574. All 12 original subtotals reproduce exactly with 634. The sum of ages 1–84 is 33893; adding 107 gives 34000. The p.601 counts 11997 (indices 1–17), 3950 (57–100) and 18053 (18–56) likewise reconcile. This is a demonstrable modern transcription discrepancy, not an assertion about its cause. A 1797 encyclopedia transcription also gives 634: https://jimclifford.ca/britannica-articles-1/a/EB.5/149977338/107.html .

## Sharp tail bounds
Assume the 16 missing age-current counts t_85,...,t_100 are integers, nonincreasing, between 0 and 20 (the age-84 count), with sum 107 and no further ages. This is a model of the printed table, not a claim about actual elderly residents. Let v=50/53 (6% annual discount), T=sum_{j=85}^{100} t_j v^(j-84). The end-year annuity at issue index x is A_x=(sum_{j=x+1}^{84} L_j v^(j-x)+v^(84-x)T)/L_x.

For every prefix of length k, the maximum feasible prefix sum is min(20k,107), achieved by (20,20,20,20,20,7,0,...,0). The minimum prefix is achieved by the balanced nonincreasing integer vector (eleven 7s, five 6s): to see this, write k<=11; if prefix <7k then the kth entry is <=6, so total <=7k-1+6(16-k)=95+k<=106. For k>11, a prefix below 6k+11 implies kth entry <=6 (otherwise prefix >=7k>6k+11) and total <=106. Summation by parts with strictly decreasing positive weights therefore gives exact extremal discounted sums, numerically 68.5222462055 <= T <= 89.1819994944. Both endpoints attained. The upper witness is Bellhouse's; the lower and proof are this pilot's extension.

## Exact simultaneous consistency
If printed price p_x is rounded to hundredths, its closed conservative interval is [p_x-.005,p_x+.005]. Solve the displayed affine equation for T. The exact scaled intervals are computed in rec028b_halley.js with BigInt (no floating-point comparisons); decimals below are only presentation.

| age index | printed price | implied T lower | implied T upper |
|---:|---:|---:|---:|
| 10 | 13.44 | -359.729 | 133.258 |
| 20 | 12.78 | 192.193 | 441.237 |
| 35 | 11.12 | -147.818 | -62.668 |
| 55 | 8.51 | 140.224 | 156.046 |
| 65 | 6.54 | 122.291 | 128.101 |
| 70 | 5.32 | 111.892 | 115.103 |

Only indices 1 and 10 have rounding intervals intersecting the 107-person tail range; both actually round correctly at either extremal witness. At age 70 the exact attainable price range is approximately [5.179912,5.244263], below the printed 5.32 even after its rounding tolerance. More strongly, the age 35 interval requires negative discounted tail mass, while ages 65 and 70 require disjoint intervals. This latter obstruction does not assume 107, a monotonic tail, a cap of 20, or an integer tail: any common nonnegative tail discounted at the same rate fails. It holds even after setting aside the two well-known errors.

Sweep the lower endpoints of all 15 intervals (and zero) to maximize coverage. At most six original prices can be simultaneously rounded correctly even with a freely chosen nonnegative real T. Witness T approximately 229.965 belongs to the closed intervals for ages 1,20,25,30,40,45; a strict interior witness T=230 avoids rounding ties. This is a relaxed model: it need not correspond to any physically possible population. It is not a proof of six authentic values. The code enumerates the nonnegative lower endpoints; checking zero separately cannot improve the count (only indices 1 and 10 cover zero). Exact independent Fraction calculations reproduced interval bounds and the six-row overlap. No claim that Halley used exact modern arithmetic or that all discrepancies are independent errors.

## Status and next work
Primary print images checked, secondary cross-check complete. Original Neumann raw records are reported lost by Bellhouse; the nineteenth-century Graetzer reconstruction is available in R HistData (https://search.r-project.org/CRAN/refmans/HistData/html/Breslau.html). Next compare the original 1883 publication, if accessible, with the modern derivative dataset and preserve age-bin conventions. Consider archival notification for the SOA discrepancy only after a second reviewer independently checks it. No external contact undertaken. Direct main commits chosen in line with prior practice; no open issues or PRs observed at start. Standalone Node execution not independently performed during this run; exact calculations independently performed in Python. Novelty of the specific interval sweep and lower bound not established.
