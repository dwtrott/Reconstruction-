# REC-017B — Blake's surviving double-sided leaves and the limits of reordering
Date: 2026-12-07. Status: bounded institutional-catalogue audit, with two exhibition labels visually checked.

## Question
REC-017 treated engraved plate impressions as independently relocatable. For early copies printed on both sides, that abstraction can violate physical evidence. Can surviving leaf relationships constrain reconstruction even when original binding order is unknown?

## Sources and provenance
- National Gallery of Victoria (NGV), Songs of Innocence copy X, P122.1–14-1988 (Felton Bequest). Object pages listed below, and the gallery's exhibition large-print guide https://www.ngv.vic.gov.au/wp-content/uploads/2014/12/NGV_BLAKE_LARGE-PRINT-ORDERED.pdf , PDF pages 8–21 (one-based), which enumerates seven rectos then seven versos in reverse order. Page images 15 and 21 visually checked. The guide describes the impressions as 1789, hand-coloured before 1794. It documents current leaf labels, not proof of original binding order.
- William Blake Archive, 17 Dec 2015, https://blog.blakearchive.org/2015/12/17/publication-announcement-songs-of-innocence-copies-i-x-and-z/ : fourteen impressions on seven leaves in Melbourne; eighth leaf, plates 9/10, in Cambridge; copy originally likely had 31 plates. Archive documents migration of plates 34–36, then 53–54, from Innocence to Experience. Established scholarship, not a discovery here. Cambridge object identity and side orientation not independently resolved.
- Reference sequences V and lowercase c: REC-017, Morgan PML 62442 https://www.themorgan.org/printed-books/62852 and Sotheby's 2021 lot 23 https://www.sothebys.com/en/buy/auction/2021/books-and-manuscripts-19th-and-20th-century-2/william-blake-songs-of-innocence-and-of-experience . 1893 reference https://en.wikisource.org/wiki/Index:Facsimile_of_the_original_outlines_before_colouring_of_The_songs_of_innocence_and_of_experience_executed_by_William_Blake.djvu . Crosswalk uses conventional Keynes/Erdman identifiers matched by title and continuation, not object position. 
- Late author-issued control: Met copy Y, ca. 1825, 17.10.1–54 https://www.metmuseum.org/art/collection/search/892559 ; individual records https://www.metmuseum.org/art/collection/search/347934 (Infant Joy), /347968 (Little Girl Lost/Found), /348043 (Voice of Ancient Bard), /348040 (School Boy), /348011 (To Tirzah), /348001 (Human Abstract), /347980 (three poems on one plate). These independently corroborate title/number matches and late section assignment. The museum reports small red numbers establish order, but this run did not visually read them all, so do not treat the entire canonical sequence as a verified copy Y transcription.
- Prior scholarship: Nelson Hilton, 1999, Blake/An Illustrated Quarterly 33.1, p.15, https://bq.blakearchive.org/pdfs/33.1.hilton.pdf describes a hypertext tracking predecessor/successor alternatives across copies. Thus quantitative/order-network research has precedent. Cathey Cevallos's 2014 thesis https://repositorio.usfq.edu.ec/bitstream/23000/3806/1/112498.pdf also tabulates copy arrangements; PDF screenshot retrieval failed. No novelty claim.

## Object-level data
NGV URLs have prefix https://www.ngv.vic.gov.au/explore/collection/work/ ; suffixes below. Each row contains two sides of a single leaf, following the exhibition guide. Accession shorthand is P122.n-1988. IDs are conventional design identifiers, not leaf numbers. The list does not claim that leaf 1 through 7 were in this order in 1789.

| Leaf | Recto design | Verso design | Accession suffixes | Object URL suffixes |
|---|---|---|---|---|
| 1 | 35 Little Girl Lost/Found | 36 Little Girl Found cont. | 1, 2 | 26756, 26757 |
| 2 | 18 Divine Image | 25 Infant Joy | 3, 4 | 26758, 26759 |
| 3 | 16 Cradle Song | 17 continuation | 5, 6 | 26760, 26761 |
| 4 | 13 Little Boy Lost | 14 Little Boy Found | 7, 8 | 26762, 26763 |
| 5 | 24 Nurse's Song | 27 On Another's Sorrow | 9, 10 | 26765, 26766 |
| 6 | 19 Holy Thursday | 54 Voice of Ancient Bard | 11, 12 | 26767, 26768 |
| 7 | 23 Spring cont. | 53 School Boy | 13, 14 | 28638, 26769 |

## Candidate catalogue correction
Object 26757 (P122.2-1988) is titled Little Girl Found (second plate) and records pencil number 36, yet its current web entry says leaf 7 verso and gives Erdman 53, Bindman 223, Butlin & Gott 39n. Those latter fields match the School-Boy entry 26769, which also claims leaf 7 verso and records pencil number 53. The exhibition guide PDF p.21 labels P122.2 as leaf 1 verso; p.15 labels P122.14 as leaf 7 verso. Both labels visually verified. Page 8 and accession pattern corroborate pairing with P122.1. This is strong evidence of a duplicated metadata field, not proof of a physical misbinding. Proposed correction: leaf 1 verso, conventional design 36; exact other catalogue references should be checked by NGV staff. Preserve raw conflicting record; no external catalogue edited or contacted.

## Mathematical audit
Treat each of the seven leaves as an oriented two-item block. Fix each leaf's recto-before-verso relationship but permit arbitrary permutation of the seven blocks. There are 7! = 5040 arrangements versus 14! = 87178291200 unrestricted plate permutations (a factor 17297280). The model is conditional on intact leaves and known orientation; it does not establish original collation. Project references to the same fourteen design IDs before counting Kendall discordance. Every block permutation was enumerated. A reference can be reached exactly if and only if all seven pairs appear consecutively in the correct orientation in the projected reference. Across all three references only three pairs satisfy this condition (35/36,16/17,13/14). At least four pair constraints would need to be broken to exactly match any projected reference; this is not a proposal to cut historical leaves.

| Target | Discordance using NGV leaf-number order | Minimum over leaf permutations | Maximum | Minimizers |
|---|---:|---:|---:|---:|
| V | 41 | 21 | 65 | 33 |
| lowercase c | 46 | 26 | 62 | 105 |
| 1893 | 41 | 13 | 71 | 12 |

Denominator is 91 shared unordered pairs. Thus even granting freedom to reorder all intact leaves, the best possible V match still reverses 21/91 pair orders. Enumeration supplies a sharp conditional bound and witness, not a historical likelihood. The projection discards missing impressions; allowing other leaves inserted between blocks cannot remove an inversion among the retained impressions. Flipping leaves is excluded and is not claimed physically impossible.

Section migration is physically informative: two leaves pair a design placed in Innocence in V with one placed in Experience in V (19/54 and 23/53). No ordering of intact oriented leaves can separate the two sections into contiguous runs with all Innocence preceding Experience, because both leaves straddle the boundary and at most one could occupy that unique boundary. If one allows a boundary within a leaf, at least one pairing must be broken; if sections require separate leaves, both must be broken. This is a conditional combinatorial statement about reproducing later section assignments using the surviving early impressions, not a claim Blake cut or reused these exact leaves.

## Validation and next steps
The institutional guide and object records establish seven leaf pairs at catalogue level; two conflicting labels verified visually, not original artifact images. Exact enumeration was run in Python. Remaining work: independently inspect both sides of the objects, resolve Fitzwilliam leaf 9/10 accession, consult catalogue raisonné for P122.2, obtain early combined copy C complete order; compare leaf topology across independently documented copies. Close this bounded pilot; no original missing binding order recovered. The physically constrained schema is reusable for manuscripts, double-sided photographs and other composite historical objects.
