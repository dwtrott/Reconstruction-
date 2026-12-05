# REC-001B — Recovering the data behind Darwin's replication of Scott

Date: 2026-12-05. Status: quantitative archival pilot, transcript-verified, facsimile confirmation pending. Companion to [REC-001](REC-001-john-scott.md). This is not a recovery of Scott's missing general manuscript.

## Sources and provenance

Accessed 2026-12-05.

- John Scott to Darwin, 23 July [1863], DCP-LETT-4252, https://darwinproject.ac.uk/view/letters/DCP-LETT-4252 : Scott describes failed reciprocal crosses between the red primrose and yellow or white forms, despite some self-fertile plants; the letter supplies no flower denominators for those zero outcomes. He also reports that some other experimental capsules were removed for teaching, concerning cowslip–primrose crosses, not necessarily the colored-primrose trial.
- Darwin to Scott, 25 July [1863], DCP-LETT-4253, https://darwinproject.ac.uk/view/letters/DCP-LETT-4253 : Darwin encourages replication and promises not to publish ahead of Scott.
- Scott to Darwin, 16 May [1864], DCP-LETT-4498, https://darwinproject.ac.uk/view/letters/DCP-LETT-4498 : Scott identifies the supplied seed as from long-styled within-morph unions. This is not proof of strict selfing, despite Darwin's later description of the seed as self-fertilized. Scott also states a color-similarity conjecture and later published it for Verbascum (1867, pp. 164–172, per editorial note 10); do not describe the conjecture itself as unpublished.
- Darwin, 1865, CUL-DAR108.95, Cambridge University Library, transcription Christine Chua and John van Wyhe (edited December 2022), Darwin Online, https://darwin-online.org.uk/converted/manuscripts/Darwin_C_R_UL-DAR108.95.html . Primary working table, [95], with separate yellow and purple rows and handwritten summaries in the archive transcript. The HTML layout has ambiguities; see extraction notes.
- Darwin, CUL-DAR108.93–94, Darwin Online, https://darwin-online.org.uk/converted/manuscripts/Darwin_C_R_CUL-DAR108.93-94.html : individual seedling descriptions and pollen-treatment labels.
- Darwin, *Different Forms of Flowers on Plants of the Same Species* (London, 1877), pp. 224–228, Table 32 on p. 227, Darwin Online F1277, https://darwin-online.org.uk/content/contentblock?basepage=1&itemID=F1277&viewtype=side . Published pooled counts; explicitly says data by color were combined after Darwin saw no perceptible fertility difference.
- Same work, 1884 printing, p. 227, Darwin Online F1281, https://darwin-online.org.uk/content/contentblock?basepage=1&itemID=F1281&viewtype=side . The two filtered rows at issue have identical values in this transcription.
- Scott, *Observations on the Functions and Structure of the Reproductive Organs in the Primulaceae*, pp. 97–103 especially, DOI https://doi.org/10.1111/j.1095-8312.1864.tb01074.x . Publisher full text inaccessible. BHL title 350 https://www.biodiversitylibrary.org/bibliography/350 lists public-domain volume 8 (1865 imprint); page retrieval failed in this run. No original Scott table extracted.

## Recovered numerical ledger

Eight purple and two yellow long-styled first-generation offspring were studied, according to the book. All are descendants of Scott's stock, not independent samples from separate wild populations. Each row is a color/treatment aggregate; the denominator is pollinated flowers, not plants. Same plant pollen = self; common long-styled pollen = within morph; common short-styled pollen = between morphs.

| Pollen source | Recipient color | Pollinated flowers | Seed-bearing capsules as recorded | Recorded seeds | Capsules/flowers | Seeds/flower |
|---|---|---:|---:|---:|---:|---:|
| Same plant | Purple | 60 | 6 | 77 | .1000 | 1.2833 |
| Same plant | Yellow | 12 | 5 | 50 | .4167 | 4.1667 |
| Common long | Purple | 60 | 32 | 939 | .5333 | 15.6500 |
| Common long | Yellow | 12 | 7 | 286 | .5833 | 23.8333 |
| Common short | Purple | 20 | 12 | 445 | .6000 | 22.2500 |
| Common short | Yellow | 6 | 6 | 210 | 1.0000 | 35.0000 |

These data sum to 170 pollinations, 68 recorded capsules and 2,007 seeds. All three pooled flower/capsule counts and seed-per-capsule means reproduce the unfiltered first three treatment rows of Table 32 to the printed precision (11.5, 31.4, 36.4). Reverse crosses in the last two Table 32 treatments are outside this audit. The manuscript gives a yellow self-pollen mean of 10.6 despite its own table giving 50/5 = 10.0; 50 is used because the capsule values and published pooled mean agree. No data imputation for missing Scott trials.

Yellow recipients outperform purple recipients descriptively on capsules per flower and seeds per pollinated flower in every treatment. Capsule rate differences are +31.7, +5.0 and +40.0 percentage points (yellow minus purple). The conditional mean seeds per capsule does not show a consistent direction: yellow vs purple is 10.0 vs 12.83, 40.86 vs 29.34 and 35.0 vs 37.08. Thus what constitutes fertility matters. Darwin's pooling masks a consistent direction on two unconditional endpoints, but is not evidence that color causes fertility or even a statistically identifiable population-level association: color is a between-plant attribute, the yellow group has only two plants, relatedness and treatment allocation are uncontrolled, and flowers within plants are not independent replicates. No flower-level p-values are reported. The data cannot test a continuous color-distance hypothesis, separate pigment from genotype or pedigree, or resolve the different stock/offspring/environment comparison with Scott.

## Two candidate published table inconsistencies

Recover the capsule-level positive seed counts for common-long and common-short pollen using the arrays in [rec001_replication.js](rec001_replication.js). For common-long, the eight purple groups contain 32 values summing to 939; the two yellow groups contain 7 summing to 286. For common-short, the 12 purple values sum to 445 and the six yellow values to 210; repeated 9s in the HTML table are interpreted as a single 9, consistent with the handwritten aggregate and six pollinations. This latter layout interpretation is provisional until the original image is examined.

| Treatment and rule | Retained capsule count | Seed sum | Mean | Minimum |
|---|---:|---:|---:|---:|
| Common long; retain >=15 | 28 | 1137 | 40.6071 | 18 |
| Common long; remove exactly ten lowest | 29 | 1151 | 39.6897 | 14 |
| Common long; published | 29 | not reported | 40.6 | 18 |
| Common short; retain >=15 | 16 | 633 | 39.5625 | 15 |
| Common short; retain >15 | 15 | 618 | 41.2000 | 21 |
| Common short; published | 16 | not reported | 41.2 | 15 |

The first filtered published row matches the recomputed mean/minimum under the threshold but not the count. The second matches the count/minimum under the threshold but the mean under inclusive rejection. The 1877 and 1884 transcriptions report the same rows. The manuscript's purple common-long summary gives 10 low capsules; the yellow summary gives one additional low capsule. For the short-pollen summary, the purple manuscript mean 41.7 equals (445-13-15)/10 and the yellow mean 40.2 equals (210-9)/5; pooling these retained sets yields 41.2 over 15 capsules. This gives a plausible arithmetic explanation for the printed mismatch. Do not claim the typesetting or author's exact error until image and earlier publication comparisons confirm it. The unfiltered replication finding is unaffected.

## Reproduction and limitations

Run `node research/rec001_replication.js` (no dependencies). Executed the committed script in a JS runtime; all assertions passed for row sums, three pooled summaries and four filter variants. The numerical extraction was chosen over the more ambitious original Scott comparison because his paper's full tables were inaccessible, whereas Darwin's manuscript was available. Both editions were checked as transcriptions, not original printed page images. No novelty claim: prior scholarship on these specific numerical discrepancies has not been exhaustively checked. The current finding is a candidate correction to the archived record, not an accusation of deliberate manipulation.

Next: obtain facsimiles of CUL-DAR108.95 and printed p. 227 in the two editions; compare the first report (Darwin, read 1868, published 1869, pp. 420–423, F1742); retrieve Scott pp. 97–103 via BHL or another public-domain scan. If feasible recover plant-level group labels, preserving missing denominators and uncertainty; otherwise close the color causal question as not identified. Investigate Scott's 1867 published Verbascum work as a separate, better-suited test of the color-distance idea. Do not repeat this numeric extraction unless resolving an identified ambiguity.
