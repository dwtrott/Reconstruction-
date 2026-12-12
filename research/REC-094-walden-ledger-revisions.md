# REC-094 — Walden: revision of the cash ledger (1846–1854)

Date: 2026-12-11. Status: completed textual-witness pilot; original images pending. No novelty claim.

## Question and provenance
Henry D. Thoreau, *Walden; or, Life in the Woods*, Boston: Ticknor and Fields, 1854, chapter I "Economy" (house table, farm summary, food table pp. 64–65 and balance pp. 65–66), and chapter VII "The Bean-Field" (itemized expenses and receipts). First-edition page-based transcriptions:
- https://en.wikisource.org/wiki/Walden_(1854)_Thoreau/Economy
- https://en.wikisource.org/wiki/Page:Walden,_or,_Life_in_the_Woods.djvu/68
- https://en.wikisource.org/wiki/Walden_(1854)_Thoreau/The_Bean-Field
- J. Lyndon Shanley, *The Making of Walden*, appendix "The First Version of Walden", pp. 104 (editorial note), 126 (house), 130 (Economy 80, manuscript 28v): https://www.walden.org/wp-content/uploads/2016/03/HDT_First-Version-of-Walden.pdf#page=29 . The editor explicitly acknowledges an addition slip in the accounts; this is not a newly discovered authorial error.
- Digital Thoreau, *Walden: A Fluid-Text Edition*, chapter I, paragraphs 79–82: https://digitalthoreau.org/walden/fluid/text/01.html . Editorial methodology and limitations: https://digitalthoreau.org/fluid-text-toc/ . The HTML extraction collapses parallel columns and cannot establish the precise version attribution of each shared cell. Its canceled 20.71¾ value is a valuable intermediate witness.
- Cross-check: https://commons.digitalthoreau.org/walden/economy/economy-71-81/ and https://henrythoreau.org/walden/chapter07-bean_field.html .
- Divergent rye reading: https://www.henrythoreau.org/walden/chapter01h-architecture.html .
All consulted 2026-12-11. Textual transcriptions can share ancestry. None are independent financial records.

## Method
Use integer quarter-cents (400 per dollar); do not round half- or quarter-cent entries to modern cents. The accompanying script contains all 41 item amounts in printed table order: 13 building costs, 14 foods, 9 farm expenses, 5 farm receipts. It is executable with node research/rec094_walden.js. The verification function was executed before committing; an independent Python Fraction calculation checked the four sums. Preserve distinct witnesses rather than edit them.

## Reconciliation
| Item group | Number of entries | Exact item sum, dollars |
|---|---:|---:|
| House materials | 13 | 28.125 |
| Food | 14 | 8.740 |
| Farm expenses | 9 | 14.725 |
| Farm receipts | 5 | 23.440 |

The four sums reproduce all printed subtotals, and farm cash profit is 8.715. Other reported expenses are clothing/incidental 8.4075 and oil/utensils 2.00. These five expense categories sum to 61.9975. Day labor receipts 13.34 give total cash receipts 36.78.

Shanley's transcription of the 1846–47 version gives identical nominal expense categories but a stated total of 60.9975. It includes 4.50 of produce on hand in its revenue calculation (41.28); the reported balance 19.7175 is consistent with that erroneous expense total. The published text uses cash receipts only and reports a balance of 25.2175. The published farm discussion separately describes produce consumed and on hand valued at 4.50: the final wording differs from the early revenue label. Do not infer exactly how much remained in stock.

| State | Outgo | Receipts/credit | Balance |
|---|---:|---:|---:|
| Early transcription, stated | 60.9975 | 41.28 | 19.7175 |
| Counterfactual arithmetic correction only | 61.9975 | 41.28 | 20.7175 |
| Published cash ledger | 61.9975 | 36.78 | 25.2175 |

The difference of 5.50 decomposes exactly into 1.00 correcting the stated sum plus 4.50 removing the noncash credit. The counterfactual intermediate value matches a canceled reading in the fluid-text edition; that agreement is consistent with the proposed revision decomposition, but is not proof of the precise chronological sequence of authorial edits. The final balance is 27.89% higher than the early stated balance (relative to early amount); listed nominal expenses are unchanged in the Shanley-vs-final comparison. This is a change in representation, not evidence of increased actual spending.

## Conflicting textual witnesses
The extracted fluid-text table at paragraph 81 displays farm 14.17½ instead of Shanley's 14.72½. Substituting that value yields total 61.4475: it cannot close the early reported total (residual +0.45) or the published total (residual -0.55). The first-edition itemized farm table sums to 14.725, supporting that value for the final ledger. The earlier manuscript reading remains unresolved; the displayed value could reflect a transcription, markup, or real variant. Do not silently correct.
The Thoreau & Beyond page cited above displays rye meal 1.04¼, whereas the first-edition Wikisource page and Digital Thoreau paragraph 79 display 1.04¾. The lower reading yields 8.735, half a cent below the printed food subtotal. Treat as a candidate digital transcription difference, not an established original error. The first-edition fraction is supported by arithmetic and another transcription, but not directly inspected in the scan.

## Scope and limitations
All sums close for the published nominal ledger; this cannot establish completeness of economic costs. Thoreau explicitly excludes his own construction labor, unpaid washing/mending bills, some homegrown food and inventories, and uses resources not bought (land access, timber etc.). He also reports dining out. Different groups cover eight months, a farm season/year, and a capital construction expense. They cannot be annualized as a homogeneous budget. Cash ledger, economic cost and wealth change are different quantities. No inflation conversion or imputed labor valuation was attempted. Historical criticism predates this audit: Robert A. Gross, "The Great Bean Field Hoax: Thoreau and the Agricultural Reformers," VQR 61(3), 1985, pp. 483–497 (issue listing https://www.vqronline.org/summer-1985); the article itself was not reviewed in full. Novelty of the exact decomposition is not established.

## Next sources / falsification
Huntington mssHM 924, Vol. 1, draft A pp. 59–60, image IDs 66–67, and Vol. 3 draft C pp. 38–39, IDs 471–472, mapped to Economy 81 in https://digitalthoreau.org/manuscript-search-tool/ . Draft A image links https://cdm16003.contentdm.oclc.org/digital/iiif/p16003coll16/66/full/full/0/default.jpg and https://cdm16003.contentdm.oclc.org/digital/iiif/p16003coll16/67/full/full/0/default.jpg failed retrieval. Catalogue https://www.huntington.org/collections/lib-msshm-924 and related proofs mssHM 925. PDF screenshot attempts for Shanley and historical reprints failed, so no visual verification claimed. Inspect draft A and C numeral shapes, corrections and the 1854 proofs; verify the first-edition rye fraction and investigate whether the 14.17½ value is an editorial error. Compare the independent surviving journals/account books before any claim about actual transactions. Pause further numerical work pending manuscript images.
