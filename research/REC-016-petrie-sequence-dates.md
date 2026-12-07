# REC-016 — Petrie's Abydos sequence dates: asymmetric repair and deletion robustness

Date: 2026-12-07. Status: bounded pilot; numerical transcription cross-checked across two digital text renderings of the same edition, not independently verified against page images.

## Sources and scope

- W. M. Flinders Petrie, with chapters by A. C. Mace, *Diospolis Parva: The Cemeteries of Abadiyeh and Hu, 1898–9*, Egypt Exploration Fund (1901), printed pp. 11–12, §17, and §18. [Digitized copy, scan 25](https://upload.wikimedia.org/wikipedia/commons/6/66/Diospolis_Parva_-_the_cemeteries_of_Abadiyeh_and_Hu%2C_1898-9_%28IA_diospolisparvace00petr%29.pdf#page=25); [Petrie Project transcript, scans 25–26](https://petrieproject.com/book/diospolis-parva-the-cemeteries-of-abadiyeh-and-hu). All eight examples in §17 included, no cherry-picking within that section. The example groups were themselves selected by Petrie as particularly full and varied post-table finds at Abydos.
- The numerical ranges agree between the machine-readable PDF tables and the linear transcript; several type prefixes are garbled in the latter (E/K instead of R), so use the structured PDF reading provisionally. Page screenshots failed, as did direct archive PDF access. These are two text renderings of one source, not independent excavations. The code retains 41 grave/type occurrences, including three explicitly marked endpoint revisions kept separate from the old ranges.
- [UCL Digital Egypt: sequence dates](https://www.ucl.ac.uk/museums-static/digitalegypt/naqadan/sqdates.html) explains the card-based ordering of about 900 graves and the 30–80 ordinal scale.
- Dee et al. (2014), *Radiocarbon dating and the Naqada relative chronology*, J. Archaeol. Sci. 46, 319–323, [DOI 10.1016/j.jas.2014.03.016](https://discovery.ucl.ac.uk/id/eprint/1433817/). Broad chronological blocks supported; individual phases substantially less reliable against radiocarbon evidence.
- [Some remarks on the chronology of the early Naqada Culture (2011)](https://www.persee.fr/doc/arnil_1161-0492_2011_num_21_1_1024?pageId=T5_22) notes underrepresentation of earlier graves because the original selection required five vessel types. The historical seriation method and its limitations are established, not discoveries of this project.

## Exact reproduction and sensitivity

For each pottery type i use its pre-revision closed interval [a_i,b_i] as reported in the worked example (singleton R65d at 65). The hard intersection is [max a_i,min b_i], empty if reversed. This models the interval envelope, not actual continuous presence of each type. Dates are ordinal labels, not calendar years.

| Grave | Old intersection | After Petrie's stated revisions | Maximum number of candidate grades after one type deletion (initially feasible graves only) |
|---|---|---|---:|
| phi22 | 35–37 | 35–37 | 16 |
| phi55 | 32–34 | 32–34 | 5 |
| chi10 | empty (72 > 65) | 72 | — |
| chi12 | empty (73 > 62) | 73 | — |
| chi20 | 72–74 | 72–74 | 17 |
| chi30 | 62–66 | 62–66 | 13 |
| X59 | 68–72 | 68–72 | 11 |
| X79 | 68 | 68 | 1 |

Six of eight groups are initially feasible. The remaining two require revisions to three upper endpoints in the published demonstration: R65d 65→72, P57a 62→73, R65c 72→73. All eight final answers reproduced. Do not report this as 8/8 blind validation: two are repaired using the same grave evidence.

For any candidate integer t from 30 through 80, define distance d_i(t)=max(a_i-t, t-b_i, 0). This is the smallest extension of either endpoint that would include t. If first appearances are held fixed and only last appearances may extend, t must be at least max a_i and the sum of required extensions is minimized at the smallest allowed t in these conflicting examples. Compare this rule to two symmetric rules: minimizing total distance, and minimizing the largest individual distance. These are modern diagnostic objectives, not archaeological likelihoods.

| Grave | Late-only sum optimum (cost; dates) | Symmetric sum optimum | Symmetric maximum optimum |
|---|---|---|---|
| chi10 | 7; 72 | 7; 71,72 | 4; 68,69 |
| chi12 | 12; 73 | 11; 72 | 6; 67,68 |

Thus Petrie's endpoint extensions agree exactly with minimum late-only repair in both worked cases. At chi12, a symmetric sum instead selects 72: P57a must extend by 10 grades and W61 must start one grade earlier. The reported age of 73 needs 11 grades for P57a and one for R65c. Under a symmetric worst-change objective, even earlier dates win. These alternatives do not assert that those earlier ages are true. They reveal the directional assumption in the inference. Petrie himself expressly emphasized first appearances over last appearances in §18, consistent with persistence of older forms; he also cited a similar P57b form as support for the extension in chi12. A fixed-ordinal-distance objective is scale-dependent and is not invariant under arbitrary monotone regrading.

## Missing evidence robustness

X79 is the sole initially feasible example with a singleton intersection. Its two lower-bound witnesses L12d and L30 both start at 68, and two upper-bound witnesses P23c and R69c both end at 68. Deleting any one of its six type occurrences leaves 68 as the sole compatible grade. This is deterministic constraint redundancy, not statistical independence. Conversely chi20 can expand from three grades to 17 after losing W55, and phi22 from three to 16 after losing P11b. For the conflicting chi10, deleting R65d is the only single deletion that restores feasibility (72–75). No single deletion resolves chi12, since conflicting endpoint pairs remain. For example P57a conflicts independently with W55 and W61, while W61 conflicts with R65c. All results checked by exhaustive enumeration or interval calculation.

## Reproduction

Run `python research/rec016_petrie.py` (standard library only). The source data and assertions are embedded in the script. Local standalone execution succeeded. Code git blob hash 3790151f7ce17b3e9906dfc9c6bd9ff5a806dbe0.

## Limitations and next steps

No original field cards or objects inspected; digitized text only and possible type-label transcription errors. No calendar dating, model of uncertainty, population estimate, or new chronology claimed. The eight curated examples cannot estimate general predictive accuracy, and wider endpoints can trivially improve in-sample compatibility. Novelty of this particular audit not established. Independently selected the archaeological source, all worked examples, asymmetric/symmetric repair rules and deletion sensitivity. Next: verify scanned pages, compare pre-repair ranges against the class tables and later 1921 corpus, then test genuinely withheld grave inventories against frozen calibration ranges without updating the calibration from the test set.
