# REC-102 — Nettie Stevens's chromosome survey: evidence coverage and causal ambiguity

**Date:** 2026-12-12. **Status:** facsimile-supported pilot; established historical result, not a claim of new biological discovery.

## Sources and provenance

- N. M. Stevens, *Studies in Spermatogenesis*, Carnegie Institution of Washington publication 36, Part I (September 1905), pp. 5–6, 18. [Scanned copy](https://coleoguy.github.io/reading.group/stevens-1906.pdf) (PDF zero-based pages 10, 11, 23 visually inspected). [Gutenberg transcription](https://www.gutenberg.org/cache/epub/31545/pg31545-images.html).
- Stevens, Part II (October 1906), pp. 34–37, 45–46, 49–55. [MBL/WHOI scan](https://upload.wikimedia.org/wikipedia/commons/9/91/Studies_in_spermatogenesis_%28IA_studiesinspermat02stev%29.pdf) (zero-based 22, 23, 26, 27, 28 visually inspected; printed pp. 49, 50, 53, 54, 55). [Gutenberg transcription](https://www.gutenberg.org/files/31546/31546-h/31546-h.htm), also [mirror](https://readingroo.ms/3/1/5/4/31546/31546-h/31546-h.htm).
- [Biodiversity Heritage Library catalogue, DOI 10.5962/bhl.title.10549](https://doi.org/10.5962/bhl.title.10549).
- [Carnegie Institution classified publication list, p. 106](https://upload.wikimedia.org/wikipedia/commons/0/07/Classified_list_of_publications_of_the_Carnegie_institution_of_Washington_%28IA_cu31924058803507%29.pdf#page=116), textual extract only, documents a later correction to Stenopelmatus. Not used for the beetle counts.
- Repository review: main README and 313 research directory entries, open PR and issue lists (both empty), write permission confirmed. No Stevens investigation identified by filename/index; not an exhaustive full-text duplicate search.

## Reconstructing the dated evidence

Part I p.18 describes the mealworm Tenebrio molitor: 19 large and one small chromosome in male somatic cells, 20 large in female cells; two spermatid classes, 9 large plus one small versus 10 large. Part II p.49 lists a cumulative 19 beetle species with an unequal pair (including Tenebrio) and 4 with an odd chromosome. The Aug. 20, 1906 footnote adds 17 and 2 respectively, giving 36 and 6 of 42, or 85.7% and 14.3% as printed. The additional 19 are not all identified individually in that note. Do not count Tenebrio twice. Part II p.53 footnote separately confirms 36 unequal-pair species in 12 families.

Family counts (historical classifications, not modern taxonomy):
| Family | Unequal | Odd |
|---|---:|---:|
| Buprestidae | 2 | 0 |
| Carabidae | 3 | 1 |
| Chrysomelidae | 8 | 0 |
| Cicindelidae | 1 | 0 |
| Coccinellidae | 2 | 0 |
| Scarabaeidae | 1 | 0 |
| Silphidae | 1 | 0 |
| Tenebrionidae | 1 | 0 |
| Elateridae | 0 | 2 |
| Lampyridae | 0 | 1 |

The initial species-weighted proportion is 19/23=82.61%; equal weighting of the ten historical family groups yields 77.5%. Carabidae contains both types. Six more chrysomelids in the August note bring that family to 14/42 of the sample, all unequal-pair. Excluding that group gives 22/28=78.57% rather than 85.71%. These are descriptive sensitivity calculations, not estimates of global beetle prevalence. No random sampling or phylogenetic independence is established. For comparison only, under independent random sampling, zero unclassified types in 42 would give an exact one-sided 95% upper bound of 1-0.05^(1/42)=6.884%; that premise is unsupported and this is not an empirical confidence bound for beetles.

## Evidence-channel coverage

Part II p.53 explicitly reports female somatic confirmation for three unequal-pair species in addition to Tenebrio, plus an unidentified elater with the odd chromosome. From Part I p.18 and Part II species sections (pp.34–37 and Elateridae section):
| Species | Male germ-cell count | Female somatic count | Type |
|---|---:|---:|---|
| Tenebrio molitor | 20 | 20 | unequal |
| Trirhabda virgata | 28 | 28 | unequal |
| Trirhabda canadense | 30 | 30 | unequal |
| Chelymorpha argus | 22 | 22 | unequal |
| Elater (first unnamed species) | 19 | 20 | odd |

All five satisfy the rule F=M for unequal pair and F=M+1 for odd chromosome. These are published observations, not fresh microscopy. The three new unequal-pair species are all Chrysomelidae. The p.53 female evidence is narrower than the male germ-cell survey: 5/23=21.74% of the initial cumulative sample explicitly documented, and at least 5/42=11.90% of the expanded set. The footnote does not enumerate female observations for its added species. Coverage is a documented minimum, not a statement that nobody examined additional females. Treat the remaining species as unknown in this record. For the rule's compatibility across the recorded set, without imputing missing outcomes, sharp logical bounds are [5/23,1] and [5/42,1] respectively. This is a partial-identification calculation, not a confidence interval. The numerical count rule alone is weaker than a chromosome-level morphological or causal claim.

## Two observationally equivalent mechanisms

Stevens explicitly distinguishes inheritance association from actual determination (Part II pp.53–55). Her discussion includes selective fertilization or infertility, and the possibility of prior determination in the egg. To reconstruct the logic, define a binary sperm class G, an independent latent egg state E, both fair, and recorded offspring class S. Model A: S=G and every conception survives. Model B: S=E and a conception survives only if E=G. Among surviving conceptions both models give P(G=0,S=0)=P(G=1,S=1)=1/2 and zero off-diagonal entries. Their survival fractions are 1 and 1/2 respectively. Enumeration of four equally probable states verifies this. Under the given assumptions, recording the conception denominator distinguishes the models; relaxing survival assumptions requires more evidence. Neither model is a claim about the actual mechanism of Tenebrio or humans. The historical insight is already Stevens's; the explicit finite model and evidence-channel audit are the present reconstruction.

## Negative control and next steps

Part I pp.5–6 reports 46 spermatogonial chromosomes in Stenopelmatus with a conspicuous element apparently disappearing before the second division. The Carnegie classified list reports a later revision to 47 with second spermatocyte counts 23 and 24. This is a documented candidate follow-up, not a new error discovered by us; locate Stevens's actual revised paper before attributing mechanism. No original slides, lab notebooks, or full set of plate drawings were examined. No systematic modern taxonomic mapping or priority/novelty review performed. Next step: compare the original figure labels with the reported counts, locate the primary correction, and independently recover the August cohort species list from subsequent publications. Further causal identification would require evidence about fertilization/early development, not simply more adult counts.

## Reproduction

Run `node research/rec102_stevens.js` from repository root. The JS audit function was executed in the tool runtime before commit, with all checks passing; standalone Node execution not performed in this run. The family-level weighting, missing-outcome bounds, iid hypothetical control and binary causal witness are analytical choices. No external packages.
