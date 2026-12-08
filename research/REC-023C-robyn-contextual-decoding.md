# REC-023C — Robyn's 1867 contextual music encoding

Date: 2026-12-08. Status: bounded computational pilot complete. Extends REC-023B's 1829 plainsong audit; does not assert direct equivalence between plainsong and the later general music grammar.

## Sources and provenance

- Henry Robyn, *Thorough description of the Braille system for the reading and writing of music*, St. Louis: August Wiebusch & Son, 1867. Library of Congress HV1669 .R62, LCCN unk83018006: https://www.loc.gov/item/unk83018006/ . The title identifies the Missouri Institution for the Education of the Blind. This is evidence of a published American implementation, not an attribution of every rule to Louis Braille personally.
- Facsimile: https://upload.wikimedia.org/wikipedia/commons/e/ec/Thorough_description_of_the_Braille_system_for_the_reading_and_writing_of_music.._(IA_thoroughdescript00roby).pdf . Visually checked zero-based PDF pages 45, 46, 48, 59 (printed pp. 22, 23, 25, 36). Pp. 22–23 pair long/short note values; p. 22 states octave omission rules; p. 25 gives time signatures including 9/8 and measure boundaries; p. 36 gives special grouping rules. Dashes in Robyn's diagrams represent unused dot positions here, not the tactile horizontal strokes of the 1829 system.
- World Blind Union, Bettye Krolick (compiler), *New International Manual of Braille Music Notation*, 1996, p. 13 (table 1A) and p. 16 (octave definitions), facsimile visually checked: https://www.rnib.org.uk/documents/497/New_International_Manual.pdf . The duration pairings persist and explicit value-distinction signs are documented.
- Library of Congress, 2022, contextual octave rules: https://blogs.loc.gov/nls-music-notes/2022/09/braille-music-basics-reading-notes-and-octave-signs/ .
- Sébastien Durand, 2019, history of musical notation for blind musicians, https://doi.org/10.15353/cjds.v8i6.580 (abstract examined). The 1837 revision is established scholarship; the intervening original editions have not been reconstructed here.

## A. Rhythm as an inverse problem

Transcription of the four bottom-row states in Robyn (pp. 22–23):

| Bottom row | Long value | Short value | Short weight a (1/128 of whole) |
|---|---|---|---:|
| Both dots | whole | sixteenth | 8 |
| Left | half | thirty-second | 4 |
| Right | quarter | sixty-fourth | 2 |
| Neither | eighth | hundred-twenty-eighth | 1 |

Fix an ordered sequence of pitch letters and bottom-row weights a_i. Each duration is a_i or 16 a_i. For a complete measure of duration M in units of 1/128, the number of admissible assignments is the coefficient of x^M in the polynomial product over i of (x^(a_i)+x^(16 a_i)). Equivalently choose a subset J of positions with sum (M-sum(a_i))/15. Nonintegrality implies no assignment. Dynamic programming computes the coefficient using integer addition; for each prefix, add its count to the two possible successor sums. For a fixed bounded meter it is O(n M) additions with truncation (bit costs separate); the audit computes all sums without truncation.

Simple constructive ambiguity in the 9/8 meter actually illustrated on p. 25: three whole/sixteenth signs, with fixed pitches C,D,E, admit each of (whole,sixteenth,sixteenth), (sixteenth,whole,sixteenth), (sixteenth,sixteenth,whole). All have 144 units. This is a synthetic example, not a recovered historical score. It establishes that exact measure length alone does not always recover duration. Explicit value signs, grouping rules, phrasing or other context can distinguish these alternatives.

## B. Exhaustive bounded audit

Enumerated all 87,380 ordered duration-class strings of lengths 1 through 8 (four states per position). Pitch letters held fixed, no dots of prolongation, rests, chords, tuplets, pickup bars, special grouping or value markers. Each string is counted once, regardless of how many pitch sequences could realize it. Cross-checked the dynamic program against exhaustive binary assignments for all strings up to length 4. Five selected meters from p. 25 (common time interpreted as 4/4):

| Meter | Feasible strings | Unique | Ambiguous | Shortest ambiguous length | Maximum multiplicity |
|---|---:|---:|---:|---:|---:|
| 3/8 | 5876 | 2940 | 2936 | 5 | 15 |
| 2/4 | 5762 | 1260 | 4502 | 6 | 15 |
| 3/4 | 5876 | 392 | 5484 | 5 | 15 |
| 4/4 | 5762 | 1260 | 4502 | 6 | 15 |
| 9/8 | 5876 | 923 | 4953 | 3 | 31 |

These are exact finite counts under a relaxed decoder, not frequencies or reading accuracy in historical music. In particular, Robyn's p. 36 groups short notes with different encoding conventions; this audit intentionally excludes those grammar constraints. The modern manual explicitly includes value distinction signs. The ambiguity is a known practical problem, not a novel historical discovery.

## C. Contrast: octave information is locally recoverable

Model 49 diatonic pitches as p=0,...,48, with pitch letter p mod 7 and C-based octave floor(p/7). For a known predecessor p, omit the marker for distances <=2 diatonic steps, or <=4 in the same octave. Mark all other intervals. Robyn p. 22 explicitly covers seconds through sevenths; repeated pitches are taken as unmarked and compound intervals as marked in this completion, consistent with the later convention. Boundary transitions, accidentals, line starts, and other grammar rules are outside the model.

For fixed p and target letter, at most one unmarked q exists. Proof: if two different q share a letter, they differ by at least seven diatonic steps. If both lie in the same octave as p they cannot share a letter; if one is outside, it is within two steps of p, while the other would be at least five steps away, hence cannot be unmarked. If both lie outside, their distance is at most four. Contradiction. Marked pairs explicitly identify the target octave. Thus the code is injective conditional on predecessor state.

All 2401 transitions verified (337 omit, 2064 retain an octave mark). All seven letters have one unmarked representative for each interior-octave predecessor. This count is a uniform transition-space calculation, not a real-world compression rate. For comparison, in this model a monotone diatonic scale needs no subsequent octave marks unless other reset rules intervene.

## D. Conclusions and limitations

Robyn documents a two-part context strategy: a locally injective pitch representation and a deliberately ambiguous duration representation whose ambiguity can be reduced by metric constraints and additional conventions. This distinguishes two mechanisms for compactness. It does not establish that the 1829 plainsong system directly evolved into every 1867 rule, nor that these calculations are novel in music informatics. No original score was decoded, no reading experiment was performed, and no historical performance is reconstructed. Independently selected the source and these finite model boundaries.

Reproduce: python3 research/rec023c_robyn.py (standard library only). Local standalone execution passed, with git blob hash 363d2bd139b4d3ec220d2906421beeaaf273e8e7 before upload. Next step: compare against the 1837 primary edition and transcribe a short historical score with explicit value distinctions and group boundaries; use that to test a fuller grammar rather than treating the relaxed counts as performance data.
