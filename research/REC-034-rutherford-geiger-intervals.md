# REC-034 — Rutherford–Geiger interval histograms and missing chronology

Date: 2026-12-08. Status: bounded pilot; published inconsistency verified in facsimile; historical cause unresolved. Selected independently after reading README, directory listing, and open issue/PR lists (both empty).

## Evidence and provenance

- E. Rutherford, H. Geiger, with H. Bateman, "The probability variations in the distribution of alpha particles", Philosophical Magazine 20 (1910), 698–707, DOI [10.1080/14786441008636955](https://doi.org/10.1080/14786441008636955). [McGill-hosted facsimile](https://jhanley.biostat.mcgill.ca/Rutherford/RutherfordGeigerBateman1910.pdf), PDF pages 5 and 7 (printed pp. 701, 703) visually inspected; methods pp. 699–700 and pairing definition pp. 702, 704 consulted. 236 observed frequency cells (4×15 + 8×22) transcribed; aggregate bins cross-checked against print. Theoretical frequency rows excluded.
- E. C. Snow, 1911, pp. 198–200, [DOI](https://doi.org/10.1080/14786440708637112), appended to the same facsimile; printed p. 200 visually inspected. Snow reports goodness-of-fit P=0.173 and 0.31 for the short and pooled longer intervals, respectively. These are historical reported values, not reproduced or validated here.
- [McGill reenactment](https://jhanley.biostat.mcgill.ca/Rutherford/) and [Wolfram data record](https://datarepository.wolframcloud.com/resources/Geiger-Counter-Data/) supply secondary context and the latter confirms the short interval totals. These are not independent underlying experimental measurements.
- Potential archive: Cambridge University Library, [Add. MS 7653](https://libguides.cam.ac.uk/manuscripts/rutherford), Rutherford papers, laboratory notes and correspondence with Geiger. Collection-level lead only; no specific original tape or working tally located.

## Results: arithmetic audit

For histogram h, N=sum h[k], S=sum k*h[k], Q=sum k²*h[k]. All 81 aggregate frequency entries (15+22+22+22) reproduce exactly from the component rows. All twelve component particle totals reproduce. All component interval counts except A/IV reproduce.

| Block | Short N | Short S | A N from bins | A S | B N | B S |
|---|---:|---:|---:|---:|---:|---:|
| I |792|3179|396|3182|396|3180|
| II |596|2334|298|2330|298|2333|
| III |632|2373|316|2373|316|2371|
| IV |588|2211|295|2214|294|2210|
| Total |2608|10097|1305|10099|1304|10094|

Table A reports 294 intervals in IV and 1304 total, while the frequency bins require 295 and 1305. The combined A+B row has 2609 intervals by its bins versus 2608 printed, and 20193 particles by either calculation. This is present in the facsimile, not an OCR-only inconsistency. The authors describe A as summing consecutive disjoint pairs of short intervals, B as starting one short interval later. If A exactly partitions the same short intervals within each block, its S must equal the corresponding short S. Instead A-short is (+3,-4,0,+3), a total absolute discrepancy of 10 particles across blocks; pooled discrepancy only +2. No reordering of identical short-bin counts can explain this. Block equivalence and no endpoint changes are assumptions, not established for the actual tape readings; recounting, boundaries and print errors remain possibilities. No such equality is imposed on shifted B.

## Conditional repair, not a recovered reading

Fix A/IV's printed N=294 and S=2214, keep count support 0–21, and minimize integer histogram L1 edit distance. One unit of edit would delete a single zero-count interval (the only way to leave S unchanged); h[0]=0. L1 must be odd since net N change is -1. Distance 3 is possible, requiring removal of two intervals of counts x,y and addition of one of count x+y. Enumerate unordered x<=y, available multiplicities, x+y<=21. There are exactly 98 possible repairs, including (1,2)->3 and (10,11)->21. None is historically preferred. If instead one fixes the short table's block IV N/2=294 and S=2211, the unique one-unit repair is to delete one count-3 interval; it contradicts the printed A particle total. Neither repair addresses A/I and A/II.

## Descriptive dispersion sensitivity

Fano factor uses the empirical population variance (divide by N), F=(NQ-S²)/(NS), Poisson reference 1. No hypothesis tests based on independence are claimed.

| Histogram | N | S | Q | F |
|---|---:|---:|---:|---:|
| Short |2608|10097|48727|0.9543397981|
| A raw |1305|10099|87701|0.9454298233|
| B raw |1304|10094|88458|1.0226262701|
| Combined raw |2609|20193|176159|0.9840186319|

All 98 minimal A/IV repairs preserving the printed A totals yield pooled A dispersion strictly below 1: exact range [12377519/13169096,12659183/13169096] = [0.9398913183,0.9612795745]. The endpoints are attained by the two merges above. Therefore the opposite descriptive signs of A versus B survive this particular minimal repair family. This does not establish physical under-/overdispersion, statistical significance, or a unique correction. Larger edits, alternative block definitions and missing records are not covered.

## Overlap warning and lost information

Under an ideal iid short-window Poisson model with mean lambda, Y_i=X_i+X_{i+1} has variance 2 lambda and Cov(Y_i,Y_{i+1})=lambda. Therefore adjacent overlapping windows have correlation 1/2 despite independent increments. For n successive overlapping windows, Var(mean Y)=(4n-2)lambda/n², versus 2lambda/n if incorrectly treated as iid. The variance ratio is 2-1/n; this concerns the mean, not a universal correction to Pearson chi-square. In the historical paper A and B are staggered windows from the same observations; exact segment boundaries unknown. The pooled histogram may hide dependence and different alignments, and cannot itself reconstruct the chronology. Snow's 1911 goodness-of-fit comparison is established historical analysis; this pilot is not a new test or refutation of Poisson physics.

## Reproduction and limitations

Run `node research/rec034_rutherford_geiger.js`. JS uses exact safe integer operations for counts, moments, assertions, and repair comparisons (decimal display only). The audit function was executed before committing. Independent Python Fraction calculation agreed on all reported moments and repair endpoints; an ancillary assertion was initially mistyped as 11 rather than 10 and failed, so the full Python script is not claimed to have passed. Single-reader transcription; no original tape; no independent verification of scholarly novelty; no independent Node invocation claimed. Future work: inspect archive finding aid at item level and search for independent printings/errata; verify whether the A and B readings were derived arithmetically or separately tallied, and recover boundary handling if documented. Pause historical parameter estimation until then.
