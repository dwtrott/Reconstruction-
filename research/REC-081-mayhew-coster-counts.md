# REC-081 — Mayhew's London street-seller counts: source variants and coverage

Date: 2026-12-11. Status: textual pilot, exact conditional arithmetic; facsimile pending.

## Motivation and scope
Mayhew's investigation of street trading records people frequently absent or differently classified in official records. This pilot concerns the count estimators, not a recovered census. The repository index through REC-080 was reviewed before selection; no open issues or PRs were returned. The historical work contains stereotypes and normative judgments about the poor and minority groups; these are not adopted here. The unit of count varies (market attendance, stall, worker, family member). Never equate these without explicit assumptions.

## Provenance
- Henry Mayhew, *London Labour and the London Poor*, vol. I, Griffin, Bohn & Co., 1861, pp. 4–6, 97 (section “Of the Number of Street Stalls”). University of North Carolina copy HV4088 .L8 M5 v.1, IA identifier londonlabourlond01mayh. [Scan via Wikimedia](https://commons.wikimedia.org/wiki/File:London_labour_and_the_London_poor;_a_cyclop%C3%A6dia_of_the_condition_and_earnings_of_those_that_will_work,_those_that_cannot_work,_and_those_that_will_not_work_(IA_londonlabourlond01mayh).pdf); [archive item](https://archive.org/details/londonlabourlond01mayh). PDF extracted text inspected; screenshot requests failed. The numerical readings are provisional, not image-verified.
- [Tufts 1861 copy, chapter c4s1](https://dl.tufts.edu/teiviewer/parent/73666f96f/chapter/c4s1), pp. 4–6, handle 10427/53837. The five table rows and 8,850 subtotal are visible in web extraction; many inline numbers in prose are missing from extraction. No inference from blank inline elements.
- [Project Gutenberg 55998, pp. 5–6, 97](https://www.gutenberg.org/cache/epub/55998/pg55998-images.html): digital edition's front matter lists the 1851 first edition, 1861–62 enlarged edition, 1865 impression; specific physical witness for the numerical variants not established here.
- [Victorian London transcription](https://www.victorianlondon.org/publications/mayhew1-1.htm), first count section, agrees with UNC PDF extracted text on the three divergent numeric/summary fields; precise underlying copy and dependence unknown.
- [Vol. II, introductory discussion](https://www.gutenberg.org/files/60440/old/60440-h/60440-h.htm): explicit 12,000 men, 6,000 women, 12,000 children supports household expansion 2.5 in a separate passage.
- [London Museum overview](https://www.londonmuseum.org.uk/collections/london-stories/henry-mayhew-brings-victorian-london-life/) still uses Mayhew's 30,000 estimate as an estimate, not independent validation.
- [Royal Collection 1851 copy RCIN 1008741](https://www.rct.uk/collection/1008741/london-labour-and-the-london-poor-volume-1): first-edition comparison lead, not inspected internally. Search for the exact variant numbers and methodology located the above channels but no specific prior reconciliation; this is not an exhaustive literature review or novelty claim.

## 1. Source variants
The five market entries (Billingsgate, Covent Garden, Spitalfields, Borough, Leadenhall) are 3500, 4000, 1000, 250, 100 in all accessible channels. Their sum is 8850. Additions in the prose: 1000, 1000, 2000. Conditional arithmetic gives 12850, not 13350.

| Field | UNC PDF text / Victorian London | Gutenberg | Tufts |
|---|---:|---:|---:|
| Market subtotal | 9350 | 8850 | 8850 |
| Third method worker estimate | 11403 | 11403 | unavailable in extraction |
| Third method family-inclusive estimate | 34209 | 28506 | unavailable |
| Concluding range | 30000–40000 | 25000–30000 | unavailable |

The 500 discrepancy is arithmetically established for the extracted text. Attribution to an edition, typesetter, transcription or author remains open. The 9350 branch plus the stated additions yields 13350 and accords with the prose's >13000; the 8850 branch yields 12850 and does not. The common deliberately reduced baseline 12000 yields 30000 at factor 2.5. These are not observed counts. The differing textual branches are not necessarily independent witnesses.

## 2. Third estimator closure
The prose gives 3801 stationary street sellers, two-thirds eligible by trade, and two itinerants per eligible stationary seller. Thus 2534 eligible stationary, 7602 workers, 19005 family-inclusive at factor 2.5. The published 11403 is exactly 3801*3, consistent with omission of the eligibility factor. The 34209 branch is exactly 11403*3, inconsistent with factor 2.5 used in the preceding two methods. The Gutenberg 28506 is 1.5 below 11403*2.5=28507.5 (not a normal nearest-integer rounding); retain this residual rather than silently fix it. The 34209 branch is 80% above the literal conditional calculation 19005. This is not a corrected population estimate: the counts may use differing frames and rounded proportions, and itinerants, partners and children may overlap. Holding stationary eligibility and family expansion fixed, 30000 and 40000 would require approximately 3.736 and 5.314 mobile workers per stationary worker, not two.

## 3. Four-route survey control
Page 97 reports four routes, 46 miles, 632 stalls, and explicitly excludes certain street markets. Counts [fish, fruit, vegetables, miscellaneous]:
```
Vauxhall–Hatton Garden: 9 28 5 7
Baker Street–Bermondsey: 37 50 4 14
Blackwall–Brompton: 90 153 30 40
Hackney Road–Edgware Road: 75 52 23 15
```
The 16 cells agree between Gutenberg and the UNC PDF extraction. Row totals 49,105,313,165 and column totals 211,283,62,76 all reconcile. Density 13.739/mile supports p97's approximate fourteen but not a strict >14 in the p6 synopsis. Literal fish+fruit share is 494/632=78.16%, not 5/6; inclusion of vegetables gives 556/632=87.97%. This category distinction matters. The synopsis extrapolates 2000 miles *4 stalls/mile =8000, at least 6000 eligible, 18000 workers and 45000 family-inclusive. The assumed city-wide density is not measured by the four routes; the route selection and time/weather are explicitly nonuniform.

## 4. Sharp relaxed coverage bounds
Under a hypothetical common simultaneous frame, the five market-attendance sets with those given sizes have union size between 4000 (all nested) and 8850 (disjoint); both explicit witnesses are in code. If the 4000 additional persons are mutually disjoint and distinct from all market attendees, conditional workers range 8000–12850, and at a fixed 2.5 household multiplier the arithmetic equivalents are 20000–32125. For at least 12000 workers, excess market incidences over distinct attendees must be at most 850. Seasonal variation in the original prose means this is a sensitivity model, not a legitimate historical capture–recapture estimate. Even these bounds need not hold if the common-frame and additional-person assumptions fail.

Separately assume the 632 surveyed stalls are distinct members of an exact city total of 8000 stalls, 556 eligible. No constraints on the other 7368 stalls' eligibility are supplied by the survey alone. Sharp relaxed city eligible count bounds are [556,7924], reached by assigning all remaining stalls ineligible or eligible respectively. Under an additional assumption of one worker per stall, two mobile workers per stationary and 2.5 persons per worker, family-inclusive arithmetic equivalents are [4170,59430]. This intentionally wide interval demonstrates nonidentification, not a confidence interval or plausible demographic range. A representative design or externally justified composition constraint is required for a tighter estimate. The third estimator, route sample and wholesale counts need not share frames.

## 5. Reproducibility and next steps
Run `node research/rec081_mayhew.js`. Exact integer assertions cover row/column arithmetic, branch residuals, literal reconstruction, and explicit overlap witnesses. The function was run in a JavaScript runtime before upload, not separately in Node. Source readings are manually encoded, not automatically extracted. Next: compare p5–6 in physical 1851, 1861 and 1865 witnesses; locate street-market tally behind 3801 and check observation window and population definitions. Pause new modeling until those source issues are resolved. No new population count, original manuscript, or scholarly priority is claimed.
