# REC-057 — König's 1876 beat-tone tables: unit recovery and the 1890 demonstration

Date: 2026-12-10. Status: bounded textual-source pilot; not a new psychoacoustic experiment. Independently selected after checking the main research index and open issues/PRs (none returned). No prior König beat-tone study in the index; REC-008 concerns pitch calibration, not this experiment.

## Sources and provenance

- Rudolph König, "On the Simultaneous Sounding of two Notes", Philosophical Magazine, series 5, vol. 1 (1876), pp. 417–446 and 511–525, especially pp. 420, 517–518. English translation of the German article. Sound & Science / Max Planck Institute digitization: https://soundandscience.net/wp-content/uploads/2023/04/1424_On_the_simultaneous_sounding_of_two_notes1_text.pdf#page=37 ; alternate extraction of the same scan: https://soundandscience.net/wp-content/uploads/2022/12/1424_On_the_simultaneous_sounding_of_two_notes1_text.pdf#page=37 . The two extracted numeric tables agree; not independent originals. Screenshot retrieval failed for both. Preserve source precision and avoid treating extracted note typography as authoritative.
- Scientific American Supplement no. 401, 8 September 1883, section "Recent Experiments Affecting the Received Theory of Music": https://www.gutenberg.org/cache/epub/8718/pg8718-images.html . All 17 frequency pairs, ratios and beat counts agree with the 1876 extracted table. This is a later reporting channel, not independent experimental replication. It describes a set presented to Stevens Institute of Technology by President Morton.
- S. P. Thompson, "The Researches of Dr. R. Kœnig on the Physical Basis of Musical Sounds", Nature 43, 224–227 (8 January 1891), reporting a Physical Society lecture in May 1890, Table III and adjacent prose: https://doi.org/10.1038/043224c0 ; accessible issue extraction https://dbc.wroc.pl/Content/16914/PDF/19005.pdf#page=9 . Page-image retrieval failed and first numerical row is garbled in the extraction; excluded rather than guessed. The six secure lower-fork numerals are audited below.
- Historical counterevidence: Gerald Molloy, Nature 42, 246 (1890), https://doi.org/10.1038/042246a0 , discusses an overtone explanation without independent confirmation. A. J. King, Nature 156, 536 (1945), https://doi.org/10.1038/156536b0 , explicitly distinguishes linear pressure from nonlinear loudspeaker and ear responses. These are established distinctions, not our discoveries.
- Object lead: Smithsonian tuning-fork set PH.315718, https://americanhistory.si.edu/collections/object/nmah_1184610 ; Sound & Science catalogue of a different 1885 König set, https://soundandscience.net/series/index-twelve-tuning-forks-with-ivory-hammer-made-by-dr-r-koenig/ . Neither establishes custody of the Stevens set.

## Numeric recovery

See rec057_koenig.js for all 17 rows (nominal single vibrations per second, ratio, reported beats per second). The 1876 p. 420 prose explicitly specifies differences of double vibrations near unison. If the higher fork label is B single vibrations/s and the ratio is p:q, its lower fork label is A=Bp/q. The beat rate in full cycles/s is d=(B-A)/2=B(q-p)/(2q).

All 17 rows agree with the exact ratio-implied values at the displayed precision (integer nominal entries exact, tenths rounded to nearest tenth). E.g. 4096 and 3840 imply 128 beats/s, not 256; 8192 and 8128 imply 32, not 64. The naive full-cycle interpretation is impossible in every row even allowing half-unit rounding in all three entries. This is a historical unit convention, not an experimental discrepancy. The 1883 extraction's generic frequency heading and difference rule omit the explicit unit distinction from p. 420; the omission is a transmission hazard rather than proof of a printing error. Two pairs of extracted 1883 note labels conflict at equal beat rates: 48 (Sol subscript 1 vs -1) and 36 (Re subscript -1 vs -4). Mark provisional typography/OCR leads; do not correct the printing without facsimile.

Six beat-rate targets recur across the two carrier bands (upper forks 2048 and 4096 full cycles/s): 128, 64, 48, 128/3 (printed 42.7), 40, 36. At 32 the first band is unobserved in this table; it is not a failed trial. The 1876 prose states the 40 and 36 beat notes were very faint in the lower band and that the higher forks gave stronger effects; no calibrated intensity measurements are provided. Matched target rates alone cannot identify the role of frequency separately from intensity.

## Later demonstration and the lower limit

Thompson's 1891 Table III uses full cycles/s. Five recoverable rows match the 1876 higher carrier band after halving the old labels:

| Lower fork (Hz) | Upper (Hz) | Beat rate (Hz) |
|---:|---:|---:|
|3968|4096|128|
|4032|4096|64|
|4048|4096|48|
|4056|4096|40|
|4064|4096|32|
|4070|4096|26|

The last row is an extension below the 1876 table minimum. Its ratio 157:158 (lower:upper; source prints upper:lower) implies 4070.0759 Hz, consistent with integer rounding but not an exact rational identity. Thompson describes the 26-rate tone as uncertain for most listeners, with an intermittent flutter; the 32 and 40 tones were reportedly audible only nearby. This is valuable qualitative negative/ambiguous evidence. No listener counts, controlled levels, or repeated trials are supplied. A hard universal 32 Hz limit, or an experimentally determined transition in [26,32] Hz, does not follow. No new listeners or tests were conducted.

## Mathematical mechanism audit

For ideal linear pressure x(t)=a cos(2πf t)+b cos(2πg t), f<g, the spectrum has only f and g (and negative mirrors). For equal amplitudes the envelope identity is x=2a cos(π(g-f)t) cos(π(f+g)t). Magnitude maxima recur at g-f, not at half that frequency. An ideal square-law detector followed by a low-pass filter retaining DC and g-f but rejecting 2f,2g,f+g yields

    LP[x²]=(a²+b²)/2 + ab cos(2π(g-f)t).

Thus an external quadratic transducer followed by linear observation, or ideal linear transmission followed by internal quadratic detection, gives exactly the same low-frequency output when parameters and transfer match. All 17 rows are near-unison and supply only the target rate and qualitative sound labels; none can identify the location of the nonlinearity or a physical pressure component at the beat frequency. This algebra is an illustrative countermodel, not a claim about the actual mechanism or novelty. A calibrated microphone and independent listener-response channel would be required to separate the idealized explanations, with controls for microphone nonlinearity.

The broader 1876 p. 420 experiments provide an essential boundary on the simple difference model. With nominal lower label 128 single vibrations/s and upper labels 240, 244, 256, direct differences in Hz are 56, 58, 64, whereas upper beats near the octave are 8, 6, 0. The rule |2f-g| accounts for the reported counts; a model restricted to quadratic difference products cannot produce that frequency (a cubic term may, but the data do not locate its origin). These controls are included to avoid generalizing the near-unison formula beyond its domain.

## Validation and limitations

Run node research/rec057_koenig.js. Exact integer cross-multiplication tests of all 17 ratio/frequency/beat rows, six cross-band matches, six later rows and three octave controls passed in a JavaScript runtime prior to upload. No experimental replication, no independent calibration of physical forks, and no original image verification. Source extractions may share errors. Historical nonlinear explanations are well known; scholarly novelty of the crosswalk is not established. Next: retrieve the original page images and 1882 French memoir; identify the Stevens instruments and calibrated intensities if records survive. This pilot is complete at the textual level and should pause pending genuinely new evidence.
