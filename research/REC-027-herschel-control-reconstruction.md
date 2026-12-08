# REC-027 — Herschel's 1800 infrared discovery: control reconstruction and peak identifiability

Date: 2026-12-08. Status: facsimile-transcribed pilot; verified conditional arithmetic, no claim of novel infrared physics.

## Sources and method

- William Herschel, *Experiments on the Refrangibility of the Invisible Rays of the Sun*, Philosophical Transactions 90 (1800), 284–292, DOI [10.1098/rstl.1800.0015](https://doi.org/10.1098/rstl.1800.0015); dated March 17, read April 24.
- [BHL/Smithsonian scan hosted by UCSB](https://web.physics.ucsb.edu/~lecturedemonstrations/Linked%20files/Phil%20Trans%201800%20pp%20284-292.pdf), printed pp. 285–292, PDF zero-based indices 3–10, visually inspected. Ten tables, 37 rows, 111 readings (including repeated boundary row). Original table column order preserved, including instrument rotation on p. 286. Printed endpoint durations do not supply individual row times. Readings in degrees on the historical Fahrenheit scale; no conversion applied. 
- [Royal Society manuscript L&P/11/125](https://makingscience.royalsociety.org/items/l-and-p_11_125/paper-experiments-on-the-refrangibility-of-the-invisible-rays-of-the-sun-by-william-herschel), dated March 17, nine pages; catalogue inspected, manuscript not yet compared.
- [NASA/JPL educational reconstruction, p. 4](https://spaceplace.nasa.gov/review/posters/herschel/Herschel-ir-activity.pdf) documents nonuniform prism dispersion as a cause of the apparent infrared heating maximum. [History of infrared detectors](https://doi.org/10.2478/s11772-012-0037-7) and [APS historical overview](https://www.aps.org/apsnews/2024/02/william-herschel-invisible-light) establish that this discovery and experimental methodology are well known. [Science Museum object 1876-951](https://collection.sciencemuseumgroup.org.uk/objects/co3632) is a possible surviving prism, not securely identified as the precise discovery instrument.

No matching investigation found in main README or open issues/PRs. Chose this pilot to recover historical reduction conventions rather than reassert the discovery.

## Recovered endpoint arithmetic

For exposed instrument e, control c, define D(e,c) = (T_e,last - T_e,first) - (T_c,last - T_c,first). This cancels fixed offsets and common additive temperature drift, not differential gain, thermal response, or spatial gradients. The p. 289 quarter-inch experiment is explicitly a continuation without cooling; its first row equals the preceding final row. Use the preceding experiment's initial row for the cumulative response, not a fresh zero.

| ID | Printed page | Position | Raw rise | Adjusted against first / second standard | Reported |
| --- | --- | --- | ---: | --- | ---: |
| R05a | 285 | 0.5 in beyond red, No. 1 | 5.25 | 6.5 / 5.75 | 6.5 |
| R05swap | 286 | 0.5 in, No. 2 moved to exposed position | 2.75 | 2.75 / 2.75 | 2.75 |
| R10 | 286 | 1 in beyond red | 6.25 | 5.25 / 5.25 | 5.25 |
| R15 | 287 | 1.5 in beyond red | 3.25 | 3.125 / 3.125 | 3.125 |
| V10 | 287 | 1 in beyond violet, Nos. 1,2 | 0 / 0 | 0 / 0 (one control each) | no attributed heating |
| Vedge | 288 | first perceptible violet, Nos. 1,2 | 1 / 0.5 | 1 / 0.5 (one control each) | 1 / 0.5 |
| Rfull | 288 | full red | 7 | 7 / 7 | 7 |
| Redge | 289 | red edge, half bulb visible | 8.5 | 8 / 8 | 8 |
| R025 | 289 | 0.25 in beyond red, cumulative | 10.5 | 9 / 9 | 9 |
| R05b | 290 | 0.5 in beyond red, later | 8.25 | 8.75 / 8.75 | 8.75 |

All eight single-exposed reported effects reproduce with the first listed control, and seven with either. This is numerical concordance, not a claim of an undocumented explicit algorithm. The quarter-inch run alone gives a 2-degree raw increase and 1-degree adjusted increase over its immediately preceding state. Treating its published 9 degrees as an independent cold-start rise would be mistaken. The 1.5-inch figure is not a misprint: both controls rose by 1/8 degree.

## Sharp conditional sensitivity

Suppose each endpoint reading can independently deviate by at most epsilon degrees. Then D can change by at most 4 epsilon, with both endpoints attainable by choosing signs. The minimum of the eight exposed-versus-control contrasts in the first four runs is 2.75 degrees, so all remain strictly positive for epsilon < 11/16 degree; at epsilon = 1/8 their common conservative lower bound is 2.25. This is a deterministic bounded-error sensitivity analysis, not a confidence interval or a calibrated instrument error.

The final two beyond-red cumulative contrasts are 9 and 8.75 degrees. Their difference 0.25 has a sharp independent endpoint error radius of 8 epsilon because they use disjoint baseline and terminal rows. A tie is possible at epsilon = 1/32 degree, with both orders possible above that threshold. At epsilon=1/8, the gap interval is [-0.75,1.25]. Corner enumeration confirms the bound. The two controls yield identical central estimates for both experiments. The stated uncertainty refers to comparison of the recorded responses only, not estimation of an underlying physical maximum. The half-inch run earlier in the morning gave 6.5 (or 5.75), and Herschel explicitly warned on pp. 289–290 that solar intensity had changed. Sequential thermal carryover, exposure durations and irradiance are not controlled by this algebra.

Beyond-violet terminal changes are zero, yet the largest transient control-adjusted deviation is 1.25 degrees (No. 1, row 4); Herschel attributed such changes to air motion. This is not evidence of UV detection, nor does a null thermometer endpoint establish that invisible radiation is absent there.

## Physical interpretation and limits

A thermometer intercepts a finite spatial interval. If x=g(lambda) is the monotone prism mapping, ideal point irradiance per unit projected length is proportional to spectral irradiance per unit wavelength divided by |g'(lambda)|, before optical transmission and absorption corrections. A finite detector averages over its footprint, and temperature response additionally depends on heat losses and exposure history. Therefore a maximum in the projected heating response cannot be identified with the maximum of the solar spectral irradiance per unit wavelength. This is established optics, not a new discovery. The surviving data support the reported beyond-red effect under the additive control model much more strongly than the exact location of the maximum. Do not infer the wavelength, absolute power or fraction of invisible solar energy from these tables alone.

## Reproduce and next steps

Run `node research/rec027_herschel.js`. The audit function was executed in the available JS runtime with all assertions passing, including endpoint corner enumeration. Standalone Node invocation not separately tested; transcription is single-reviewer. No new physical experiments, calibrated uncertainty or literature-novelty claim. Compare manuscript L&P/11/125 against the printed fractions and inspect earlier paper L&P/11/124 for the thermometer calibration and relative sensitivity explanation. If prism identity/material remains unresolved, report ranges of plausible dispersion rather than a single wavelength reconstruction.
