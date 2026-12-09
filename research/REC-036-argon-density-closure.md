# REC-036 — Argon: reconciling density, volume and the 1785 residual

Date: 2026-12-09. Status: conditional numerical pilot; page-image verification pending.

## Question and provenance

Rayleigh and Ramsay's discovery is established, not a rediscovery here. We ask whether the reported abundance and density channels agree at printed rounding precision, and what Cavendish's older residual can imply under an explicit observation model.

Primary-author sources:
- Rayleigh, “Argon,” Royal Institution Proceedings 14 (1895), 524–538, table in the [annotated transcription](https://webserver.lemoyne.edu/giunta/EA/RAYLEIGHann.HTML).
- Rayleigh and Ramsay, [“Argon, a new constituent of the atmosphere,”](https://doi.org/10.1098/rsta.1895.0006) Phil. Trans. A 186 (1895), 187–241, section 1. Cross-checked in [Rayleigh's collected Scientific Papers](https://upload.wikimedia.org/wikipedia/commons/4/4c/Scientific_papers_%28IA_cu31924073426888%29.pdf#page=152), pp. 130–134 of the reprint (text extraction). The reprint explicitly notes that the 0.0006 g globe-shrinkage correction was erroneously subtracted in the Proceedings abstract; it is additive in the full paper.
- Ramsay, [The Gases of the Atmosphere](https://www.gutenberg.org/files/52778/52778-h/52778-h.htm), 1896 title page, ch. V pp. 175–177. Primary-author retrospective, electronic transcription.
- Cavendish, [Experiments on Air](https://upload.wikimedia.org/wikipedia/commons/9/98/Experiments_on_Air._By_Henry_Cavendish%2C_Esq._F.R.S._and_A.S._%28IA_jstor-106766%29.pdf#page=11), Phil. Trans. 75 (1785), 372–384, p. 382; read 2 June. His ceiling is on the non-oxygen portion, NOT the whole atmosphere.
- Historical context and prior scholarship: [Giunta 1998](https://doi.org/10.1021/ed075p1322); [2019 atmospheric chemistry historical review](https://journals.ametsoc.org/abstract/journals/amsm/59/1/amsmonographs-d-18-0008.1.xml). Neither establishes novelty of this pilot.

## Method-level contrast

Eight method summaries (grams per common globe, before shrinkage correction), identical between the lecture and collected paper's text channels:
| Atmospheric source | g | Chemical source | g |
|---|---:|---|---:|
| Hot copper | 2.3103 | Nitric oxide | 2.3001 |
| Hot iron | 2.3100 | Nitrous oxide | 2.2990 |
| Ferrous hydrate | 2.3102 | Ammonium nitrite, hot purification | 2.2987 |
| | | Urea | 2.2985 |
| | | Ammonium nitrite, cold purification | 2.2987 |

Equal-method means round to 2.3102 and 2.2990 g, as printed. All 15 cross-method differences are positive, from 9.9 to 11.8 mg; even allowing each entry half its last digit, the minimum remains 9.8 mg. These are method summaries, not independent replicates or an uncertainty estimate. A common additive correction cancels in differences.

## Two independent measurement channels: conditional closure

Ramsay (pp. 176–177) reports Kellas and Schloesing's volume-based abundance p=1.186% of atmospheric nitrogen, not total air. The same pages give chemical nitrogen density N=1.2511 g/L, argon R=1.7818 g/L, and Rayleigh's atmospheric nitrogen density A=1.2572 g/L. The authors' predicted mixture density rounds to 1.2574 g/L.

Under common temperature/pressure and linear ideal volume mixing, A=N+p(R-N).
Density-inferred fraction (A-N)/(R-N)=1.1494252874%. It is conditional on two-component mixing, not a direct measured abundance.

Model each density as independently rounded to nearest 0.0001 g/L (inclusive half-unit bounds) and p to nearest 0.001 percentage point. Enumerate corners. The quotient is increasing in A and decreasing in N and R (A<R throughout); the residual N+p(R-N)-A is multiaffine, so corner extrema are sharp over these boxes. Results:
- Density fraction: 1.13058225–1.16826832%.
- Volume fraction: 1.1855–1.1865%.
- Central predicted density: 1.257394102 g/L.
- Predicted minus observed density: central 0.000194102 g/L; rounding-only sharp range 0.0000914485–0.0002967555 g/L.

Thus Ramsay's qualitative agreement is reasonable on the scale of the densities, but rounding alone cannot close the two channels under this model. This is not evidence of an erroneous original observation: calibration, purity, nonideality, sample differences or measurement error may explain it. No historical standard errors are available here.

## Cavendish: a conditional observation-model bound

Cavendish reports the remaining bubble as at most 1/120 of the input phlogisticated air. Let p be the initial argon fraction, q the fraction of original argon represented in the remaining bubble (0 <= q <= 1), and b >= 0 other residual gas expressed as a fraction of original non-oxygen gas. With comparable volume conditions and exact denominator, observed residual is qp+b <= 1/120. Consequently 1-q >= 1-1/(120p).
Using the lower endpoint of the density-derived fraction yields a minimum missing fraction of 26.2916667%; using the lower endpoint of the volume channel yields 29.7061718%. These are separate conditional comparisons, not combined estimates. Neither demonstrates physical argon loss: the premise of an exact comparable 1785 bound can fail, e.g. inaccurate volume or input denominator, different gas samples, or measurement conditions. The paper does not identify the bubble as pure argon. Ramsay himself notes loss to water as a methodological concern in later work, not proof of Cavendish's mechanism.

## Reproduction and limitations

Run node research/rec036_argon.js (no dependencies). Exact integer cross-products and corner residuals checked in JS; independent Python Fraction calculations also checked the endpoints. Script file itself not separately run under Node. PDF screenshot attempts failed; numerical data cross-checked in text channels, not original facsimiles. No new discovery of argon or causal attribution; no exhaustive novelty search. Next: check manuscript PP/23/21 (1894) [Royal Society](https://makingscience.royalsociety.org/items/pp_23_21/paper-on-an-anomaly-encountered-in-determinations-of-the-density-of-nitrogen-gas-by-lord-rayleigh-john-william-strutt), original 1895 page images, and the Kellas/Schloesing experimental uncertainty before any physical interpretation.
