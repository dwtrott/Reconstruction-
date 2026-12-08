# REC-022B — Rumford's paired cooling and warming experiments (1804)

Date: 2026-12-07. Status: completed provisional transcription pilot; exact conditional endpoint certificate. Follow-up to REC-022, not a new physical discovery.

## Primary evidence and provenance

Benjamin Thompson (Count Rumford), "An enquiry concerning the nature of heat, and the mode of its communication," Philosophical Transactions 94 (1804), 77–182, DOI https://doi.org/10.1098/rstl.1804.0009. Experiments 25–26, printed pp. 127–128; experiment 28 p. 131. Wellcome/Internet Archive scan: https://upload.wikimedia.org/wikipedia/commons/9/96/Philosophical_transactions_of_the_Royal_Society_of_London._1804._%28IA_s3id13528420%29.pdf#page=147 (next PDF page is warming table; p. 131 is PDF page 151). Second scan: https://upload.wikimedia.org/wikipedia/commons/8/8b/Philosophical_Transaction_Of_The_Royal_Society_Part-i%281804%29_%28IA_dli.ernet.534353%29.pdf#page=145 (warming table). Both are digitizations of the published paper, not independent experiments. Page image requests failed; table transcribed from machine-readable text, not facsimile verified.

Experiment 25: ambient 51.5 F; bare instrument 3 and membrane-covered instrument 4 cool from 101.5 to 91.5 F in 45 and 27.75 minutes respectively. The second scan's OCR drops a digit in the latter time (2.75); the first scan and the explicit cross-reference in experiment 28 both give 27.75. Treat the discrepancy as a likely OCR error, not a confirmed printing error. Rumford then left both vessels in a cold room overnight and moved them to a warm room (experiment 26).

Warming table, time in minutes from 7:30 am, temperature in F. Dashes are missing ambient readings, not interpolated data.

| t | bare | covered | air |
|---:|---:|---:|---:|
|0|50.125|49.25 (alt 49.5)|64|
|15|51.5|51.5|64.5|
|30|52.5|53.125|65|
|45|53.75|54.875|—|
|60|54.375 (alt 54.125)|56|—|
|75|55.5|57.125|—|
|90|56.25|58.5|—|
|120|57.5|60|—|
|150|58.25|61.25|—|
|180|59.5|62.125|—|
|210|60.5|63|—|
|240|61|63.5|64.5|

The alternatives are from the second scan's OCR. All four combinations of disputed cells were retained. The two sources agree on the remaining entries used here.

## Transfer test

Question independently selected: does a constant lumped heat-transfer rate calibrated on experiment 25 transfer without refitting to experiment 26? This is more restrictive than Rumford's qualitative observation that the cover speeds warming as well as cooling, and is not a claim that he proposed this model.

For d minutes over a 50-to-40 F excess cooling interval under fixed ambient, k=log(5/4)/d. For warming, assume dT/dt=k(A(t)-T), k constant and positive, and A(t) bounded throughout by [64,65] F (only four room observations exist; this envelope is an assumption). Variation of constants gives T(t)=exp(-kt)T(0)+integral_0^t k exp(-k(t-s)) A(s) ds. Therefore the largest possible endpoint is 65+(T(0)-65)exp(-240k), regardless of the ambient path.

| vessel | cooling k (1/min) | max warm endpoint F | reported F | effective constant ambient required F |
|---|---:|---:|---:|---:|
| bare |0.00495875|60.47516|61|65.75429|
| covered |0.00804121|62.71366|63.5|65.91987|
| covered alt |0.00804121|62.74996|63.5|65.87741|

The required constant ambient is the exponentially weighted average necessary to reach the reported endpoint with the transferred k. It is not an estimate of actual room temperature.

## Exact stress test

Allow independent +/- 1/8 F on both warming endpoints, expand the ambient envelope to [63.875,65.125], allow +/- 1/8 F independently on the nominal 50 and 40 cooling excesses, and +/- 1/4 minute on the cooling interval duration. This is a declared tolerance model, not an instrument uncertainty estimate; cooling ambient is assumed constant and its possible effects on excess are represented only by the declared excess tolerances. Warming elapsed time is held fixed.

Fastest permitted cooling calibration has q_min=exp(-240 k_max)=(319/401)^(960/D), where D=4d-1. In units of eighths F, A=521, I=initial+1, F=final-1. The maximum transferred endpoint falls below the lowest observed endpoint iff q_min>(A-F)/(A-I). Raise both sides to D and cross-multiply: 319^960 (A-I)^D > 401^960 (A-F)^D. All integers are positive. The script verifies this exactly with BigInt for both vessel series and their alternatives. The conservative remaining margins are 0.11124 F (bare), 0.38892 F (covered), and 0.35497 F (covered alternative). These margins are not confidence intervals.

Separately, endpoint-only necessary warming k ranges under the expanded ambient and endpoint tolerances: bare [0.00521985,0.00674370], covered [0.00915510,0.01698974], covered alternate [0.00908843,0.01691851] per minute. Maximum cooling k values are 0.00511219 and 0.00831892. Warming ranges are disjoint across vessels, even allowing separate ambient paths. These are outer constraints, not a joint fit to the full series. The covered vessel is warmer at all ten sampled times from 30 minutes onward, robust to the same independent temperature tolerance. The historical qualitative comparison survives, while the constant-rate transfer fails conditionally.

## Interpretation, counterevidence and limitations

Rumford already reported the qualitative result. His separate radiation experiments are discussed in https://www.uni-flensburg.de/en/working-group-physics/histolab/thematical-subsections/thermodynamics/rumfords-experiments-on-heat-radiation and the history of his heat theory is reassessed by Stephen J. Goldfarb, https://www.cambridge.org/core/journals/british-journal-for-the-history-of-science/article/abs/rumfords-theory-of-heat-a-reassessment/CC1EAFE437BC8DE86E00DED3D912CE9D. These do not validate the present numerical transfer test. Novelty of this specific test has not been established. No inference about emissivity alone, material constants, microscopic mechanisms, or direction-dependent heat transfer follows: cooling and warming used different absolute temperatures, thermal histories, and possibly different effective boundary conditions; ambient was sparsely sampled. Nonlinear radiative/convection terms, internal thermal state or unreported room excursions could produce transfer failure. The experiments are not a direct independent replication of the 1798 apparatus. Rumford's historical explanation in terms of cold rays is not modern heat-transfer theory.

## Reproducibility and next steps

Run `node research/rec022b_rumford_transfer.js`. Standard JavaScript only; exact endpoint certificates plus floating-point descriptive rate values. The audit function was executed before commit. Next: seek a visually readable facsimile of pages 127–128 and inspect the 26-hour paired register on p. 83 with explicit ambient sampling before fitting temperature-dependent models. Do not silently resolve conflicting OCR values.
