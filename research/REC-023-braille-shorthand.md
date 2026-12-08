# REC-023 — Louis Braille's 1829 phonetic shorthand: code reconstruction and digital fidelity

2026-12-08. Bounded pilot in accessibility history and information theory. Not a claim of previously unknown shorthand or measured tactile performance.

## Evidence and provenance

Louis Braille, *Procédé pour écrire les paroles, la musique et le plain-chant au moyen de points*, Paris, 1829. NFB Jacobus tenBroek Library photographed a copy lent by rare-book dealer Jonathan Hill in 2009; Duxbury hosts a mirror. [Editorial introduction](https://www.duxburysystems.org/downloads/library/history/lb_1829/nfb_intro.htm), [page-by-page transcription](https://www.duxburysystems.org/downloads/library/history/lb_1829/braille_1829.htm), [continuous French](https://www.duxburysystems.org/downloads/library/history/lb_1829/french.htm), [continuous English](https://www.duxburysystems.org/downloads/library/history/lb_1829/english.htm). These are related channels, not independent copies. 

Visually inspected [p. 5](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-5.jpg), [p. 9](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-9.jpg), [p. 10](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-10.jpg), [p. 29](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-29.jpg), [p. 30](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-30.jpg), [p. 32](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-32.jpg). The first and fifth series are described in pp. 3–10, restated symbolically in pp. 29–30, and assigned phonetic classes in pp. 31–32. In the author's notation a,b are upper/lower left dots and c,d upper/lower right; f,g are upper/lower horizontal strokes. Reconstructed series I: a, ab, ac, acd, ad, abc, abcd, abd, bc, bcd. Series V: f, fg, fb, fbd, fd, ag, acg, cg, c, cd. These are feature names, not modern braille letter labels.

Two discrepancies in the mirrored page-by-page HTML:
- p. 29's last two symbolic entries are transcribed ac and acd, duplicating entries 3 and 4. The photograph reads bc and bcd, consistent with p. 5 and the continuous French and English text. This is a digital transcription discrepancy, not an original printing error. It reduces the reconstructed twenty-sign alphabet to eighteen unique signs if accepted uncritically.
- p. 32's editorial description lists n alone. The photographed ninth consonant entry appears to have gn beneath n. Retain n/gn as a facsimile-supported reading pending another impression or independent reviewer. This is a class-label discrepancy, not an additional glyph.

## Exact combinatorial result

Let T be the upper row and B the lower row. Using dot and dash as distinct states, all twenty shorthand signs form exactly the Cartesian product {a, ac, c, f} × {empty, b, d, bd, g}. The upper row is always occupied; each of its four states is paired once with each of the five lower-row states. The 20 signs thus exhaust this restricted rectangular design. No redundancy remains for detecting arbitrary single-row substitutions: 70 of 190 unordered pairs differ in exactly one row, 120 differ in both. Erasing the upper row leaves five equally sized groups of four; erasing the lower leaves four groups of five. This is a structural result, not a claim of design intent or global optimality.

## Deterministic damage audit

Treat the position of each cell as known, even if its marks disappear. Assume exact recognition of surviving features. Model two possible digitization failures: erase all horizontal strokes, or rasterize each horizontal stroke as two dots in its row. These are artificial stress tests, not empirically calibrated tactile error channels.

| Channel | Distinct outputs (including blank) | Uniquely decoded classes | Colliding unordered pairs |
|---|---:|---:|---:|
| Intact | 20 | 20 | 0 |
| Stroke erased | 16 | 12 | 4 |
| Stroke merged into dot pair | 12 | 6 | 11 |
| Upper row erased | 5 | 0 | 30 |
| Lower row erased | 4 | 0 | 40 |

For uniform classes, the optimal one-observation classification accuracy under these deterministic channels is distinct outputs / 20 (one correct class per output), not singleton count / 20. This presumes known boundaries and no language context. In the merge channel four classes share abcd: in/un, d/t, j/ch, l. Under stroke erasure the b/p and d/t signs both become empty. The labels themselves deliberately merge sounds; no claim of unique recovery of French words follows from glyph injectivity.

Braille also explicitly anticipated difficulty with strokes and provided a fourth supplementary prefix (modern dots 3456, historical feature positions including a third row) that raises the series by four. The NFB introduction identifies its use for representing digits with the first series. In the fifth-series digit code alone, both stroke-loss models leave eight outputs; the ten distinct first-series payloads remain distinct in the prefixed version under those same stroke-only faults. For an isolated digit the prefix adds a cell; the test assumes intact prefix and known boundaries and does not assert that the shorthand used this alternate encoding historically.

## Related work and limitations

The NFB introduction documents the first and fifth series, the historical difficulty of dashes, and the prefix alternative. [Fondation Napoléon account of Barbier](https://www.napoleon.org/en/history-of-the-two-empires/articles/charles-barbier-a-language-innovator-in-the-first-empire/) discusses the transition to dots-only in 1837. A [modern dissertation](https://escholarship.org/content/qt2dn0x73f/qt2dn0x73f_noSplash_9f6375dcb5fae2899076a6a94c84071e.pdf#page=25) already discusses the phonetic shorthand (search excerpt only; not a full reading). No novelty claim for the historical code or this combinatorial characterization.

The [Valentin Haüy museum](https://avh.asso.fr/nos-solutions/culture-loisirs-sport-vacances/notre-musee-et-notre-bibliotheque) now provides scans of the 1829 edition, its supplement and 1837 edition, with a combined transcription. Attempted screenshot retrieval of its second 1829 PDF failed; independent copy verification remains open. Next: compare its pp. 29–32 to the NFB photographs; reconstruct the 1834 supplement/1837 music and numeric state transitions with an explicit codebook, testing whether the older prefix scheme survives unchanged. No user tests, corpus frequencies, or historical adoption evidence were collected. Do not generalize to modern braille usability.

## Reproduction

Run `node research/rec023_braille.js`. The exact audit function was executed in a JavaScript runtime before submission; the standalone Node wrapper was not separately executed. Source photographs are linked rather than redistributed.
