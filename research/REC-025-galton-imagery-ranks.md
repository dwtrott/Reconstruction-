# REC-025 — Galton's mental imagery: what survives ordinal compression?

2026-12-08. Pilot; no claims of clinical classification, population prevalence, or scholarly novelty.

## Provenance

Francis Galton, “Statistics of Mental Imagery,” Mind 5 (1880), 301–318. [Facsimile](https://pdf.galton.org/essays/1880-1889/galton-1880-mind-statistics-mental-imagery.pdf), [York transcription](https://psychclassics.yorku.ca/Galton/imagery.htm). Visually checked printed pp. 303, 309–313 (PDF indices 2, 8–12). The printed article compares 100 adult men with 172 boys from Charterhouse science classes, split by school level. Adults were a selected respondent sample; Galton acknowledges missing replies from people with weak or absent imagery (p. 303) and mixed recruitment (p. 312). The research was embedded in Galton's hereditarian and later eugenic program; no such conclusions are adopted here.

## Pilot 1: composite rank versus coverage

Galton combines illumination and definition into a vividness ranking. Two different dimensions can therefore disagree. I coded only explicit broad simultaneous coverage (1), explicit restricted coverage (0), or insufficient/uncertain wording (?). This is a modern qualitative coding of selected published excerpts, not a measurement of imagery ability. Coverage is not acuity or brightness.

| Rank station (high to low) | Charterhouse A | Charterhouse B | Page | Coding rationale |
|---|---|---|---|---|
| Highest | ? | ? | 310 | Broad clarity described, no explicit timing |
| First suboctile | 1 | ? | 311 | A explicitly all at once; B clarity but timing unclear |
| First octile | 0 | 0 | 311 | Both describe partial or successive viewing |
| First quartile | 1 | 1 | 311 | Both describe most objects defined concurrently |
| Middlemost | 1 | 0 | 311 | A concurrent definition; B explicit three-plate limit |
| Last quartile | 0 | 0 | 311 | Both explicitly cannot resolve the whole at once |
| Last octile | 1 | ? | 312 | A retains all scene details through dimness; B timing unclear |
| Last suboctile | ? | 0 | 312 | A near objects clearer, timing uncertain; B contracted sharp field |
| Lowest | 0 | 0 | 312 | Both explicitly one object/part at once |

Among strictly coded ordered pairs (earlier 0, later 1), A has four reversals, B one. Removing the arguably less direct A last-octile coverage code leaves two A reversals; removing B last-suboctile code leaves B's reversal unchanged. Thus the first-octile versus first-quartile comparison reverses the scalar order on this separate dimension in both groups. This does not refute a composite ranking or show a population-level association. The selected quantile excerpts are not independent random samples and no significance test is warranted.

## Pilot 2: conditional count recovery from rank anchors

On p. 309 Galton specifies adult ranks 6, 12, 25, 50, 75, 88, 94 for his seven interior stations, plus extrema. The separately classified colour table (p. 313) reports faint but present colour at the last octile and no colour power at the last suboctile and lowest. Under the explicit assumptions that the same 100 adult returns are included in this separately ranked table, the stated rank indices apply, and colour absence forms a contiguous terminal block, its size z satisfies 88 <= 100-z < 94. Hence **7 <= z <= 12**, sharp: each integer is realized by a terminal block starting at rank 101-z, with positive ability at rank 88 and absent at 94. This is a count bound for the historical respondent set under the assumptions, NOT prevalence of aphantasia or an observed exact count. The paper does not explicitly give the colour-table denominator separately or a numerical colour scale; the manuscript must be checked. If there were m additional nonrespondents, the compatible fraction among all invitees would expand to [7/(100+m), (12+m)/(100+m)] without assumptions about them. The number m is not recovered. Equal percentile stations on separate rankings do not identify individuals and cannot establish joint colour and form ability or the within-person order in which abilities disappear.

## Prior work and archival leads

The 2023 review [Phenomenological Studies of Visual Mental Imagery: A Review and Synthesis of Historical Datasets](https://pmc.ncbi.nlm.nih.gov/articles/PMC10594508/) already discusses misinterpretations of Galton's sample and rarity of zero reported imagery. The present narrower colour-rank bound and coverage reversals are conditional reconstructions; no priority claim.

Wellcome/UCL catalogues:
- [GALTON/2/7/2/2](https://wellcomecollection.org/works/xj5jp8rr): 195 returned adult schedules, men and women, 1879–80; not necessarily the published 100.
- [GALTON/2/7/2/3/1](https://wellcomecollection.org/works/s5nk7w63): 42 Charterhouse returns; not the full published 172 on the face of the catalogue.
- [GALTON/2/7/2/3](https://wellcomecollection.org/works/wmmm3c33): school returns collection, 499 images, including anonymous batches A–G and K; their relation to the published A/B groups is unknown.
- [GALTON/2/7/2/1/3](https://wellcomecollection.org/works/s22kmm36): 1882 summaries, including adult women and Charterhouse analyses.
- [GALTON/2/7/2/3/3](https://wellcomecollection.org/works/jexxpcqr): 41 Notting Hill High School returns, with field-of-view and number/date imagery answers.
- [Darwin's reply, 14 Nov 1879](https://darwinproject.ac.uk/view/letters/DCP-LETT-12317): questionnaire version control (definition wording differs from the 1880 revised version).

No individual manuscript images inspected yet. Catalogue counts are not verified counts of unique people across collections. Archive labels mark school digitizations in copyright; do not republish bulk images or identifying details. Next: inspect 1882 summary and identify denominator, sort rule, questionnaire version and stable respondent linkage before any joint analysis. Independently double-code a small set of deidentified return features. Pause rather than assume identity or merge archive batches blindly.

## Reproduction

Run `node research/rec025_galton.js` (no dependencies). Audit logic executed in JavaScript during this run; standalone Node execution not separately tested. Coding is single-reviewer, exploratory and deliberately conservative.
