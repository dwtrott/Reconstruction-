# REC-097 — Champollion's 1822 cartouche transfer and cross-script constraints

**Status:** completed small retrospective pilot; not a new decipherment. Date: 2026-12-11.

## Question and scope

How much of Champollion's third royal name can be read using only his first two named examples, and what additional evidence closes the remaining gaps? This tests a historical procedure for recovering lost knowledge itself, rather than looking for a numerical error. No earlier investigation on Champollion/Young's decipherment was identified in the current 303-entry research directory or README; no open issues or PRs were returned. Earlier REC-016 and REC-062 concern Egyptian archaeology rather than this decipherment.

## Provenance

1. J.-F. Champollion, *Lettre à M. Dacier relative à l'alphabet des hiéroglyphes phonétiques*, Paris, Firmin Didot, 1822, printed pp. 7–14, particularly 8–10 and plate I figures 22, 24, 25, 28. [Validated Wikisource transcription](https://fr.wikisource.org/wiki/Lettre_%C3%A0_M._Dacier_relative_%C3%A0_l%E2%80%99alphabet_des_hi%C3%A9roglyphes_phon%C3%A9tiques); [BnF catalogue FRBNF30219327](https://catalogue.bnf.fr/ark:/12148/cb30219327z). Visually checked printed pp. 8, 9 and 10 via the page-image links for DjVu pages 9, 10 and 11. [Plate I image and provenance](https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Champollion_-_Lettre_%C3%A0_M._Dacier_relative_%C3%A0_l%27alphabet_des_hi%C3%A9roglyphes_phon%C3%A9tiques,_p.54.jpg), BnF Gallica bpt6k396352. Plate image visually inspected: no. 22 includes additional material; no. 28 supplies a shorter Ptolemy example. No. 24 includes feminine suffix signs; no. 25 is the Alexander example. We use the prose reading order and phonetic segmentation, not independent transcription of every graphical mark in the plate. The source's plate and prose are not independent historical witnesses.
2. British Museum, *Hieroglyphs: unlocking ancient Egypt*, 2022 exhibition large-print guide, pp. 66–67, PDF page index 33, [PDF](https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf). Visually checked. Documents Young's earlier phonetic proposal and the correction of his lion reading, as well as the associated archive references British Library Add MS 27282 f77 and British Museum RBC.8°YOU. The guide also discusses earlier Arabic and Coptic scholarship, pp. 14–19. This historical achievement is well established; no novelty of the decipherment is claimed.
3. Thomas Young, *Egypt*, 1819, [bibliographic record](https://books.google.com/books/about/Egypt_By_T_Young_with_five_plates_contai.html?id=z_WbMoF10nQC). Original pages not read; use the British Museum account only for comparison.

## Data and representation

The complete 25-position dataset is embedded in [rec097_cartouches.js](rec097_cartouches.js). Labels are ASCII renderings of Champollion's historical Greek sound assignments, not modern Egyptian transliterations. We group the two reeds as one AI unit, distinguish single reed E, omit nonphonetic titles and suffixes, and treat the two sceptres as one unit, as the source does. M-unit is a neutral identifier for the M sign rather than a proposed Gardiner code. The name variants are source-specific, not standardized modern spellings.

| Name | Ordered shape labels | Historical sound labels |
| --- | --- | --- |
| Ptolemy | square, hemisphere, flower, lion, M-unit, double-reed, curved-stroke | P T O L M AI S |
| Cleopatra | quarter-circle, lion, single-reed, flower, square, bird, hand, mouth, bird | K L E O P A T R A |
| Alexander | bird, lion, ring-vase, curved-stroke, single-reed, water, hand, mouth, paired-sceptres | A L K S E N T R S |

The first two names share three exact analytical unit types (square, flower, lion), but four sound labels (P,O,L,T). T has two distinct shapes. The single/double reed is a related shape family but different analytical units. The first two contain 12 distinct units with 11 sound labels, matching p. 9; adding Alexander gives 15 units, 12 labels, matching the 15-unit count on p. 14. K and S each receive another shape; N is the only new sound label.

## Transfer audit

Build a deterministic shape-to-label dictionary from the named training examples, freeze it, and abstain on unseen shapes. Compare covered tokens with the published historical analysis.

| Training examples for Alexander | Partial reading | Coverage |
| --- | --- | --- |
| Ptolemy | ? L ? S ? ? ? ? ? | 2/9 |
| Cleopatra | A L ? ? E ? T R ? | 5/9 |
| Both | A L ? S E ? T R ? | 6/9 |

The final pattern agrees exactly with the six known positions explicitly printed by Champollion on p. 10. The three withheld shapes are the ring-vase, water and paired-sceptres. The result is a retrospective reconstruction of his stated method, not a blind recognition experiment. The historical reference and training labels come from the same publication; the zero mismatches are internal consistency, not an accuracy estimate for unseen Egyptian text.

Leave-one-name-out coverage: Ptolemy 4/7; Cleopatra 8/9; Alexander 6/9. Total 18/25 token positions covered; 0 conditional mismatches. This is an exploratory overlap diagnostic only. The same shape can have other values in Egyptian writing beyond this pilot.

## Ambiguity and cross-script evidence

A simple one-to-one shape/sound substitution is already contradicted by the two distinct T shapes in the seed data. With three new shapes and a fixed hypothetical alphabet of 12 values (11 seed values plus N), there are 12^3=1728 assignments if all three may independently take any value. If exactly one receives N, 3*11^2=363 remain; if the other two must be distinct old values, 3*11*10=330 remain. These are restricted combinatorial sensitivity scenarios, not a count of historically plausible names or linguistic hypotheses. The choice of N and alphabet uses hindsight. A fully aligned independent nine-token reference fixes the missing values uniquely to K,N,S, yielding the historical A L K S E N T R S. The reference is supplied, not discovered by our program.

Champollion explicitly appeals on p. 10 to his existing demotic reading of Alexander in the Rosetta inscription and a royal-library papyrus. On pp. 12–14 he also argues from hieratic/demotic correspondences and a second Karnak cartouche for the sign variants. These external channels are reported by the primary author, not independently decoded here. The cross-script evidence is the crucial additional constraint, rather than the three-name dictionary alone.

## Counterevidence and historical context

Young's 1819 Ptolemy proposal, as summarized by the British Museum, included a syllabic value for the lion. Champollion's comparison with Cleopatra constrained the lion to L. Young's segmentation differs, so no quantitative error score against Young is asserted. This pilot does not resolve priority disputes or demonstrate that all hieroglyphic writing can be reduced to a substitution alphabet. Champollion's own 1822 letter was one stage of a larger decipherment.

## Reproduction and next steps

Run `node research/rec097_cartouches.js`. The audit function was executed with all assertions passing in a JavaScript runtime before upload; standalone Node execution was not performed. No external dependencies. No original images are redistributed. The grouping, finite-alphabet counterfactual and leave-one-out metrics are our choices.

Next: recover the original 1819 Young text and the 1822 plate I demotic examples 1 and 13, establish a separate sign-identification dataset from the pictures (preferably with an independent Egyptological transcription), then freeze a larger training lexicon and test later cartouches at the exact sign level. Compare strict substitution, homophonic substitution, and explicit multi-sign grouping with abstention; report unknowns and context-dependent signs. Berenice (p. 14) introduces B and new K/S forms, a useful next case. Do not claim that the evidence recovered here is previously unknown scholarship.
