# REC-025B — Reconstructing Galton's changing imagery questionnaire

2026-12-08. Source and schema audit; follow-up to REC-025. No clinical or prevalence claims.

## Primary witnesses and provenance

1. Galton, "Combined Portraits, and the Combination of Sense Impressions Generally", read 18 November 1879, printed proceedings pp. 27–29 ([scan](https://pdf.galton.org/essays/1870-1879/galton-1879-bgham-sense-impressions.pdf)). Visually inspected PDF indices 1–3. Twenty numbered questions, including separate object definition and completeness items.
2. Darwin to Galton, 14 November 1879, [DCP-LETT-12317](https://darwinproject.ac.uk/view/letters/DCP-LETT-12317), UCL GALTON/1/1/9/5/7/28, enclosure. The editorial transcript preserves the early schedule and all twenty replies. The letter's dating and source are documented by the editors. A separately catalogued copy used by Francis Darwin, CUL-DAR144.482, is transcribed [here](https://darwin-online.org.uk/converted/manuscripts/Darwin_C_R_DarwinArchive_CUL-DAR144.482.html) (editorial revision 2026). The two witnesses agree on the qualitative points below; a copy is not independent respondent evidence. No manuscript image inspected.
3. Galton, “Statistics of Mental Imagery,” Mind 5 (July 1880), pp. 301–302 ([scan](https://pdf.galton.org/essays/1880-1889/galton-1880-mind-statistics-mental-imagery.pdf)). Explicitly calls the quoted instrument his second, revised schedule. Visually inspected p. 302 (PDF index 1), which confirms the first three items.
4. Galton, Inquiries into Human Faculty and its Development, appendix E, pp. 255–256 of the 1907 edition, [2018 corrected electronic proof](https://galton.org/books/human-faculty/SecondEdition/text/web/human-faculty4.htm). The 14-item schedule includes six lettered subparts to item 12; the first three questions agree substantively with the 1880 excerpt. The 1883 first-edition facsimile link returned an access error; do not assume every later item was already present in July 1880. The crosswalk compares the actual 1879 instrument with the later appendix, not two completely recovered 1879/1880 instruments.

## Version crosswalk

These are author-coded topic correspondences, not established psychometric equivalences. Near means largely similar prompt, changed means meaningful scope or stimulus differences, conditional means the later question is restricted to people with special aptitudes, and absent means no explicit counterpart to that particular topic (general questions could still elicit it).

| 1879 item | Topic | Later appendix item | Classification |
|---|---|---|---|
| 1 | Brightness | 1 | Near |
| 2 | Object sharpness | 2 | Changed; coverage now foregrounded |
| 3 | Completeness | 2 | Changed; combined topic |
| 4 | Scene colour | 3 | Near |
| 5 | Field extent | 4 | Changed; tests beyond ordinary visual field |
| 6 | Printed pages | — | No explicit counterpart |
| 7 | Furniture | — | No explicit counterpart |
| 8 | Familiar people | 7 | Changed; broadened target group |
| 9 | Scenery | 8 | Near |
| 10 | Geography | — | No explicit counterpart |
| 11 | Military movements | — | No explicit counterpart |
| 12 | Mechanism | 11 | Conditional |
| 13 | Geometry | 11 | Conditional |
| 14 | Numerals | 10,11 | Changed; dates/associations and arithmetic |
| 15 | Card playing | — | No explicit counterpart |
| 16 | Chess | 11 | Conditional |
| 17 | Voice tones | — | No explicit counterpart; later sound examples are non-vocal |
| 18 | Music | 13 | Changed; includes imagination |
| 19 | Smell | 12C | Changed; different examples, ordinal response scale |
| 20 | Taste | 12D | Changed; different examples, ordinal response scale |

Totals: 3 near, 8 changed, 3 conditional, 6 without explicit counterparts. Later items 5, 6, 9 and 14 introduce explicit questions about image location, retention/control, reality comparison and change with age; some earlier prompts touch related features (e.g. retaining print or manipulating faces), so these are not necessarily entirely new constructs. Later 12E/F extend the stimulus list to touch and bodily sensations. There are 14 overlapping item numbers, but only number 1 maps to a near-equivalent topic at that number; number 2 is related but altered, and the other 12 do not map at that number under this coding. A database join solely by question number would therefore be misleading. The documented July 1880 first-three-item revision alone proves the particularly dangerous shift of colour from 4 to 3 and loss of a separate completeness prompt in that opening block.

## Actual historical witness: Darwin

The original enclosure transcript and the copy both indicate that Darwin described moderate brightness (noting the dark breakfast setting), sharply rendered selected objects, limited completeness and field width, and natural colour for the selected objects. This is a within-person distinction, unlike the separate ranked examples in REC-025. In the same early return he described vivid familiar faces and scenery but weak recollection of voices and music. His numerical response distinguishes spontaneously pictured digits from the ability to retain a sequence. Three answers explicitly describe lack of trial/experience or attention (furniture, mechanism, chess); card play was a prospective negative judgment after a long period without play. Preserve these separately from tested incapacity. Do not infer clinical labels, numerical scores or a revised-form response from this letter. In particular the colour response concerns a selected subset and cannot establish complete scene colour. No claim that Darwin appears among the published 100 or at a particular rank.

## Mathematical illustration (not empirical)

Let D denote a hypothetical binary local-detail feature and C a binary simultaneous-coverage feature. In the simplified projection model where the revised response records only C, the four possible (D,C) profiles project onto two outcomes, each with two preimages. For a hypothetical cohort with c coverage-positive observations, the number of respondents high in both dimensions can be any integer from 0 to c: simply choose that many coverage-positive subjects to also be detail-positive. These bounds are sharp without a restriction on D. The executable audit checks all 45 pairs (n,c) with 0 <= c <= n <= 8 by enumeration. This is a loss-of-identifiability countermodel, not a claim that the open-ended revised prompt cannot preserve details voluntarily supplied by respondents, nor that binary coding reflects historical scoring. If local detail is independently available it should be retained. The earlier definition question itself may reflect coverage too; the two constructs are not proven independent in human cognition.

## Archival next steps and limitations

The [1882 summaries](https://wellcomecollection.org/works/s22kmm36), UCL GALTON/2/7/2/1/3, are catalogued as 71 folios with digitized duplicate, but the retrieved item page exposed no readable manuscript images. The colour denominator and respondent linkage from REC-025 remain unresolved. First-edition appendix images unavailable in this run; 1907 appendix inspected as text only. The two Darwin transcriptions are witnesses to one return, not two observations. All crosswalk classifications are single-reviewer and require independent coding. The mathematical example is deliberately synthetic; no historical scores or associations estimated. Galton's hereditarian/eugenic framework is not adopted. Earlier scholarship on the imagery survey and its sampling limitations is discussed in the [2023 historical review](https://pmc.ncbi.nlm.nih.gov/articles/PMC10594508/); novelty of the schema analysis not established.

For future extraction: retain archival identifier, edition, form fingerprint (especially item 3: completeness or colour), original item number, prompt version, response scope, explicit nonapplicability, and evidence source. Keep coded values distinct from verbatim responses; do not deduplicate by name alone or combine cohorts by number. Seek a revised return and the 1882 summary before pooling data. A useful validation target is two independently coded returns per instrument version.

## Reproduction

Run `node research/rec025b_galton_versions.js`. Dependency-free audit function executed successfully in JavaScript during this run; standalone Node wrapper not separately run. The crosswalk is manual and its semantic judgments are not proven by the code.
