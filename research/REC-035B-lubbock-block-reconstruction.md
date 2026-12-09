# REC-035B — Lubbock's block-level rank reconstruction

Status: completed pairwise relaxation and exact local enumeration; full joint identification unresolved. 2026-12-08 (local project date).

## Evidence and scope

Follow-up to [REC-035](REC-035-lubbock-rank-reconstruction.md). The original 1882 journal text, pp. 111–113 (DOI https://doi.org/10.1111/j.1096-3642.1882.tb02275.x ; OCR https://www.academia.edu/75501430/Observations_on_Ants_Bees_and_Wasps_Part_IX), and Harris's 1884 derivative reproduction, pp. 90–91 (https://www.gutenberg.org/files/67435/67435-h/67435-h.htm, lines 1058–1085 as retrieved), were rechecked. Harris explicitly attributes his excerpt to Lubbock's book, p. 304, and confirms the series-3 white total of 53 versus journal OCR 63. It also confirms all eleven first-day rows and nine block sizes/rank sums. The repaired red histogram remains conditional on the REC-035 single-unit OCR hypothesis; no new facsimile verification was obtained.

## Blockwise transportation model

For each competitor j, introduce z[s,a,b], nonnegative integer counts of journeys in series s=2,...,9 where blue has rank a and competitor j has rank b, with a,b in 1,...,7 and a != b. Keep the eleven original first-day rows fixed. Require the 14 pooled rank marginals for these two colours, and for each of eight series impose its journey count and each colour's weighted rank sum. This adds 24 equalities to the previous pooled model (not necessarily independent). There are 336 variables, 38 equalities. Objective: first-day blue wins plus sum z[s,a,b] for a<b.

| Competitor | Pooled lower–upper | Blockwise lower–upper |
|---|---|---|
| Green | 56–89 | 56–89 |
| Orange | 53–86 | 53–86 |
| Plain | 65–95 | 65–95 |
| Red | 52–85 | 52–85 |
| White | 37–78 | 37–78 |
| Yellow | 48–89 | 48–89 |

Standalone Python/HiGHS execution obtained all 12 integer endpoints (status 0). Integer witnesses were checked against all equalities and nonnegativity. The original pooled bounds are outer bounds for this stricter feasible set; attainment at each endpoint proves exact sharpness in this two-colour relaxation without relying on solver optimality or assuming total unimodularity of the enlarged constraint matrix. LP endpoints also matched to numerical tolerance.

This does NOT prove that the complete seven-colour block-constrained model admits these endpoints, or even opposite majorities against white/yellow. The other five colours' block sums and histogram cells are not imposed in each pairwise optimization.

## Exact reconstruction of series six (July 6)

Harris records just two journeys, with sums (blue, green, orange, plain, red, white, yellow) = (2,8,9,10,14,6,7). Thus blue necessarily ranked first twice, red last twice. Enumerate p in S7, compute q=B[5]-p, retain q in S7 and p<=q lexicographically to remove exchange duplicates. Exactly three unordered pairs survive; all also fit within remaining pooled marginal counts.

| Candidate | Journey A | Journey B |
|---|---|---|
| 1 | 1 2 4 6 7 3 5 | 1 6 5 4 7 3 2 |
| 2 | 1 2 6 5 7 4 3 | 1 6 3 5 7 2 4 |
| 3 | 1 3 6 4 7 2 5 | 1 5 3 6 7 4 2 |

Six ordered logs, three unordered possibilities. Each colour's two ranks are uniquely identified for blue/red only; every other colour has two possible unordered rank multisets. These are local candidates, not necessarily extendible to the other seven blocks or authenticated recovered observations. The local enumeration is independent of the OCR repair in the sense that all three are obtained from the block sum alone; the repair does not eliminate any.

## Failed attempts and next steps

A full permutation-count feasibility MILP used up to 35,358 block-specific columns (seven blocks with 5,040 candidates and 78 candidates for the two-journey block after simple rank bounds). The first two target-win runs timed out without a feasible solution under the configured 12-second limit, and the process hit its external timeout. A second two-stage attempt fixed a feasible pair allocation and assigned remaining five ranks per journey using a binary MILP; four white-49 attempts timed out without incumbents. No infeasibility or full joint nonidentification claim follows. Next use the three exact series-six possibilities to eliminate that block, then solve the residual block-conditioned full histogram feasibility problem with a stronger decomposition or longer bounded compute budget.

## Reproduction

Run `python research/rec035b_lubbock_blocks.py` (NumPy/SciPy). The standalone working calculation produced all endpoint and local-enumeration results; committed version adds endpoint assertions and prints sparse integer witnesses. The committed wrapper was not separately executed. Scholarly novelty remains unverified. No assumption of independent bees, innate preference, or causal colour effect is made.
