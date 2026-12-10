# REC-062 — Ancient Egyptian weights: denomination aliases and the provenance of a restored mass

Date: 2026-12-10. Status: completed bounded pilot; Petrie table facsimile pending. This is distinct from REC-016 (ceramic chronology). No claim of a newly discovered ancient weight standard.

## Sources and evidence

1. W. M. Flinders Petrie, "On New Examples of Egyptian Weights and Measures", Archaeological Journal 40 (1883), 419–427, DOI [10.1080/00665983.1883.10852097](https://doi.org/10.1080/00665983.1883.10852097), pp. 419–420. [Page 419 extraction](https://zenodo.org/records/2349602/files/article.pdf#page=3), [p. 420 extraction](https://zenodo.org/records/2349602/files/article.pdf#page=4), [second textual rendering](https://www.academia.edu/4132470/ON_NEW_EXAMPLES_OF_EGYPTIAN_WEIGHTS_AND_MEASURES_1_By_W_M_FLINDERS_PETRIE). Both agree on numerical columns modulo obvious decimal OCR loss; they appear to derive from the same digitization and are not independent witnesses. Original page-image requests failed, including the [alternate volume scan](https://upload.wikimedia.org/wikipedia/commons/c/c5/The_Archaeological_journal_%28IA_archaeologicaljo40brit%29.pdf). Fractions are inferred from the two numerical columns because fraction glyphs are garbled. Do not claim facsimile verification.
2. Anna Michailidou, "On the Minoan economy: a tribute to 'Minoan weights and mediums of currency' by Arthur Evans", British School at Athens Studies 12 (2004), 311–321, [repository record](https://helios.eie.gr/helios/handle/10442/8485), [PDF](https://helios.eie.gr/helios/bitstream/10442/8485/1/On%20the%20Minoan%20economy_A.%20Michailidou.pdf), pp. 314–315, Fig. 26.5 and Table 26.1. Both page images visually checked. Table 26.1 explicitly derives from K. Petruso, "Early Weights" (1981), p. 46; [source extraction](https://gizapyramids.org/static/pdf%20library/bmfa_pdfs/bmfa79_1981_44to51.pdf#page=4) partially accessible, not an independent measurement. No original museum object was inspected.
3. [UCL Digital Egypt, Measuring weight in Ancient Egypt](https://www.ucl.ac.uk/museums-static/digitalegypt/weights/weight.html) provides established historical context and cautions about overlapping weight systems. Ialongo et al., [The Earliest Balance Weights in the West](https://www.cambridge.org/core/journals/cambridge-archaeological-journal/article/earliest-balance-weights-in-the-west-towards-an-independent-metrology-for-bronze-age-europe/14B2F876E9CAAD0A42BD98F995BB71D4), discusses the distinction between statistical quantal peaks and normative units. Michailidou also explicitly explores intentional equivalence between systems; the general ambiguity is not novel.

## Reconstructed table and unit alias

The p. 420 sequence of mass (grains), inferred denomination and derived unit (grains), with original collection abbreviations L=London, F=Petrie, B=Bulak, is encoded row by row in [rec062_petrie_weights.js](rec062_petrie_weights.js). All 16 arithmetic identities close exactly at displayed precision. This is a transcription consistency control, not independent evidence for the denomination. The inscribed limestone and lead entries use estimated restored masses. The remaining 13 quarter/eighth-unit rows and one whole-unit row use the printed mass channel (no separate remeasurement). The 13 fractional entries have normalized values:

209.2, 207.2, 202.8, 199.2, 198.4, 198.4, 198.4, 197.6, 197.6, 196.8, 194.0, 194.0, 193.6.

Petrie noted that some weights had been assigned to one-third and one-sixth of the Egyptian ket (145.6 grains), rather than quarters and eighths of the gold unit. He rejected ternary ket divisions on historical grounds and cited a whole-unit object and the royal inscription. Here we deliberately allow the old assignment as a conditional mathematical comparison, not an assertion that the fractions were used historically.

If G is a gold standard, K=3G/4, then G/4=K/3 and G/8=K/6. Consequently the predicted mass vectors of the two models agree exactly for every fractional row, even with noiseless measurements, if both scale values are free. No mass-only loss function can distinguish the two fitted vectors. This is a restricted denomination-label symmetry, not a general nonidentifiability theorem for all possible weight assemblages.

For normalized measurements x_i=m_i/f_i, minimize max_i |x_i/G-1| over G>0. The extremal values a=193.6, b=209.2 dominate. Equating their opposing relative errors gives G=(a+b)/2=201.4 grains and epsilon=(b-a)/(a+b)=39/1007=3.8728898%. No smaller epsilon can cover both extremes, so the bound is attained. The exactly equivalent ket scale is 151.05 grains. The fixed historical ket scale is different.

Fixed nominal comparisons (relative error divided by the predicted mass; 5% is a selected illustrative threshold, not an inferred ancient tolerance):

| Model | Fractional rows within 5% | Maximum relative error |
| --- | ---: | ---: |
| Gold 200 grains | 13/13 | 4.60% |
| Gold 207.6 grains (Petrie's restored royal anchor) | 9/13 | 6.7437% |
| Ket 145.6 grains with thirds/sixths | 11/13 | 7.7610% |

At the latter two fixed scales, 3 rows are closer to the royal gold anchor and 10 closer to ket by relative predicted-mass error. This reverses a naive preference for the gold interpretation if one anchors it too narrowly. The 200-grain hypothesis is Petrie's later-period approximate scale, not a fit declared before seeing the table. Sample selection and chronology confound model comparison; no inference about population prevalence or chronological drift is made.

The whole-unit 199.6-grain object can break the alias only if the ket denomination grammar excludes 4/3; if admitted, the same symmetry extends to it. This explains why a historical constraint, rather than better arithmetic alone, matters.

## Royal anchor and mass-channel provenance

Petrie p. 419 identifies the limestone weight from Gebelein purchased in 1875, marked with Amenhotep I and five gold units. Table identifier appears as 6196 m, registration approximately 75-5-17-102 (OCR, not a verified modern accession). His observed mass is 1022.7 grains, estimated chipped loss ~15 grains, restored rounded mass 1038 grains. At 0.06479891 g/grain:

| Channel | Total g | Per inscribed unit g |
| --- | ---: | ---: |
| 1883 observed | 66.26985 | 13.25397 |
| Add 15 grains without rounding | 67.24183 | 13.44837 |
| 1883 printed restored | 67.26127 | 13.45225 |
| Michailidou 2004 p.314 | 67.2 | 13.44 |

The later value is much closer to the restored channel (~0.04–0.06 g) than the observed channel (~0.93 g). This suggests a provenance question, NOT proof that the later author copied Petrie's restoration, nor that no reweighing occurred. A modern accession record and measurement history are needed. Under an alternative mass-only interpretation, seven 145.6-grain ket units predict 1019.2 grains, only 0.3434% below the observed mass relative to prediction, or 1.8446% below the restored mass. The inscription, not mass proximity, distinguishes five gold units from that numerical countermodel. We do not propose reinterpreting the inscription.

## Separate inscribed comparison: Uronarti

Michailidou p. 315, Table 26.1 (after Petruso 1981), reports a six-object group from a single archaeological deposit. Mass/inscribed count: 61.0/5, 66.3/5 (MFA 24.751), 74.5/6 (MFA 24.750), 86.5/6, 92.0/7, 116.0/9 (MFA 24.752). The remaining three objects are in Khartoum according to the table. Exact normalized extrema are 12.2 and 86.5/6 grams; the minimax single scale is 13.308333 g and minimum max relative deviation is 133/1597 = 8.3281%. The unweighted mean of central mass/count ratios is 13.05418 g, whereas averaging the displayed two-decimal ratios gives 13.055 g, which rounds half-up to the printed 13.06. This is a plausible rounding-channel explanation, not evidence of an error. The larger spread in this inscribed group is a useful caution against equating tight numerical clustering in a retrospectively selected set with reliable attribution. The assemblages are not matched by age, condition, material or selection, so this is not a formal comparison of ancient manufacturing precision.

## Reproduction and next steps

Run `node research/rec062_petrie_weights.js`. The function was executed successfully before upload in a JavaScript runtime, and key computations independently checked with Python Fraction. The source script encodes numerical facts only and no copied images. The 13-row result is conditional on the provisional OCR transcriptions. Novelty of these dataset-specific calculations has not been established.

Next: resolve the royal weight registration and get actual vs estimated mass from the British Museum; verify all fractional glyphs in the original 1883 facsimile and trace the 1926 catalogue; if continuing, examine Petrie's separate scarab chance-coverage calculation on pp. 421–422 using a preregistered denomination grammar and explicitly bounded null mass distribution. Do not infer that an object was used in gold trade solely from a numerical match.
