# REC-058 — When a page number is not an identifier: Shakespeare's 1623 Histories

Date: 2026-12-10. Status: bounded catalogue-derived reconstruction; selected transcription anchors verified; comprehensive image audit pending.

## Research question and source ledger

Can a digital archive reconstruct the physical sequence of the Histories without treating printed pagination as a primary key? This is a new subject relative to the project index (REC-017/017B addresses Blake's plate orders, not this volume). No open issues or pull requests were returned on inspection.

- **Primary object:** Shakespeare, *Mr. William Shakespeares Comedies, Histories, & Tragedies*, London, 1623, STC 22273. Bodleian copy Arch. G c.7: https://firstfolio.bodleian.ox.ac.uk/ . Folger copy 68: https://www.loc.gov/item/2021666879/ . Copy-level variation matters.
- **Primary-derived anchors:** Bodleian's digital text, Henry V, PDF page 1, explicitly marks original p. 69 (the modern PDF was visually checked, not an image of the original): https://firstfolio.bodleian.ox.ac.uk/download/text-pdfs/F-h5.pdf . Rosemary Gaby's Internet Shakespeare Editions old-spelling transcription of 1 Henry IV marks another p. 69 at through-line 2616: https://internetshakespeare.uvic.ca/doc/1H4_F1/complete/index.html . These two witnesses establish a concrete page-label collision without relying on our reconstruction. A photograph of a Henry V page numbered 78 appears in the Cambridge Element *Editing Archipelagic Shakespeare*, https://www.cambridge.org/core/elements/editing-archipelagic-shakespeare/3F16E6EFE40C16C8D130904EE4932DEA ; it was inspected in search imagery but not used to infer the remaining sequence.
- **Physical structure:** Folger, *The First Folio's Collation Statement*, pp. 1–2, both visually verified: https://folger-main-site-assets.s3.amazonaws.com/uploads/2022/11/Collation_statement.pdf . Histories: a–g in sixes, distinct history gg in eights, h–v in sixes, x in fours. The Greek chi in the catalogue disambiguates the Histories gg from the Tragedies gg; it is not printed. We use history-gg as a computational namespace.
- **Independent catalogue range:** Bibliothèque d'agglomération de Saint-Omer, item 18140, https://bibliotheque-numerique.bibliotheque-agglo-stomer.fr/viewer/18140/ . Histories sequence summarized as 1–46, 49–100, two unnumbered sides, 69–232. This is a catalogue normalization, not a literal header-by-header transcription. The description includes missing pages elsewhere.
- **Reader-index crosswalk:** A. J. Drake, *Page Numbers for Folger Library's 1623 First Folio*, pp. 1–2 visually checked, https://www.ajdrake.com/shakespeare/wp-content/uploads/2024/05/1623-Folio-Page-Numbers-Drake.pdf . The ten inclusive electronic ranges 325–346, 347–369, 370–395, 396–424, 425–451, 452–475, 476–502, 503–528, 529–560, 561–588 give counts 22,23,26,29,27,24,27,26,32,28. Drake's parenthetical printed endpoints are not literal for every page: e.g. 2 Henry IV ending 102 includes the two sides catalogued as unnumbered. Reader indices are those in Drake's guide, not LOC scan identifiers.
- **Local header errors:** Robert Metcalf Smith with Howard Seavoy Leach, *The Shakespeare Folios and the Forgeries of Shakespeare's Handwriting in the Lucy Packer Linderman Memorial Library* (1927), printed p. 28, https://preserve.lehigh.edu/_flysystem/fedora/2023-12/37380.pdf#page=28 . Accessible extracted text lists Histories substitutions 37→39; 89,90→91,92; 165,166→167,168; 216→218, as well as the major range discontinuities. PDF screenshot failed: this error list is a provisional catalogue-derived layer. Sidney Lee's 1902 facsimile introduction, https://djvu.online/file/7Qw6xHP5O1x22 , independently describes the interrupted gathering and the early error sequence, though the OCR is poor. We do not claim a new discovery of the Folio's known irregularities, nor a universal pattern across copies.
- **Attribution/interpretation:** Folger's collation explanation identifies the inserted gg gathering as completing 2 Henry IV. The RSC and other editors discuss production history. Exact causal accounts of why a particular page number was chosen are not established by this audit.

## Method

Build an ordered sequence of 132 leaves (264 sides) from 7 regular gatherings of 6 leaves, one of 8, 13 of 6, and a final 4. Early modern signature alphabet omits j and u here. Label each side with its gathering, leaf number and recto/verso, including inferred leaf positions where no signature is printed. Overlay the Saint-Omer catalogue ranges; compare total extent against the independent reader index. Then apply the Lehigh catalogue's six local substitutions to construct a second, conditional literal-header layer. Do not apply the local substitutions to both occurrences of a nominal number: 89 and 90 are changed only before Henry V begins. Pair play labels with the page map using Drake's electronic ranges. This is a composite reconstruction, not a claim that all three collections' copies have identical state.

The program rec058_folio_pages.js has no third-party dependencies. Run node research/rec058_folio_pages.js for summaries or append --csv to generate 264 rows. Assertions verify counts, insertion boundary, unique signature coordinates, missing labels and concrete collision witnesses.

## Results

| Key type | Numbered sides | Distinct nonnull keys | Number of sides sharing key |
|---|---:|---:|---:|
| Normalized numeric range | 262 | 230 | 64 |
| Catalogue-derived literal number | 262 | 226 | 70 |
| Play + catalogue-derived number | 262 | 256 | 12 |
| Inferred physical signature | 264 | 264 | 0 |

In the literal model, there are 192 singleton numeric labels, 32 double labels and two triple labels (91, 92). Labels absent from 1–232: 37,47,48,165,166,216. Two unnumbered sides are history-gg8r and history-gg8v. A pipeline discarding null keys and retaining just one record per printed number necessarily retains 226/264 sides (85.61%) and loses 38. Of these, 36 are additional numbered records lost to collisions and two are unnumbered sides. Using play + printed number still loses eight under the same policy (six numbered and two unnumbered). These are deterministic conditional consequences, not observed failures of a real archive.

| Printed label | Physical positions (Histories starts at 1) | Inferred signatures |
|---|---|---|
| 69 | 67,101 | f4r; h1r |
| 91 | 87,89,123 | history-gg2r; history-gg3r; i6r |
| 92 | 88,90,124 | history-gg2v; history-gg3v; i6v |

The two p.69 anchors are supported by the textual witnesses above; the triple-label positions are model predictions awaiting facsimile checks. The repeated normalized range 69–100 produces a constant positional separation of 34 sides (first occurrence p−2, second occurrence p+32). The extra misprints can create within-play ambiguity and invalidate the idea that adding the play title always repairs the key.

## Scope and next work

The historical irregularities are established bibliography; the contribution here is the reproducible collision audit and modelled crosswalk. Scholarly novelty of the quantitative audit is unestablished. No missing textual passage is inferred. Full page-level validation of a single copy, including local stop-press variants and signatures, remains necessary. First inspect gg2r–gg3v and the second occurrence of 91–92 at i6r/i6v in the same digitized copy, then check the six local substitutions and unnumbered leaf. Keep normalized page, literal header, inferred signature, institutional image ID, copy ID and evidence status as separate fields. The catalogue-derived CSV must not replace primary catalogue metadata.

Validation: JavaScript assertions executed in an isolated JS runtime with a strict assertion shim before the script was committed; standalone Node execution not performed in this run.
