# REC-091 — Jane Austen's Persuasion: reconstructing the reading order of a cancelled ending

**Date:** 2026-12-11. **Status:** Completed small material-text pilot; established editorial reconstruction independently checked, not a new literary discovery.

## Question and provenance

Can a digitization preserve every leaf yet distort the author's reading order and revision history? Selected independently after checking README, research directory, open issues and pull requests (none open). No indexed Persuasion investigation; REC-017 and REC-058 concern different literary artifacts.

Primary witness: British Library Egerton MS 3038, Austen's autograph draft of volume II chapters 10–11, July 1816. Use the inferred page numbers in Kathryn Sutherland et al., *Jane Austen's Fiction Manuscripts: Digital Edition*, [headnote](https://janeausten.ac.uk/edition/ms/PersuasionHeadNote.html). Physical leaves were separated, trimmed and mounted; these are not original authorial page numbers. The 16 leaves comprise 32 sides, plus a pasted revision on p.19 and a later custody note on p.32. Do not treat either slip as an extra sequential narrative page.

Primary manuscript diplomatic pages (each links to its facsimile):
- [16](https://janeausten.ac.uk/manuscripts/blpers/16.html) and [29](https://janeausten.ac.uk/manuscripts/blpers/29.html): matching X insertion symbols visually checked in page images C8316-09_crop and C8318-04_crop.
- [30](https://janeausten.ac.uk/manuscripts/blpers/30.html), [31](https://janeausten.ac.uk/manuscripts/blpers/31.html), [32](https://janeausten.ac.uk/manuscripts/blpers/32.html): dialogue continuation and return cue; p.32 image C8318-07_crop visually confirms abbreviated return cue and separate custody slip.
- [19](https://janeausten.ac.uk/manuscripts/blpers/19.html): two states of a pasted revision; composite patch image C8317-03_crop examined; underlying text only read in the diplomatic edition, where adhesive-damaged readings are explicitly conjectural.
- [27](https://janeausten.ac.uk/manuscripts/blpers/27.html) and [28](https://janeausten.ac.uk/manuscripts/blpers/28.html): visually checked C8318-02_crop and C8318-03_crop, respectively; cancelled earlier ending and surviving later completion date.

Printed witnesses: [Austen-Leigh, *Memoir*, 1871 expanded edition, ch XII, pp 177–191](https://www.gutenberg.org/cache/epub/17797/pg17797-images.html); [1818 title-page edition, volume IV chapter XI](https://en.wikisource.org/w/index.php?title=Persuasion/Chapter_XXIII&oldid=4547304) and [chapter XII](https://en.wikisource.org/w/index.php?title=Persuasion/Chapter_XXIV&oldid=4547796), checked against [Gutenberg 105](https://www.gutenberg.org/files/105/105-h/105-h.htm). These are digital textual witnesses, not independently visually checked first-edition page images. The public-domain novel appeared in December 1817 with 1818 title pages; see [British Library exhibition note](https://www.bl.uk/stories/blogs/posts/jane-austen-at-250).

## Reconstruction: order, not missing pages

The X on p.16 follows Wentworth's retrospective account of jealousy and immediately precedes a narrative resumption. The X on p.29 introduces additional conversation. Page 32 ends the added material with an abbreviated cue to resume the narrative on p.16; do not duplicate that cue as fresh narrative. The family custody note is not part of Austen's fiction.

For a coarse model split p.16 into 16a and 16b at X; all other sides count as one unit. p.32 is a single unit representing its relevant text (excluding the note and return cue). Model patch as an alternate state of p.19, not a separate unit. Then the 33-unit physical order is 1..15,16a,16b,17..28,29..32; reconstructed reading order is 1..15,16a,29..32,16b,17..28.

Exactly 52 pairwise order reversals arise: four insertion units cross 13 intervening base units. Of 32 directed internal adjacencies, two are removed (16a→16b and 28→29) and two added (16a→29 and 32→16b). Terminal unit changes from 32 to 28. These are exact counts at this explicitly chosen segmentation, not word counts or authorial revision counts.

If all one knows is that the four pages form an ordered block to be inserted in an otherwise ordered 29-unit base, there are 30 possible gaps including endpoints. The two boundary anchors select one; an exhaustive enumeration confirms this. This is a toy information-recovery model, not a probabilistic prior on manuscript order.

## Cross-witness content audit

Manually coded semantic/structural features, not a full collation. M = manuscript corrected layer per diplomatic edition; E = 1871 edited excerpt; P = 1818 title-page edition ch XI unless specified. Page ranges are as above.

| Feature | M | E | P |
|---|---|---|---|
| Appended concert recollection opens with an account of his eagerness (p.29) | yes | yes, p.188 | replaced by a transition from the Milsom Street meeting |
| Octagon Room recollection (p.29) | yes | yes | yes |
| Five alternating speaker turns (pp.29–32) | W,A,W,A,W | same, pp.188–190 | same |
| Anne distinguishes past duty from present risk (p.30) | yes | yes | yes |
| Wentworth attributes his misreading to entrenched earlier feelings (p.31) | yes | yes | yes |
| He explains that the Admiral's news could cause his departure (pp.31–32) | yes | yes | omitted from this passage |
| Scene returns to the Crofts' drawing room (p.16b) | yes | yes, p.190 | replaced by Anne's return home |
| Physical description explicitly mentions Wentworth's teeth (p.19 under patch) | cancelled earlier layer only | out of excerpt scope | absent in corresponding chapter XII paragraph |
| Examination by daylight (p.19) | earlier layer yes; patch deletes phrase | out of excerpt scope | restored with an added frequency modifier, ch XII |

The five dialogue turns survive the rewritten scene in the same order, but this is not word-for-word equivalence. The inserted block was already known to survive in the final novel: the [BL catalogue](https://searcharchives.bl.uk/?f%5Bcollection_area_ssi%5D%5B%5D=Western+Manuscripts&f%5Blanguage_ssim%5D%5B%5D=English&f%5Bproject_collections_ssim%5D%5B%5D=Egerton+Manuscripts&f%5Burl_non_blank_si%5D%5B%5D=Yes+%28available%29&page=2&per_page=10&sort=title_for_sort_ssi+asc%2C+scope_and_content_for_sort_ssi+asc%2C+reference_for_sort_ssi+asc) describes the retained section on first-edition pp 283–292. Austen-Leigh's claim of two entirely different replacement chapters is consequently too broad; this correction is already explicit in the [Todd and Blank Cambridge edition appendix (2006)](https://www.cambridge.org/core/books/abs/persuasion/cancelled-chapters-of-persuasion/B8A25384E5FD52A0726707552ADCD46D). The table above supplies checkable local examples rather than a novelty claim.

The daylight feature is an example of apparent A→B→A' revision: present in the cancelled underlayer, explicitly deleted in the patch, present again with modification in print. Do not infer that Austen literally retrieved the deleted paper, that the patch is the only intermediate stage, or that the publisher could not have affected wording. The underlayer includes conjecturally supplied words; the daylight phrase itself is not bracketed in the diplomatic display. No attempt to fill adhesive-obscured passages.

Additional transmission lead, not a corrected reading: the manuscript diplomatic p.32 has a reading corresponding to being decided, whereas the Memoir edited text has divided; this phrase is absent in the final novel. Independent high-resolution handwriting and the early Hampshire transcript should adjudicate before treating as a family-editor error.

## Chronology

July 8 (p.1 heading, per edition), July 16 (p.27 cancelled terminal date), July 18 (p.28 surviving date), August 6 (completion per Cassandra's memorandum, as reported in the headnote): elapsed intervals 8, 2, 19 days. These are not inferred durations of continuous work. The late insertion after the completion pages is supported by Todd and Blank; the exact day of writing the insertion and patch is not independently established. [Morgan collection MA 2911.1–12](https://www.themorgan.org/literary-historical/297030) confirms MA 2911.12 exists; not examined directly.

## Reproduction and limits

Run `node research/rec091_austen.js`. It verifies conservation, inversion count, edges, gap enumeration, manually coded speaker sequence and elapsed days. The executable function ran with all assertions passing before upload. It does not parse or authenticate manuscript handwriting; the semantic codes are manual and limited to selected cases. Six relevant images were viewed (16,19 composite,27,28,29,32); pages 30–31 and 1 were consulted as diplomatic text only. No first-edition scan images or full manuscript collation. No manuscript images or bulk transcription copied into repository. Established scholarship: Sutherland headnote and *Jane Austen's Textual Lives* (2005), Todd & Blank (2006), Chapman (1926). No novelty assertion.

Next: compare the early transcript at Hampshire Record Office 23M93/64/4/2 (identified in Cambridge appendix), Chapman 1926, and manuscript p.32 specifically; then examine the first-edition images for the daylight reading. Pause further expansion if those witnesses are inaccessible. General lesson: preserve insertion anchors, competing patch layers and explicit return cues, not merely scan order.
