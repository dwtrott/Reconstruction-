# REC-029B — Du Bois's spiral and the denominator of city size

Date: 2026-12-08. Working note; single-reviewer historical source audit. Follow-up to REC-029, not a new population enumeration.

## Provenance and scope

* W. E. B. Du Bois and Atlanta University collaborators, *City and rural population. 1890*, ca. 1900, Paris Exposition, Library of Congress item 2013650430: https://www.loc.gov/item/2013650430/ . Read the four labels visually from plate 11 in the 2018 Battle-Baptiste/Rusert reproduction, PDF page 16: https://static1.squarespace.com/static/50e9a291e4b07e1ff3689b4a/t/632c654c8040f50374db0306/1663853904619/Battle-Baptiste%2Band%2BRusert_Visualizing%2BBlack%2BAmerica_2018_Plates.pdf#page=16 and cross-checked against a second reproduction in the OCAD *Diagrams of Power* exhibition catalogue, PDF p. 5: https://openresearch.ocadu.ca/id/eprint/2891/1/OnSite_Power_2018.pdf#page=5 . These are reproductions of the same artwork, not independent original records. Direct LOC image retrieval was unavailable.
* *Compendium of the Eleventh Census: 1890*, Table 17, printed pp. 543–544, PDF pp. 28–29: https://www2.census.gov/prod2/decennial/documents/1890b3_p1-11.pdf#page=28 . Visually checked the Georgia municipal rows, not wards; transcribed total population from male plus female, and the separate historical "Colored" column (other categories separately printed). Preserve original category definition rather than infer individual identity. 22 unique places. No threshold boundary ties.
* W. E. B. Du Bois, *The Negro Landholder of Georgia*, Bulletin of the Department of Labor no. 35, July 1901, p. 676, visually verified 4,000-person threshold table: https://kybtn.mgcafe.uky.edu/sites/kybtn.ca.uky.edu/files/Du%20Bois%20Negro%20Landowner%20in%20Geogia.pdf#page=33 ; searchable version https://fraser.stlouisfed.org/title/bulletin-united-states-bureau-labor-3943/july-1901-477591/fulltext .
* Existing reproduction project https://github.com/ajstarks/dubois-data-portraits (plate 11, challenge 06). Modern recreations are established; this pilot tests the underlying classification, not graphical novelty. No exhaustive literature search.

## Results

Plate labels (green, blue, yellow, red): 78,139; 8,025; 37,699; 734,952. Their sum is exactly 858,815, the 1890 state total also printed in the 1901 paper. Automated image descriptions conflict on several digits; read from the image, not extraction. In particular 78,839 would introduce a 700-person surplus. Do not treat OCR errors as historical inscription errors.

| Group | Plate | Census grouped by entire municipal population | Census grouped by Black population within the same 22 eligible places |
|---|---:|---:|---:|
| Above 10,000 | 78139 | 86164 | 78139 |
| 5,000–10,000 | 8025 | 18303 | 8025 |
| 2,500–5,000 | 37699 | 19395 | 37698 |
| Country/villages (residual) | 734952 | 734953 | 734953 |

The last column pools every remaining eligible place, including those below 2,500 Black residents. It is a hybrid candidate grouping, NOT a literal reading of all three printed thresholds. Eleven places containing 16,861 Black residents fall below the 2,500 Black-population threshold. A literal Black-population threshold would omit them from the yellow category. Urban eligibility is fixed by the original census table of places >=2,500 total residents.

The green value equals the sum of Atlanta 28,098 + Augusta 15,875 + Macon 11,203 + Savannah 22,963. The blue value equals Columbus alone, whose total population is 17,303: it belongs in the green group if the printed label means total city population. The five actual mid-sized municipalities (Americus, Athens, Brunswick, Rome, Thomasville) collectively contribute 18,303. Moving these into the yellow group and Columbus into blue reproduces the artwork's urban groups to one person. The remaining one-person residual might be source edition, copying, transcription or category difference; not resolved. This is evidence for a candidate classification mechanism, not proof of Du Bois's intent, working notes, or a historical error.

## Independent threshold control

Using municipal TOTAL population >=4,000 gives 109,383 Black residents, exactly the value in Du Bois's 1901 p. 676 table; complement 749,432 also agrees exactly. At >=2,500 the same rows give 123,862, compared to the plate's 123,863. The difference between the two census-derived thresholds is 14,479; the corresponding plate-to-paper contrast is 14,480. This isolates nearly all the aggregate difference as threshold selection. The subcategory discrepancy is much larger than the aggregate discrepancy. 1901 is a distinct publication, not necessarily an independent enumeration.

## Exact conditional transport bound

Let c=(86164,18303,19395,734953) and p=(78139,8025,37699,734952). Both sum to 858815. For an abstract individual-level relabeling between these aggregate partitions, at least (sum_i |c_i-p_i|)/2 = 18,304 labels must change, because a single transfer removes one unit of surplus and supplies one of deficit. This lower bound is attainable without municipality-level constraints: transfer 8,025 from green, 10,278 from blue and one from rural, all to yellow. It is not an estimate of physical migrations, historical misenumeration, or the number of individuals actually classified wrongly. If maintaining whole municipalities, the hybrid witness instead moves Columbus (8,025) and the five middle towns (18,303), leaving the one-person discrepancy. That witness is not claimed optimal.

## Reproduction / limits / next step

Run node research/rec029b_dubois_urban.js. All arithmetic was independently calculated in a JavaScript runtime and the primary bin sums and 4,000 threshold checked using local Python; standalone execution of the committed JS file was not performed. Single-reviewer transcription, original-resolution artwork not accessed, underlying worksheets unknown, and other possible city boundary conventions not exhausted. No claim of scholarly priority. Do not silently repair the one-person residual. Next: seek the full 1890 census population report (as distinct from the compendium), contemporaneous source tables used by Atlanta University, and independent review of the four inscriptions; pause attribution until a source explains the grouping. The National Archives notes most 1890 individual schedules were destroyed, but Columbus is among the surviving fragments: https://www.archives.gov/research/census/1890 . No personal identities recovered. No artwork copied into repository.
