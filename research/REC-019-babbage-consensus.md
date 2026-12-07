# REC-019 — Babbage's inherited logarithm errors: consensus versus verification

Date: 2026-12-07. Status: bounded source and numerical audit, not a new discovery of the historical errors.

## Question and provenance

Can a majority of apparently different mathematical reference works recover a correct number when the works share textual ancestry? The existing Reconstruction index was checked; no prior Babbage logarithm investigation was present. This pilot deliberately uses the six errors already selected by Charles Babbage in his notice read 9 March 1827, published in *Memoirs of the Astronomical Society of London*, vol. III, pp. 65–67 (bibliographies also date the volume 1829). The comparison table lists 22 rows, including Babbage's own row labeled 1826 (his first published table is dated 1827).

Sources:
- Babbage notice, reproduced in Denis Roegel, *A reconstruction of Charles Babbage's table of logarithms (1827)* (2012), [PDF pp. 11–12](https://locomat.loria.fr/babbage1827/babbage1827doc.pdf#page=11). Visually inspected typeset reproduction, including overbars and suffixes.
- [Trinity College Dublin exhibit, Fig. 20, PDF p. 27](https://treasures.scss.tcd.ie/hardware/TCD-SCSS-T.20121208.123-preMiscellany/TCD-SCSS-T.20121208.123.pdf#page=27), machine-readable extraction of the original table independently matched all 132 suffixes. Actual page image retrieval failed; not an original-facsimile visual audit.
- [Contemporary meeting report, March 9 1827, PDF p. 9](https://academic.oup.com/mnras/article-pdf/1/1/1/25458365/mnras1-0001.pdf#page=9), and Roegel 2012 PDF p. 14 reproduction of that report: proposed seven-place corrections.
- Martin Campbell-Kelly, [Charles Babbage's table of logarithms (1827)](https://wrap.warwick.ac.uk/id/eprint/60802/), 1987 report, published 1988 in Annals of the History of Computing 10:159–169.
- J. W. L. Glaisher, [On Logarithmic Tables, 1873, postscript](https://adsabs.harvard.edu/pdf/1873MNRAS..33..440G#page=19), prior systematic study of error persistence in 31 works other than Vlacq; expressly notes exceptions. This is established historical territory, not a new genealogy.
- Denis Roegel, [Vlacq's tables in Chinese, 2nd ed., 2012, printed p. 8](https://locomat.loria.fr/vlacq-chinese/clogdoc.pdf#page=14): the visually inspected table reproduces the six ten-place errors in Chinese numerals. Its automatic text extraction corrupts several digits; do not use that extraction as evidence of a historical disagreement.

## Method

All 22 x 6 suffixes are embedded as strings in the companion script. The first five decimal digits are omitted in Babbage's table, so we compare only the reported suffix (positions 6–7, 6–8, or 6–10). Compute log10(n) with Python Decimal at 50 and 80 digit precision, rounding directly to 7, 8 or 10 decimal places. No formal interval proof of transcendental rounding is claimed; the two precision settings and agreement with Vega's ten-place row provide checks. For a common seven-place comparison, round the printed longer suffixes half-up using integer arithmetic; no suffix overflow occurs here. This second rounding is a representation choice, not a claim about how every table was made. Also check each entry at native precision. Wingate's entries 39 and 35 agree with direct seven-place rounding despite longer Vlacq errors; do not infer the process from agreement.

## Results

| n | Direct seven-place mantissa | Correct rows (of 22) | Majority suffix | Vlacq error, units 10^-10 |
|---:|---:|---:|---:|---:|
| 24626 | .3913939 | 8 | 40 | +1000 |
| 38962 | .5906412 | 7 | 13 | +1000 |
| 57628 | .7606335 | 4 | 36 | +400 |
| 57629 | .7606411 | 3 | 10 | -400 |
| 63747 | .8044598 | 3 | 97 | -100 |
| 67951 | .8321959 | 3 | 58 | -100 |

Native-precision and normalized seven-place correct counts coincide. Equal row voting fails on all six selected locations (28/132 cells correct, 104 wrong). Only the two Vega rows and Babbage are correct at every location. These are not random locations; neither the 78.79% selected-cell error rate nor 6/6 voting failure estimates the general accuracy of any table or of majority voting.

Four normalized profiles explain all 22 rows:
- 40 13 36 10 97 58: 14
- 39 12 36 10 97 58: 4
- 39 12 35 11 98 59: 3 (correct)
- 39 13 35 10 97 58: 1

Giving each distinct profile one vote instead of each edition yields one correct strict majority, two ties, three incorrect majorities. This is a sensitivity test only: identical profiles do not prove direct copying, and unequal profiles do not prove independence. A lineage-aware majority needs independent evidence of ancestry and error generation.

### A correction that apparently needs correcting

The contemporary report's first proposed correction, .3913940 at 24626, differs from direct .3913939 (log10 = 4.391393875135699...). Both accessible report transcriptions show .3913940. It is precisely the majority's erroneous seven-place value. Babbage's detailed notice instead has correct final digits 39 in his own and Vega 1820 rows. This is a candidate error in the contemporary summary, not a verified original printing error: the original page image could not be retrieved. The second correction is shown as 5906412 in Roegel's reproduction but 6906412 in the OUP text extraction, so the latter discrepancy is explicitly left unresolved pending scan. The first difference is not just an OCR discrepancy between these two transcriptions, although common transcription ancestry remains possible.

### An independent error mechanism

Direct rounding log10(57628) = 4.760633547500218... to seven places gives 4.7606335. Rounding to eight first gives 4.76063355, then to seven gives 4.7606336. Thus even a *correct* eight-place intermediate can produce the same last-place error as the historical corrupt source after a second rounding. Among these six locations, it is the only such failure when using correct eight- or ten-place intermediates. Identical errors are therefore diagnostic only conditional on a plausible error-generation process. The historical eight-place Newton row actually ends 359, not the correctly rounded 355; this control is not an alternative demonstrated historical ancestry.

The opposite +/-400 errors in Vlacq's adjacent entries 57628 and 57629 cancel in their sum. This matches Babbage's reported transposition hypothesis; the physical typesetting event is not independently witnessed. A sum-only verification of the two reported numbers would miss the corruption.

## Assessment and next steps

This pilot recovers and independently recomputes a documented error matrix; its consensus and double-rounding controls are our narrower analysis. No claim of scholarly novelty. The 2012 LOCOMAT project already recalculated Babbage's entire table with two independent implementations and Glaisher studied historical error persistence. Our procedure has not inspected original Vlacq impressions or the Chinese artifact, so cannot establish transmission direction, edition-level variation or the actual press mechanism. The six cases were chosen for known errors and are unsuitable for population inference. A worthwhile next investigation is to compare independent digitized Vlacq 1628 impressions at these two adjacent entries and recover Glaisher's larger table for an explicitly held-out test of numerical fingerprints; otherwise close the pilot rather than extending purely speculative genealogies.

Reproduce: python3 research/rec019_babbage.py (standard library only).
