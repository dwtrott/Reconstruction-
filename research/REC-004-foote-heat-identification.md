# REC-004 — Eunice Foote's 1856 temperature contrasts and heat-input identifiability

Date: 2026-12-06. Status: completed small pilot; not a new climate-physics result.

## Provenance
Eunice Foote, “Circumstances affecting the Heat of the Sun's Rays,” American Journal of Science and Arts, series 2, 22(66), November 1856, pp. 382–383; presented August 23, 1856. Smithsonian Libraries and Archives copy catalogued at https://www.biodiversitylibrary.org/part/344552 ; alternative facsimile https://www.risorsa-acqua.it/PDF/eunicefoote.pdf (zero-based PDF pages 5 and 6). Both page images inspected 2026-12-06. All three tables manually transcribed in rec004_foote.js: 15 paired rows, 60 numeric cells. The separate final four gas readings in prose are not appended to the series because their relation to the tables is not established. No raw laboratory notebooks inspected.

## Descriptive results
Let X = sun reading minus shade reading for each condition. Subtract control X from treatment X at corresponding published row indices (not asserted simultaneous shade/sun readings). No curve-fitting or extrapolation. All differences below in degrees Fahrenheit.

| Comparison | Rowwise difference of differences | Final raw sun difference | Final shade-adjusted difference |
|---|---|---:|---:|
| Condensed vs exhausted air | 0,11,18,20,21 | 22 | 21 |
| Damp vs dry air | 0,2,4,6,9,8 | 12 | 8 |
| CO2 vs common air | 0,3,7,16 | 20 | 16 |

Final contrasts preserve their direction. Shade adjustment reduces the final humidity contrast by one-third and CO2 contrast by one-fifth. These are temperature contrasts, not flux, radiative forcing or causal effect sizes. If each recorded integer were rounded to nearest degree with no other error, the worst-case rowwise contrast error would be 2 F by triangle inequality; final intervals are [19,23], [6,10], [14,18]. This sensitivity assumption is not an instrument calibration or a confidence interval.

## Constructive nonidentification witness
The common-air excesses are 10,13,19,19; CO2 excesses 10,16,26,35. For an illustrative discrete lumped heat balance choose normalized heat capacity 1 and normalized step length 1 (e.g. 2.5 minutes), and start at the first recorded excess. On each interval let
    x_next - x = p - k_i (x_next + x)/2.
Then k_i = (p - (x_next-x))/mean(x_next,x). Positive k_i models effective losses; p is normalized net applied heating independent of this loss term, not a measured solar absorption. This is a phenomenological model of the shade-subtracted reading, not a physical reconstruction of the apparatus. The shade reading need not equal actual heat-sink temperature; equal effective heat capacity, equal intervals and linear loss are deliberate assumptions.

Fix air p=12. Three exact witnesses set CO2 p=11,12,15 respectively (lower, equal or higher input). Effective loss coefficients:
- air: 0.782609, 0.375000, 0.631579;
- CO2 lower input: 0.384615, 0.047619, 0.065574;
- CO2 equal input: 0.461538, 0.095238, 0.098361;
- CO2 higher input: 0.692308, 0.238095, 0.196721.

All coefficients are positive and all CO2 coefficients are smaller than their corresponding air coefficients. Forward substitution x_next = (x+p-k_i*x/2)/(1+k_i/2) reproduces each subsequent excess exactly up to floating-point rounding. Thus even restricting to smaller effective losses does not identify the sign of the input difference under this deliberately flexible model. The qualitative report of slower cooling is compatible with, but does not measure, a smaller loss coefficient; there are no quantitative cooling observations here. The variable coefficients are fitted separately per interval, not a predictive model or evidence that Foote's actual mechanism was nonradiative. Under more restrictive calibrated models the result could differ. No inference about Earth's climate sensitivity follows.

## Related scholarship and boundaries
Ortiz and Jackson, Notes and Records 76 (2022), 67–84, https://doi.org/10.1098/rsnr.2020.0031 already analyzed paired warming and time-dependent curves, including incomplete equilibration. Raimondi (2023), Chemical Engineering Transactions 99, 547–552, https://doi.org/10.3303/CET2399092 reports numerical reconstruction difficulties and discusses heat balance. Wagoner, Liu and Tobin (2010), “Climate change in a shoebox: right result, wrong physics,” American Journal of Physics 78, 536–540, is cited by Ortiz/Jackson for convection in related demonstrations. The present witness is a small explicit identification counterexample, not a claim that these concerns were previously unknown. Foote's historically important observation and independently established atmospheric radiative physics are not challenged by the limited inference from this apparatus.

## Reproduction and next steps
Run node research/rec004_foote.js. The exact audit function was executed in JavaScript before committing, with assertions for all three contrasts, positivity and forward prediction; Node wrapper not separately executed. No independent transcription or editorial review. Stop this pilot unless quantitative cooling records or apparatus specifications become available. A future reconstruction would require known gas pressure, actual heat capacity and calibrated optical, thermal and convective transfer. Next research selection should diversify toward less-studied archival observations outside experimental physics.
