# REC-077 — The lost correction to the Sobral eclipse displacement table

Date: 2026-12-11. Status: facsimile-verified numerical pilot; historical erratum independently corroborated; no new test of general relativity.

## Sources and scope

- Primary: F. W. Dyson, A. S. Eddington and C. Davidson (1920), Philosophical Transactions A 220, 291–333, DOI [10.1098/rsta.1920.0009](https://doi.org/10.1098/rsta.1920.0009). [Scanned copy](https://astronomyforchange.org/wp-content/uploads/2021/06/DysonOriginalPaper_1919TSE_rsta.1920.0009.pdf), zero-based PDF pages 3, 13, 17, 18, 19 and 41 visually inspected (printed pp. 293, 303, 307, 308, 309, 331).
- Catchpole and Dolan, [Royal Observatory Greenwich historical account](https://www.royalobservatorygreenwich.org/articles.php?article=1283), errata transcription after the further-reading section. This is a secondary transcription of the slip, not an image of the slip. It explicitly changes star 6 on p.309 from +0.10 to -0.10. The other listed corrections on pp.303 and 307 match the uncorrected printed cells inspected; no full plate reduction attempted.
- Two online editions of Einstein's popular exposition, [Gutenberg 36114, Appendix III, p.128](https://www.gutenberg.org/cache/epub/36114/pg36114-images.html) and [Wikisource 1931 Appendix III](https://en.wikisource.org/wiki/Relativity_(1931)/Appendix_3), retain +0.10 for star 6. They also report -0.22 rather than -0.32 for the predicted first coordinate of star 11 and reverse both first-coordinate signs for stars 5, 4 and 3 relative to the 1920 report. These are digital textual discrepancies, not established printing errors or independent witnesses; inspect physical editions and coordinate conventions before attribution.
- H. N. Russell (1920), [Note on the Sobral Eclipse Photographs](https://doi.org/10.1093/mnras/81.2.154), already discusses non-radial displacement and plate-reduction systematics. The Greenwich account also describes the 1979 Harvey remeasurement and cites Kennefick and Longair. This pilot is a documentary consistency audit, not a priority claim.

## Reconstructed data and two independent consistency checks

Run `node research/rec077_eclipse.js`. The embedded dataset preserves signed printed values in integer hundredths of arcseconds, including the incorrect +10 in the p.309 row. Four seven-reading channels from p.308 for each of seven stars (196 readings, 28 means), p.309 vectors and p.331 radial values were transcribed visually. 27 of 28 means agree with ordinary nearest-hundredth rounding of the displayed inputs. Star 11 eclipse declination sums to +25 hundredths over seven plates, hence +0.035714... arcsec, while the printed mean is +0.03. This is compatible with unprinted precision of +/-0.005 in each reading and in the mean; do not label it a definite error. All 28 are compatible with that rounding model (|sum - 7*printed mean| <= 7 integer units).

The p.309 observation vector is the eclipse mean minus comparison mean in each coordinate. All 14 components agree exactly after the documented correction. Star 6 is -0.03 - (+0.07) = -0.10 in right ascension, not +0.10; declination is +0.87 - +0.30 = +0.57.

Independently, let p be the predicted vector and u the observed vector on p.309. The radial component is p·u / ||p||, not ||u||. All seven predicted radial values equal rounded ||p||, and all seven observed radial values on p.331 equal rounded projections after the erratum (six before it; only three agree with the unsigned observed norm). Integer squared comparisons verify rounding without floating-point tolerance. Star 6 projection is +0.57712157 arcsec with the printed sign, +0.55722083 with the corrected sign, versus +0.56 on p.331. The two checks are internal consistency across tables, not independent observational samples.

Even allowing each printed component of the uncorrected predicted and observed star-6 vectors +/-0.005 arcsec, its projection stays above 0.565. In hundredths, t = p_x/p_y ranges from 3.5/40.5 to 4.5/39.5. The projection (u_x t + u_y)/sqrt(1+t^2) increases with both components, and with t on this rectangle since u_x - u_y t > 0. At the lower corner its value exceeds 56.5, as verified by squared integer comparison. The corrected central values are an explicit compatible witness. This is a conditional mathematical robustness check on the printed sign, not a physical error estimate.

## Descriptive radial model sensitivity

The seven p.331 points (predicted Einstein displacement x, observed y) are already reduced results, not raw independent observations. Compare fixed shapes y = (A/1.75)x + b, with A equal to the historical alternatives 1.75, 0.87 or 0 arcsec at the limb and a deliberately hypothetical common additive radial offset b. For each A the residuals r_i = y_i - (A/1.75)x_i give exact minimax error (max r - min r)/2, attained at b = (max r + min r)/2. The extrema alone give a lower-bound certificate. Arithmetic uses integer numerators with common denominator 17500 arcsec.

| A (arcsec) | Maximum residual, b=0 | Optimal b | Minimax residual |
|---|---:|---:|---:|
| 1.75 | 0.160000 | 0.020000 | 0.140000 |
| 0.87 | 0.582514 | 0.311714 | 0.270800 |
| 0 | 1.020000 | 0.610000 | 0.410000 |

Under arbitrary additive perturbations of each of the seven y values bounded in magnitude by epsilon, each minimax error is 1-Lipschitz in epsilon (triangle inequality and minimizing over b). Thus the strict full-versus-half ordering is guaranteed for epsilon < (0.2708-0.14)/2 = 0.0654 arcsec, with the displayed x values fixed. This is a sufficient radius, not claimed sharp. The common radial offset is not an optical plate-calibration model; direction-dependent and scale-dependent systematics, covariance, plate selection, and estimation uncertainty are outside the pilot. No statistical confidence or new physical finding follows.

## Next steps and limitations

Obtain an actual errata slip and printed popular-exposition pages; then reconcile the remaining coordinate discrepancies and investigate Russell's contemporary alternative reductions and Harvey's remeasurement. The original plates and calibration records have not been inspected. The script function was executed in a JavaScript runtime before upload, not standalone Node. No scholarly novelty claimed. Pause further physical inference pending source/calibration work.
