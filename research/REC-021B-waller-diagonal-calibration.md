# REC-021B — Chladni–Waller diagonal frequency calibration

Date: 2026-12-07. Status: primary-publication text-based pilot, image verification pending. Follow-up to REC-021, not a new vibration law.

## Source reconciliation

The main README and REC-021 were read, and open issue and PR searches returned no matches. REC-021 identified a difference between Chladni's 1833-transmitted vibration anchors and Mary D. Waller's 1939 higher-mode coefficient. Waller's full paper text is now accessible in an institutional digitization: Mary D. Waller, "Vibrations of free square plates: part I. Normal vibrating modes", Proc. Phys. Soc. 51 (1939), 831–844, [DOI](https://doi.org/10.1088/0959-5309/51/5/312), [Royal Holloway repository scan, PDF page 141, printed p.842, Table 4](https://repository.royalholloway.ac.uk/file/32e4cd12-e831-44ba-ac98-0d563d891c83/1/10097934.pdf#page=141), discussion p.843. The machine-readable table and its footnotes were recovered; attempted screenshot/open of the full PDF failed. OCR decimal hyphens have been interpreted as decimal points; the six selected high-mode columns are relatively clear but remain provisionally transcribed. No claim of visual inspection.

Waller explicitly says her Chladni numbers are the 1817 book values divided by six, and explicitly notes that the historical high-mode frequencies are below her measurements and theory. Her historical specimen is described as glass, her comparison experimental series is for brass. Thus neither a normalization oversight nor a newly discovered physical discrepancy is implied here. Original 1817 book: ETH-Bibliothek Zürich, Rar 5287, [DOI](https://doi.org/10.3931/e-rara-3811), table V; independent page image not retrieved. A second copy is at Bayerische Staatsbibliothek, 4 Phys.sp. 51 a, [digitized file catalogue](https://commons.wikimedia.org/wiki/File:Neue_Beytr%C3%A4ge_zur_Akustik-_nebst_zehn_steingedruckten_Tafeln_(IA_10058287bsb).pdf). Wheatstone's 1833 table p.595 was visually checked in REC-021 (not rechecked in this run).

## Matched diagonal data

| mode (m,m) | Wheatstone printed hull | Waller's Chladni row | Waller observed |
|---|---|---|---|
| 4 | 110–112 | 18.5 | 21.5 |
| 5 | 180 | 30 | 35 |
| 6 | 256–264 | 42.7 | 51 |
| 7 | 360–364 | 60 | 70.3 |
| 8 | 480 | 80 | 94.4 |
| 9 | 612 | 102 | 120 |

The six modes are the entire shared diagonal block with m>3; mode 10 is absent from Chladni's row. Dividing the Wheatstone hulls by six gives compatibility with every Waller-transmitted historical value (allowing half a last printed digit for rounding). This is a cross-witness consistency check, not six independent historical measurements; neither source establishes unique variant identity.

## Conditional quantitative result

Use Waller's printed historical values c_i and her observed values w_i. With error |k c_i - w_i|/w_i and r_i=w_i/c_i, the minimax scale is k=2AB/(A+B) and error e=(A-B)/(A+B), where A=max r_i and B=min r_i. This follows from the intersection condition (1-e)A <= (1+e)B. Equal-normalization k=1 gives max error 16.2745%; best high-mode scaling k=43860/37231=1.17805055 gives e=509/37231=1.36714%. Leave each of six modes out in turn, fit scale to five, and predict the sixth: max relative error 1.95635%; individual errors approximately 1.566%, 0.976%, 1.956%, 0.545%, 0.165%, 0.134%. This is retrospective internal cross-validation within a selected high-mode diagonal, not independent external validation.

Even the relaxed model with arbitrary selection from each Wheatstone anchor hull and Waller's observed value rounded within half a last printed digit cannot obtain an exact common multiplier. In (7,7) the allowed scale is at most 469/400=1.1725; in (8,8) it is at least 1887/1600=1.179375. The interval intersection is empty; minimum relative error against some allowed observed value is at least (A-B)/(A+B)=11/3763=0.29232% (computed by exact fractions; A and B above). This is a deterministic conditional statement, not a physical uncertainty bound. The printed precision assumption may not reflect actual experimental accuracy. The integer anchors are variant hulls, not confidence intervals. In particular, a global high-mode rescaling is not a physical calibration of the entire spectrum: both original series have fundamental normalized to unity.

As additional control, fitting k*(2m^2) to each central series independently yields minimax relative errors 4.26449% (Chladni) and 4.87505% (Waller). The fixed 3/4 coefficient has worst error 11.6279% on Waller's six modes. It was offered as a rough higher-mode law, not a uniform precision guarantee. The two empirical shapes agree more closely under one scale than either agrees with a pure quadratic law, but only on the six selected modes. Different material properties, mode selection and measurement procedures remain possible contributors. No causal attribution or novelty claim.

## Reproduction and next steps

Run `python research/rec021b_waller.py` (standard library only). Standalone local execution passed; Git blob hash 3ecf47a93f3095cbf824af423c513f87ac394943 matches the uploaded script. Exact rational arithmetic checks the minimax witness and compatibility. Next: verify Table 4 and the 1817 table visually before broadening to off-diagonal modes or physical interpretation. Waller already documents the main frequency discrepancy; the narrower calibration and held-out shape comparison is our contribution, with scholarly novelty unestablished. Bibliographic correction to REC-021: the first author of the 2015 experimental paper is P. H. Tuan (Tuan et al., DOI 10.1121/1.4916704), not Y. F. Chen (last author).
