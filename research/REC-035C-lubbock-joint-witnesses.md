# REC-035C — Full seven-colour joint reconstruction
Date: 2026-12-09. Conditional mathematical result; not recovered historical logs.

## Provenance
Continuation of [REC-035B](REC-035B-lubbock-block-reconstruction.md) and [REC-035](REC-035-lubbock-rank-reconstruction.md). Lubbock's 1882 journal, pp. 111–113, DOI https://doi.org/10.1111/j.1096-3642.1882.tb02275.x ; journal transcription https://www.academia.edu/75501430/Observations_on_Ants_Bees_and_Wasps_Part_IX. Rechecked Harris's derivative reproduction, pp. 90–91, https://www.gutenberg.org/files/67435/67435-h/67435-h.htm (lines 1058–1085): all eleven known journeys, nine series sizes and 63 series rank sums agree after reordering columns. Located Lubbock's 1882 London edition (Smithsonian copy, BHL https://www.biodiversitylibrary.org/item/37391); attempted page screenshot of a digitized second edition but retrieval failed. The pooled histogram is still conditional on the prior single-unit red-column OCR repair; not independently verified against the original page.

## Compact exact feasibility formulation
Fix the eleven published journeys and one of the three series-six two-journey candidates. Seven blocks remain. Let H[s,r,c] be nonnegative integer counts of colour c in rank r in block s. Each 7 by 7 block matrix has row and column sums n_s, each weighted column sum equals the printed block rank total, and the sum over blocks equals the pooled histogram minus fixed rows. This gives 343 variables and 196 written equalities (147 within blocks and 49 pooled; redundant equalities retained).

This formulation is necessary AND sufficient for full ranking-log feasibility: each integer block matrix is the adjacency multiplicity matrix of an n_s-regular bipartite multigraph on ranks and colours. For any subset U of rank vertices, n_s |U| edges terminate within N(U), which can receive at most n_s |N(U)| edges; hence Hall's condition. Remove a perfect matching and repeat until no edges remain. Every matching is a complete ranking; subtraction preserves nonnegativity and regularity. Conversely every log gives such a matrix. No independence or statistical assumptions are required.

Used scipy.optimize.milp (HiGHS) with zero objective, integer variables, residual histogram cell upper bounds, 20 s time limit per candidate. All three returned status 0; rounded integer solutions checked exactly. Extracted rankings by repeatedly solving a 7 by 7 assignment problem with cost 0 for positive entries, 1 otherwise and requiring zero cost. Verified all rows, series sizes, block sums and pooled marginals.

## Results
All three locally possible July 6 pairs are globally feasible under every numeric constraint in the model. This proves the three-candidate identification set is exact (not just a relaxation). Blue first and red last twice are certain conditional on these records; the others cannot be uniquely assigned.

The decomposition does not directly optimize pairwise preferences, because those depend on the joint matchings. To obtain alternative logs, sampled uniform(-1,1) objectives on the 343 variables (NumPy default_rng seed 3503; cycle candidate 1,2,3); 1 s time limit and relative gap 0.2. For each feasible integral block histogram, solved separate permutation-count MILPs minimizing blue-before-white, allowing only permutations supported by positive histogram entries. 49 marginal equalities per block, 1 s limit, integer nonnegative counts. Retained only exactly checked integer incumbents. First five trials gave 54,55,52,51,49 wins respectively. No optimality claim. Earlier two-row cycle trades reached a tie; not necessary for the certificate.

| Witness | July 6 candidate | Blue before white | White before blue |
|---|---:|---:|---:|
| A | 1 | 55 | 45 |
| B | 2 | 58 | 42 |
| C | 3 | 60 | 40 |
| D | 2 | 49 | 51 |

Witnesses B and D even have the same two July 6 rows. Both preserve the 11 known journeys, all 9 block sizes, all 63 block rank sums, and all 49 pooled histogram cells. Thus opposite strict majorities remain feasible under the entire recovered numerical record. The minimum and maximum possible blue-before-white counts are not certified; prior relaxed outer bounds are 37–78, and this run establishes feasible 49 and 60. Yellow-majority ambiguity under full constraints remains unresolved. No assertion about biological colour preference, causality, or actual historical sequences follows.

## Reproduction
Run python research/rec035c_lubbock_witnesses.py (standard library only). It contains the four complete hypothetical logs (the first block shared), checks each row and all constraints with integer arithmetic, and enumerates the July 6 possibilities. Independent Python calculations produced the logs; a JavaScript check of the exact committed file read back from main verified all four certificates. The committed Python verifier itself was not separately executed. Solver search procedure described above; witness verification needs no solver. Scholarly novelty not established; bipartite matching decomposition is classical. Next: original facsimile verification is higher priority than further numerical optimization; if confirmed, consider the sharp joint bounds and yellow comparator.
