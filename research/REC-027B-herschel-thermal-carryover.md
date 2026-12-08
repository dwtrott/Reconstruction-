# REC-027B — Herschel's thermal carryover and a conditional peak-order theorem

Date: 2026-12-08. Status: primary printed endpoint audit; conditional dynamical model, not a calibrated reconstruction.

## Provenance and selection

Main README and REC-027 reviewed; open issues and PRs empty. This extends REC-027's endpoint uncertainty analysis by explicitly modelling response time rather than adding another static error allowance.

Primary source: William Herschel, *Experiments on the Refrangibility of the Invisible Rays of the Sun*, Phil. Trans. 90 (1800), 284–292, [DOI](https://doi.org/10.1098/rstl.1800.0015). [Smithsonian/BHL scan hosted by UCSB](https://web.physics.ucsb.edu/~lecturedemonstrations/Linked%20files/Phil%20Trans%201800%20pp%20284-292.pdf), printed pp. 285–286, 288–290 (zero-based PDF pages 3,4,6,7,8) visually rechecked. P. 289 explicitly describes moving the already-warm detector; the two tables share an identical boundary row. The bulb diameter is 1/2 inch. P. 290 explicitly warns that solar intensity changed between early and late experiments.

The earlier March paper [DOI 10.1098/rstl.1800.0014](https://doi.org/10.1098/rstl.1800.0014) was located, but JSTOR yielded only metadata and the Royal Society PDF and 1912 reprint were inaccessible via retrieval. Its original manuscript is [L&P/11/124](https://makingscience.royalsociety.org/items/l-and-p_11_124/paper-of-the-powers-of-the-prismatic-colours-to-heat-and-illuminate-objectsrefrangibility-of-radiant-heatmethod-of-viewing-the-sun-with-telescopes-of-large-apertures-by-william-herschel); the [RAS archive catalogue](https://ras.ac.uk/library/171-miscellaneous3/86-the-herschel-archive-william-herschel-part-3-of-3) independently lists related papers as 6/2–6/4. Neither manuscript inspected. No thermometer response time recovered. The [Science Museum object 1876-951](https://collection.sciencemuseumgroup.org.uk/objects/co3632) lists overall mounted dimensions 140 x 160 x 60 mm, but does not specify refractive index, apex angle or secure identity as the discovery prism. [Greenwich AST0901](https://www.rmg.co.uk/collections/objects/rmgc-object-11063) contains three more candidate prisms with uncertain ownership. These metadata are insufficient for a calibrated wavelength conversion.

## Verified endpoint data

All values degrees F, control-adjusted as in REC-027; both standards independently give the same endpoints.

| Position | Duration (min) | Initial excess (model) | Terminal excess |
| --- | ---: | ---: | ---: |
| red boundary | 10 | 0 | 8 |
| 1/4 inch beyond | 10 | 8 | 9 |
| 1/2 inch beyond, later | 16 | 0 | 8.75 |

The quarter-inch increment is only 1, not 9. The code preserves all 33 readings of these three printed tables. The zero excess at the first and third starts is an explicit baseline/reset modelling assumption, not an independently measured absolute thermal equilibrium. Intermediate readings have no printed individual times and are not fitted.

## Conditional model and theorem

Let x be the control-adjusted thermal excess and assume a common first-order time constant tau>0 and constant equilibrium excess E during each exposure: dx/dt=(E-x)/tau. Its solution over duration d is x_end=exp(-d/tau)x_start+(1-exp(-d/tau))E. Further assume equal irradiance scaling and heat-loss properties across these three late trials, so equilibrium excesses are comparable as heating responses. This is a deliberately idealized endpoint model; it does not assume that Herschel himself used it.

Put a=exp(-10/tau) in (0,1), b=a^(8/5). The three implied equilibria are

- B=8/(1-a), at the boundary;
- Q=(9-8a)/(1-a), at the quarter-inch position;
- H=(35/4)/(1-b), at the half-inch position.

Q-B=(1-8a)/(1-a). Thus Q>B for tau<10/log(8) (~4.809 min); B>Q above that threshold; equality at it.

**Theorem (conditional on exact endpoint model): H < max(B,Q) for every positive finite tau.** Consequently the maximum among these three sampled positions switches from Q to B at the threshold, and never occurs at H, even though the measured half-inch response exceeds the boundary response.

Proof: for 0<a<=1/8, (1/8)^3 < (3/10)^5 implies b<3a/10. Multiplying Q-H by 4(1-a)(1-b)>0 gives 1+3a-36b+32ab > 1-(39/5)a >= 1/40 >0. For a>=1/8 the secant slope f(a)=(1-a^(8/5))/(1-a) is nondecreasing by convexity of x^(8/5). At a=1/8, b<3/80, so f(a)>=f(1/8)>11/10>35/32. This is precisely B>H. QED.

This is an exact mathematical result on the stated model, not evidence that the physical maximum of the solar spectrum is at the red boundary or quarter inch.

## Numerical witnesses

Let t be two-minute thermal retention, so a=t^5, b=t^8. Rational choices give exact equilibrium witnesses:

| t | tau (min) | B | Q | H |
| --- | ---: | ---: | ---: | ---: |
| 1/2 | 2.885390 | 8.258065 | 9.032258 | 8.784314 |
| 2/3 | 4.932607 | 9.213270 | 9.151659 | 9.105274 |
| 7/10 | 5.607347 | 9.616194 | 9.202024 | 9.285278 |

The first two witnesses exhibit different maxima despite reproducing all three endpoints exactly. Third shows H can exceed Q yet never B simultaneously. No tau inferred; witnesses are not parameter estimates.

## Validation, limitations and next steps

Run `python research/rec027b_herschel_thermal.py` (standard library only). Local standalone Python execution passed all exact Fraction checks, including 999 rational retention grid points as supplementary validation, not proof. Local executed file Git blob SHA 4402ea8f99fe45c73f04a60eeaa60dac0fc165c7. Transcription single reviewer. Model does not fit intermediate readings; repeated rounded values need not obey exact first-order kinetics; no calibrated uncertainty. Variable irradiance, control lag, different reset states, spatial averaging, response constants or changing heat loss can invalidate the theorem as a physical inference. The 1800 author explicitly flags irradiance changes, and the half-inch trial's initial excess is not independently calibrated. Do not infer a continuous spatial maximum from three finite detector locations. Historical context and detector limitations already discussed in [IOP teaching notes](https://spark.iop.org/herschels-infra-red-experiment) and [APS history](https://www.aps.org/apsnews/2024/02/william-herschel-invisible-light); scholarly novelty of the conditional theorem unestablished.

Pause quantitative wavelength and physical thermal-time estimation until the earlier calibration paper/manuscript and optical specifications can be accessed. A valuable follow-up is a separate counterevidence study of contemporary attempts to reproduce or challenge Herschel's spectral heating results, with original source verification. No new experiments.
