# REC-087 — Lavoisier–Laplace calorimetry and gas-record closure

Date: 2026-12-11. Status: completed bounded pilot; original 1783/1784 witnesses and manuscripts not inspected. No claim of scholarly priority.

## Question and provenance

Can the early direct/indirect calorimetry comparison be reconstructed without silently harmonizing conflicting historical numbers? Selected independently after inspecting README (through REC-086), repository permissions, and open issues/PRs (none returned). No earlier indexed Lavoisier–Laplace pilot found. This is historical numerical reconstruction, not a new biological experiment.

Primary testimony in later editions:
- Lavoisier and Laplace, *Mémoire sur la chaleur*, separate 1783 printing; Academy memoirs for 1780 published 1784, pp. 355–408. [BnF separate printing notice](https://catalogue.bnf.fr/ark%3A/12148/cb30739046p), 56 pp., three exemplars; notice dates presentation June 28, whereas the 1894 edition footnote says June 18. Do not resolve this bibliographic conflict from arithmetic.
- [1894 Laplace collected works, vol. X, pp. 149–206, Articles II and IV](https://fr.wikisource.org/wiki/%C5%92uvres_compl%C3%A8tes_de_Laplace/M%C3%A9moire_sur_la_chaleur): digital transcription (not independently checked against its page images this run).
- [1892 Richet-series reprint, *Expériences sur la respiration des animaux*](https://archive.org/details/b24878820), reproduces Article IV. [Scan](https://upload.wikimedia.org/wikipedia/commons/8/88/Exp%C3%A9riences_sur_la_respiration_des_animaux_(IA_b24878820).pdf). Visually inspected printed pp. 32, 33, 37, 38, 41, 43, 44 (PDF zero-based indices 35, 36, 40, 41, 44, 46, 47). Not the original printing.
- [English excerpt of the memoir](https://erenow.org/common/history-philosophy-science-reader/68.php) independently cross-checks the reported animal-run durations, amounts, and normalized summaries, but translation may derive from the same textual tradition.
- [2011 historical review](https://journals.physiology.org/doi/full/10.1152/advan.00121.2010) already discusses direct/indirect disagreement and gives first duration 5h28m rather than 5h36m; [2013 respiratory-history review](https://journals.physiology.org/doi/10.1152/ajplung.00142.2013) covers the established experiment. No claim to discover the calorimeter or physiological explanation. 

## 1. Direct measurement and averaging

Historical mass convention: 16 ounces/livre, 8 gros/ounce, 72 grains/gros (576 grains/ounce). Keep historical ounces, not modern avoirdupois. Article II values:

| Run | Duration min | Melted ice ounces | Printed 10h normalized (ounces) | Calculated |
|---|---:|---:|---:|---:|
| 1 | 336 | about 7 | 12.5 | 12.5 |
| 2 | 636 | 14 + 5/8 | 13 + 6/8 + 27/576 | 13.7971698113 |

Second calculation rounds to the displayed grain. Averaging the two displayed normalized rates gives exactly 1683/128 = 13.1484375 oz, the reported 13 oz, 1 gros, 13.5 grains. Pooling melt amounts and durations instead gives 13.3487654321 oz/10h; this is a different estimator, not a historical correction. The 2011 review's 328-minute reading would imply 12.804878 oz/10h using the nominal 7 oz; the 336-minute reading closes exactly, but the first mass is explicitly approximate. Do not silently correct the modern review without verifying its sources.

## 2. Indirect comparison

Article IV and 1892 pp. 33, 41, 43 give 26.692 oz of ice per oz of carbon dioxide and a representative ten-hour CO2 output of 224 grains. Multiplying gives 46711/4500 = 10.3802222222 oz ice, reproducing 10.38. The gas estimate pools several animals and conditions at 14–15 degrees on their scale, whereas the calorimeter was at zero. The authors themselves acknowledge this transfer problem and propose matched-temperature experiments. They suggest cooling of extremities and condensate as additional melt contributions and explicitly propose subtracting roughly 2.5 oz from their rounded 13 oz summary (p. 44). This is a historical conjectural adjustment, not a separately measured calibration.

Using the more precise direct mean, the difference is 2.7682153 oz; indirect is 78.9464% of that mean. Using rounded 13 oz the difference is 2.6197778 oz. A 2.5 oz subtraction leaves 0.1197778 oz discrepancy from the rounded mean or 0.2682153 from the precise mean. Neither comparison is independent validation of a correction chosen to reconcile outputs.

## 3. A conditional obstruction to a shared fixed offset

Let y_i = r t_i + b, r,b >=0, for a common melt rate r and nonnegative run-invariant fixed melt contribution b. For nominal printed masses, the unconstrained exact line has r=61/40 oz/hour and b=-77/50 oz. Thus no nonnegative common offset can fit both nominal observations. For independent symmetric mass adjustments at fixed durations, the sharp minimum max adjustment is
epsilon=(m2*t1-m1*t2)/(t1+t2)=77/162 oz.
Proof: predicted y2/t2 <= y1/t1 if b>=0 and t2>t1. Thus (m2-epsilon)/t2 <= (m1+epsilon)/t1 is necessary; equality with b=0 and r=(m1+m2)/(t1+t2) attains the bound. First-run mass would need at least 7.726415 oz if the second mass and durations were fixed. Because the first mass is approximate, experimental uncertainty is unknown, ventilation changed, and both rate and transient may vary, this is a model obstruction only, not a rejection of the physical explanation. A larger fixed offset is not a way to explain the nominal direction of the rate difference.

## 4. Conflicting gas-volume readings

1892 pp. 37–38 image: initial 248.01, after respiration 240.25, after CO2 absorption 200.56, oxygen altered 45.62, CO2 produced 37.96, reported ratio 0.814. 1894 Article IV transcription has 46.62 instead of 45.62; other listed values agree. Units are historical cubic inches. 37.96/45.62=0.832091; 37.96/46.62=0.814243, consistent with reported ratio. Allowing +/-0.005 for each two-decimal volume and +/-0.0005 for the ratio does not resolve the 45.62 branch; 46.62 remains feasible. This authenticates arithmetic agreement, not original printed wording.

A second, independent conditional constraint: if correction for preexisting CO2 subtracts the same volume from both raw differences, the raw contraction 248.01-240.25=7.76 must equal corrected oxygen minus corrected CO2. The two branches give 7.66 and 8.66, residuals -0.10 and +0.90; four two-decimal rounding intervals can account for at most 0.02. Common correction instead gives oxygen 45.72, ratio 0.830271, incompatible with 0.814. Thus neither branch satisfies both closures. Air infiltration is explicitly discussed on p. 38; separate corrections, additional measurements, or corrupted numerals may account for the residual. The common-correction model follows the charcoal procedure described on p. 32 but need not fully describe the animal analysis. Do not conflate this gas-volume ratio with a modern controlled respiratory quotient or infer physiological substrate use.

## 5. Independent charcoal conversion check

1894 Article IV gives 4037.5 cubic inches oxygen, 3021.1 CO2 per oz charcoal; densities 0.47317 and about 0.7 grain/cubic inch. Dividing by 576 gives 3.3167081 and 3.6714757 oz, respectively, reproducing 3.3167 and 3.6715. 98 oz ice / these rounded masses gives 29.5474417 and 26.6920877 oz ice per oz gas, matching the published coefficients. The 1892 p.32 last-line oxygen mass appears to read 3.3617 (scan low contrast; extracted text reads 3.3017), neither of which closes the downstream 29.547 coefficient at printed precision. Treat this as a tentative reprint reading and verified arithmetic support for the 1894 channel; the stronger p.37 conflict is visually unambiguous. The CO2 coefficient is a positive control. Density inputs themselves are uncertain, not exact physical measurements.

## 6. Reproducibility and next steps

Run `node research/rec087_lavoisier.js` from root. Computational checks ran in JavaScript before upload; key arithmetic independently evaluated with Python Fraction in a local container. Standalone Node execution not performed at time of writing. No source images copied. The reconstruction assumptions, alternative estimators and symmetric error model are modern choices. No missing experimental records invented.

Acquire the original BnF 1783 witness (R-7806, RZ-1633, RES-R-1417), compare the 1784 printing and Guerlac's 1982 bilingual edition ([Smithsonian](https://www.si.edu/object/siris_sil_143264)). Cornell [Guerlac–Perrin archive collection 4710](https://rmc.library.cornell.edu/EAD/htmldocs/RMM04710.html), box 2 folders 78–79, holds memoir copies and correspondence (1974/1978), potentially useful for editorial provenance; these are modern research papers, not original lab observations. Cornell's [Lavoisier collection](https://rare.library.cornell.edu/lavoisier/) is a general manuscript lead; no specific survival of the guinea-pig raw records established. Prioritize direct collation before further speculative repair. The historic physical experiments need not be replicated on animals.
