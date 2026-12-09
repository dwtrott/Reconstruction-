# REC-047 — Mendel's missing genotypes and a translation error

Date: 2026-12-09. Status: completed bounded pilot; no biological novelty claimed.

## Source provenance

- Gregor Mendel, *Versuche über Pflanzen-Hybriden*, presented 1865, published 1866, Brünn proceedings 4, pp. 3–47. [BHL article 175272](https://www.biodiversitylibrary.org/part/175272); [German transcription](https://www-archiv.fdm.uni-hamburg.de/b-online/d08_mend/mendel.htm), section on progeny with multiple differing characters, first experiment. BHL PDF page 18 indexed text confirms the nine-category summary; direct facsimile PDF access failed at both beta and standard endpoints.
- Abbott and Fairbanks (2016), *Experiments on Plant Hybrids by Gregor Mendel*, Genetics 204:407–422, [DOI](https://doi.org/10.1534/genetics.116.195198), [PDF](https://www.mendelianum.cz/images/files/Mendel-paper-1866-english.pdf). Visually inspected printed pages 412 and 413, PDF pages 6–7. The prose on p. 412 labels the 60 plants that segregate shape but not colour AaBb, whereas p. 413 correctly labels them AaB. The German text and [Bateson-derived translation](https://www-archiv.fdm.uni-hamburg.de/b-online/e08_mend/mendel.htm) agree with AaB. This is a confirmed inconsistency in the 2016 PDF, not an OCR-only artifact or a claim of an original Mendel error. No assertion that it has not previously been noticed.
- Fisher (1936), *Has Mendel's work been rediscovered?*, [PDF](https://computingbiology.github.io/docs/fisher1936.pdf), Table I, printed p. 126, gives the same nine cell counts and analyzes linkage. Ellis et al. (2019), [Mendel's pea crosses: varieties, traits and statistics](https://pmc.ncbi.nlm.nih.gov/articles/PMC6823958/), reconsider Fisher's experimental assumptions. The literature is extensive; this is not an adjudication of the Mendel–Fisher controversy.

## Data and crosswalk

A = round, a = angular; B = yellow, b = green. Mendel uses A or a for constant forms, Aa for hybrid; modern diploid notation is used below. All 556 F2 seeds were sown; 529 plants yielded classifiable progeny. The phenotype of every seed is reported, but the genotype assignment of the 27 unclassified plants/seeds is not.

| Seed phenotype | Sown | Classified | Unclassified |
|---|---:|---:|---:|
| Round yellow | 315 | 301 | 14 |
| Angular yellow | 101 | 96 | 5 |
| Round green | 108 | 102 | 6 |
| Angular green | 32 | 30 | 2 |

Eleven of the 315 round-yellow seeds did not germinate and three plants failed to fruit; the other groups are not split into those causes here. Counts inferred from aggregate differences, not individual identities.

| Shape genotype / colour genotype | BB | Bb | bb |
|---|---:|---:|---:|
| AA | 38 | 65 | 35 |
| Aa | 60 | 138 | 67 |
| aa | 28 | 68 | 30 |

The source's genotype assignments are progeny-based, not direct molecular observations. Treat them as fixed for the conditional audit.

## Translation sensitivity

The nine-class expected ratio under independent Mendelian segregation is [1,2,1;2,4,2;1,2,1]/16. At n=529, the correct Pearson discrepancy sum is 1487/529 = 2.810964. A literal parser of the inconsistent prose, merging the 60 with the 138 AaBb records and inserting zero for AaB, yields 53327/529 = 100.807183. This is a deliberately constructed failure mode, not a statistic reported by the translators. A parser should reject the duplicate label and cross-check the table rather than interpret it as a biological anomaly. These are descriptive goodness-of-fit statistics, not p-values (no independent-seed sampling claim).

## Exact partial identification

Assume complete dominance, two diploid loci, reported seed phenotype correct, and classified counts accurate. No missing-at-random, independent assortment, linkage model or viability assumptions are imposed. Each missing seed has a genotype in its phenotype's compatible cells. For row-major vector of 9 cells, additions have form [a,b,f,c,d,6-f,e,5-e,2], with a+b+c+d=14, e=0..5, f=0..6. There are C(17,3)*6*7=28,560 distinct aggregate completions (not equally likely). Every feasible completion is enumerated; no individual missing genotypes are recovered.

Two descriptive metrics: (1) odds ratio for joint heterozygosity, H*N/(Aonly*Bonly), where H is double heterozygote and N is homozygous at both; (2) empirical covariance of recessive allele dosages (0,1,2), denominator n, not n-1. Both are associations of genotypes, not estimates of recombination fraction or gametic linkage disequilibrium.

| Metric | Observed 529 | Sharp minimum, 556 | Sharp maximum, 556 |
|---|---:|---:|---:|
| Heterozygosity odds ratio | 18078/16891 = 1.070274 | 9177/10153 = 0.903871 | 21904/16891 = 1.296785 |
| Dosage covariance | 2717/279841 = 0.009709 | -2279/309136 = -0.007372 | 21/556 = 0.037770 |

Witness vectors, same ordering as table:
- OR minimum: [38,69,35,70,138,73,28,73,32].
- OR maximum: [42,65,41,60,148,67,33,68,32].
- covariance minimum: [38,65,41,74,138,67,33,68,32].
- covariance maximum: [52,65,35,60,138,73,28,73,32].

The positive signs in the classified sample do not identify the signs in the original seed cohort (OR relative to 1). This is a deterministic missing-data sensitivity bound, not a confidence interval, a statement of probabilities over completions, or evidence for linkage or experimental misconduct. Witnesses for the separate extrema need not coincide. The original phenotypes are not missing and all completions preserve their counts. Additional restrictions could narrow these intervals, but are not warranted by this aggregate record alone.

## Reproduction and next steps

Run `node research/rec047_mendel.js`. All comparisons use exact integer cross-products (within JS safe integer range here), reduced fractions, enumeration of weak compositions and assertions. The exact audit function was executed before commit; a separate Python Fraction implementation independently reproduced the endpoints. Standalone Node invocation not yet tested. No facsimile images or bulk text reproduced.

Next: evaluate whether the three-factor experiment (687 seeds, 639 classified) preserves enough phenotype-specific attrition information for similarly sharp bounds; if not, explicitly contrast weaker constraints rather than inventing breakdowns. Locate original German facsimile and check for published translation errata before contacting anyone. Do not treat this as a new discovery of Mendelian genetics.