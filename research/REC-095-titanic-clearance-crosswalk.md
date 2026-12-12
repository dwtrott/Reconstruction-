# REC-095 — Titanic: clearance and inquiry population crosswalk
Date: 2026-12-11. Pilot; historical counts, not an authoritative roster.

## Question and provenance
Can agreement in the overall number of passengers hide incompatible classifications? Compare the April 24 Commons answer, May 28 US Senate report no. 806, July 30 British inquiry, and a National Archives clearance-certificate transcript. Checked README and open issues/PRs: no indexed Titanic investigation.

Primary witnesses (accessed 2026-12-11):
- [Hansard, 24 April 1912, Passengers Carried and Saved](https://hansard.parliament.uk/commons/1912-04-24/debates/446b07d1-f150-4412-b45b-1dde82284d73/PassengersCarriedAndSaved). Digital table, explicitly preliminary owners' returns.
- [US Senate report](https://www.senate.gov/about/resources/pdf/TitanicReport.pdf), printed pp.5–6 (PDF pages 9–10, one-based); both images checked. [HTML transcript](https://titanicinquiry.org/USInq/USReport/AmInqRep03.php).
- [British report](https://dai.mun.ca/PDFs/cns_tools/ShippingCasualtiesLossOfTheSteamshipTitanic.pdf), printed pp.22–23 and 42 (PDF pages 26–27, 46); images checked. [Crew and passengers](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepCrewpax.php), [numbers saved](https://titanicinquiry.org/BOTInq/BOTReport/botRepSaved.php). Low-resolution page 42 checked in conjunction with component arithmetic.
- [National Archives educational packet](https://cdn.nationalarchives.gov.uk/documents/education/titanic.pdf), pp.6,10 image witnesses; p.12 simplified clearance transcript. Page 10 visibly shows Southampton 427 cabin and 495 steerage, and 892 crew (73+325+494); later additions are handwritten and not fully transcribed by us. The packet identifies source 4 as MT 9/920F on p.4 but as MT 9/960f on p.12: retain both catalogue leads until independently resolved. Source 1 is BT 100/260, death register excerpt including the Allison daughter; [archive context](https://www.nationalarchives.gov.uk/education/teaching-resources/passengers-on-the-titanic/). No image redistribution.
- [Dawson 1995, with 1998 addendum](https://jse.amstat.org/v3n3/datasets.dawson.html) documents earlier dataset discrepancies, classification difficulties and the known first-class juvenile fatality. [Friendly et al., 2019, Visualising the Titanic Disaster](https://academic.oup.com/jrssig/article/16/1/14/7038927) describes source history. No novelty claim.

## Recovered data
Rows are first, second, third class and crew. Each pair is number aboard/saved. UK men are adult males; other column combines adult females and children. US wording is men and women/children; treating these as harmonized is a conditional comparison, not a finding about actual definitions.

| Source | Group | Men aboard/saved | Women and children aboard/saved |
|---|---|---:|---:|
| April | first | 173/58 | 149/144 |
| April | second | 160/13 | 117/102 |
| April | third | 454/55 | 255/121 |
| April | crew | 875/189 | 23/21 |
| May | first | 173/54 | 156/145 |
| May | second | 157/15 | 128/104 |
| May | third | 486/69 | 224/105 |
| May | crew | 876/194 | 23/20 |
| July | first | 175/57 | 150/146 |
| July | second | 168/14 | 117/104 |
| July | third | 462/75 | 244/103 |
| July | crew | 862/192 | 23/20 |

Totals April 2206/703, May 2223/706, July 2201/711. Two digital defects: US HTML summary gives 476 third-class men, but its prose and both printed pages give 486, consistent with 710-224, 69+417 and 816-173-157. British HTML aggregate denominator 1167 should read 1667, consistent with the printed page and 2201-425-109 as well as 175+168+462+862. Do not alter the historical claim that all six first-class children survived: it is a known inaccurate claim (Dawson addendum; BT 100/260 corroborates death of Allison daughter). A total can be internally coherent and still factually incorrect. Eight bandsmen were explicitly listed with second-class passengers rather than crew in July.

## Clearance vs final inquiry: a sharp conditional bound
The p.12 simplified clearance transcript lists 606 cabin passengers (31 children), 710 steerage (78 children), 885 crew after seven desertions. July lists 610 cabin (325+285, with 6+24 children), 706 steerage (79 children), 885 crew. Both report 1316 passengers and 109 children. Order cells cabin adults, cabin children, steerage adults, steerage children. Vectors (575,31,632,78) and (580,30,627,79) differ by (+5,-1,-5,+1). Under the common-roster, equivalent-age-definition assumption, a relabel can reduce the L1 discrepancy by at most 2. Thus at least 6 record relabelings are necessary, and exactly 6 suffice (five adults steerage to cabin, one child cabin to steerage). This is a constructive marginal witness, not a claim that six identified people changed tickets. The same totals alone hide even the direction of changes. Age boundaries, substitutions, handwritten amendments and transcript accuracy could break the assumptions. No full clearance image crosswalk claimed.

## Outcome-sensitive differences
For each of eight class/category groups split records into saved and not saved. For old/new vectors let P=sum positive differences and N=sum negative magnitudes. With unit cost for inserting, deleting, or relabeling one record (unrestricted labels), minimum cost=max(P,N): pair deficits with surpluses then insert/delete remaining. This is sharp over abstract multisets, not a person matching result. April->July P=46, N=51, minimum 51; July->May (direction comparison only, not chronology) P=66, N=44, minimum 66. If outcome is held fixed, or specific identities constrained, these lower bounds may increase. The third-class saved total changes only +2 April->July while men's count increases 20 and the combined women/children count decreases 18. No individual transitions inferred. All three sets preserve first > second > third class aggregate survival and higher reported survival in the combined women/children group than men in each class and crew. These are descriptive historical report comparisons, not causal estimates.

## Reproducibility and next steps
Run node research/rec095_titanic.js. Full embedded JS function executed before upload; no external dependencies. Exact integer comparisons for all ordering assertions. Reported rate outputs are floating point display only. Historical data not corrected to modern consensus. Next: resolve clearance catalogue reference and handwritten additions; use [NARA T715 roll 1883, INS volume 4183](https://www.archives.gov/press/press-releases/1998/nr98-94) (partial Carpathia survivor list) and [Southampton crew compilation](https://plimsoll.southampton.gov.uk/SOTON_DOCUMENTS/titanic/TITANIC_CREW_LIST_2020.pdf) with explicit identity-linkage confidence and aliases. Do not assume that the Carpathia list covers all survivors. Congressional Record exhibit retrieval failed; the US third-class embarkation table therefore remains an unverified lead for age/sex labeling. No standalone Node run or exhaustive literature review; no person-level roster comparison. 
