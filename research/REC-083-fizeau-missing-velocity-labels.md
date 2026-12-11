# REC-083 — Fizeau's missing velocity labels (1851–59)

Date: 2026-12-11. Status: bounded pilot; original experiment notes located at finding-aid level, not examined.

## Question and provenance

Fizeau's famous moving-water experiment is established history, not a new discovery. This pilot asks what his published normalized values retain about velocity dependence. No Fizeau entry was found in the main README; open issues and PRs were empty at inspection. Sources:

- H. Fizeau, Comptes rendus 33 (1851), 349–355, especially p. 353. [Académie facsimile](https://www.academie-sciences.fr/pdf/dossiers/Fizeau/Fizeau_pdf/CR1851_p349.pdf#page=6), visually verified.
- H. Fizeau, Annales de chimie et de physique, series 3, 57 (1859), 385–404, p. 392. [Gallica/BnF scan mirrored here](https://ivanik3.narod.ru/ObschPhiz/ObschPhizJornal/Fizeau/FizeauAnnChim1859-57Fr.pdf#page=8), visually checked. p. 396 also viewed. Other requested page images failed.
- [Contemporary English translation, April 1860](https://www.gutenberg.org/cache/epub/70863/pg70863-images.html), table and discussion; [NASA translation, April 1971](https://upload.wikimedia.org/wikipedia/commons/2/29/FizeauFresnel1859.pdf#page=15), pp. 8, 14–15 (text, image unavailable). Both translate the same memoir, not independent experiments.
- Michelson & Morley, American Journal of Science 31 (1886), 377ff., [transcription](https://en.wikisource.org/wiki/Influence_of_Motion_of_the_Medium_on_the_Velocity_of_Light), velocity profile section. Zeeman (1916), https://doi.org/10.1038/097540b0; Lerche (1977), https://doi.org/10.1119/1.10759 (abstract only), establish prior discussion of dispersion and flow/systematic limitations. No priority claim.

## Observations

1851 p.353: 19 observations described as sufficiently concordant; simple displacement .23 fringe, reversal .46, water speed 7.069 m/s. Historical predictions for reversal 0, .40, .92. 1859 p.392: 19 individual normalized readings; the high speed is 7.059 m/s, other speeds 5.515 and 3.7. The high speed is described as most frequent. The table header visually reads 7.059, unlike searchable extraction 7.050. Preserve the 1851/1859 .010 m/s difference (0.14%); cause unknown. Same number and rounded mean do not establish record-level identity.

Data and printed deviations are embedded in rec083_fizeau.js in printed order. All 19 readings and deviations match the facsimile. Sum 4.373, mean 4373/19000 = .2301578947, rounds to .23016. Every printed deviation is relative to .230 at thousandth precision; their sum is .003, consistent with displayed rounding, not an error. No raw velocity labels or sequence timing supplied. Selection and dependence unknown.

## Exact conditional label-recovery bounds

Treat the 19 positions as distinct even when values match. Assume all three speeds occur among these 19 and high speed has a strict majority (10–17); interpret the prose as a constraint on this particular table, not known labels. Do not impose further meaning on the relative numbers at medium/low speed. Under only these constraints the number of label assignments is sum over h=10..17 of C(19,h)*(2^(19-h)-2) = 74,750,940. This is a combinatorial count, not a probability or an enumeration of true histories.

For any high group of size >=10, its mean lies between means of the ten smallest and ten largest normalized values, .2059 and .2539. Both attained by assigning those ten positions high and splitting the remaining nine between medium/low. The high-minus-low mean is sharply bounded by [-.1011,+.0869] fringe: minimum attained by high=ten smallest and low=one .307, maximum by high=ten largest and low=one .167; all remaining eight medium. Those extreme medium/low counts are intentionally relaxed. Even with a fixed illustrative split high/medium/low=10/5/4, extremes have opposite signs: -.07335 and +.07215 (assign opposite four extremes to low, remaining five medium). These are countermodels, not measurements. A raw shift can be back-calculated as normalized value times assigned speed/7.059 under the linear normalization assumption. That assumption cannot independently validate linearity; the lost labels are required to inspect speed-dependent residuals.

## Sensitivity and calibration

For arbitrary deletion of up to 11 of the published 19 values, every nonempty retained mean remains > .200, since the eight smallest average .201125. Twelve deletions can yield .1978571429 (seven smallest). This is a sharp descriptive threshold at the rounded historical Fresnel prediction, not the more precise prediction, and says nothing about unpublished observations. All published points (.167–.307) lie between the midpoints .10 and .33 of the rounded historical simple-displacement predictions 0,.20,.46. Thus every nonempty subset mean is nearer .20 than either alternative with these fixed nominal predictions; no statistical significance or ontology follows.

From the NASA translation, pp. 11,14–15, use quoted calculated path difference .00010634 mm and wavelength .000526 mm (precise quotient .2021673 fringe; printed prediction rounded to .20). With a multiplicative flow gain g and fixed theory, observed mean requires g=1.1384526, or 1.1507895 using rounded .20. Fizeau himself proposed 1.1, 1.15, 1.2 based on open-channel analogy; this audit is not the discovery of the correction. Michelson & Morley in 1886 identified central-flow calibration as a weakness and measured maximum/mean ratio 1.165 in their own wider tubes. Applying that ratio to the precise earlier prediction solely as a counterfactual gives .2355249; different geometries, flow and optical weighting prevent treating it as an independent calibration of Fizeau's apparatus. Only a product of optical coefficient and effective flow gain is identified by the first-order model. These data cannot distinguish ether ontology from the later relativistic explanation.

## Original notes: actionable archival lead

Académie des sciences, [Fizeau fonds inventory, p.10](https://www.academie-sciences.fr/pdf/dossiers/fonds_pdf/Fonds_Fizeau.pdf#page=10): 64 J 11, item 9.02, 1851 moving air/water fringe-displacement experiments; item 9.25, 1851 notes on Fresnel hypothesis. Finding aid explicitly identifies these subjects. Contents not inspected; survival of raw label linkage not asserted. Next: consult 9.02, look for original micrometer readings, velocity labels, rejected trials, order and calculation sheets; compare 1851 and 1859 speed figures. Pause numerical extension until evidence improves.

## Reproduction

Run node research/rec083_fizeau.js. Integer arithmetic assertions executed in a JavaScript runtime before commit; central arithmetic independently checked in Python. Standalone Node not run in this session. Source page-image failures retained above. Original measurements are public-domain numerical data; no bulk scan reproduction. Novelty unestablished.
