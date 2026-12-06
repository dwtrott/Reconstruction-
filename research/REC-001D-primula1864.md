# REC-001D — Scott's 1864 Primula paper: a quantitative audit of the physiological-species argument

Date: 2026-12-05. Status: focused facsimile transcription and descriptive audit; no claim of novel historical discovery.

## Provenance

- John Scott, *Observations on the Functions and Structure of the Reproductive Organs in the Primulaceae*, J. Linn. Soc. (Botany) 8:78–126, read 4 February 1864, issue dated September 1864 by the publisher (some bibliographies date the volume 1865). DOI https://doi.org/10.1111/j.1095-8312.1864.tb01074.x . Facsimile https://darwin-online.org.uk/converted/pdf/1864_Scott_A1057.pdf , Darwin Online A1057; zero-based PDF page = printed page minus 78. Visually inspected pp. 98–99, 103–108. Transcribed all 36 printed data rows in Tables V–VII (17, 10, 9). No OCR-based numeric extraction. Accessed 2026-12-05.
- Darwin to Scott, 25 July 1863, DCP-LETT-4253, https://www.darwinproject.ac.uk/view/letters/DCP-LETT-4253 . Darwin offered his crossing observations and noted uncertainty about emasculation. The editor says the enclosure is missing; Scott's p.103 attributes all Table VI rows except the first two unions to Darwin. The executable labels rows 1–2 Scott and 3–10 Darwin; these are printed records, not necessarily independent experimental units.
- Darwin to Asa Gray, 13 September 1864, https://darwinproject.ac.uk/view/letters/DCP-LETT-4611 ; associated historical summary (1903 typescript of 1864 text) https://darwin-online.org.uk/converted/manuscripts/Darwin_C_R_EH88207685.html . Darwin highlighted the exceptional red cowslip's self-fertility and crossing sterility as evidence relevant to the physiological species test.
- Scott to Darwin, 20 January 1865, https://darwinproject.ac.uk/view/letters/DCP-LETT-4751 . Editorial note identifies pp.103,106 as containing comparative-fertility calculations and notes Darwin's missing correction letter and two surviving annotated copies at Cambridge. The exact corrections are unknown.
- Darwin, 1865, CUL-DAR108.99–102, https://darwin-online.org.uk/converted/manuscripts/Darwin_C_R_CUL-DAR108.99-102.html (modern transcription); Darwin 1877, *Forms of Flowers*, pp.234–238, https://darwin-online.org.uk/content/contentblock?basepage=1&itemID=F1277&viewtype=side . Replication context, not another independent dataset to pool.
- Ian Hesketh (2025), “Darwin’s scientific gardener: John Scott, the ‘physiological test’ and the importance of character in Victorian science,” BJHS 58:19–37, https://doi.org/10.1017/S0007087425000226 . Modern historical account already documents the species argument and replication failure. No claim of discovering that history.

## Method

Let N denote exposed/pollinated flowers (the first Table VII row was spontaneously self-fertilized, not hand-pollinated), C all recorded capsules, G capsules classified good, S recorded seeds. Tables V and VII distinguish G from C. Table VI gives a single capsule count; use G=C as a computational convention, not a claim that the investigators classified each capsule as good. Compare S/G (when G>0) and S/N. S/N is recorded seed yield per flower, not germination or viable offspring; unreported seeds in bad capsules cannot be imputed. When C=0, blank seed fields in Table V are encoded as structural zeros for recorded seed yield only. Preserve rounded/printed means separately. Do not silently reverse the recipient/pollen labels of Table V rows 14–17, where identical crossing labels appear twice in the facsimile; their intended directions are unresolved.

## Three descriptive endpoint reversals

| Comparison | N,C,G,S | Recorded seeds/good capsule | Recorded seeds/flower |
|---|---|---:|---:|
| Common primrose × polyanthus, opposite styles pooled (VI 6,10) | 9,3,3,81 | 27.00 | 9.00 |
| Common primrose × white primrose, opposite styles pooled (V 10,12) | 20,16,15,266 | 17.73 | 13.30 |
| Short-styled primrose × polyanthus, opposite styles (VI 10) | 4,1,1,28 | 28.00 | 7.00 |
| Short-styled primrose × polyanthus, same styles (VI 9) | 4,2,2,32 | 16.00 | 8.00 |
| Red equal-styled cowslip recipient, long-styled pollen (VII 2) | 5,3,2,15 | 7.50 | 3.00 |
| Long-styled cowslip recipient, red equal-styled pollen (VII 4) | 5,5,4,22 | 5.50 | 4.40 |

Recipient listed first throughout. The first contrast directly addresses Scott's p.105 comparison, where polyanthus pollen appeared to produce more seeds than white primrose pollen. Pooled conditional advantage is 52.26%; per-flower disadvantage is 32.33%. Even counting all produced capsules in the white cross, its conditional mean (16.625) is below 27. The contrast mixes data from two experimenters and different plants, making a causal comparison especially inappropriate. The second contrast is nested within the first, not independent confirming evidence. The third reverses one of Scott's reciprocal red-cowslip comparisons on p.107. In the corresponding short-styled reciprocal cross, the red recipient remains higher on both endpoints (27/3=9 vs 16/4=4; 27/4=6.75 vs 16/5=3.2). We do not assert that every pattern reverses.

## Positive control: the principal self-fertility result survives

The red equal-styled cowslip produced 447 recorded seeds from 21 exposed flowers, 16 capsules, 13 good capsules (VII 1). The best conventional comparator by Scott's conditional metric is the long-styled recipient with opposite-style pollen (VII 7: 196 seeds, 10 flowers, 9 capsules, 7 good capsules).
- Conditional yield: 34.3846 vs 28, a 22.80% descriptive advantage.
- Per-flower yield: 21.2857 vs 19.6, an 8.60% descriptive advantage.
The short-styled opposite-style cross, however, gives 145/7=20.7143 seeds per flower, so the red plant exceeds the best *per-flower* comparator by only 2.76%. These are different procedures, one spontaneous, the other hand-pollinated; there is no sample of independent red parent plants.

Darwin grew 20 offspring from the red cowslip's seed: two long-styled, six equal-styled, twelve apparently short-styled with variable morphology and often high self-fertility. His published account gives a mean of 34 seeds from 41 spontaneous self-fertilization capsules, matching Scott's rounded 34; the denominator of exposed flowers is absent. But the crossing sterility did not reproduce consistently. For example Scott's long-styled common recipient crossed with red pollen yielded 22 seeds in five flowers, 5.5 per good capsule; Darwin's comparable cross gave six capsules from ten flowers with a reported mean of 34.4 seeds, about 20.6 per flower using the rounded mean (not an exact seed total). The contrast is descriptive, not a controlled replication effect; parent vs descendants, individual and environmental differences, and capsule definitions are not controlled. The historical claim of a newly isolated species is therefore unsupported by these records, even though self-fertility is corroborated.

## Candidate numerical inconsistencies

- Table V row 8 (white long-styled recipient, common pollen, opposite style): 112 seeds, six good capsules, printed mean 17; recalculated 18.6667. The gap exceeds one whole seed and cannot be ordinary nearest-integer rounding or truncation. Preserve both fields; unknown if seed count, capsule count, mean, or unstated exclusion is wrong.
- Table VI row 8: 142 seeds, three capsules, mean 47 in the table and 2366 per hypothetical 50; p.104 prose says 49. Raw ratio 47.3333 supports the table over the prose, conditional on the raw counts being correct.
- Table V contains repeated red × common labels for distinct rows with 12 and 8 flowers per treatment (pp.98–99 narrative provides context but does not resolve all tabulated directions unambiguously). These are provenance questions, not grounds to rewrite the facsimile.
- These may or may not relate to the arithmetic Darwin criticized; only his annotated copies or other evidence could resolve that. No novelty claim.

## Reproduction and disposition

Run `node research/rec001_primula1864.js`. Executed the identical JS source before committing; assertions check the 36 rows for count consistency, endpoint factorizations, reversals, pooled counts, self-fertility comparison and the Table V mean discrepancy. This audit covers only Tables V–VII and nearby interpretation; not all 49 pages. No significance tests because flowers are clustered in plants and allocation, viability, plant identity and pedigree are incomplete. The 1863 general manuscript, Thomson enclosure, Darwin correction letter and earlier Darwin Table 32 manuscript verification remain open. Do not treat additional recalculations as proof of Scott's color-causality claim.

I chose this bounded pilot to complete the earlier source-acquisition target and examine the actual historical species argument. Next: request or locate images of the two annotated copies (Cambridge); otherwise pause the Scott strand and diversify into a separate tractable archival pilot. The endpoint method is established arithmetic, not a new statistical technique.
