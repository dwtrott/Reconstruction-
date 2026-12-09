# REC-047B — Mendel's three-factor experiment: missingness and aggregation

Date: 2026-12-09. Follow-up to REC-047. Completed conditional sensitivity pilot; no new biological claim.

## Provenance and transmission
- Mendel (1866), *Versuche über Pflanzen-Hybriden*, Brünn proceedings 4:3–47, second experiment in the multi-character section. [BHL article](https://www.biodiversitylibrary.org/part/175272), [indexed German scan PDF, page 19](https://beta.biodiversitylibrary.org/partpdf/175272#page=19). Indexed extraction gives the 27 counts and labels. Screenshot retrieval failed; original typography not independently verified. [Alternate Smithsonian offprint](https://doi.org/10.5962/bhl.title.61004) located, not inspected.
- Abbott & Fairbanks (2016), Genetics 204:407–422, [DOI](https://doi.org/10.1534/genetics.116.195198), [PDF p. 413](https://www.mendelianum.cz/images/files/Mendel-paper-1866-english.pdf#page=7): visually checked the table and 687/639 totals. All 27 cells match indexed BHL extraction. The [Hamburg German](https://www-archiv.fdm.uni-hamburg.de/b-online/d08_mend/mendel.htm) and [English](https://www-archiv.fdm.uni-hamburg.de/b-online/e08_mend/mendel.htm) transcriptions both duplicate ABc for the 9-count AbC cell; the two channels are not necessarily independent. Hamburg also omits the coefficient 2 on AabC in the English expansion; the 2016 image has 2. These are corroborated digital-label discrepancy leads, not original printing errors.
- [Fisher 1936](https://computingbiology.github.io/docs/fisher1936.pdf#page=13), Table II, p. 127, agrees in all 27 cells. Text extraction on p. 128 gives 463 coloured-flower plants, while the table gives 152+321=473, consistent with p. 127. Screenshot attempt unsuccessful; retain as candidate transcription/print conflict, not verified typographical error.
- [Fairbanks & Rytting 2001](https://doi.org/10.2307/2657027) discuss uncertain progeny-test design and Fisher's assumptions. Seed coat colour is assessed on progeny of the F2 plant; the initial seed coat description does not constrain its embryo C genotype. Mendel also notes elsewhere that seed shape and cotyledon colour can be observed immediately but other traits appear the following year. No count breakdown of the 48 unclassified seeds by shape or cotyledon colour was located in the second-experiment account. Do not copy the phenotype-specific constraints from REC-047.

## Data
Modern diploid notation; A seed shape, B cotyledon colour, C seed-coat colour. Within each slice rows AA,Aa,aa and columns BB,Bb,bb:
- CC: [[8,15,9],[14,49,20],[8,19,10]]
- Cc: [[22,45,17],[38,78,40],[25,36,20]]
- cc: [[14,18,11],[18,48,16],[10,24,7]]

639 classified plants of 687 seeds (24 hybrid parents). Missing count 48; reasons not decomposed. Model: all reported classifications fixed, each missing seed can occupy any of the 27 categories. This is a deliberately relaxed feasible set relative to any unrecorded biological or family constraints; not a missing-at-random assumption. Number of aggregate completions C(74,26)=66,072,789,997,853,738,148.

## Exact discrepancy bounds
Under the fixed independent Mendelian reference probabilities w_i/64, w_i=2^(number of heterozygous loci), the descriptive Pearson discrepancy at N=687 is 64/N * sum(x_i^2/w_i) - N. This is not an inferential p-value; seed clustering and classification error are not modeled. Minimize over integer x>=n, sum(x-n)=48. Adding one to cell i costs (2*x_i+1)/w_i in the unscaled separable objective; increments increase, so greedily selecting the lowest available increment is optimal (select the 48 smallest increments among sorted lists; prefix property). The verifier checks the last selected marginal cost <= every next marginal cost. For the maximum, convexity bounds any allocation by the largest value at the vertices allocating all 48 to one category; vertices themselves are integer feasible. Identical arguments apply to grouped categories.

| Resolution | Observed N=639 | Sharp min N=687 | Sharp max N=687 |
|---|---:|---:|---:|
| 27 genotypes | 9791/639 = 15.322379 | 3247/687 = 4.726346 | 179615/687 = 261.448326 |
| 4 heterozygosity-count groups | 3509/1917 = 1.830464 | 5/2061 = 0.002426 | 47573/2061 = 23.082484 |

Observed groups [77,228,256,78], weights [8,24,24,8]. One optimal grouped completion [86,258,257,86] corresponds to missing counts [9,30,1,8]. Holding these exact four group totals fixed, optimize each block separately; the full 27-cell discrepancy ranges sharply from 3823/687=5.564774 to 56335/687=82.001456. The verifier prints attaining vectors. The same near-perfect aggregate ratios are therefore consistent with very different detailed agreement. This is stronger than merely saying the missing data change the total statistic. No actual missing genotype is recovered.

## Reproduction and next steps
Run `python research/rec047b_mendel.py` (stdlib only; exact fractions). Local equivalent implementation executed, including the marginal-cost certificates and witnesses; committed version includes explicit expected-result assertions. These bounds are conditional on the relaxed model, not claims about the actual distribution, selection, linkage, or the Mendel–Fisher controversy. Novelty not established. Search did not locate the missing phenotype counts. Next: inspect original offprint and Bateson errata; explore Mendel's other crosses with explicit phenotype constraints or pause if no additional records emerge.
