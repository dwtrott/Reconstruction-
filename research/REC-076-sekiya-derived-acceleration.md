# REC-076 — Sekiya's early seismograms: derived acceleration, rounding, and waveform identifiability

Date: 2026-12-11. Status: provisional textual pilot; original page images pending.

## Scope and provenance

Seikei Sekiya, "Earthquake Measurements of Recent Years especially relating to Vertical Motion", Journal of the College of Science, Imperial University, Japan, vol. II, pp. 57–75 (1888 according to the journal's retrospective author index; bound volume title page 1889). The paper covers Sep 1885–Sep 1887 and uses instruments at Hitotsubashi (soft ground) and Hongō (harder alluvium). The default station is Hitotsubashi. The 1885 table on printed p. 60 (scan page 70, one-based) is a complete chronological pilot, not a selected set of interesting residuals. Transcribed from the searchable representation of the original scan, not its pixels. The source labels four numbered rows (12,18,19,22) tremors rather than numeric displacements. The other 21 rows, with all four horizontal numerical fields, are preserved in rec076_sekiya.js. Treat blanks and tremors as missing, not zero. No inferred edits replace the raw data.

Primary scan: https://upload.wikimedia.org/wikipedia/commons/7/76/The_Journal_of_the_College_of_Science%2C_Imperial_University_of_Tokyo%2C_Japan_%3D_Tokyo_Teikoku_Daigaku_kiyo._Rika_%28IA_journalofcollege02toky%29.pdf#page=70
Formula and instrument threshold: printed pp. 58–59 (#page=68–69). Comparative summary for the 1887 event: printed p. 72 (#page=82).
Retrospective author index: https://repository.dl.itc.u-tokyo.ac.jp/record/37777/files/jcs03200i.pdf#page=27
Alternative printing: Transactions of the Seismological Society of Japan vol. XII, pp. 83–106, catalogue https://ci.nii.ac.jp/ncid/BB15564521 ; table of contents https://books.google.com/books?id=754BQ8n8oi0C . Not examined at cell level.
Attempts to fetch screenshots from the Wikimedia PDF and to access Internet Archive page images failed. No claim that a discrepancy originated in printing rather than extraction.

## 1. A numerical reconstruction of the calculation

Let D denote the full horizontal displacement range (2r), T the period, v the velocity and a the acceleration. Sekiya explicitly assumes harmonic motion for the derived columns: v = pi D/T, a = 2v²/D. His data are not direct peak accelerometer readings.

At the common 0.1 mm/s² comparison precision (absolute residual strictly below 0.05), the direct formula 2pi²D/T² matches 3/21 extracted acceleration cells, whereas the formula 2v_printed²/D matches 16/21. The latter fails at 4, 6, 15, 23, 25. The two rows displaying '2.' might have been rounded to integer precision; we deliberately use a common tenth-unit comparison rather than infer original rounding rules. Agreement is evidence consistent with staged calculation from reported velocity, not proof of historical workflow. Some inputs display fewer decimals; our convention is a sensitivity model.

Assume D,T each within ±0.05 of the transcribed value, and v within ±0.05 (±0.005 for No. 6, which reads 0.31). Bounds on possible harmonic v are pi(D−.05)/(T+.05) and pi(D+.05)/(T−.05). Exactly two velocity cells are incompatible even under this relaxed interval model:
- No. 13: D=.3, T=9.0, v=1.6, a=17.1. Velocity interval .08678–.12286 mm/s. Candidate T=.6 yields v=1.5708, rounded 1.6, and staged a=17.0667, rounded 17.1.
- No. 25: D=3.5, T=1.4, v=7.0, a=35.7. Velocity interval 7.47482–8.26123 mm/s. Candidate v=7.9 gives staged a=35.66286, rounded 35.7; direct v=7.85398 also rounds to 7.9.
These are candidate transcription repairs, not unique latent reconstructions or confirmed errata. The other rows' velocity interval compatibility is necessary, not sufficient for full joint consistency with acceleration.

## 2. A robust distinction between displacement and harmonic acceleration

No. 2: D=6.5 mm, T=2.2 s; No. 5: D=1 mm, T=.7 s. The larger displacement event has a smaller harmonic acceleration proxy. Under the same ±.05 independent D,T allowances, No. 2 has a maximum possible proxy of 27.97011 mm/s², while No. 5 has a minimum of 33.33733 mm/s². Thus the reversal survives modeled rounding. This is not a comparison of actual peak ground acceleration.

The summary for 15 Jan 1887 (p.72) gives horizontal D=21 mm, T=2.5 s and vertical D=1.8 mm, T=.9 s. Vertical/horizontal displacement ratio = 3/35, about 8.57%; harmonic acceleration proxy ratio = (1.8/21)(2.5/.9)^2 = 125/189, about 66.14%. The periods refer to respective maximum motions, not necessarily simultaneous excursions.

## 3. What the retained summaries cannot reconstruct

Conditional mathematical demonstration: Suppose a smooth T-periodic scalar waveform x has full range D over the whole period. If M=sup|x''|, choose two extrema separated by the shorter of the two circular arcs, L≤T/2. At both extrema the derivative vanishes. On the arc, |x'(s)|≤M min(s,L−s). Integrating yields D≤ML²/4≤MT²/16, hence M≥16D/T². This bound assumes an exactly periodic waveform and known full range; it is not an inferred physical bound on the original earthquake record.

There is no finite upper bound on M from (D,T) alone. For any positive odd integer n and fixed 0<alpha<1, set
x_n(t)=(D/2)[(1−alpha)cos(2pi t/T)+alpha cos(2pi n t/T)].
The convex combination lies in [−D/2,D/2] and reaches both endpoints (at 0 and T/2). The fundamental frequency is retained, so its least positive period is T. The triangle inequality and equality at t=0 give the exact peak acceleration
M_n=(2pi²D/T²)[1−alpha+alpha n²].
For alpha=.1 and n=1,3,11,101, the harmonic-proxy multipliers are 1, 1.8, 13, 1021. The model is a mathematical counterexample; no claim that earthquakes have these spectra or that real instruments admit arbitrary frequencies. A bandwidth constraint or trace is extra evidence needed for an upper bound. Novelty of this elementary argument is not claimed.

## 4. Archival recovery route

- Ewing's contemporary account of the 15 January 1887 record, including component traces and clock startup caveat: https://doi.org/10.1038/036107a0 .
- Sekiya's physical 3D trajectory model (museum examples): https://www.whipplemuseum.cam.ac.uk/explore-whipple-collections/models/japanese-earthquake-model and https://www.kahaku.go.jp/exhibitions/vm/past_parmanent/rikou/seismology/sekiya.html . Both describe surviving enlarged wire representations of the 1887 event; time divisions differ in wording and should be reconciled before any coordinate reconstruction.
- Sekiya's 1887 model paper: https://repository.dl.itc.u-tokyo.ac.jp/records/317 .
- University of Tokyo historical seismogram catalogue: https://wwweic.eri.u-tokyo.ac.jp/susu/gaiyou.html . It describes microfilm availability from 1881 to 1993; individual event holdings not checked.
- Osako and Noguchi (2006), 177 duplex-pendulum horizontal records from 1887–1911 reproduced and digitized, https://www.eri.u-tokyo.ac.jp/BERI/pdf/IHO81101.pdf#page=1 . Abstract inspected only; not an assertion that these contain the three-component January event.
- A contemporary description of the model: https://doi.org/10.1038/037297a0 .
- Sekiya's 1886 account of systematic instrumental recording: https://doi.org/10.1038/033603c0 .

Next: visually verify p.60 and the two candidate cells in the alternative printing, inspect the surviving 1887 component trace and model paper, then test time-base and bandwidth constraints before digitizing acceleration. Do not fit unrestricted high-frequency waveforms to sparse historical summaries. The prior research index through REC-075 had no Sekiya entry; no open issues or PRs were found. Scholarly novelty of the numerical audit has not been established.

## Reproduction

Run node research/rec076_sekiya.js (no dependencies). The JS audit function was executed before upload; the same principal calculations were independently checked in local Python using Decimal/Fraction and floating point for pi. Node execution of the committed file is not claimed. The result is a source-consistency pilot, not a revised earthquake catalogue.
