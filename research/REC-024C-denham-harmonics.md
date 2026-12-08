# REC-024C — Denham's tidal observations: archival hazard and harmonic invariants

Date: 2026-12-08. Status: secondary-table pilot; no raw manuscript transcription. Related: REC-024B.

## Source audit

- Royal Society Archives, MA/156/1, H. M. Denham, tidal observations at Liverpool, 10 April–15 October 1834, 232 pp. Catalogue: https://makingscience.royalsociety.org/items/ma_156_1/tidal-observations-at-liverpool-england-by-henry-mangles-denham . Monthly abstracts pp. 3–15; half-hourly detailed journal pp. 33–231. Item images were not accessible in this run; no claim to have examined the manuscript.
- P. L. Woodworth, *A Study of Changes in High Water Levels and Tides at Liverpool during the Last Two Hundred and Thirty Years with Some Historical Background*, POL Report 56 (1999; PDF reconstituted 2006), §3.3 pp.19–20, §4.2 pp.29–31 and Table 2 p.66: https://nora.nerc.ac.uk/id/eprint/3916/1/ir56.pdf . Machine-readable table inspected; screenshot retrieval failed. The report already digitized the half-hourly measurements and undertook harmonic analysis, so this is not a discovery of the dataset. It reports instrumental tape slippage spanning 10–23 June 1834; its Fig.14 comparison excludes the affected interval. The surviving journal did not specify a precise gauge location, vertical datum or time convention; New Brighton and local mean time are the report's inferred choices.
- Whewell, *Researches on the Tides. Sixth Series*, 1836, p.300, §20: https://upload.wikimedia.org/wikipedia/commons/6/6b/Researches_on_the_Tides._Sixth_Series._On_the_Results_of_an_Extensive_System_of_Tide_Observations_Made_on_the_Coasts_of_Europe_and_America_in_June_1835_%28IA_jstor-108036%29.pdf#page=12 . Available indexed text explicitly attributes expected year-to-year differences in maximum range to astronomical corrections; he predicts a 26-inch larger maximum range at Liverpool in June 1835. This is a contemporary theoretical prediction, not an observation or a prediction of the spread statistic in REC-024B. Full PDF/image retrieval failed.

The intended matched-window test in REC-024B should not naively use Denham's June data as a clean control: the reported fault must first be masked or independently corrected, and usable tide pairs and window dates must be documented. The data have been analyzed before; locate the existing machine-readable series rather than duplicate transcription unnecessarily. No raw data retrieved here.

## Numerical pilot

The companion script records all fifteen named harmonic constituents in the Denham/POL and 1991–94 Gladstone Dock columns of Woodworth Table 2, retaining amplitudes H (cm), phase lags G (degrees), and speeds (deg/h). Exclude Z0 (datum-dependent mean, not an oscillatory amplitude). These are secondary estimates, not original 1834 measurements. Compare the three largest historical constituents M2, S2, N2 as a declared amplitude-ranked subset and all fifteen as a sensitivity test.

### Uniform amplitude rescaling

Test modern H_i ≈ k historical H_i, k>0, with maximum absolute relative residual measured against modern H_i. Set r_i=modern H_i/historical H_i. For error e<1 each constraint gives (1-e)r_i <= k <= (1+e)r_i. Hence the sharp optimum is e=(r_max-r_min)/(r_max+r_min), k=2*r_max*r_min/(r_max+r_min). The endpoint constraints prove optimality; script verifies the constructive k on every row.

| Scope | k | max relative residual | bounding constituents |
|---|---:|---:|---|
| Three largest | 1.043777842 | 0.895094% | M2, N2 |
| All 15 | 0.658977006 | 46.309578% | L2, K1 |

Even allowing each of the two binding rows to vary independently by half the last printed digit, L2's ratio is at most 7.95/17.535 and K1's at least 12.15/9.945. The resulting lower bound on the full-set minimax relative residual is exactly 133987500/292113000 = 45.86838%; the script checks it exceeds 45.8% by integer cross-multiplication. This is a conditional rounding bound, not a confidence interval or a model of harmonic estimation uncertainty. Relative error gives small constituents equal weight; no energy-weighted or statistically weighted claim is made. The report had already noted a difference in M2 amplitude and discussed scale errors and constituent changes.

### Uniform clock-offset invariant

For harmonic j of M2, a common shift of the time origin changes G_j by j times the M2 phase change (modulo 360 degrees), if the astronomical phase conventions are otherwise identical. Therefore G_j - j G_M2 modulo 360 is invariant. The phase-speed ratios in the source equal 2 for M4 and 3 for M6.

| Invariant | 1834 minus 1991–94 (principal signed degrees) | rounding radius |
|---|---:|---:|
| G_M4 - 2 G_M2 | +20.07° | 0.03° |
| G_M6 - 3 G_M2 | -22.29° | 0.04° |

The exact centidegree arithmetic verifies both. The differences cannot be removed by a single clock offset, including conversion of local mean time to Greenwich, within printed rounding. In contrast, the raw phase differences of N2, M2, S2 divided by their speeds correspond to -0.422, +1.139, -1.120 minutes before adding any common clock correction; their spread is 2.259 minutes. This is a descriptive comparison, not an estimated historical clock correction. Phase conventions and harmonic estimates have uncertainties much larger than rounding, and the two gauges were not exactly co-located. Neither amplitude nor phase residuals establish a physical mechanism, nor a secular trend, nor an error in Denham's observations.

## Reproduction

Run `node research/rec024c_denham_harmonics.js` (no external dependencies). Audit executed in the JavaScript tool environment and all assertions passed. Standalone Node invocation was not separately performed. Values are transcribed from the machine-readable PDF table; independently review page images before stronger historical claims. Scholarly novelty of the exact minimax and invariant calculations is not established.

## Next steps / stop condition

Retrieve the Denham machine-readable series or images, obtain reliable observation windows outside the reported tape-slip period, record the astronomical conditions and compare matched intervals. If unavailable, pause that line rather than treating a synthetic harmonic curve as a historical record. REC-024B's extreme-spread pattern remains a descriptive result, not a sea-level change; the original author already discussed astronomical reasons for greater maximum ranges.
