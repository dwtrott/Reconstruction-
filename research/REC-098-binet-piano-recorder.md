# REC-098 — Binet and Courtier's pneumatic piano recorder: recoverable information

Date: 2026-12-12. Status: source-led methodological pilot; no historical trace digitized, no claim of new historical discovery.

## Source ledger
- Binet and Courtier, *Le critérium musical*, L'Année psychologique 1 (1894 issue; bibliographies also date publication 1895), pp. 529–530, https://www.persee.fr/doc/psy_0003-5033_1894_num_1_1_1270 . Opening text: shared rubber tube across black and white keys, both ends connected to one recording drum.
- Binet and Courtier, *Recherches graphiques sur la musique*, L'Année psychologique 2 (1895 issue, also cited as 1896), pp. 201–222, DOI https://doi.org/10.3406/psy.1895.1535 . Consulted textual pp. 201–202 at https://www.persee.fr/doc/psy_0003-5033_1895_num_2_1_1535 and https://www.persee.fr/doc/psy_0003-5033_1895_num_2_1_1535?pageId=T1_202 . Describes recording key mechanics rather than acoustic sound, and interprets trace height, length and shape. Remaining page requests 205–209 failed.
- Binet, *Nouvelles applications et modifications de la méthode graphique*, same volume pp. 776–782, opening page https://www.persee.fr/doc/psy_0003-5033_1895_num_2_1_1702 . Describes pen inertia distorting traces, a capillary aperture reducing oscillations (Fig. 134), and prior analogous work by Marey (1876, p. 195).
- *The Graphics of Piano Touch*, Nature 52 (17 Oct 1895), 597–599, https://doi.org/10.1038/052597f0 ; digitized issue https://dbc.wroc.pl/Content/17186/PDF/19324.pdf (PDF pages 9–11 in one-based numbering). Text describes simultaneous chords and sequential held keys in Fig. 2, connecting both tube ends to reduce positional delays, damping in Fig. 3, and decreasing reported movement amplitude with increasing trill speed. This is a contemporary summary of the French research, not an independent experiment.
- C. H. Judd, review, Psychological Review 3 (1896), 112–113, https://upload.wikimedia.org/wikipedia/commons/f/fa/Psychological_review_%28IA_psychologicalrev03ameruoft%29.pdf#page=130 . Describes tube diameter 6 mm, common drum, capillary and interpretation of trace. Also a derivative account.
- Later contextual scholarship: https://doi.org/10.1002/jhbs.21790 (instrument makers in Binet's laboratory, bibliographic references); https://doi.org/10.2307/40285556 (Moore 1992, digitally recorded note timing/hammer velocity, independent physiological measurements); https://www.pianola.org/reproducing/reproducing_early.cfm (history of piano recording). These do not establish novelty of the following elementary models.

PDF screenshots for both contemporary summaries failed; all source observations are text-witness level. The 1895 Academy note (Comptes rendus 120, 646–647), Revue Scientifique 4th series 4, 5–15 (6 July 1895), and complete journal article are next retrieval targets. No original trace or physical instrument was examined.

## 1. A shared channel is not a complete musical performance

Under an illustrative additive equal-gain model, a six-key subset has scalar level y=sum(x_i), where x_i is 0 or 1. The 63 nonempty subsets yield only six nonzero levels; multiplicities are 6, 15, 20, 15, 6, 1. A three-key chord has 20 possible identities. If strengths are free, one key with contribution 2 and two with contribution 1 each collide as well. With known positive but unequal gains, continuous amplitudes can also be adjusted to collide. The simple model is not an assertion that the actual pneumatic waveforms are identical: position-dependent arrival times and waveform shapes could encode information if independently calibrated. A known score supplies additional constraints. Do not convert a single archived trace into claimed pitches without validation.

## 2. A recorder can imitate a decline in playing strength

The Nature summary describes falling trace amplitude at faster playing rates. Binet's own instrumentation note identifies pen oscillation and a capillary remedy. To test a competing explanation, model the recording chain as a unit-DC-gain first-order low-pass with cutoff fc. For sinusoidal input amplitude A at frequency f, measured steady-state amplitude is A/sqrt(1+(f/fc)^2). This is a phenomenological model, not an identified pneumatic model; actual dynamics may be higher order.

Synthetic pilot: fc=5 Hz and constant input amplitude 1, versus fc=10 Hz and declining input amplitudes chosen to yield the same measured amplitudes.

| f (Hz) | observed amplitude | alternative true amplitude |
|---:|---:|---:|
|2|0.928477|0.946864|
|4|0.780869|0.841021|
|8|0.529999|0.678730|
|12|0.384615|0.600788|

All four pairs match to numerical precision. This is amplitude-only observational equivalence, not equality of complete waveforms without phase adjustment. Constant input yields a 58.58% fall from 2 to 12 Hz. This is a counterexample to identifying force decline from amplitude decline alone under unknown response, not a correction of historical data. Neither cutoff nor any listed frequency is historical. It does not explain a measured high-speed plateau by itself.

## 3. Dual-ended propagation

In a simple uniform tube of length L and propagation speed c, with an ideal detector responding at first arrival, one-ended delay x/c spans [0,L/c]; two-ended delay min(x,L-x)/c spans [0,L/(2c)]. Dual access halves worst-case geometrical delay but does not make it zero. Illustrative L=1.2 m, c=343 m/s yields 3.498542 ms vs 1.749271 ms; neither dimension nor effective propagation speed is recovered from the historical instrument. Elastic tubing, capillary, drum and threshold dynamics may invalidate a pure first-arrival model.

## Validation and next step
Run python3 research/rec098_binet.py; standard library only. The corresponding script was executed locally; all assertions passed. The exact combinatorial calculation and idealized timing bound are mathematical, not physical measurements. No historical trace values have been transcribed. Next: retrieve full original pages and Figs. 2–5 / 134; digitize paired damping/no-damping traces only if scales and matched inputs can be established; classify score-known versus score-unknown passages. If calibration is missing, report relative timing or bounds rather than reconstructed absolute force. A modern bench pilot should use known repeated key actuation at fixed amplitude across rates, single-key calibration at multiple positions and simultaneous chord controls; use independent hammer or displacement sensor. Prioritize that over adding more synthetic parameter sweeps.

Repository index checked (no indexed Binet/Courtier project), open issues and PR searches returned none. Models and six-key enumeration selected independently. Scholarly novelty is unestablished; the historical apparatus is documented in existing literature.
