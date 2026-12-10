# REC-053 — Beethoven's Ninth: metronome units and calibration non-equivalence

Date: 2026-12-09. Status: bounded source and mathematical pilot, not a discovery of new Beethoven manuscripts.

## Motivation and provenance

A numerical metronome mark is a pair (rate, note duration), not a bare number. Recovering the digits while losing the note symbol can change the musical speed by a factor of two. The repository's earlier pitch and notation studies do not cover this tempo crosswalk.

Primary printed source: *Caecilia: Eine Zeitschrift für die musikalische Welt*, vol. VII (Mainz, 1827), p. 158, “Metronomische Bezeichnung der Tempi der neuesten Beethoven’schen Symphonie, Op 125.” Visually inspected the reproduction on printed/PDF p. 16 of the Riccardo Chailly booklet, https://cdn.naxosmusiclibrary.com/sharedfiles/booklets/DEC/booklet-00028947833963.pdf#page=16 (the left portion reproduces the earlier 1817 list). This is a reproduced printed source, not the autograph. All 15 numbers and beat glyphs transcribed visually; no OCR used for the transcription.

Comparator: Marten A. Noorduin, *Beethoven’s Tempo Indications*, University of Manchester PhD thesis (2016), Appendix I, Table I.1, p. 298, https://www.opusklassiek.nl/componisten/beethoven_tempoindications.pdf#page=298 . Visually inspected the table. It offers both 66 and 96 for the finale opening, explicitly flags the trio dispute and the march misprint. Select 66 and half=116 as one comparison branch; these selections are modeling decisions, not conclusions about Beethoven's intent.

Counterevidence/prior scholarship: Noorduin, “The metronome marks for Beethoven’s Ninth Symphony in context,” *Early Music* 49 (2021), 129–145, https://doi.org/10.1093/em/caab005 ; accessible abstract and indexed article sections, https://ora.ox.ac.uk/objects/uuid%3Ad3f8c956-be7c-4064-bde9-9cdb387fb0a8 . Reports the scherzo dotted-minim source, historical debate on the trio and march, and argues that 96 for the opening fanfare is consistent with wider practice. The variants are established scholarship, not new discoveries here. Direct retrieval of the Oxford full PDF failed; no autograph or conversation-book source inspected independently.

Mechanical/performance hypothesis: Almudena Martin-Castro and Iñaki Ucar, “Conductors’ tempo choices shed light over Beethoven’s metronome,” PLOS ONE 15 (2020), e0243616, https://doi.org/10.1371/journal.pone.0243616 . A study of 36 recordings reports differing average tempo deviations and proposes an ambiguous reading point approximately 12 bpm apart (Fig. 4). Its hypothesis concerns tempo calibration/performance, not an attempt to resolve every textual variant. The present comparison must not be presented as a refutation of that study.

## Crosswalk

q = quarter, h = half, dh = dotted half, dq = dotted quarter. Values in eighth-note units are 2, 4, 6, 3 respectively. Short section identifiers are supplied for alignment, not a verbatim transcription of the surrounding prose.

| Section | 1827 printed | 2016 comparison branch |
| --- | --- | --- |
| I opening | q 88 | q 88 |
| II scherzo | h 116 | dh 116 |
| II trio | h 116 | h 116 (disputed) |
| III adagio | q 60 | q 60 |
| III andante | q 63 | q 63 |
| IV opening fanfare | dh 96 | dh 66 (96 also listed) |
| IV allegro ma non troppo | q 88 | q 88 |
| IV allegro assai | h 80 | h 80 |
| IV Turkish march | dq 84 | dh 84 |
| IV andante maestoso | h 72 | h 72 |
| IV adagio divoto | h 60 | h 60 |
| IV allegro energico | dh 84 | dh 84 |
| IV allegro ma non tanto | h 120 | h 120 |
| IV prestissimo | h 132 | h 132 |
| IV maestoso | q 60 | q 60 |

Twelve pairs agree exactly on the selected branch; two differ in units without any change in digits, one differs in number with the same unit. This is a comparison of two related source channels, not independent validation of a correct tempo.

## Mathematical model and sharp bounds

For printed (b,u), target (t,v), with u and v measured in eighth notes, the respective physical rates in eighth notes per minute are bu and tv. A uniform additive calibration c applied in the original click unit would give (b+c)u. The required correction in each original click unit is d=tv/u-b. For the three changing rows, d=(58,-30,84); the other twelve are zero.

The least maximum absolute residual in original click-rate units is min_c max_i |d_i-c|. For all c, the triangle inequality at the two extreme d values gives max_i |d_i-c| >= (84-(-30))/2=57. The midpoint c=27 attains 57 for all rows. Thus the optimum is sharp. Taking c=-12 yields maximum residual 96. The negative offset is an illustrative interpretation of the reading-point hypothesis, not an estimate or test against recordings. Even when the 96 fanfare reading is retained (as supported by the 2021 paper), the extrema are 0 and 84, yielding optimum c=42, residual 42. The obstruction therefore does not depend on adjudicating 66 versus 96.

For multiplicative calibration s, normalized target/source ratios are tv/(bu), with extrema 11/16 and 2 on the 66 branch. Under the loss max_i |tv/(bu)-s|, the sharp optimum is s=43/32, residual 21/32 of original rates. This is a relative-to-source loss, not a relative-to-target percentage error. No single global rate scale reproduces the source variants. The proof is elementary interval geometry and does not claim novel mathematics.

## Musical time implications

Quarter notes/minute = bu/2. For a hypothetical uninterrupted 100 bars of m eighth notes each, elapsed seconds = 6000*m/(bu). The three changed sections all use six eighth notes per bar (3/4 or 6/8), with meter cross-checked against thesis table.

| Section | Printed quarter/min | Comparator quarter/min | Printed sec/100 bars | Comparator sec/100 bars |
| --- | ---: | ---: | ---: | ---: |
| II scherzo | 232 | 348 | 77.5862 | 51.7241 |
| IV opening fanfare | 288 | 198 | 62.5000 | 90.9091 |
| IV Turkish march | 126 | 252 | 142.8571 | 71.4286 |

These durations are standardized counterfactuals, not durations of actual score sections or recordings; no repeats, rubato or tempo modifications modeled. The trio in cut time (eight eighth notes per bar) takes 103.4483, 75 or 51.7241 seconds per 100 bars under half=116, half=160 or whole=116 respectively, historically discussed alternatives, not recommendations.

## Reproducibility and limitations

Run `node research/rec053_beethoven_tempo.js`. The exact function committed as the audit was executed in JavaScript before upload; standalone Node invocation has not been performed. The extrema and certificates are simple exact integer/dyadic calculations; displayed durations are floating point. No audio recordings analyzed, no literal performance simulation, no claims of which variant is authentic. Scholarly novelty of the explicit minimax crosswalk has not been established. The principal result is a useful distinction between calibration and transmission of units, not an original discovery of the variant marks.

Next: obtain high-resolution original source E and Schindler-to-Moscheles source F; compare the note glyphs and their corrections directly, and if useful add a preregistered test using the open 2020 recording-derived tempo dataset with unit variants represented as branches rather than assumed ground truth. Keep the 96 branch separate. Bounded pilot complete.
