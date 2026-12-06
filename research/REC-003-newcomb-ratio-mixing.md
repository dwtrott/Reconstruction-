# REC-003 — Reconstructing Newcomb's 1881 ratio argument

Date: 2026-12-05. Status: completed mathematical pilot, not a novelty claim.

## Primary source and provenance

Simon Newcomb, "Note on the Frequency of Use of the Different Digits in Natural Numbers," American Journal of Mathematics 4(1), 39–40 (1881), DOI [10.2307/2369148](https://doi.org/10.2307/2369148). [Facsimile hosted at UVM](https://pdodds.w3.uvm.edu/files/papers/others/1881/newcomb1881a.pdf), PDF pages 2–3 (printed pages 39–40). Both printed page images inspected; p. 40 digit table visually transcribed into the accompanying script. No archive images copied. This is a published historical argument, not a rediscovered manuscript.

## Numerical audit

All 19 printed probabilities agree with ordinary rounding to four decimal places of the logarithmic-uniform formulas. The first digit entries sum to 1.0000 and second digit entries to 1.0001, consistent with rounding. No numerical correction needed.

For digit position k >= 2 and digit d, sum log10(1+1/(10j+d)) over j=10^(k-2),...,10^(k-1)-1; first digit d=1,...,9 uses log10(1+1/d). Extending the table quantifies Newcomb's qualitative statement about later digits:

| Position | P(0) | P(9) | Total variation from ten-digit uniform |
|---|---:|---:|---:|
| 3 | .101784365 | .098267164 | .004883560 |
| 4 | .100176147 | .099824369 | .000488579 |
| 5 | .100017592 | .099982414 | .000048858 |

These are theoretical probabilities, not frequencies from actual historical logarithm-table users.

## The missing hypothesis

On p. 39 Newcomb proposes taking independent ratios and recursively taking quotients. On p. 40 he places fractional logarithms on a circle and asserts convergence to uniformity for arbitrary starting laws. Let mu be the initial law on R/Z, H normalized Haar measure, and T(mu)=mu * reflected(mu). At depth n>=1 the law is T^n(mu), using 2^n independent original draws with balanced signs. With Fourier convention muhat(k)=E[exp(2 pi i k S)], the Fourier coefficient becomes |muhat(k)|^(2^n). Thus weak convergence to H occurs if and only if |muhat(k)|<1 for every nonzero integer k. Necessity follows from testing characters; sufficiency follows from trigonometric polynomial approximation of continuous functions. Equality in the triangle inequality means the character is constant almost surely, equivalent to concentration on a coset of a finite cyclic subgroup for some k. The equal-weight distribution on {0,1/2} is a counterexample: it remains unchanged at every depth; digit 1 has probability 1/2, digit 3 probability 1/2, others zero. This disproves the unrestricted wording under the independent-ratio formalization, not the digit law itself.

A second distinction: the equally weighted law on {0,alpha}, alpha irrational, satisfies the weak convergence criterion but each finite-depth law has finite support, so its total variation distance to H is exactly 1 for every finite n. Digit probabilities nevertheless converge because digit intervals have Haar-null boundaries. Avoid claiming density or TV convergence in this case.

## Quantitative near-lattice witness

Take initial law (1-epsilon) U_2 + epsilon H, where U_2 is uniform on {0,1/2}. A single Haar draw makes a signed sum Haar; all U_2 draws yield U_2. Hence at depth n>=1 the exact law is w U_2+(1-w)H with w=(1-epsilon)^(2^n), also the exact TV distance to H. P(first digit=1)=w/2+(1-w)log10(2).

For epsilon=.01:

| Depth | Original draws | TV distance | P(first digit 1) |
|---:|---:|---:|---:|
|1|2|.980100|.496040|
|2|4|.960596|.492160|
|4|16|.851458|.470445|
|6|64|.525596|.405608|
|8|256|.076315|.316214|
|10|1024|.00003392|.301037|

This is an exact synthetic example, not an empirical result. For any fixed depth, convergence cannot be uniform over all admissible laws because epsilon can be arbitrarily small. Newcomb's qualitative limit offers no distribution-free finite-depth guarantee.

## Prior work and scope

The modern Fourier/modulo-one approach is established: Steven J. Miller and Mark J. Nigrini, "The Modulo 1 Central Limit Theorem and Benford's Law for Products," International Journal of Algebra 2(3), 119–130 (2008), [preprint](https://arxiv.org/abs/math/0607686). Their abstract explicitly addresses convergence criteria, rates, discrete extensions and nonidentical distributions. See also [Stony Brook historical exposition](https://www.math.stonybrook.edu/~tony/whatsnew/mar09/newcomb.html). The present note is an independently derived, source-specific reconstruction and pedagogical counterexample; no theorem novelty asserted. It does not establish that original data in nature are independent ratios, or that finite real datasets should follow Benford's law.

## Reproduction

Run `python research/rec003_newcomb.py` (standard library only). Identical local script was executed, assertions passed: all table entries, probability normalizations, mixture endpoints and intermediate ranges. Formula arguments above are analytic, not proven by the numerical assertions. No independent review.

## Next steps / decision

Close this pilot unless new historical evidence arises; avoid repeating well-known Fourier theory. A future separate investigation should preferably target actual un-digitized or neglected measurements rather than established mathematical laws. The choice of Newcomb was driven by accessible facsimile and a testable claim, not by a presumption of novelty.
