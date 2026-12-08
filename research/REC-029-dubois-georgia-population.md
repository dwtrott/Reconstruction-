# REC-029 — Du Bois's Georgia population chart and a displaced county

Date: 2026-12-08. Status: completed bounded pilot; no claim of scholarly priority.

## Question and provenance

Can differences between a historic statistical artwork and a later statistical publication be separated into transcription differences and changes in geographic definition? Selected after reading main README and checking open issues/PRs (both empty). This is distinct from REC-007 Vermont census and REC-014 Eaton's Philadelphia domestic service.

Sources (accessed 2026-12-08):
1. W.E.B. Du Bois / Atlanta University, *The Georgia Negro*, Paris Exposition (1900), plate 4, Library of Congress LOT 11931 no. 4, LC-DIG-ppmsca-33866, https://www.loc.gov/item/2013650423/. Numeric labels visually read from the reproduction in Whitney Battle-Baptiste and Britt Rusert (eds.), *W.E.B. Du Bois's Data Portraits* (2018), plate 4, PDF p.6 (1-based): https://static1.squarespace.com/static/50e9a291e4b07e1ff3689b4a/t/632c654c8040f50374db0306/1663853904619/Battle-Baptiste%2Band%2BRusert_Visualizing%2BBlack%2BAmerica_2018_Plates.pdf . Not a measurement of bar lengths.
2. Du Bois, *The Negro Landholder of Georgia*, Bulletin of the Department of Labor no.35 (July 1901), pp.647–777, specifically p.650 table of Georgia population 1790–1890. Facsimile p.7 (1-based) at https://kybtn.mgcafe.uky.edu/sites/kybtn.ca.uky.edu/files/Du%20Bois%20Negro%20Landowner%20in%20Geogia.pdf ; separate FRASER text https://fraser.stlouisfed.org/title/bulletin-united-states-bureau-labor-3943/july-1901-477591/fulltext .
3. Campbell Gibson and Kay Jung, Census Bureau Working Paper 56 (2002), table 25, visually checked: https://www2.census.gov/library/working-papers/2002/demo/pop-twps0056/table25.pdf . Table A-24, printed p.118 / PDF p.128, both original and adjusted 1810 counts and footnote 4 visually checked: https://www.govinfo.gov/content/pkg/GOVPUB-C3-PURL-LPS33172/pdf/GOVPUB-C3-PURL-LPS33172.pdf#page=128 .
4. NARA, https://www.archives.gov/research/census/1810 , documents absence of Georgia federal population schedules; Georgia Archives https://georgiaarchives.org/research/census_records/ corroborates loss and points to substitute tax sources. This is a limit on person-level reconstruction.
5. Existing visual reconstruction work: https://github.com/ajstarks/dubois-data-portraits/blob/master/challenge/README.md ; 2018 volume and MoMA discussion https://www.moma.org/magazine/articles/1465 contextualize the artwork. No exhaustive priority search. Census geographic adjustment is explicitly established in source 3, not a new discovery.

## Data: three source channels

| Year | 1900 chart | 1901 table | 2002 table |
|---|---:|---:|---:|
|1790|29662|29662|29662|
|1800|60423|60425|60425|
|1810|107019|107019|106957|
|1820|151417|151419|151419|
|1830|220017|220017|220017|
|1840|283697|283697|283697|
|1850|384618|384613|384613|
|1860|465698|465698|465698|
|1870|545142|545142|545142|
|1880|725133|725133|725133|
|1890|858815|858815|858815|

Chart reading is single-reviewer. In particular the machine-generated extraction of the 2018 PDF suggested 725333 for 1880; visual reading is 725133, corroborated by both tables. No claim of an error in the printed artwork at this site. The 1850 final digit is read as 8 in the reproduction; confirm against original-resolution LOC image independently. The chart differs from the 1901 table by -2, -2, +5 at 1800, 1820, 1850 respectively; these are candidate source/inscription discrepancies, not proven author errors. All ten 1901 decadal growth rates agree with the 1901 totals rounded to 0.01 percentage point; this supports internal consistency rather than independent truth.

## A documented geographic change, not a typo

The 1810 difference of 62 Black residents is explained by old Walton County: Census A-24 moves 1,026 people enumerated in Georgia into North Carolina, where the county was geographically located. Original Georgia minus adjusted Georgia equals adjusted North Carolina minus original North Carolina in all five categories:
total 1026; white 964; Black 62; free Black 2; enslaved Black 60.
The vector satisfies total = white + Black and Black = free + enslaved. This recovers the aggregate legal-status composition from two publication conventions; the two sets of figures are not independent enumerations and the names of those 62 people are not recovered. Neither historical category nor coverage is invariant across two centuries. In particular the early census was not an inclusive enumeration of all inhabitants.

## Robustness of the chart's numerical story

Take all distinct recorded alternatives at each decade, independently, purely as a finite sensitivity envelope. Four dates have two choices, hence 16 candidate vectors. Define growth g(a,b)=100*(b-a)/a. Exact Fraction enumeration verifies monotonic population counts in every vector, largest decadal percentage increase in 1790–1800, smallest in 1860–1870. This is a statement about recorded endpoints, not a causal inference about births, deaths, migration or coercion. The two growth intervals affected by the 1810 adjustment alone move by -0.102607 percentage points (1800–1810) and +0.082017 pp (1810–1820) with other entries held fixed to the 1901 table. Over all 16 vectors the respective sharp finite envelopes are [77.007861,77.116330]% and [41.486091,41.569977]%.

Reproduce: python research/rec029_dubois.py (standard library only). Executed local Python successfully, including exact integer identities and all 16 source-choice vectors. The bounds cover only the observed alternatives, not uncertainty in underlying enumeration. No fabricated household records, no images copied into repository.

## Next step / stop condition

Compare the 1890 urban/rural plate (LOC https://www.loc.gov/item/2013650430/) with the 1901 p. town table, retaining different population thresholds and city definitions. For 1810, stop before claiming individual recovery unless original substitute evidence becomes accessible. Original-resolution plate and independent transcription remain outstanding. Two other historical census PDF screenshot requests failed; the central three-way comparison uses successful facsimile checks above. The specific source discrepancies have not been independently peer reviewed.
