# REC-007D — Small-town controls and a two-town omission bound

Date: 2026-12-06. Status: two small positive controls for printed-table summation; new marked-cell leads; full Shoreham aggregation blocked; conditional mathematical result only.

## Objective

Continue REC-007C by testing printed household-to-summary aggregation on small complete towns, checking for analogous marked cells in other towns, and distinguishing omitted values from additional changes. Read current README and REC-007C; no open PR returned by repository-scoped search.

## Sources and method

All sources below inspected as page images. PDF page numbers here are one-based.
- 1793 London reprint of *Return of the Whole Number of Persons*, printed p. 5, PDF p. 4: https://www2.census.gov/prod2/decennial/documents/1790a.pdf .
- 1907 Census Bureau, *Heads of Families ... Vermont*, town summaries, printed p. 9, PDF p. 2: https://vermonthistory.org/client_media/files/Learn/Census%20Records/1791-Census.pdf .
- Same 1907 edition, household listings: https://vermonthistory.org/client_media/files/Learn/Census%20Records/1791HoHAddisonToOrange.pdf . Hancock: printed p. 12, PDF p. 2, center panel. Glastonbury: printed p. 18, PDF p. 8, left panel. New Haven: printed p. 13, PDF p. 3, center and right panels. Pownal: printed pp. 18–19, PDF pp. 8–9. Shoreham: printed p. 14, PDF p. 4.

Use printed row order as the row identifier for the controls, not inferred personal identity. Dotted empty numeric cells in the controls are represented as zero; asterisk cells are unknown, never zero in the transcribed data. Historical categories are free white males 16+, free white males under 16, free white females, other free persons, enslaved persons. They are administrative categories, not independent verification of status.

## Complete small controls

| Town | Household rows | Legible population vector | Total | 1793 vector equal? | 1907 summary equal? |
|---|---:|---|---:|---|---|
| Hancock | 9 | 18,11,27,0,0 | 56 | Yes | Yes |
| Glastonbury | 6 | 6,11,17,0,0 | 34 | Yes | Yes |

Hancock begins with Bellows, John and ends with Boardman, Isaac; Glastonbury begins with Tibbetts, George and ends with Sly, Henry. Names are locating aids only. The rows in the executable companion preserve the three nonzero-category columns in printed order. The other two columns have no printed positive numbers in these blocks. Neither block has a visibly marked cell.

The checks establish agreement of these hand readings with both summaries for the selected blocks. They do not establish a universal 1907 editorial aggregation rule. These controls were selected for small size/readability, not sampled randomly or blinded. Preliminary readings of Kingston, Reedsborough, and Landgrove did not reproduce their summaries; because the available screenshots are small, those attempts are excluded from confirmed transcriptions and cannot distinguish reading errors from publication discrepancies. Do not estimate a reconciliation rate from this convenience set.

## New Haven and Pownal leads

New Haven p. 13 right panel, near its start, prints two asterisk marks (adult and younger male) in the row appearing to read Langdon, Seth. The female field appears to read 4. No other explicit mark was identified on the visual pass over both New Haven panels; completeness and the name/number require independent review. The 1793-minus-1907 category difference is (2,2,2,0,0). If the two marks are exhaustive, omitted from the later total, and all other male counts agree, each of the two missing male values would be 2. This is a conditional inference, NOT a recovered household count. The female difference of 2 remains unaccounted for by those marks.

Pownal p. 19 left panel contains an explicit asterisk in the other-free-person column in the row appearing to read Timothy, Daniel. This is a new direct lead in a category where the combined other-free/enslaved difference is 2 (1793 vector 2,1 versus 1907 vector 1,0). Do not impute a value to the marked field from that net difference; category reclassification and other changes are possible. This is not an exhaustive Pownal mark count.

## Conditional mathematical result

Let d = earlier minus later category totals. Let m_i indicate whether at least one omitted marked field occurs in category i. Consider d = o + r, where o is a nonnegative integer omission vector supported on marked categories and r is an unrestricted signed residual representing other numerical changes. The minimum L1 residual is sum_i |d_i| over unmarked categories plus sum_i max(0,-d_i) over marked categories. Proof: each coordinate minimizes |d_i-o_i| independently; unmarked o_i=0, marked o_i=max(0,d_i) attains the bound. This is a bound on category-count edits, not distinct people, and does not require a probability model.

Under the observed mark patterns, Shoreham has minimum residual L1=1 (one additional later female unit), New Haven has minimum residual L1=2 (two fewer later female units). The combined bound is 3 category-count units, even though the signed female difference across both towns is only 1 earlier-minus-later. Aggregating first would hide two units of disagreement. The New Haven result is conditional on completeness of the visual mark audit; neither town has a complete household summation. If a further marked female cell is found in New Haven the lower bound may decrease. Shoreham's negative female difference alone cannot be accounted for by nonnegative omission, even if more marks are located.

## Reproducibility and blockers

Run `python research/rec007d.py`. The same source was executed with Python in the working container, returning both exact control sums and verifying the conditional bounds with finite enumeration on aggregate omission vectors. The proof above handles the unbounded domain. No independent transcription review was performed.

Direct USGenWeb Shoreham file retrieval remained unavailable; alternate official full-volume URL was unavailable through the browser tool; downloading the VHS PDF for higher-resolution crops failed, as did direct Census Bureau retrieval in the container (DNS). The manuscript schedules remain uninspected. The complete 135-row Shoreham summation was not accomplished: small screenshots are not sufficient for reliable complete transcription on this pass.

Additional source path: William M. Martin's Addison County microfilm list, https://anyflip.com/sedp/iqqc/basic , identifies Shoreham grand lists on film 0865426 and town/vital records on film 0028960. These are leads, not inspected records. The USGenWeb town index https://usgenwebsites.org/VTAddison/towns.html also identifies the 1861 Goodhue town history and local historical society. None independently resolves an unknown count.

## Decision and next step

Pause the census mechanism investigation unless a higher-resolution scan or independent transcription becomes accessible. Continue with another primary-source pilot rather than repeating the same blocked access attempts. Retain the two control blocks, new marked-field leads, and conditional residual analysis; do not claim reconstruction of missing individuals or scholarly novelty.
