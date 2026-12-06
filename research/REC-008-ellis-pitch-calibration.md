# REC-008 — Reconstructing Ellis's 1880 pitch calibration

Date: 2026-12-06. Status: completed bounded pilot, not a novel historical discovery.

## Question and selection

A musical pitch measurement can be internally repeatable and still systematically wrong. Can the numerical correction documented by Alexander J. Ellis be reconstructed, and how much does it change the interpretation of older musical-pitch evidence? This extends the project's evidence-reconciliation methods into historical acoustics without repeating the census work. The README through REC-007D and open pull requests were checked before selection.

## Primary evidence and provenance

- Ellis, *The History of Musical Pitch*, paper read 3 March 1880; private reprint with corrections and appendix from Journal of the Society of Arts, 5 March and 2 April 1880, printed pp. 300–301 and 323. [Digitized facsimile](https://s9.imslp.org/files/imglnks/usimg/d/d9/IMSLP665113-PMLP1067345-The_History_of_Musical_Pitch.pdf), PDF pages 14, 15 and 37 (one-based). Page images inspected 2026-12-06; numerical transcription manual, single reader. p.300 bottom-left nine Ellis/McLeod comparisons, p.301 top-right nine rows with Appunn measurements and corrections (exclude fundamental row with no measurement). Printed double vibrations per second are Hz; do not confuse with half vibrations.
- Ellis, [Koenig's Tuning-Forks](https://doi.org/10.1038/016227b0), Nature 16, 227, 19 July 1877. Initially considered a clock error and discussed a reduction near 9 per 1000.
- Rayleigh, [Absolute Pitch](https://doi.org/10.1038/017012a0), Nature 17, 12–14, 1 November 1877; [collected-paper abstract](https://doi.org/10.1017/CBO9780511703966.050) explicitly identifies mutual action of reeds as a theoretical explanation.
- Ellis, [Appunn and Koenig—Beats in Confined Air](https://doi.org/10.1038/017026a0), Nature 17, 26, 8 November 1877. Reports careful chronometer checks inconsistent with a simple counting/clock fault.
- Related scholarship: Fanny Gribenski, [Words and Numbers: The Many Languages of Nineteenth-Century Pitch Standardization](https://doi.org/10.1086/713255), History of Humanities 6(1), 11–34 (2021); consulted abstract. This is an established historical episode; no priority claim. Smithsonian [Koenig tonometer collection](https://www.si.edu/object/tonometer%3Anmah_1187821) records surviving components, not proof of their present calibration.

## Recovered data and calculation

Data are embedded in [rec008_ellis.js](rec008_ellis.js). The nine p.301 rows compare frequencies calculated from a nominal harmonic series (base 64.07 Hz) with uncorrected Appunn measurements and Ellis's published corrected values. Preserve the printed 320.30 for harmonic 5: 5 times 64.07 is 320.35. This is a candidate 0.05 Hz internal inconsistency, possibly a deliberate substitution of a measured value or a transcription/print issue; no silent repair. Other eight reference entries agree with the nominal series. The same 320.30 appears as Ellis's measurement in the p.300 cross-instrument table. Independent image reading remains necessary.

Ellis reports comparing internal beats in one instrument with external beats using separate instruments and obtaining a mean reduction of 76 per 10,000. His later comparison against Scheibler forks yielded the same mean for the 65-reed instrument and first octave of the 57-reed instrument; the 33-reed instrument required 83 per 10,000. These are reported aggregate calibration results, not raw beat counts.

For factor k=0.9924, cents shift = 1200 log2(k) = -13.2076. For a measured and reference pitch, compute 1200 log2(measured/reference). RMS error in Hz across the nine rows is descriptive, not an independent accuracy estimate.

| Quantity | Result |
| --- | ---: |
| Raw RMS versus printed reference, Hz | 6.675900 |
| Published corrected RMS, Hz | 0.630432 |
| Mean signed raw discrepancy, cents | +14.338628 |
| Mean signed corrected discrepancy, cents | +1.057851 |
| Max absolute recalculation difference, Hz | 0.0808 |
| p.300 cross-instrument max absolute difference, Hz | 0.08 |
| p.300 cross-instrument RMS difference, Hz | 0.039016 |

All nine corrected entries are consistent with multiplication by 0.9924 when both raw and corrected displayed precision are allowed to round. This is a consistency check, not evidence of exact recovery of unrounded readings. The raw-to-corrected RMS decreases by a factor of 10.59. The p.300 comparisons share the same historical calibration context and are not statistically independent replications.

A single multiplicative correction preserves ratios between frequencies sharing the factor but changes absolute pitch. A modern reconstruction using uncorrected values would thus shift all pitches about 13.2 cents sharp relative to those corrected values. The correction must not be applied blindly to unrelated instruments, already corrected readings, or data collected at different temperatures. At p.323 Ellis reports the French standard as approximately 435.4 Hz, with the intended 435 Hz. Applying the factor to the earlier reported 439 Hz produces 435.6636 Hz (an illustration, not exact recovery of the revised standard). The provenance and individual standard-copy errors matter.

## Interpretation and limits

For adjacent free frequencies f_i, the sum of ideal beats telescopes to f_N-f_0. If actual internal beats equal f_(i+1)-f_i+e_i, then the summed estimate has error sum e_i. Repeatable pairwise differences do not rule out this interaction-dependent bias. A uniform proportional correction is an empirical model, not a derivation from coupled-oscillator dynamics. Rayleigh already recognized the mechanism; the numerical audit is our reconstruction of a published correction.

An error common to the scale is not identifiable from internal interval ratios alone. An external frequency reference is required. The same principle applies to historical recordings with unknown playback speed, but no recording is reconstructed in this pilot.

## Reproducibility and next steps

Run node research/rec008_ellis.js. The exact committed audit function was fetched and executed in a JS environment with all assertions passing; standalone Node wrapper not separately tested. No third-party packages. The facsimile was visually inspected through a web page viewer; direct PDF download failed. No raw observations, uncertainty estimates, or original instruments were accessed. Independent transcription review and full-text review of modern scholarship remain outstanding. No claims about original performance pitch or priority follow from this audit.

Next bounded study: recover and reconcile the 1877 and 1880 paired historical pitch entries, keeping instrument identity, temperature and corrections explicit. Do not treat the later estimates as independent observations if they reuse the earlier measurements. Stop if reliable pairing is not possible.
