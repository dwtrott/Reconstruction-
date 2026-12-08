# REC-023B — Braille's 1829 plainsong: a collision-avoidance reconstruction

2026-12-08. Follow-up to [REC-023](REC-023-braille-shorthand.md), restricted to a single-cell glyph model of plainsong rather than modern braille music or the separate 1829 ordinary-music syntax.

## Primary evidence and provenance

Louis Braille, *Procédé pour écrire les paroles, la musique et le plain-chant au moyen de points*, Paris, 1829. NFB photographs of the copy lent by Jonathan Hill, mirrored by Duxbury. Consult the [French transcription](https://www.duxburysystems.org/downloads/library/history/lb_1829/french.htm), [English translation](https://www.duxburysystems.org/downloads/library/history/lb_1829/english.htm), and [page-by-page edition](https://www.duxburysystems.org/downloads/library/history/lb_1829/braille_1829.htm). These are related channels, not independent impressions. Visually inspected [p. 8](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-8.jpg), [p. 16](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-16.jpg), [p. 18](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-18.jpg), [p. 19](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-19.jpg), [p. 20](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-20.jpg), [p. 21](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-21.jpg), [p. 22](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-22.jpg), and [p. 24](https://www.duxburysystems.org/downloads/library/history/lb_1829/page-24.jpg). Page 23 image retrieval failed; its natural, repeat/star and mode-switch prose is supported by the related textual editions and the series/supplement table on p. 16.

Page 18 identifies twelve note signs: series I (all ten), then series V (last two). Pages 19–21 specify seven duration forms, with exceptions for three note indices in the two forms having a dash above or between note rows. The p. 20 exception refers back to p. 8 and adds note 11. The footnote warns that historical plainsong values do not correspond exactly to the modern ordinary-music terms; the duration names below are labels for the seven forms, not claims about actual performance. We do not recover absolute pitches: note indices 1–12 follow the author's sequence only.

## Explicit reconstruction

Represent a horizontal row by 0 (empty), L (left dot), R (right dot), B (both dots) or H (dash). Read rows top to bottom in the three-row cell. The two-row note payloads are:

| Index | Payload | Payload for whole and dotted whole only |
|---|---|---|
| 1 | L0 | 0L |
| 2 | LL | LL |
| 3 | B0 | 0B |
| 4 | BR | BR |
| 5 | LR | LR |
| 6 | BL | BL |
| 7 | BB | BB |
| 8 | LB | LB |
| 9 | RL | RL |
| 10 | RB | RB |
| 11 | R0 | 0R |
| 12 | RR | RR |

For payload xy, whole = Hxy and dotted whole = xHy using the modified payload above; half = xy0, dotted half = xyH, quarter = xyL, dotted quarter = xyB and eighth = xyR using the original payload. The placement follows the explicit above/between/below descriptions, checked against the series VII–VIII patterns in the photographed p. 16 table.

The selected control cells are Ut/Fa/Sol/La clefs = HR0/LH0/BH0/RH0 (p. 21); sharp/flat/natural = 0R0/0B0/0H0 (pp. 22–23); repeat/star = 00L/00B (pp. 11–12, 16, 23); words/music/plainsong switches = H0H/HHH/HLH (pp. 16, 23–24). Keep the original French clef labels, avoiding unwarranted modern staff-position equivalences. We include these 12 controls as a union of selected glyph labels, not a claim that every control may occur in every syntactic context. Key signatures, multi-cell combinations and ordinary music are excluded.

## Verified result: three exceptions remove four clef collisions

All 84 note-duration cells are distinct even without the substitutions. With the substitutions all 84 are also distinct from the 12 selected controls (96 unique cells). Counterfactually omitting the substitutions, but otherwise following the same composition rule, introduces exactly these four note/control collisions:

| Index | Duration | Without exception | Confused clef | Actual reconstructed cell |
|---|---|---|---|---|
| 1 | dotted whole | LH0 | Fa | 0HL |
| 3 | dotted whole | BH0 | Sol | 0HB |
| 11 | whole | HR0 | Ut | H0R |
| 11 | dotted whole | RH0 | La | 0HR |

Independent ablation of each exception introduces respectively 1, 1 and 2 collisions; the corrected design introduces zero. This demonstrates the functional consequence of the author's three explicit rules, not that this was his stated or sole design motive.

The reason is geometric: the unmodified one-row payloads would leave the third row blank when the dash is inserted. Moving their occupied row to the bottom prevents overlap with all four selected clefs. Note-only injectivity also follows directly from the dash position (three disjoint families), or for no-dash cells from the first two rows and the bottom row. Within each duration family the payload mapping is injective.

## Channel stress tests

Deterministic channels erase H to 0 or replace H by B; dot positions and cell boundaries are assumed intact. These are not measured tactile/digitization error rates. Exact exhaustive results:

| Channel | Distinct note outputs / 84 | Singleton note labels | Colliding note pairs | Distinct combined outputs / 96 | Combined singleton labels | Combined colliding pairs |
|---|---:|---:|---:|---:|---:|---:|
| Intact | 84 | 84 | 0 | 96 | 96 | 0 |
| Dash erased | 60 | 36 | 24 | 64 | 38 | 38 |
| Dash merged into dots | 51 | 27 | 43 | 55 | 26 | 58 |

Under uniform note labels and no context, optimal exact label recovery is distinct outputs divided by 84 (71.43% erasure, 60.71% merge); this is a hypothetical classification bound, not historical reader accuracy. A dots-only three-row cell has at most 64 states including the blank, so no single-cell dots-only redesign can preserve all 84 independent note labels without using context or multiple cells. This pigeonhole argument does not imply that historical or modern braille actually needs 84 independently usable note forms.

Mode-marker vulnerability: dash erasure maps words and music switches and the natural sign to 000; the plainsong switch maps to 0L0. Under dash-to-dot merging, every mode marker collides with three or four note cells. For example HHH becomes BBB, shared by note 7 in four durations. These are glyph-level collisions, not a demonstration of ambiguity in a fully specified grammar. Missing a switch could affect subsequent interpretation if a decoder uses persistent mode; Braille recommends a mode marker at page starts, but no historical page-loss experiment is claimed.

## Related work and scope

The [NFB introduction](https://www.duxburysystems.org/downloads/library/history/lb_1829/nfb_intro.htm) documents the significance of the early plainsong code. The [Library of Congress NLS historical account](https://blogs.loc.gov/nls-music-notes/2020/04/early-braille-music-codes/) describes the revision to largely modern notation by 1835 and elimination of dashes. [Johnson 2009](https://www.mtosmt.org/issues/mto.09.15.3/mto.09.15.3.johnson.html) discusses contextual polysemy in later braille music. The [Perkins Archives pp. 16–17 catalogue record](https://www.flickr.com/photos/perkinsarchive/16102465107) identifies another institutional holding; its image was not separately inspected here. No claim of novelty, historically demonstrated error rate, or actual reading ambiguity; the mathematical analysis is a reconstruction under explicit geometric and label assumptions.

Next: cross-check another impression, compare the 1837 edition or Robyn's 1867 [manual](https://www.loc.gov/item/unk83018006/) for changed duration encodings and examine actual historical score examples before claiming any grammar-level reconstruction.

## Reproduce

Run `node research/rec023b_plainsong.js`. It emits the complete 84-cell codebook, controls, per-exception ablations and channel counts, with assertions. The exact audit function was executed before commit in a JavaScript runtime; standalone Node wrapper not separately run. Photographs are linked rather than redistributed.
