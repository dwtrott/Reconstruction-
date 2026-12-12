# REC-103 — Newton's thin-film thickness table: two-channel recovery

Date: 2026-12-12. Status: completed textual-witness pilot; facsimile verification open.

## Question and provenance

Can Newton's stated cross-medium scaling rules identify a corrupted thickness reading without assuming that every historical fraction is exact? The repository README through REC-102, research directory (315 entries), and open issues and PRs were inspected; no Newton thin-film study was found by index or filename. This is a different experiment from the existing colour-top and nomenclature studies.

Primary-text witnesses (accessed 2026-12-12):
- Isaac Newton, *Opticks* (London, 1704), Book II Part II, printed pp. 35–39, especially p. 37: [Newton Project normalized NATP00036](https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00036), [diplomatic](https://www.newtonproject.ox.ac.uk/view/texts/diplomatic/NATP00036). Same editorial project, not independent witnesses. Numerical cells are transcribed as mixed fractions in the companion script; order labels inferred from sequence and the later edition because the normalized first-edition table headings are irregular.
- Newton, *Opticks* (1718), Book II Part II p. 206: [Newton Project NATP00048](https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00048).
- Newton, *Opticks*, fourth edition (1730), pp. 232–234: [Project Gutenberg ebook 33504](https://dev.gutenberg.org/cache/epub/33504/pg33504-images.html).
- [1704 scan, PDF page 194](https://www.wilbourhall.org/pdfs/newton/opticks1704englishwh.pdf#page=194): search extraction supplies another reading but multiple other cells visibly conflict with the Newton Project text; not treated as visually verified. Screenshot failed. [Smithsonian copy](https://library.si.edu/digital-library/book/optickstreatise00newta), QC353 .N56 1704, barcode 39088000644674; [Commons scan](https://commons.wikimedia.org/wiki/File:1704-ia-newton-optickstreatise00newta.pdf) located but original PDF retrieval failed. No images of the target page were verified.

## Model and results

Newton states that for a given colour, water thickness W is approximately 3A/4 and glass thickness G approximately 20A/31, with A the air thickness. He explicitly notes dispersion and neglects variation across rays. All values are in millionths of an inch (one unit = 25.4 nm). Compute exact signed residuals eW=W-3A/4, eG=G-20A/31 across all 33 rows, retaining the unmodified witness. The third-order blue row uniquely has the largest absolute residual in both channels.

| Quantity | 1704 blue | Largest absolute residual among other 32 rows |
|---|---:|---:|
| Air | 22 2/5 | — |
| Water | 17 11/20 | — |
| Glass | 15 1/10 | — |
| Water residual | 3/4 | 1/12 |
| Glass residual | 201/310 | 4/31 |

Absolute residual medians over all 33 rows: water 0, glass 1/93 (approximately .0107527). The water anomaly is 9 times the next largest absolute residual; glass anomaly 201/40 = 5.025 times the next largest.

Hold W and G fixed, change only A, and use the observed maxima of the other 32 rows as empirical tolerances. These are descriptive thresholds, not uncertainty intervals or a prospective test. Intersect the two inverse intervals:
- water: [(W-1/12)/(3/4), (W+1/12)/(3/4)];
- glass: [(G-4/31)/(20/31), (G+4/31)/(20/31)].
The intersection is exactly [1048/45,1058/45] = [23.288888...,23.511111...]. Among multiples of 1/5, the only feasible value is 117/5 = 23 2/5; other rational values are possible. Replacing 22 2/5 with 23 2/5 gives residuals 0 and 1/310. The change equals 25.4 nm; the associated relative thickness increase is 1/22.4 = 4.4643%. In the fourth-edition Gutenberg witness this candidate is actually attested. The 1704 PDF search extraction also reports 23 2/5, but has not been authenticated against the printed image. The 1718 Newton Project witness repeats 22 2/5. The historical origin of the disagreement is not established.

## Cross-edition audit

The 1718 normalized witness differs in five numerical cells from the 1704 normalized witness, in addition to retaining the blue anomaly. The fourth-edition Gutenberg witness differs in three cells among 31 shared rows and omits third-order purple and fourth-order bluish green. All differences below refer to textual representations, not authenticated printed changes.

| Row / column | 1704 | 1718 | 1730 |
|---|---|---|---|
| I white glass | 3 2/5 | 3 1/5 | 3 2/5 |
| II indigo air | 12 5/6 | 12 1/6 | 12 5/6 |
| II orange glass | 11 1/9 | 9 5/8 | 11 1/9 |
| II scarlet air | 19 2/3 | 19 1/3 | 19 2/3 |
| III green water | 18 9/10 | 8 2/10 | 18 9/10 |
| I blue glass | 1 11/20 | 1 11/20 | 1 11/22 |
| II green water | 11 1/3 | 11 1/3 | 11 2/3 |
| III blue air | 22 2/5 | 22 2/5 | 23 2/5 |
| III purple | present | present | absent |
| IV bluish green | present | present | absent |

Applying the same thresholds gives six flagged rows in 1718 (including blue) and one in 1730 (II green water, residual 31/96). The first-order blue glass difference in 1730 is not flagged; arithmetic detection is not a complete detector of textual change. The 1718 III green water residual is -107/10, an especially conspicuous reading requiring scan verification.

## Independent textual check

Newton uses the table to explain Hooke's stacked mica plates: the glass thicknesses 4 3/5 and 9 sum to 13 3/5. The third-order purple glass entry in the 1704/1718 witnesses is 13 11/20, only 1/20 unit (1.27 nm) lower. The Gutenberg witness keeps the prose example despite lacking the purple row. This is additional evidence that the missing row merits archival examination, not proof of a modern omission.

## Reproduction and limitations

Run `python3 research/rec103_newton.py` (standard library only). The equivalent local script was run with all assertions passing. The method uses exact fractions, explicit witness differences and a single-cell conditional repair. No physical remeasurement, original scan inspection, independent scholarly novelty search beyond targeted searches for the anomalous reading, or independent historical attribution of the discrepancy is established. The empirical control tolerance and fifth-unit grid are analytical choices, not Newton's declared rounding protocol. The latter is motivated by the existing blue fraction and is not needed to detect the anomaly. The two channels derive from a common model, so they are redundancy constraints, not independent experiments. Do not label 22 2/5 a Newton error without examining the original print.

Next: compare visually at least two copies of the 1704 p.37, 1718 p.206 and 1730 p.233; examine the 1704 errata (p. [212]) and the 1721 edition. Resolve whether the anomalous readings and missing rows are edition variants or digital corruption; preserve all witnesses in the meantime.
