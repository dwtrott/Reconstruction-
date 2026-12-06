# REC-011 — Smeaton's undershot waterwheel: reconstructing the denominator

Date: 2026-12-06. Status: bounded historical engineering pilot; no novelty claim.

## Provenance and scope
John Smeaton, "An Experimental Enquiry concerning the Natural Powers of Water and Wind to Turn Mills, and Other Machines, Depending on a Circular Motion," Philosophical Transactions 51 (1759), DOI https://doi.org/10.1098/rstl.1759.0019. Table I, printed p.115, and Maxim I, p.116, visually inspected in the [journal facsimile](https://commons.wikimedia.org/wiki/File:An_Experimental_Enquiry_concerning_the_Natural_Powers_of_Water_and_Wind_to_Turn_Mills,_and_Other_Machines,_Depending_on_a_Circular_Motion._By_Mr._J._Smeaton,_F._R._S._(IA_paper-doi-10_1098_rstl_1759_0019).pdf) (zero-based PDF indices 17–18). The [separate printing](https://aviation-history.com/early/An_experimental_enquiry.pdf), printed pp.14–15, 17–26 (PDF indices 12–13, 15–24), provides the apparatus calculation, full table and interpretation. The separate printing is catalogued in 1760 by [Wellcome](https://wellcomecollection.org/works/tas4gmh7). Selected numeric cells were visually compared between the two printings; they agree. This is author-only review, not independent double transcription; no bulk images copied.

The companion script preserves nine columns (including ID and aperture group) from all 27 sets, not the complete original table or underlying trials. H = cistern head (in), N = unloaded rpm, h = virtual head derived from water velocity, n = rpm at maximum effect, Q = water expenditure (lb/min), P = printed power, E = printed effect (lb-in/min). Smeaton gives P approximately Q*h and explains how E is derived from corrected load and lifting speed. The 27 sets are summaries at optimized operation, not independent replicates. We do not substitute corrected numbers for printed observations.

## Results: two denominators
Smeaton's reported efficiency E/P is an estimate relative to effective (velocity-derived) head, not the entire cistern head. Define an alternative accounting ratio E/(Q*H). If P=Q*h exactly then E/(Q*H)=(E/P)*(h/H); with printed numbers an exact identity instead uses E/(Q*h) in the first factor. Neither measure is a modern certified efficiency test; E includes corrected mechanical resistance rather than solely useful delivered shaft work.

Across all 27 rows the min / unweighted mean / max are:
- E/P: 27.9625% / 30.2772% / 32.5760%.
- E/(Q*H): 15.5482% / 19.9084% / 24.7222%.
- h/H: 0.4803 / 0.6586 / 0.8383.
- n/N: 0.3357 / 0.4000 / 0.5200. This reproduces Smeaton's approximate two-fifths speed rule (p.25 separate printing), not a universal optimum.

| Aperture group | n | Mean E/P (%) | Mean E/(Q*H) (%) | Mean h/H |
|---|---:|---:|---:|---:|
| 1 | 10 | 30.056 | 16.377 | .5472 |
| 2 | 7 | 30.363 | 19.683 | .6487 |
| 3 | 4 | 30.922 | 22.878 | .7420 |
| 4 | 3 | 30.603 | 23.600 | .7713 |
| 5 | 2 | 29.700 | 24.469 | .8242 |
| 6 | 1 | 29.486 | 24.722 | .8383 |

The denominator choice changes the apparent performance pattern across groups. Group number labels the experiment's openings; aperture areas not recovered here. Different cistern heads and unequal group sizes prohibit causal attribution. Smeaton explicitly discusses the discrepancy between the two heads on p.25; we quantify his observation rather than claim discovery.

## Numerical redundancy and source conflicts
Two cells fail a nearest-last-printed-digit compatibility test for P=Q*h (assume independent rounding intervals for each printed number, not confidence intervals). Row 6: 199*9.95=1980.05 versus 1970 printed; row 11: 342*14.2=4856.4 versus 4890. Both are visible in both printings. Other entries can be reconciled under the stated rounding convention, including row 21's 7.6 nominal residual. Historical calculation/truncation practice and raw observations are unknown; these are conditional arithmetic inconsistencies, not proof of which cell is wrong.

Two further cross-entry conflicts are directly visible in both printings: Table I row 25 effect 783 vs 785 in Maxim I; row 25's printed maximum load 6 lb 6 oz, 27.3 rpm and 4.5 inches lift per revolution (separate printing p.15) yield 783.16875, supporting the table value conditional on this calculation. Maxim I comparison example 3 labels its first row 22 but prints 6.8, 255, 541, exactly matching row 20 rather than row 22 (9.3,359,1006). These are stronger evidence of historical publication discrepancies than a single OCR output; not claims about the lost raw records. No repairs applied.

## Exploratory model comparison
Smeaton suggests extra friction or other disadvantages at low power (separate printing p.26). As a descriptive pilot fit E=aP (least squares through origin) and E=aP+b (ordinary least squares). Through-origin a=.30930, in-sample RMSE 28.724; affine a=.32004, b=-31.623, RMSE 24.952. Leave one aperture group out, refit on five groups, pool all held-out residual squares (row-weighted): RMSE 30.280 vs 28.912 lb-in/min. The affine model's modest holdout improvement is compatible with, but does not identify, a fixed loss. Intercept is not physical friction measurement and extrapolation to low power is unphysical. No uncertainty interval, no causal claim. Model choices and grouping were selected for this pilot after inspecting the source; further validation requires separate experiments.

## Prior work and next steps
Modern work already discusses Smeaton's approximately one-third efficiency and differences between wheel types: Quaranta & Revelli (2018), https://doi.org/10.1016/j.rser.2018.08.033; Morris (2018), https://doi.org/10.1177/0073275317745455; methodological history https://pubmed.ncbi.nlm.nih.gov/34547653/. A [Science Museum facsimile apparatus](https://collection.sciencemuseumgroup.org.uk/objects/co50744/smeatons-apparatus-for-determining-the-efficiency-of-water-wheels) exists. These references were screened, not fully reviewed. The independent arithmetic audit is a reproducible contribution, not established scholarly novelty.

Next bounded investigation: recover the overshot-wheel table and compare efficiencies using an explicitly matched energy boundary. Recover apparatus dimensions, full load columns, underlying observations and historical rounding conventions if accessible. Seek a separate reviewer for transcription. Run the dependency-free audit with `node research/rec011_smeaton.js`. The function and assertions were executed in a JavaScript runtime before committing; standalone Node invocation was not independently run.
