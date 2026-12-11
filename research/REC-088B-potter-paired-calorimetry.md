# REC-088B — Potter's paired calorimetry and the coin-alloy objection (1831)

Date: 2026-12-11. Follow-up to REC-088, not a duplicate of its atomic-weight inverse problem. Status: provisional historical-transcription pilot; exact conditional arithmetic. No claim of new physics.

## Sources and provenance

- Potter, German translation of his 1831 Edinburgh Journal of Science paper, Dinglers Polytechnisches Journal 42, article XXXVII, pp.119–125: https://dingler.bbaw.de/articles/ar042037.html . BBAW edited digital text, CC BY-SA 4.0; only numerical facts and paraphrase retained. The later two-direction table (not preliminary tinplate-vessel trials) supplies the eight unambiguous paired rows below. Its gold, silver and copper samples were British coins. Lead row alignment and unpaired entries excluded rather than guessed.
- Contemporary report of Johnston's criticism, Dingler 42, p.432: https://dingler.bbaw.de/articles/mi042116_12.html . It identifies 22-carat gold coins (1/12 silver or copper), silver coins with 7.5% copper, errors in mixture calorimetry and Potter's oxygen/hydrogen scale conversion.
- D. R. Harper III, Specific Heat of Copper in the Interval 0° to 50° C, Bulletin of the Bureau of Standards 11, pp.265–266: https://digital.library.unt.edu/ark:/67531/metadc66535/m2/1/high_res_d/metadc66535.pdf#page=7 . Both page images inspected. Independently corroborates both copper readings and .096 reported estimate. Also records Potter's 1832 follow-up (18 determinations, hot copper .0943, adjusted .096) and explicitly criticizes the experiments. The later review calls the 1835 De la Rive–Marcet value .095 non-independent because their apparatus was calibrated using assumed DP copper heat .095. Regnault's later four pure-copper observations average .09515. Different temperature ranges are a confound, not an error correction.
- Original English volume 5 (1831), Potter p.75 onward / numerical copper p.80, Johnston p.265: https://www.biodiversitylibrary.org/item/53895 and https://www.biodiversitylibrary.org/item/81930 . Catalogue located; original page access failed. No visual verification of the other seven paired rows.
- Original DP values via REC-088; no fresh primary facsimile examined in this run. Prior historical analysis by Giunta (2002) and references in REC-088 remain relevant. The unresolved platinum translation lead was searched but page 304 was not recovered; no platinum repair is advanced here.

## Paired measurements

Units: specific heat relative to water = 1; printed nominal values. Hot = hot metal in cooler water, cold = cool metal in warmer water. The actual intervals differ by direction; a single target per material is a modeling choice.

| Material | Hot | Cold | Cold minus hot |
|---|---:|---:|---:|
| Hard steel | .1024 | .1150 | +.0126 |
| Zinc | .0912 | .1034 | +.0122 |
| Copper | .0868 | .1014 | +.0146 |
| Silver coins | .0501 | .0669 | +.0168 |
| Tin, 2111 grains | .0596 | .0542 | -.0054 |
| Tin, 2107 grains | .0597 | .0588 | -.0009 |
| Gold coins | .0375 | .0509 | +.0134 |
| Bismuth | .0390 | .0393 | +.0003 |

Two tin rows reverse the expected error direction. The literal copper midpoint .0941 differs from Potter's adjusted .096 by .0019; Harper already explains that the adjusted estimate considered reversible and possibly irreversible errors. Not an arithmetic misprint claim.

## Common direction-bias model

Let h_i=q_i-b and k_i=q_i+b, with unknown row-specific q_i and a common direction bias b. Permit independent absolute adjustments of size epsilon to each observed number. Then |(k_i-h_i)/2-b| <= epsilon is necessary and sufficient, since q_i can be chosen as midpoint. Thus the sharp minimum is (max difference - min difference)/4 = .00555, attained at b=.00285 and q_i=(h_i+k_i)/2. Extremal rows are silver and the first tin pair. Even a weaker common ordering hot <= cold requires adjustment >= .0027 per endpoint (first tin row); both results are nominal deterministic bounds, not estimated instrument uncertainty. A common absolute bias is not asserted by Potter and is an intentionally restricted model; temperature, sample geometry and direction-specific heat loss can vary.

## Can coin composition alone reconcile the disagreement?

Assume the paired endpoints bracket a common material-specific heat, and assume linear mass-weighted mixing, exact stated coin compositions and a common copper heat C in [.0868,.1014]. For silver coins, a=(37S+3C)/40; a in [.0501,.0669]. For gold coins, g=(11G+I)/12, g in [.0375,.0509], I a convex combination of S and C.

Exact pure silver bounds: [(40*.0501-3*.1014)/37, (40*.0669-3*.0868)/37] = [.04594054054,.06528648649]. Both endpoints are attained using opposite copper endpoints. The upper silver bound is below the upper copper bound and the lower silver bound is below the lower copper bound, so the impurity I ranges from silver lower to copper upper. Exact gold bounds [(12*.0375-.1014)/11, (12*.0509-S_min)/11] = [.03169090909,.05135085995], endpoints attained by all-copper/all-silver impurity and corresponding feasible silver readings. DP silver .0557 survives; DP gold .0298 does not. To reconcile even the lower gold coin observation with DP gold would require impurity heat at least 12*.0375-11*.0298=.1222, higher than either feasible impurity constituent. Unalloyed bismuth, if bracketed, also excludes DP .0288 since its lower reading is .0390. These are conditional results about the recovered numbers, not proof Potter was right: the bracketing, temperature equivalence, purity, and ideal mixture assumptions are unverified, and Johnston and Harper give substantive reasons to doubt them. Tin reversals show that a universal directional bracketing convention is not warranted.

## Reproduction and next steps

Run node research/rec088b_potter.js. The exact decimal integer comparisons and numerical witnesses were executed in a JavaScript evaluator before upload. No raw trial-level logs recovered. Search the original English volume and 1832 reexamination, test temperature and irreversible-loss explanations, and prioritize actual independent calibration over repeated citations. This run independently selected a contemporary counterargument to REC-088; no Potter entry or open issue/PR found in index. Do not claim scholarly novelty of this small mathematical sensitivity analysis.