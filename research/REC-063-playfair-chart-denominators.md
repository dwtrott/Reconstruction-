# REC-063 — Playfair's 1801 chart coverage and incompatible denominators

Date: 2026-12-10. Status: bounded facsimile-based pilot, conditional mathematical results, no claim of historical population correction or scholarly novelty.

## Question and selection

William Playfair's Statistical Breviary is a landmark in statistical graphics. Can the numerical labels in the book be jointly interpreted as measurements of one population, and what disappears when its separate small-state table is omitted? Selected independently after reviewing the main README (through REC-062B), repository permissions, and open issues/PRs (none returned). No Playfair investigation appeared in the index. This is distinct from the Du Bois chart studies, though related methodologically.

## Sources and provenance

- William Playfair, *The Statistical Breviary; Shewing, on a Principle Entirely New, the Resources of Every State and Kingdom in Europe* (London, T. Bensley, 1801), printed pp. 13–15, 43, 45, 47–48. Bodleian copy, digitized by Google, accessible via https://www.hist-math.fr/textes/Playfair1801_StatisticalBreviary.pdf . Visual page inspection on 2026-12-10: PDF zero-based indices 26–28, 56, 58, 60, 61 (printed 13–15, 43, 45, 47–48). All numerical inputs in the companion script were read from those images, compared with the searchable text. No archival images copied. The chart plates were not measured.
- Ian Spence, “No Humble Pie: The Origins and Usage of a Statistical Chart,” *Journal of Educational and Behavioral Statistics* 30 (2005), 353–368, especially p. 355, https://www.jstor.org/stable/3701294 ; accessible scan https://classes.engineering.wustl.edu/cse557/spring2017/readings/no-humble-pie.pdf (zero-based index 3 visually inspected). Spence explicitly credits Funkhouser (1937) for the diameter-dependence criticism and suggests Playfair probably intended only slope direction. Do not claim that issue as novel.
- Library of Congress, background on Playfair and graphical innovations: https://blogs.loc.gov/inside_adams/2026/04/william-playfair/ .
- Second chart (post-Lunéville) reproduction: https://commons.wikimedia.org/wiki/File:Playfair_piecharts.jpg ; not interchangeable with chart 1 or used as a numerical witness here.

Playfair explains that circle size represents extent, left red vertical height population in millions, right yellow height revenue in millions of pounds, and numerals above circles density. Chart 1 concerns pre-Revolution powers; chart 2 is a later territorial configuration. The page 48 table explicitly lists twelve small states separately from fourteen charted powers. Those are historical labels and estimates, not current geography or a census. His prose itself recognizes changed political boundaries. Do not join the charts across dates uncritically.

## Three consecutive country tables, complete selected fields

| Printed page | Name | Square miles | Population | Printed density | Acres | Printed acres/person | Revenue (£) | Printed tax/person |
|---|---|---:|---:|---:|---:|---:|---:|---|
|43|Portugal|27000|1838000|67|17280000|10|2150000|1l. 3s. 2d.|
|45|Sardinia and Savoy|20000|3253000|162|12800000|4|1850000|10s. 6d.|
|47|Seven United Provinces|10000|2758000|257|6400000|2 1/3|3500000|1l. 12s. 3d.|

All three area-to-acre conversions close exactly (640 acres per square mile). The population-to-density ratios are 68.074074, 162.65, 275.8 respectively; none rounds to its printed density under nearest integer, though Sardinia matches integer truncation. The respective revenue/person ratios in old pence (240 pence per pound) are 280.739935, 136.489394, 304.568528; printed taxes/person are 278, 126, 387 pence.

## Conditional inverse problem

Assume printed square miles A and revenue R are fixed, density d is nearest-integer-rounded, and per-person tax t is nearest-penny-rounded from total reported revenue divided by the *same* underlying population P. These are test assumptions, not a claim that Playfair used either rounding or revenue as the same numerator as taxes. Inclusive endpoints give a conservative relaxation:

D = [A(d-1/2), A(d+1/2)]

T = [240R/(t+1/2), 240R/(t-1/2)].

The intersection is empty for all three. The intervals are sharp for their respective independent rounded constraints; their separation is exact using rational arithmetic.

| Name | Density-implied P | Tax-implied P (approx.) | Minimum separation (people, approx.) |
|---|---|---|---:|
|Portugal|1795500–1822500|1852782.76–1859459.46|30282.76|
|Sardinia and Savoy|3230000–3250000|3509881.42–3537848.61|259881.42|
|Seven United Provinces|2565000–2575000|2167741.94–2173350.58|391649.42|

No correction to population alone can simultaneously reconcile density and tax fields in this model, even if one discards the printed population entirely. The fixed inputs may instead be approximations, the fields may originate in different years or statistical sources, or taxes may refer to a narrower fiscal numerator. No attribution of an actual historical error beyond failure of this explicit arithmetic model. The acre-per-person values are preserved but their rounding precision is unspecified, so they are not used as constraints. For the United Provinces, 6.4m/2.758m = 2.3205, compatible with the printed 2 1/3 under a nearest-third convention; this does not prove that convention.

## Separate table coverage (p. 48)

The twelve area/population pairs are encoded in the script. Their raw sums are 54,769 square miles and 9,211,000 inhabitants; this is an arithmetic sum of historical estimates, not a verified contemporaneous disjoint population. Malta's revenue cell is blank, not zero. Do not impute missing revenues. The page 48 estimates are small by the author's selection rule, but their calculated population densities are not uniformly small: all twelve exceed the recomputed Portugal density; eight exceed Sardinia and Savoy's; three exceed the United Provinces' (Genoa, Malta, Lucca). This is a comparison with three selected full country tables, not a claim about all fourteen charted powers. It illustrates that selection by territorial or political importance does not preserve density coverage.

## Chart grammar

Idealized connector slope with equal baseline and scale is proportional to (R-P)/sqrt(A), because circle diameter scales as sqrt(A). Its sign distinguishes R/P > 1 from R/P < 1 in the particular units (pounds/person), not how much above/below or an absolute measure of burden. Rescaling revenue height by factor c changes the threshold to 1/c. If both endpoint heights and their labeled scales are preserved, R/P is recoverable from them directly; the sign alone is lossy. As a simple illustration, the excluded Venice and Switzerland rows have revenue/population of 9/13 and 1/2 pounds/person respectively, both below 1. These are hypothetical encodings of table rows, not observations of connectors on chart 1. The slope's diameter dependence is established prior scholarship (Spence citing Funkhouser); the present contribution is the small numerical coverage and denominator audit, not that critique.

## Reproduction and limitations

Run `python3 research/rec063_playfair.py` (stdlib Fraction, no external data or packages). All assertions passed in a local Python run before upload. Exact arithmetic proves only the conditional model; the source inputs are facsimile readings from one digitized copy, not independent population measurements. Other country tables were not audited, the chart plates were not quantified, no manuscript working tables or alternative edition were examined, and the source chain for original estimates is unknown. Novelty not established.

Next: compare chart 1 labels with the three tables and locate Playfair's source estimates (e.g. the Boetticher statistical tables mentioned in the preface). Test whether revenue and taxes differ by definition or year before attributing any discrepancy to printing or computation. Pause expansion of the model if primary provenance cannot be recovered.
