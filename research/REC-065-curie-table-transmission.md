# REC-065 — Curie mineral tables: unit semantics and digital rank corruption

2026-12-10. Historical-document audit only; not an experimental replication, isotope assay, or new discovery of radioactivity.

## Provenance and methods

- M. Sklodowska Curie, *Rayons émis par les composés de l'uranium et du thorium*, Comptes rendus 126 (1898), 1101–1103. Académie des sciences facsimile: https://www.academie-sciences.fr/pdf/dossiers/Curie/Curie_pdf/CR1898_p1101.pdf . Visually inspected PDF pages 2–4 (printed 1101–1103).
- P. and M. Curie, report to the 1900 International Congress of Physics, reprinted in *Œuvres de Pierre Curie* (1908), p. 380. Visually inspected linked scan at https://fr.wikisource.org/wiki/Page:Curie_-_%C5%92uvres_de_Pierre_Curie,_1908.djvu/410 ; compared the page's text. Reprint, not the original 1900 printing.
- M. Curie, *Recherches sur les substances radioactives*, second edition (1904), pp. 19–20. Visually inspected page images via https://fr.wikisource.org/wiki/Page:Curie_-_Recherches_sur_les_substances_radioactives,_1904.djvu/31 and https://fr.wikisource.org/wiki/Page:Curie_-_Recherches_sur_les_substances_radioactives,_1904.djvu/32 . The last digit of 7,0 on p.19 is small but appears 0; corroborated by 1908 scan and two other text channels. 
- Independent textual channels: 1904 French edition https://www.gutenberg.org/files/43233/43233-h/43233-h.htm ; 1904 English edition https://www.gutenberg.org/files/60564/60564-h/60564-h.htm p.15; annotated English 1898 translation https://web.lemoyne.edu/~giunta/EA/CURIEann.HTML (Giunta). These are not independent experiments.
- Historical context: https://history.aip.org/exhibits/curie/ ; IUPAC 2011 discussion https://publications.iupac.org/publications/ci/2011/3301/jan11.pdf (search extraction only, not used for table numbers). Historical discovery and natural/artificial comparison are established, not our novelty.
- 1903 first-edition scan located at https://sedici.unlp.edu.ar/handle/10915/18338 ; PDF retrieval failed; archive.org/download/recherchessurles00curi/recherchessurles00curi.pdf also failed. No claim to have inspected the 1903 edition or laboratory notebooks.

## Verified transcription defects and unit semantics

1898 p.1101 describes the *order of magnitude* as 10^-11 A, not the units of the integer table coefficients. The first row explicitly gives 24 × 10^-12 A, and p.1102 restarts the ditto convention with 2 × 10^-12 A. Giunta's introductory sentence calls 10^-11 A the units, while retaining the correct table exponent. A parser interpreting the coefficients using that sentence would multiply values by 10. This is a conditional parser error, not a claim that Giunta's displayed numerical table is wrong. On p.1103 the original has an erroneous mm heading over dimensionless fractions; Giunta already identifies this error (note 32).

1908 p.380 Carnotite: image 6,2; linked Wikisource text 0,2. Both 1904 text editions and p.20 image support 6,2. In the 16-row 1908 table, replacing that single cell changes its descending competition rank from 4 to 15, and its value by a factor of 31. The rounding intervals are disjoint. This is a verified digital transcription mismatch, not a historical printing error. 
1904 p.20 Tantalite: one row 0,02 in image; Wikisource gives 0,2 and repeats the row three times in the text. French and English Gutenberg agree with the image (one row 0,02). This is a verified duplicate-row and decimal transcription mismatch. Corrected source is not edited externally.
1904 p.19 Joachimsthal: Wikisource 7,9, while Gutenberg French/English and 1908 image 7,0; p.19 image appears 7,0 but retain as lower-confidence visual reading. No claim of independent measurement.

## Conditional cross-edition crosswalk

Seven unambiguous single-entry label correspondences (label match, not guaranteed specimen identity), coefficients in 10^-12 A:
| Label | 1898 | 1904 |
|---|---:|---:|
| Uranium | 24 | 23 |
| Johanngeorgenstadt | 83 | 83 |
| Cornwallis | 16 | 16 |
| Natural chalcolite | 52 | 52 |
| Autunite | 27 | 27 |
| Orangite | 20 | 20 |
| Samarskite | 11 | 11 |

Six exact matches; uranium closed rounding intervals touch only at 23.5, requiring care with tie convention or changed measurement. These are selectively matched single labels, not a complete cohort, and no inference about repeatability is made. Cleveite qualitative in 1898, later numeric; ranges and groups excluded from this comparison. 

1898 combines Joachimsthal and Pzibran under 67; 1908 separates them as 70 and 65 (same units). No common unchanged scalar can lie in all three nearest-integer closed rounding intervals. If, *hypothetically*, the 1898 value is a weighted average of the later underlying values, with weight w on Joachimsthal and 1-w on Pzibran, the attainable interval is [64.5+5w,65.5+5w]. Overlap with [66.5,67.5] occurs iff 1/5 <= w <= 3/5. Equal weighting is feasible (e.g. 69.6 and 64.6 yield 67.1). If the digital 7,9 reading is instead used, the interval is [64.5+14w,65.5+14w], and the sharp weight range changes to [1/14,3/14]; equal weighting becomes impossible. Endpoint ties depend on rounding convention; interior witnesses avoid ties. The 1898 paper does not specify averaging, nor is there proof these are the same specimens. This is a sensitivity result, not recovery of a lost historical operation.

## Reproducibility and next steps

Run node research/rec065_curie_tables.js (no dependencies). The function was executed before commit in a JS runtime; standalone Node not separately tested. Values are stored as integer multiples of 10^-13 A; rational interval endpoints follow the algebra above. Audit is limited to historical publication identity and statistical effects of transcription, not physical interpretation. Novelty of this particular audit is unestablished. Next: recover 1900 original printing, 1903 first edition and measurement notebook references; verify ambiguous p.19 glyph with higher resolution. Do not add further physical modeling without source evidence.
