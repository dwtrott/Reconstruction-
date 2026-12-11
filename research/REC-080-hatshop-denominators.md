# REC-080 — The missing denominators of the 1817 hat-shop measurements

Date: 2026-12-11. Status: completed bounded pilot; raw shop records and novelty unverified.

## Question and source provenance

An ordinary commercial measurement table accompanies the Scottish militia data made famous by Quetelet. Can the omitted sample sizes be recovered from the published decimal percentages, and can an observed difference between the two shop samples survive the damaged cells?

- Anonymous "Statement of the Sizes of Men in different Counties of Scotland, taken from the Local Militia", Edinburgh Medical and Surgical Journal 13(50), April 1817, pp. 260–264, specifically p.263 bottom table and p.264 attribution. [PMC record](https://pmc.ncbi.nlm.nih.gov/articles/PMC5819507/); [Fulcher 2015 scan from University of Edinburgh copy](https://languagetesting.info/RLT/downloads/Quetelet%201817.pdf#page=4). All five scan pages visually viewed; the hat table and the anonymous army-contractor attribution are the relevant original evidence. The modern scan's added header attributes the 1817 item to Quetelet, but the printed item does not name him; do not repeat that attribution.
- [The Book of Table-talk, vol. I (London, 1836), p.130](https://upload.wikimedia.org/wikipedia/commons/c/c9/The_Book_of_Table-talk_%28IA_booktabletalk00plangoog%29.pdf#page=144), chapter on hats. Page image inspected. Explicitly derives from the 1817 journal and thus is not independent sampling evidence. All 26 percentages agree with our visual readings of the earlier table. Both print the out-of-sequence 21.125-inch label after 21.75; the probable intended label is 22.125, not a recovered original value. Search-extracted text for the 1836 table silently gives 22.125; the page image has 21.125. The Fulcher PDF extracted text also gives 13.944 and 0.090 for two London cells that visually read 13.344 and 0.000; the 1836 image confirms the latter readings.
- [A. K. Johnston, The Physical Atlas (1850)](https://doi.org/10.3931/e-rara-68361), PDF page 61, another possible witness located by text search; image retrieval failed; not used for numerical conclusions.
- Stigler (1986), The History of Statistics, p.208, and Gallagher (2020), [Was Quetelet's Average Man Normal?](https://doi.org/10.1080/00031305.2019.1706635), concern the adjacent militia chest-size data; see [HistData documentation](https://friendly.github.io/HistData/reference/ChestSizes.html). The present pilot is about the separate hat-shop table, not a claim to rediscover corrections to the militia series. No exhaustive novelty search completed.

## Transcription and candidate count reconstruction

Percentages below are in units of 0.001 percentage points. Printed labels preserved separately from regular 3/8-inch grid. Counts are mathematical witnesses, NOT observed original counts.

| Printed label | Grid hypothesis | Edinburgh | London | Edinburgh witness N=700 | London witness N=607 |
|---:|---:|---:|---:|---:|---:|
|19.5|19.5|0|450|0|3|
|19.875|19.875|285|164|2|1|
|20.25|20.25|2285|4942|16|30|
|20.625|20.625|6285|11696|44|71|
|21|21|16428|25864|115|157|
|21.375|21.375|27428|28830|192|175|
|21.75|21.75|21571|13344|151|81|
|21.125|22.125|13000|10049|91|61|
|22.5|22.5|8428|3789|59|23|
|22.875|22.875|3142|328|22|2|
|23.25|23.25|857|328|6|2|
|23.625|23.625|285|164|2|1|
|24|24|0|0|0|0|

The totals of the displayed percentages are 99.994% and 99.948%. If thirteen exact percentages from one complete sample are truncated to three decimal places, the shortfall is strictly less than 0.013 percentage points. Nearest rounding gives at most 0.0065 points absolute discrepancy. Thus the London column cannot be entirely correct under either convention, for ANY positive denominator, conditional on exhaustive disjoint bins and a common denominator. Other mechanisms such as omitted cases or heterogeneous denominators remain possible.

## Exact bounded inverse problem

For each N in 1..5000, for displayed integer p, compatible count c satisfies p*N <= 100000*c < (p+1)*N. Since N<100000 each cell admits at most one compatible count. Compute the candidate ceil(p*N/100000), then check the upper inequality. Preserve all compatible cells if their sum is <= N and at least one cell is free to absorb the remainder; the implementation checks this sum for every scanned N. If all cells are compatible but their counts fail closure, at least one must be dropped. This computes minimum Hamming cell repairs over ALL nonnegative integer counts summing to N, not merely nearest count vectors.

Edinburgh: exactly zero repairs at 700, 1400, 2100, 2800, 3500, 4200, 4900 only. The 700 witness gives every percentage exactly by truncation. London: at least three repairs throughout the chosen search window; three attained only at 607*k for k=1..8. At those denominators only the same three rows are incompatible (19.5, 22.875, 23.25). N=607 witness above replaces 0.450% by 0.494% and both 0.328% by 0.329%. The latter values are compatible with two times a truncated singleton percentage 0.164%, but that is a possible computation, not established historical practice. The smallest denominator is not necessarily the true one. Search window is an analyst choice, not a historical sample size bound.

## Sharp conditional sensitivity

At N=607, the ten compatible cells account for 600 observations. The remaining seven can be allocated arbitrarily to the three incompatible cells, giving C(9,2)=36 integer completions. No further proximity-to-printed-value restriction is imposed. For N=607*k all fixed counts and residual mass scale by k, hence the normalized extrema remain identical. The Edinburgh counts scale in the same way at all its zero-repair denominators.

Under the regular-grid label hypothesis, the proportion in bins strictly above 21.75 inches in Edinburgh is 180/700=25.7143%; London's sharp range is [85/607,92/607]=[14.0033%,15.1565%]. The difference is at least 10.5578 percentage points. Edinburgh mean of printed bin labels is 21.579107 inches; London's sharp mean range is [103347/4856,103557/4856]=[21.282331,21.325577] inches. Endpoints are attained by placing all seven free observations at 19.5 or 23.25. These are bin-label summaries and not individual exact measurements.

Neither the table nor the mathematical exercise supports conclusions about populations, ethnicity, intelligence, or causal differences: shop samples are selected, fitting and measurement protocols unknown, and customers may not be unique. The 1836 author used the table to make a national stereotype; we do not adopt it. The finding is about recovery of counts and uncertainty from published retail records.

## Reproduction and limitations

Run `node research/rec080_hatshop.js`. The function assertions executed in the JavaScript tool runtime before commit; independent Python integer arithmetic reproduced the denominator search and endpoints. Standalone Node execution of the committed bytes not performed in this run. No source scans copied into the repository; numeric facts only. The candidate corrected label and sample sizes need independent confirmation. The original commercial logs, contractor identity, complete sampling frame and 1850 image are unexamined.

Next: search for the contractor's original returns and earlier or independently typeset reprints; only extend the pilot if they supply distinct evidence (e.g., explicit N or the intended bin label). Otherwise close this bounded reconstruction and retain raw values and uncertainty rather than treating the witnesses as original observations.
