# REC-048 — Error propagation in Lovelace's Note G
Date: 2026-12-09. Status: completed bounded pilot; historical bug already known, novelty of analysis unestablished.

## Provenance
Primary: L. F. Menabrea, translated and annotated by A. A. Lovelace, Scientific Memoirs 3 (1843), pp. 666–731, Note G, especially printed pp. 726–727 and unnumbered foldout diagram, https://www.hist-math.fr/textes/Lovelace1843_SketchAnalytical.pdf (PDF pages 63,64 and 59, one-based). Page images inspected. Equation 8 specifies a negative constant; p.727 explicitly says the diagram omits signs of Bernoulli numbers and describes using earlier outputs as later inputs. The foldout is low-resolution; a larger crop of its left portion at https://psychclassics.yorku.ca/Lovelace/lovefig17.jpg corroborates reversed operand order in row 4 versus its result. Full transcription: https://psychclassics.yorku.ca/Lovelace/lovelace.htm .
Prior work and counterevidence: https://museumofprogramming.com/works/lovelace-note-g documents the already-known row-4 reversal. https://pairdebuggingwithlovelace.hashnode.dev/part-6-computing-the-bernoulli-numbers-to-an-indefinite-extent discusses further row-24 sign and addressing corrections; https://sebastianspicker.github.io/posts/lovelace-symbols-music-bernoulli/ discusses the recurrence and a separate row-21 annotation error. Do not attribute the printed defects to a particular person without manuscripts.

## Model
This is a semantic recurrence perturbation, not a literal card emulator. Assume all operations except the row-4 quotient are correct, including output signs, and arithmetic is exact. Modern b_(2n) corresponds to historical B_(2n-1). Eq.8 is
    b_(2n) = (2n-1)/(2(2n+1)) - sum[k=1..n-1] binom(2n,2k)/(2n-2k+1) * b_(2k).
An inverted quotient at stage m changes the constant by d_m=4m/(4m^2-1). At n=4 with correct previous numbers, -1/30 becomes 139/630. This does not claim the result of a literal execution of every printed row.

## Derivation
For errors E_n in b_(2n) and forcing f_n (zero or d_n), subtract the correct recurrence and include the unit diagonal:
    sum[k=1..n] binom(2n,2k)/(2n-2k+1) * E_k = f_n.
Divide by (2n)!; convolution with sinh(x)/x in formal even power series. Thus E(x)=(x/sinh(x))*F(x), where both series use coefficients E_n/(2n)! and f_n/(2n)!. Since x/sinh(x)=2x exp(x)/(exp(2x)-1), its degree-2r coefficient is (2-2^(2r))*b_(2r)/(2r)! (Bernoulli polynomial midpoint identity; equivalently use x/sinh(x)=2x/(exp(x)-1)-2x/(exp(2x)-1)). For a single fault at m:
    E_n = d_m * binom(2n,2m)*(2-2^(2(n-m)))*b_(2(n-m)), n>=m,
and zero otherwise. For repeated faults add the impulse responses by linearity.

## Results
Exact fractions, with correct earlier results, isolated quotient reversal at n=4 versus repeated reversal at all n>=4:
| n | correct | isolated | repeated | isolated error |
|---|---|---|---|---|
|4|-1/30|139/630|139/630|16/63|
|5|5/66|-575/154|-445/126|-80/21|
|6|-691/2730|159469/2730|375169/6930|176/3|
|7|7/6|-141709/126|-279797437/270270|-70928/63|
|8|-3617/510|32923507/1190|6869071999/270270|581152/21|

The isolated error does not vanish when the quotient is subsequently fixed, because later computations depend on corrupted stored results. The response formula allows locating a single fault if all preceding outputs are available and the model holds; missing outputs or other simultaneous faults require separate analysis.

## Reproducibility and limits
Run python research/rec048_lovelace.py (standard library only). Local equivalent script executed: independent Bernoulli recurrence agrees through b40, 400 single-fault identities and 20 repeated-fault identities passed exactly. The proof uses formal power series, not a convergence assumption. Decimal arithmetic, hardware limitations, sign-wheel behavior and other printed inconsistencies are outside scope. No archival manuscript or historical execution is claimed. The original table's operand labels are better resolved in the York crop than in the foldout. Further work: compare manuscript variants and explicit card addressing before constructing a literal simulator; otherwise close this bounded pilot.