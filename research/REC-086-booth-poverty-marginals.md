# REC-086 — Charles Booth's London poverty summaries: numerical transmission and missing linkage

Date: 2026-12-11. Status: provisional textual-source pilot; no individual records recovered.

## Question and sources

Booth's citywide inquiry (1886–1903) was repeatedly published and expanded. Does the familiar 30.7% poverty estimate preserve the detailed classifications? This study deliberately separates the 1891 appendix from a later restatement of volume II rather than assuming identical person-level records.

Primary source A: Charles Booth (ed.), *Labour and Life of the People*, Appendix to Volume II, Williams and Norgate, 1891, Appendix A, Summary of Table I on facing PDF pages 128–129 (1-based; printed p. 60 area), and Table II immediately following. LSHTM copy, Internet Archive b24764486_0003, digitized 2015.
- https://upload.wikimedia.org/wikipedia/commons/0/04/Labour_and_life_of_the_people_%28IA_b24764486_0003%29.pdf#page=128
- https://upload.wikimedia.org/wikipedia/commons/0/04/Labour_and_life_of_the_people_%28IA_b24764486_0003%29.pdf#page=129
- Parallel Columbia scan, comfort half, https://www.columbia.edu/cu/lweb/digital/collections/cul/texts/ldpd_9340145_002/ldpd_9340145_002.pdf#page=127

Primary source B: Booth, *Life and Labour of the People in London*, digitized volume 05, PDF page 22, section Classification of Population, restating vol. II and comparing a later housing classification. https://upload.wikimedia.org/wikipedia/commons/0/07/Life_and_labour_of_the_people_in_London_%28IA_lifelabourpeople05boot%29.pdf#page=22 . This is a later authorial restatement, not a direct reading of the earlier vol. II p. 21; its extracted G and H counts are 500,000 and 249,930.

Contemporary secondary witness: *London Quarterly Review*, vol. 77 no. 153, Oct. 1891, "A Picture of London Poverty", Summary I, PDF p. 103. https://biblicalstudies.org.uk/pdf/london-quarterly-holborn-review/london-quarterly-review_vol-077_no-153.pdf#page=103 . Supports Southwark total 227,533 and appendix grand totals in text; some other OCR cells are visibly garbled as text and are not used.
Later secondary witness: *Labor Problems: A Text Book*, printed p. 143, citing vol. II p. 21, https://upload.wikimedia.org/wikipedia/commons/d/d9/Labor_problems%3B_a_text_book_%28IA_cu31924018170211%29.pdf#page=163 . Another copy has noisier OCR: https://upload.wikimedia.org/wikipedia/commons/5/5a/Labor_problems%3B_a_text_book_%28IA_cu31924032466272%29.pdf#page=165 .

All numeric readings above are from searchable extracted representations, not visually authenticated facsimiles. Screenshot requests for A and the Review failed, as did opening B directly. Columbia PDF direct open failed, but indexed page extraction was available. Do not attribute an error to Booth or a compositor on this evidence alone.

## 1. Exact row and column closure

The accompanying JS preserves 88 extracted numerical cells (11 school board divisions x 8 count columns, excluding percentages). Three equations per row: A+B+C/D=poverty; E/F+G/H=comfort; poverty+comfort=total. 32/33 close in the literal Summary I extraction. Only Southwark's total fails: 108291+119242=227533, not 227553. All eight column totals except the grand total close exactly (raw district totals sum to 4209190, 20 above 4209170). Substituting 227533 closes all 33 row and all eight column equations. This value is separately supported by Table II, Columbia and the contemporary review's extracted text. Under a one-cell repair with the published marginals and other cells fixed, this repair is unique. No claim of independent historical error: the same physical printing may underlie multiple extracts. Table II's extraction has additional inconsistencies and is not treated as an authoritative complete dataset.

## 2. Same headline, different counts

| Group | Later restatement of vol II | 1891 appendix | Appendix minus restatement |
| --- | ---: | ---: | ---: |
| A+B | 354444 | 354383 | -61 |
| C+D | 938293 | 938050 | -243 |
| E+F | 2166503 | 2167126 | +623 |
| G+H | 749930 | 749611 | -319 |
| Total | 4209170 | 4209170 | 0 |

Both vectors close. Poverty counts 1292737 vs 1292433; percentages 30.712397 vs 30.705175, both round to 30.7. The later textbook extraction lists A=37610 B=316834 C/D=938293 E/F=2166503 G/H=749980, totaling 4209220, 50 above its stated total. The restatement suggests 749930 as a candidate repair, not a confirmed original reading.

## 3. Exact conditional missing-linkage bounds

If both vectors refer to precisely the same N individuals and exactly the same four group definitions, then a nonnegative integer transport matrix with these marginals has at least half the L1 marginal distance (623) off-diagonal individuals: at most min(old_i,new_i) can stay on each diagonal. Explicit attaining witness (old rows/new columns in above order):
```
354383      0      61      0
     0 938050     243      0
     0      0 2166503      0
     0      0     319 749611
```
These are mathematical witnesses only, not real transitions. For the binary poverty boundary, the both-poor intersection x lies in [max(0,P+Q-N),min(P,Q)]. Thus switches P+Q-2x have sharp endpoints 304 and 2585170; both are attained by the corresponding 2x2 tables. Neither changes in actual individuals' circumstances nor historical recoding counts are identifiable from these margins. Same total is insufficient evidence of identical populations, methods, or dates.

## 4. Omitted classification denominator

The appendix separately lists 99830 institutional residents, yielding total 4309000. If none/all of these residents would satisfy the same poverty definition, the conditional whole-population bounds are 29.993804% and 32.310583%. The 30.705175% noninstitutional figure lies between them. This is not a claim that institutional poverty was measured, nor that class definitions necessarily apply inside institutions.

## 5. Scholarship and next steps

LSE holds original notebooks, questionnaires and data: https://www.lse.ac.uk/library/collection-highlights/charles-booth (poverty notebooks B1–81). The LSE project describes edition chronology https://booth.lse.ac.uk/learn-more/what-was-the-inquiry and explicitly warns that map colors do not directly map to the published eight classes https://booth.lse.ac.uk/learn-more/what-were-the-poverty-maps . Modern scholarship on subjective classifications and social geography: https://academic.oup.com/edited-volume/46860/chapter-abstract/413921840 . London Museum repeats 30.7% https://www.londonmuseum.org.uk/collections/london-stories/how-charles-booth-mapped-london-poverty/ . No scholarly novelty established.

First next step: visually check appendix pp. 128–129, review p. 103, original volume II printed p. 21 (Wellcome collection https://wellcomecollection.org/works/gmrxg354 ), and later restatement. Resolve the origin of the 20 and 50 discrepancies before extending this line. Do not conflate survey class judgments with objective modern poverty or reproduce stigmatizing descriptions as factual personal attributes.

Reproduce: node research/rec086_booth.js . The function body was executed in a JS runtime before upload with all assertions passing; standalone Node execution not separately verified. Exact integer closure, explicit witness verification, and endpoint checks require no dependencies. 
