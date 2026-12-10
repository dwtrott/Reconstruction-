# REC-062B — Petrie's glass scarabs and the missing null model

Date: 2026-12-10. Status: reproducible conditional pilot; original page images not verified. Follow-up to [REC-062](REC-062-petrie-weight-alias.md), which concerns a separate gold/ket table.

## Primary source and transcription

W. M. Flinders Petrie, “On New Examples of Egyptian Weights and Measures,” Archaeological Journal 40 (1883), 419–427, DOI [10.1080/00665983.1883.10852097](https://doi.org/10.1080/00665983.1883.10852097), pp. 421–422. Text recovered from the [Zenodo scan, page 5](https://zenodo.org/records/2349602/files/article.pdf#page=5) and [page 6](https://zenodo.org/records/2349602/files/article.pdf#page=6), cross-checked against the [Academia extraction](https://www.academia.edu/4132470/ON_NEW_EXAMPLES_OF_EGYPTIAN_WEIGHTS_AND_MEASURES_1_By_W_M_FLINDERS_PETRIE). These are textual channels of one publication, not independent historical witnesses. Facsimile retrieval failed. Some decimal and fractional glyphs are damaged in the extraction; denominators are inferred from the stated normalized values.

Petrie reported seven accessible unpierced, uninscribed glass scarabs (four from his collection, two London, one Liverpool). He compared their masses with multiples of an approximately 128-grain shekel, allowing 122–134 grains per unit, and proposed an early chance-coverage calculation: measure the proportion of a mass scale covered by plausible denomination intervals, then multiply the probabilities for seven objects. He estimated about one chance in 800 of the seven matching by accident. He explicitly acknowledged that commercial use and deliberate adjustment for burial were not distinguishable from the evidence.

| Collection / object | Mass grains | Inferred denomination | Printed unit grains |
|---|---:|---:|---:|
| M, blue glass | 367.2 | 3 | 122.4 |
| L, blue glass, 6269 d | 309.8 | 2.5 | 123.9 |
| F, blue glass, Sakkara | 937 | 7.5 | 124.9 |
| F, white glass, Sakkara | 63.1 | 0.5 | 126.2 |
| F, blue glass on white, Sakkara | 254.4 | 2 | 127.2 |
| F, blue glass, Sakkara | 87.8 | 2/3 | 131.7 |
| L, blue glass, registration approximately 72-5-24-18 | 997 | 7.5 | 132.9 |

All seven normalized ratios agree with their displayed values within 0.05 grain. The inferred denomination set agrees with the prose where decipherable. The central mass/denomination mean is 133393/1050 = 127.04095238 grains. The mean of seven printed unit values is 4446/35 = 127.02857143 grains. Petrie's printed summary is 127.2 grains; under ordinary nearest-tenth rounding of the unit values and equal weighting, the two intervals for the underlying mean are disjoint (127.02857 ± 0.05 versus 127.2 ± 0.05). This is a candidate aggregation discrepancy, not a demonstrated historical error: an OCR error, a different weighting method or underlying data might explain it. The reported range 122.4–132.9 is compatible with the reconstructed extremes.

## Exact interval null experiment

Let D be a fixed finite denomination set, and [l,u] the unit tolerance range. The accepted masses comprise A = union over d in D of [dl,du]. For independent uniform draws on a declared window [a,b], the probability all seven match is (length(A intersect [a,b])/(b-a))^7. Calculate union lengths by clipping, sorting and merging exact rational intervals; never add overlapping interval lengths twice.

The paper does not give an exhaustive denomination list or an explicit bounded uniform mass window. The following are deliberately chosen sensitivity scenarios, not a recovered preregistration or a p-value for the historic objects. Window [0,1024] grains is convenient because eight nominal 128-grain shekels equal 1024, and includes all seven observations. D0 = {1/2,2/3,2,5/2,3,15/2} is the retrospective observed set; D1 adds {1,3/2,4,5,6,7,8}; D2 includes all half-step denominations from 1/2 to 8 plus 2/3. The broader grids are hypothetical, not historical evidence for use of each denomination. Every set accepts all seven reported masses.

| Denomination set | Coverage (122–134) | IID all seven | Coverage (117.9–134.4) | IID all seven |
|---|---:|---:|---:|---:|
| D0 (post hoc) | 97/512 | 0.00000876017 | 1067/4096 | 0.0000814013 |
| D1 | 121/256 | 0.00527009 | 12609/20480 | 0.03353164 |
| D2 | 691/1024 | 0.06371573 | 993/1280 | 0.16911220 |

The second range is Petrie's published range for 20 Assyrian duck weights (p.422), a separate comparator sample, not an independently verified modern calibration. The original narrower band was partly motivated by the scarabs themselves, so its use is also retrospective. Changing the window to [50,1100] with the original band gives D0, D1, D2 probabilities 0.00000734999, 0.00857149, 0.08554330 respectively. The code supplies exact coverage fractions.

If single-object coverage were exactly 2/5, independent draws would give (2/5)^7 = 128/78125 = 0.0016384 (1 in 610.35), rather than 1 in 800. But Petrie describes coverage as less than 2/5 and his successive figures are approximate. Coverage ~0.38483349 would yield 1 in 800, so no arithmetic contradiction is established. The underlying null is not recoverable uniquely.

## Dependence and posterior interpretation

The independence assumption is consequential. For seven events each with marginal probability p, the sharp general bounds are max(0,7p−6) <= P(all seven) <= p: the lower bound is the union bound on complements, the upper bound follows by containment. At p=2/5 the lower and upper bounds can be witnessed on a five-point uniform space: take all events identical (upper); or make the first two disjoint, each of size two (lower), and choose the remaining five with size two. Hence identical single-object coverage can allow joint probabilities anywhere between zero and 0.4, by mixing these models. Under IID the probability is 0.0016384. Petrie's four objects from one collection and possible shared production context motivate examining dependence but do not establish it.

The probability of all matches under a chance null is not the probability that the objects were not intended as weights. Bayes' theorem would additionally require a specified intentional-production likelihood and prior odds. No posterior odds, artifact attribution, or rejection of the intentional-weight hypothesis is justified by this pilot.

## External context, limits and next steps

The [UCL Digital Egypt metrology overview](https://www.ucl.ac.uk/museums-static/digitalegypt/weights/weight.html) independently notes the difficulty of discriminating nearby weight standards in archaeological material. This general problem is established. The [Egyptological Book Series Online](https://www.egyptologyforum.org/EEFSeries.html) lists Petrie's 1926 Ancient Weights and Measures and Glass Stamps and Weights; [Oxbow's catalogue](https://www.oxbowbooks.com/9798888570081/glass-stamps-and-weights/) identifies the latter's Roman/Byzantine and later sections. The later primary text has not been checked, so no assertion is made that Petrie withdrew or sustained the earlier attribution. A [1913 British Museum scarab catalogue](https://hdl.handle.net/2333.1/xwdbs571) is another candidate for a crosswalk. Modern accessions have not been resolved. Neither the exact null mass distribution nor the full sampling frame, selection history, dependencies, or ancient denomination grammar is known. No novelty claim.

Reproduce: python research/rec062b_scarab_null.py (stdlib fractions, no network or random seed). Local counterpart executed successfully. Next: verify original facsimile; locate the seven objects, measurement histories and the 1926 classification; predeclare a denomination set and an empirical null from all morphologically similar glass objects including nonmatches, with context-aware dependence, before estimating a historical probability. Pause inferential extensions until such data exist.
