# REC-090 — Blondlot's N-ray wavelength consistency (1904)

Date: 2026-12-11. Status: completed numerical pilot; original page images pending. This is a study of historical claims about spurious radiation, **not** evidence that N-rays exist.

## Selection and provenance

Checked repository README, research directory, metadata and open PR/issue searches; no indexed N-ray study found. Selected a failed scientific programme to test whether the reported internal numerical precision could itself be audited without relying on the famous later intervention.

Primary sources:
- R. Blondlot, "Sur la dispersion des rayons N et sur leur longueur d'onde", Comptes rendus 138 (18 Jan 1904), 125–129, especially 128. [French scan extraction](https://biosensor-physik.de/biosensor/1904-sammelmappe-blondlot-n-strahlen.pdf#page=4); [BnF volume](https://gallica.bnf.fr/ark:/12148/bpt6k3092p/f135.image).
- J. Garcin's 1905 English translation, pp. 53–60, [Wikisource transcription](https://en.wikisource.org/wiki/%22N%22_Rays/On_the_Dispersion_of_%22N%22_Rays_and_on_Their_Wave-Length), confirms all 16 populated wavelength cells and five index labels. Translation is not an independent experiment. French extraction corrupts the grating headings (1/20, 1/10, 1/5 mm); prose and English table agree on 200, 100, 50 lines/mm. French extraction reads detector slit 1/5 mm; English transcription 0.07 mm. French lens table and English digital table also differ; all these are unresolved transmission leads, not established printed errors. Screenshot retrieval and Gallica page access failed.
- R. W. Wood, "The n-Rays", Nature 70, 530–531 (29 Sep 1904), https://doi.org/10.1038/070530a0 ; [scan extraction](https://www.physics.smu.edu/pseudo/Threshold/Wood1904.pdf#page=2). Wood reports the apparent spectrum persisted when he secretly removed the prism, and three unsuccessful orientation trials. Page-image retrieval failed. The small trial count and unreported randomization preclude a formal historical significance test.
- R. T. Lagemann, "New light on old rays: N rays", Am. J. Phys. 45, 281–284 (1977), https://doi.org/10.1119/1.10643 ; established historical analysis of false observations, archival evidence and misleading later accounts. Only abstract inspected at publisher. No scholarly novelty asserted here.

## Data

Original wavelength units micrometres converted exactly to nm by multiplying by 1000. Dashes represent missing measurements, not zeros. Column order from prose and translation.

| Claimed index | 200 lines/mm | 100 | 50 | Reported probable value |
|---|---:|---:|---:|---:|
|1.04|8.13|7.95|8.39|8.15|
|1.19|9.3|10.2|10.6|9.9|
|1.4|11.7|—|—|11.7|
|1.68|14.6|—|—|14.6|
|1.85|17.6|17.1|18.4|17.6|

Blondlot described his estimate of relative error below 4% as uncertain. It is not a formal confidence bound, and could refer to final estimates rather than each individual grating estimate. We test the stronger explicit per-grating interpretation as a conditional audit.

## Exact compatibility

For a common positive true value t and observations y satisfying |y-t| <= e*t, the feasible t intervals intersect iff max(y)/(1+e) <= min(y)/(1-e) (e<1). Thus the sharp minimal e=(max-min)/(max+min). If every printed value may vary by common half-unit h, the closest extreme endpoints give sharp e=max(0,(max-min-2h)/(max+min)). A witness is their midpoint (or a shared value if all intervals overlap); intermediate cells intersect the band.

| Index | Nominal minimum | Rounding-relaxed minimum |
|---|---:|---:|
|1.04|22/817 = 2.693%|1/38 = 2.632%|
|1.19|13/199 = 6.533%|12/199 = 6.030%|
|1.85|13/355 = 3.662%|12/355 = 3.380%|

For index 1.19 the 4% band would require t >= 10.55/1.04 = 10.14423 nm and t <= 9.35/0.96 = 9.73958 nm simultaneously. Impossible even with ordinary rounding. Single-observation rows cannot test repeatability. These are deterministic compatibility calculations, not probability or evidence of misconduct.

## Aggregation reconstruction

Arithmetic means for the three complete rows are 8.156666..., 10.033333..., 17.7 nm. The middle row differs from the published probable value by 2/15 nm; even allowing all rounding (0.1 nm total tolerance), equal weights fail. No common exact nonnegative weight vector summing to one matches all three nominal summaries.

For common convex weights w=(x,y,1-x-y), permitting each input and output to vary independently within its closed ordinary rounding interval gives the necessary and sufficient inequalities |w dot nominal - summary| <= 2h. Enumeration of every pair of boundary lines gives four feasible vertices:
- (41/117, 13/36, 15/52)
- (50/137, 43/137, 44/137)
- (7/13, 1/4, 11/52)
- (76/137, 27/137, 34/137)

An interior witness is (0.45,0.30,0.25), yielding nominal summaries 8.141, 9.895, 17.65 nm (first and third require rounding in input and/or output). The historical weights are not identified; row-specific weighting or other aggregation procedures are possible. The author called these probable values, not explicitly arithmetic means.

## Significance and next steps

A numerical precision claim can be audited even in the absence of an independent physical ground truth. Agreement between prism and lens or grating and ring methods does not independently validate a phenomenon when they share subjective brightness detection. Wood's intervention is historical counterevidence; this audit is supplementary, not a replacement for the historical record.

Retrieve p.128 facsimile from Gallica or physical copy and verify grating headings, lens table and detector slit width in French/English witnesses. BnF collective catalogue lists the 1905 English edition at Bibliothèque Stanislas, Nancy, shelfmark 313 347: https://ccfr.bnf.fr/portailccfr/jsp/index_view_direct.jsp?record=bmr%3AUNIMARC%3A11637017 . No laboratory notebooks located or inspected. A later investigation may audit the photographic method and Wood's exposure-time critique using explicit timing controls, without treating hypothetical bias as recovered fact.

Reproduce: python3 research/rec090_blondlot.py (standard library only, exact fractions). The authored script was executed locally and all assertions passed before upload. The relative-error model, rounding intervals, shared convex weights and unit conversion are explicit analyst choices.
