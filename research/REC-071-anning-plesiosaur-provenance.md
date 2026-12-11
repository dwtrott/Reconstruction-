# REC-071 — Mary Anning's 1823 plesiosaur: dimensions, credit and price provenance

Status: bounded pilot, 2026-12-10. No new anatomical observation or recovered sale receipt. Selected after reading the project README (through REC-070), with no open issues or pull requests returned. This topic was not indexed.

## Source register

- A: Mary Anning to Sir Henry Bunbury, 19 December 1823, Wellcome MS8592/1. Edited transcription by Ross MacFarlane, *Women in the History of Science: A Sourcebook*, printed p. 262, [PDF page 291](https://cris.unibo.it/retrieve/08293239-3733-4c58-8792-470b39219677/Women-in-the-History-of-Science.pdf#page=291). Numerical readings provisional: extracted text, no manuscript inspection.
- B: Anning to Bunbury, 26 December 1823, MS8592/2, same source pp. 262–263 ([page 292](https://cris.unibo.it/retrieve/08293239-3733-4c58-8792-470b39219677/Women-in-the-History-of-Science.pdf#page=292)); [Show Me transcription](https://www.show.me.uk/collection/letter-from-mary-anning/) and [Wellcome's 2023 article](https://wellcomecollection.org/stories/would-you-like-to-buy-a-dinosaur-) corroborate price and sequence. They are witnesses to the same letter, not independent transactions. [Catalogue](https://wellcomecollection.org/works/b9f2fgjg/items) could not be opened.
- C: W. D. Conybeare, 1824, *On the Discovery of an almost perfect Skeleton of the Plesiosaurus*, Transactions of the Geological Society, series 2 vol. 1 pp. 381–389, DOI [10.1144/transgslb.1.2.381](https://doi.org/10.1144/transgslb.1.2.381), [p. 382 extracted text](https://doc.rero.ch/record/15076/files/PAL_E2236.pdf#page=2). Full PDF opening and screenshot failed; no visual verification.
- D: [Geological Society exhibition](https://www.geolsoc.org.uk/the-library/online-exhibitions/mary-anning-and-the-geological-society/reconstruction-of-life/plesiosaurus-dolichodeirus), discovery and transfer history. 
- E: [Natural History Museum specimen record](https://data.nhm.ac.uk/object/baab348b-3bb6-488c-8357-b7129524541c), [versioned Darwin Core record](https://data.nhm.ac.uk/dataset/collection-specimens/resource/05ff2255-c38a-40c9-b657-4ccb55ab2feb/record/440281/dwc/1793268034875).
- F: [Torrens 1995](https://doi.org/10.1017/S0007087400033161), historical context; [2025 Earth Sciences History article, pp. 29 ff.](https://pubs.geoscienceworld.org/hess/earth-sciences-history/article-abstract/44/1/29/653991/THE-MOST-WONDERFUL-WONDER-EVER-DISCOVERED-MARY) specifically studies the drawings and chronology (abstract only inspected).
- G: [1987 Dorset proceedings, printed p.145](https://www.dorsetmuseum.org/wp-content/uploads/2025/11/108_1987_for_1986_DNHAS_Proceedings.pdf#page=145), qualified 150-guinea claim and Mantell 1846 p.16 lead (extracted text only).

## Recovered numeric claims (not modern measurements)

| Feature | Anning A | Normalized inches | Conybeare C |
|---|---|---:|---|
| Entire skeleton | 9 ft | 108 | denominator of head ratio |
| Paddle span | 4 ft (editor uncertain) | 48 | not audited |
| Head length | at most 8 in | <=8 | less than 1/13 of total |
| Neck, sternum to head | 4 ft | 48 | at least as long as body and tail together |
| Body, sternum to pelvis | 2 ft | 24 | not audited |
| Ribs | 1 ft | 12 | not audited |
| Intercostal ribs (editorial reading uncertain) | 16 in | 16 | not audited |

C also records ~35 cervical vertebrae, or 41 when including anterior dorsal elements, with explicit uncertainty in their boundary. The earlier fragment-based observations reached only 12 cervical elements. This is not a contradiction between 35 and 41; the latter uses a broader anatomical category.

## Conditional dimension closure

Assume head H, neck N, body B, tail L are nonoverlapping lengths measured along a common additive axis, and total T=H+N+B+L. This is an artificial measurement harmonization; the historical landmarks, curvature, projection and definitions are unknown. Under literal reported nominal lengths T=108, N=48, B=24, 0<H<=8, the unmeasured tail must be 28<=L<36 and B+L>=52. Conybeare's head fraction is compatible (8/108<1/13), but his neck comparison N>=B+L is incompatible by at least 4 inches. This is not a demonstrated historical error.

For fixed T and H<=8, the neck must be >=50 inches; H=8,N=50,B=24,L=26 attains equality. If T and N each have symmetric absolute error e while H<=8 and B=24, then 2N+H-T<=3e-4. Consequently e>=4/3 inch is necessary. It is sufficient: T=320/3, H=8, N=148/3, B=24, L=76/3, satisfying both C comparisons including strict H<T/13. This sharp conditional tolerance is small relative to the one-foot displayed granularity of T and N; e=6 inches (nearest-foot illustration) is feasible. No actual error distribution is assumed. Do not infer the true tail or claim an emendation.

## Price and metadata transmission

| Claim | Source / role | Pounds (nominal) |
|---|---|---:|
| 100 guineas | B, Birch offer reported by Anning; also her intended price | 105 |
| 110 pounds | B, asking price to Bunbury | 110 |
| Duke's order | B, conditional on specimen not already sold; no price given | unknown |
| around 100 pounds | Wellcome 2023, reported eventual purchase | approx. 100 |
| 150 guineas | D, reported eventual purchase | 157.50 |
| 150 guineas | G, qualified retrospective account, with earlier citation | 157.50 |

At 21 shillings/guinea and 20 shillings/pound, the asking premium was £5 (100 shillings), not £10. The two modern reported sale-price central values differ by £57.50; no error band is given for 'around'. Neither offer establishes the eventual price or a lower bound on it without further contractual assumptions. Do not average these values. The 1987 source explicitly qualifies the high price and supplies a lead rather than a receipt.

The surviving object is NHM PV OR 22656, occurrence UUID baab348b-3bb6-488c-8357-b7129524541c. D dates discovery 10 Dec 1823; E records collection date 1824. A documents the discovery already by 19 Dec 1823. The apparent discrepancy is a metadata-field conflict, not proof of a bad discovery date: 1824 may refer to a different collection event. Do not alter the catalogue. E lists a digital model on MorphoSource; it was not located or measured here. D records the Duke's estate transfer in 1848. The modern object is a strong identity link, unlike an unattached illustration.

## Evidence and attribution

Anning's two letters establish her own anatomical and commercial description before the formal February 1824 presentation, as transcribed. The 2025 study reports use of her drawing in Conybeare's January 30 presentation and at least ten circulated copies. This is established scholarship, not our discovery. Wellcome notes that the published paper did not name Anning. The different visual witnesses may share a common drawing and cannot be treated as independent evidence. No claim about motives or priority beyond the documents.

## Reproduction and stop rule

Run `node research/rec071_anning.js`. Exact integer arithmetic verifies the currency and closure witness (lengths multiplied by three). The function was executed in the tool's JS runtime before upload; standalone Node not executed. No manuscript or PDF page image verified because retrieval failed. No model or plate measurements, no source-wide novelty search; the bounded arithmetic audit is an original project calculation, not a claim of scholarly novelty. Next: obtain MS8592/1–2 images, the 1824 plates and MorphoSource asset, define homologous landmarks and distinguish arc from projected length; seek Buckingham purchase correspondence/receipt and Mantell 1846 p.16. Pause further dimensional fitting until these are available. Do not conflate the second specimen sold to Prevost with this holotype.
