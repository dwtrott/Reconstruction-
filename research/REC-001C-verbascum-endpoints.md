# REC-001C — Scott's published Verbascum experiments: an endpoint and provenance audit

Date: 2026-12-05. Status: facsimile-transcribed quantitative pilot; no novelty or causal claim. Companion to REC-001 and REC-001B, not a substitute for the missing 1863 manuscript.

## Sources and method

- John Scott (1867), *On the reproductive functional relations of several species and varieties of Verbasca*, Journal of the Asiatic Society of Bengal 36(2):145–174. Darwin Online scan A5856, https://darwin-online.org.uk/converted/pdf/1867_Scott_Verbasca_A5856.pdf . Inspected page images (zero-based PDF index = printed page minus 145): Table 1 pp.147–148; Table 2 pp.153–154; Tables 3–7 pp.155,156,158,159,162; author's interpretation pp.160–161,164–167,171–172. Accessed 2026-12-05. Numeric triples transcribed visually, not OCR. No bulk facsimile redistribution.
- Scott to Darwin, 16 May [1864], DCP-LETT-4498, https://darwinproject.ac.uk/view/letters/DCP-LETT-4498 : proposed a relationship between color similarity and crossing sterility.
- Scott to Darwin, 20 January 1865, DCP-LETT-4751, https://darwinproject.ac.uk/view/letters/DCP-LETT-4751 : acknowledges earlier arithmetic problems in Primula paper; editor identifies the Verbascum draft sent 4 Jan 1865.
- Hooker to Darwin, [10 March 1865], DCP-LETT-4782, https://darwinproject.ac.uk/view/letters/DCP-LETT-4782 : describes Thomson's criticism of the draft calculations and requests replication. Thomson's enclosure is missing; editorial note 6 explains the published normalization but cannot establish the specific draft error. This is historical precedent for scrutiny, not proof the endpoint reversals below were previously noted.
- Darwin (1868), *Variation of Animals and Plants under Domestication*, vol. 2 pp.106–107, https://darwin-online.org.uk/converted/published/1868_Variation_F877/1868_Variation_F877.2.html ; 1875 edition https://darwin-online.org.uk/converted/published/1875_Variation_F880/1875_Variation_F880.2.html . Darwin repeats Scott's conditional V. lychnitis ratios of about 94% and 82% and reports conflicting interspecies results. Do not assume that every aggregate quoted from earlier correspondence is identical to the 1867 tables.

## Estimands

For N pollinated flowers, C produced capsules, S recorded seeds, define capsule rate C/N, conditional seed yield S/C (undefined at C=0), and unconditional recorded seed yield S/N. For C>0, S/N=(C/N)(S/C). The historical standardization to 20 hypothetical capsules is a scaled conditional mean, not a measurement of seeds per flower. A successful capsule in these data means a recorded produced capsule, not a verified viable offspring; the reported counts do not support inference about germination or lifetime fitness.

## Result 1 — Two reciprocal-cross rankings reverse

All five within-species cross versus own-pollen comparisons from Tables 3–7 are transcribed in the executable. Ratios use raw counts, not rounded printed means.

| Recipient | Own N,C,S | Cross N,C,S | Cross/own seeds per capsule | Cross/own seeds per flower |
|---|---|---|---:|---:|
| V. lychnitis white | 6,6,250 | 8,8,274 | 82.20% | 82.20% |
| V. lychnitis yellow | 6,6,226 | 8,7,249 | 94.44% | 82.63% |
| V. blattaria white | 8,8,438 | 6,5,217 | 79.27% | 66.06% |
| V. blattaria yellow | 8,7,354 | 6,3,147 | 96.89% | 55.37% |
| V. thapsus yellow | 8,8,920 | 4,2,218 | 94.78% | 47.39% |

All five comparisons remain deficits on both endpoints. The apparent magnitude can change substantially; the V. thapsus deficit grows from 5.22% to 52.61%.

Scott's comparison on pp.160–161 notes that yellow recipients produced more seeds than white recipients in the reciprocal color crosses of V. lychnitis and V. blattaria, even though the white recipients had higher conditional own-pollen yields. This is correct for his conditional endpoint. But the yellow versus white ranking of absolute cross yield reverses in both species when including failures:

| Species | White recipient cross seeds/capsule | Yellow recipient cross seeds/capsule | White recipient cross seeds/flower | Yellow recipient cross seeds/flower |
|---|---:|---:|---:|---:|
| lychnitis | 34.25 | 35.57 | 34.25 | 31.125 |
| blattaria | 43.40 | 49.00 | 36.17 | 24.50 |

These are endpoint-dependent descriptive reversals, not a refutation of the conditional calculation, and not a claim about population-level reproductive advantage.

## Result 2 — A conflicting record changes a color-affinity comparison

V. phoeniceum Table 1, rows 1–6:

| Recipient | Pollen | N | C | S | S/C | S/N |
|---|---|---:|---:|---:|---:|---:|
| violet | rose | 10 | 8 | 193 | 24.125 | 19.3 |
| rose | violet | 12 | 9 | 306 | 34 | 25.5 |
| violet | white | 10 | 6 | 120 | 20 | 12 |
| white | violet | 16 | 11 | 287 | 26.09 | 17.9375 |
| white | rose | 8 | 4 | 116 | 29 | 14.5 |
| rose | white | 8 | 0 | 0 | undefined | 0 |

64 flowers, 38 capsules, 1022 seeds. All 54 own-pollen attempts across the three forms produced no capsules (Table 1 rows 10–12; row 6's missing seed field is structural zero because no capsule produced, not a claim about microscopic fertilization).

The p.166 narrative uses Table 1 conditional means to argue that white recipients are more fertile with rose than violet pollen (29 vs 26). Per flower, the order reverses (14.5 vs 17.9375). But Table 2 row 3 gives a different triple for white recipient x rose pollen: 7 flowers, 5 capsules, 154 seeds, giving 30.8 per capsule and 22 per flower. That version supports the same order on both endpoints. Table 2 is partly a restatement of experiments (p.153); whether this particular row is another trial, revised counts or an error is unknown. Do not combine the two or choose whichever favors a hypothesis. Report both versions. The p.165 conditional summary uses the Table 2 version (relative value 867 per 1000); the p.166 explanation uses Table 1 (29 per capsule). No plant IDs or replicate-level counts establish that these are distinct trials.

## Result 3 — A control not actually measured by self-pollination

Table 2 row 1, p.153, gives 142 seeds from four naturally fertilized capsules on a herbarium specimen, with no number of exposed flowers. Scott explicitly explains the choice: none of his experimental plants gave good capsules using their own pollen. The printed p.165 summary labels the standard as own pollen even though Table 2 calls it natural fertilization. Pollen origin is unknown; conditional 35.5 seeds/capsule can be calculated, but a controlled self-pollination rate or relative per-flower yield against this comparator cannot. Table 1 self trials and Table 2 herbarium comparison must be kept distinct.

## Interpretation and next steps

I chose the 1867 source because an accessible original scan became available. This audit does not recover the 1863 general manuscript or resolve REC-001B's Darwin Table 32 discrepancies, and the 1864 Primula tables remain uninspected. Scott's own 1867 conclusion limits his proposed color relation to varieties within certain species and calls for more evidence; he rejects a simple cross-species color rule. Do not claim his hypothesis was wholly unpublished or that he was uncritical of the data.

These results are descriptive, not causal. Flower-level observations are not necessarily independent; plant identifiers, pollen allocation, genotype, pedigree, quantitative pigment measurements and seed viability are not available in this extraction. A sparse literature search located contemporary critique and Darwin's later summaries, but does not establish novelty of the recalculations. The ten paired rows and twelve Table 1 rows plus six Table 2 rows are 28 printed row records, not 28 independent experiments. This is a focused subset, not a full transcription of all hybrid tables. No inferential p-values.

Reproduce with `node research/rec001_verbascum.js`. Executed the identical audit function in a JS runtime before committing; assertions verify count consistency, factorization, structural missingness, reciprocal rankings, sensitivity to the two white/rose records, and the persistent within-recipient deficits. Next: search for Scott's annotated copy and Thomson's missing enclosure; close claims of color causality as unidentified without new biological data. Complete the 1864 Primula scan and 1869 Darwin report comparison if accessible, or move to a separate bounded archive pilot rather than repeating this analysis.
