# REC-060 — Mary Putnam Jacobi's exercise-capacity imputation (1877–78)

Status: textual primary-source pilot, exact conditional analysis, facsimile pending. 2026-12-10.

## Question and provenance

Jacobi's prize essay challenged the idea that menstruation requires universal enforced rest; her survey and physiological measurements are established historical contributions, not our discoveries. We ask a narrower question: how much of the reported difference in self-reported walking capacity among respondents reporting good general health survives the treatment of indefinite or blank responses?

Sources (accessed 2026-12-10):
- Mary Putnam Jacobi, *The Question of Rest for Women During Menstruation*, London: Smith, Elder & Co., 1878 (1877 copyright), printed pp. 48–51, 56–58, 61–63. University of Glasgow copy, Internet Archive b21460620, [p. 51](https://upload.wikimedia.org/wikipedia/commons/5/57/The_question_of_rest_for_women_during_menstruation_-_Mary_Putnam_Jacobi_%28IA_b21460620%29.pdf#page=63), [p. 57](https://upload.wikimedia.org/wikipedia/commons/5/57/The_question_of_rest_for_women_during_menstruation_-_Mary_Putnam_Jacobi_%28IA_b21460620%29.pdf#page=69). PDF text extraction accessible; original page-image retrieval failed.
- [Wellcome Glasgow digital item, p. 51](https://preview.wellcomecollection.org/works/usn4xq5m/items?canvas=63&page=11&shouldScrollToCanvas=true): indexed text corroborates 435, 228, 405, 114; same copy, not an independent printing. 
- [1877 New York edition, Harvard Countway copy](https://wellcomecollection.org/works/xrjnxv8b) and [NLM copy](https://commons.wikimedia.org/wiki/File:The_question_of_rest_for_women_during_menstruation_-_the_Boylston_prize_essay_of_Harvard_University_for_1876_(IA_67041010R.nlm.nih.gov).pdf): located, PDF retrieval failed.
- [National Women's History Museum biography](https://www.womenshistory.org/stories/biographies/mary-putnam-jacobi) for context; [1877 contemporary review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9451321/). The author herself discusses imputation and explicitly acknowledges that the rest survey cannot identify preventive effects (pp. 58, 62).

## Transcription ledger (printed p. 49 prose)

| Group (healthy section only) | Numerically summarized count | Sum miles | Other answers | Total | Author-imputed sum |
|---|---:|---:|---|---:|---:|
| I: no pain | 60 | 355 | 10 indefinite, described as long/many/several | 70 | 405 |
| II: severe primary pain | 18 | 102 | 2 blank, 2 indefinite (many), 2 very little | 24 | 114 |

The sums are the author's summarized numerical reports, not a fresh reconstruction from individual questionnaires; ranges and coding of numeric responses have not been independently audited. Self-reported capacity is not measured walking performance.

Reported imputation assigns 5 miles to each of the ten group-I indefinite responses and 2 to each of the six group-II exceptions, including the two described as many. The author characterizes four exceptions as little, but two of these are explicitly blank in the earlier description. We retain blanks separately.

Complete numerical-case contrast: 355/60 - 102/18 = 1/4 mile. With the author's imputation: 405/70 - 114/24 = 29/28 mile. Increase = 11/14 mile, about 75.86% of the latter contrast. This is an arithmetic contrast across different denominators and imputation conventions, not an estimate of bias relative to an unknown true value. The reported complete-case relative excess is about 4.41% relative to group II, not one-sixth as described in the accessible text.

## Conditional shared coding

As a deliberately simplified common rule, assign h miles to all 12 indefinite responses in the two groups, l miles to both explicitly very-little answers and b miles to both blanks. This treats varying indefinite descriptions as exchangeable for sensitivity only. The contrast is
D(h,l,b)=(355+10h)/70 - (102+2h+2l+2b)/24 = (69+5h-7l-7b)/84.

For a hypothetical box h in [5,20], l in [0,2], b in [0,20], exact attainable bounds are [-5/7,169/84] miles, because D is affine and increasing in h and decreasing in l,b. Bounds are not empirical limits or a confidence interval. In the integer grid (1,008 scenarios), 148 negative, 4 zero and 856 positive; these counts are not probabilities. For h=5,l=2, D changes sign at b=80/7; b=12 gives -1/21, b=10 gives 5/42. If the blank imputation is capped at 10 throughout the box, the lower bound is 5/42 >0. Thus a common coding alone does not identify the sign without a bound on missing answers. A reversal is a countermodel, not a recovered fact or a claim that large blank values are plausible.

## Additional archival leads

Table XVII (p. 51) entire-group sums and counts in preceding text: I 435/87=5; II 228/70=114/35; III 82/18=41/9. These are imputed descriptive summaries. P. 57 group IV: 182 miles/32 healthy =91/16=5.6875, 106 miles/40 poor health =53/20=2.65; extracted prose instead gives 5+11/12 and 2.9. The counts and totals sum to 72 and 288 exactly; leave the fractional discrepancies provisional until facsimile verification. P. 51 says 71 group-IV cases; p. 56–57 says 72. Do not assume identical coverage without row audit.

Table XXIV rest/no-rest counts I 9/80, II+III 46/44, IV 42/30; group II+III totals 90 versus prose 91. The prose also distinguishes requiring rest from actually taking it (5 and 2 exceptions respectively). Do not treat this table as a randomized or longitudinal intervention, or conflate reported need with treatment. Jacobi explicitly recognized the temporal-selection problem: people generally began resting after symptoms; the preventive effect was not identified.

## Reproducibility and limitations

Run node research/rec060_jacobi.js. Integer cross-products verify the formula on every grid point; continuous extrema follow analytically from monotonicity. The script's audit function passed in a JavaScript runtime before upload. Source-level verification is limited to accessible text, not original typography or questionnaire-level reconstruction. No modern clinical recommendation follows. No novelty claim; missing-data sensitivity is established methodology, and Jacobi herself experimented with imputations. Next: compare 1877 and 1878 facsimiles, transcribe pp. 45–50 individually (preserve ranges, blank cells and category labels), reproduce the numeric subtotals and investigate questionnaire survival. Pause extensions if original images remain unavailable.
