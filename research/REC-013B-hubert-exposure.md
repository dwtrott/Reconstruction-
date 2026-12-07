# REC-013B — Eugène Hubert's 1840 Paris exposure guide: interval versus point reconstruction

Date: 2026-12-06 (local). Status: bounded secondary-transcription pilot; original page not yet visually verified. Follow-up to REC-013, not a replication of Seager's experiment.

## Provenance

Primary target: anonymous [A. Eugène Hubert], *Le Daguerréotype, considéré sous un point de vue artistique, mécanique et pittoresque*, Paris: Alphonse Giroux et Cie, 1840, p. 16. [Digitized book catalog](https://play.google.com/store/books/details/Le_Daguer%C3%A9otype?id=4sCw9ljURqwC). The book page itself was inaccessible through the attempted Google Books route.

Numerical witness: Beaumont Newhall, *Photography 1839–1937*, Museum of Modern Art, 1937, printed p. 25, PDF page 35, [catalogue](https://www.moma.org/documents/moma_catalogue_2088_300061916.pdf#page=35), footnote identifies the 1840 Paris manual. Indexed table text accessed; PDF image request failed. All numbers below are secondary-transcribed, not independently visually certified.

André Gunthert, “Daguerre ou la promptitude. Archéologie de la réduction du temps de pose,” *Études photographiques* 5 (1998), paragraph 28 and notes 59–61, [issue PDF](https://journals.openedition.org/etudesphotographiques/pdf/451#page=16), attributes the manual to Hubert and identifies original p. 16 and the Paris practice scope. The article reports that Hubert explicitly warned about the difficulty of fixed exposure times, and discusses plate preparation as an instability. It reproduces the table as figure 6, but access to that image was blocked; this is independent bibliographic corroboration, not numerical corroboration. The 1858 [Humphrey handbook, chapter I](https://www.gutenberg.org/files/167/167-h/167-h.htm) also describes variation from illumination, plate preparation and subject reflectance; no independent validation of Hubert's values.

## Transcription

Minutes, original triplets as reproduced by Newhall. Axis order in the code: diffuse illumination, colored subject, winter, with 0 for bright sunlight, white subject, summer respectively. Triplets retained verbatim as numeric sequences; do not assume three independent measurements or known quantiles.

| Illumination | Subject | Summer | Winter |
| --- | --- | --- | --- |
| Bright sunlight | White | 4, 5, 6 | 8, 9, 10 |
| Bright sunlight | Colored | 8, 9, 10 | 12, 15, 17 |
| Diffused sunlight | White | 12, 15, 18 | 25, 30, 40 |
| Diffused sunlight | Colored | 20, 25, 30 | 40, 50, 60 |

## Model and exact interval certificate

Test a modern descriptive independent-factor model T(d,c,w)=a D^d C^c W^w with positive factors. The outer entries of each triplet define an interval by analytical choice; this is not a claim about their original semantics or a statistical confidence interval. The simple model (a,D,C,W)=(5,3,17/10,2) gives predictions 5,10,8.5,17,15,30,25.5,51 in code order, all within the eight intervals.

For each multiplier M, compare matched cells along its axis. If their intervals are [l0,u0] and [l1,u1], then l1/u0 <= M <= u1/l0. Intersection across the four pairs gives bounds. These are sharp jointly feasible *marginal* projections, as certified by rational endpoint witnesses in the script:

- D in [5/2,15/4].
- C in [4/3,17/8].
- W in [25/18,17/8].

Every intermediate value of each multiplier is attainable: in log coordinates the eight interval constraints are linear, so the segment joining the two corresponding endpoint witnesses stays feasible. The projection is an interval, with both endpoints attained. This does not imply that all combinations in the Cartesian product of the three intervals are feasible.

## Exact central-entry minimax certificate

If instead the middle entry is treated as a point target, the optimum symmetric multiplicative error is F=(6/5)^(1/4)=1.04663513939 (0.06575860146 stops). For any separable model the product at vertices (0,1,0) and (1,0,1) equals that at (0,0,1) and (1,1,0), since the sums of the axis indicators agree. The corresponding middle-value ratio is (9*30)/(9*25)=6/5, giving F^4 >= 6/5.

For achievability set (a,D,C,W)=(27/(5F), (25/9)F^2, 5/3, (5/3)F^2). The script verifies using rational fourth powers that every predicted/target ratio is within [1/F,F]. Thus the bound is exact, not simply an LP approximation. No arbitrary midpoint imputation: use the actual second listed number.

## Interpretation

REC-013 found that Seager's 30 scalar recommendations cannot be compressed without a factor of at least (8/5)^(1/4). Here the central entries also reject exact multiplicative separability, but admitting the stated outer values as intervals admits an exact independent-factor fit. The difference illustrates that a historical inference about interaction can be an artifact of treating a recommendation as a point rather than an interval. The two guides have different axes, geographical context, and unknown preparation and scene conditions; their error factors are not comparable as measures of experimental quality. Neither identifies a physical law or the historical distribution of actual exposures.

## Reproduction and next steps

Run python3 research/rec013b_hubert.py (standard library only). Standalone local execution passed all exact assertions; local Git blob SHA 3cfceacf898945651058096f548f773980ebb137. No new physical experiments. The model, interval interpretation and middle-entry loss were selected by this project. Scholarly novelty unverified; no claim of newly discovered historical table.

Priority: obtain original Hubert p. 16 or the figure 6 facsimile, confirm triplet layout/semantics and all numbers, and check the table against other French editions. If unavailable, close this bounded numerical comparison rather than presenting it as a primary-source reconstruction.
