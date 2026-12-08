# REC-031 — Hollerith's age-code redesign: a conditional recovery and fault audit

Date: 2026-12-08. Status: completed bounded pilot; not a claim of new historical discovery.

## Question and provenance

Does the age encoding described by Hollerith before the 1890 census coincide with the deployed layout? What are the consequences for recovering damaged individual records or interpreting age-group summaries?

* H. Hollerith, “An Electric Tabulating System,” School of Mines Quarterly 10 (April 1889), pp. 238–255, especially pp. 245–246 (age example and district checking), 253–255 (relays and accuracy claims). Primary text via Columbia University Computing History Project's 2004 HTML transcription: https://www.columbia.edu/cu/computinghistory/hh/ . The age example gives separate decimal tens and units fields, each with ten positions. It is a proposed example, not proof of what was deployed.
* Leon E. Truesdell, The Development of Punch Card Tabulation in the Bureau of the Census, 1890–1940 (US Census Bureau, 1965), pp. 47 (fig. 16), 54–55 and 67–68. https://ed-thelen.org/comp-hist/The_development_of_punch_card_tabulation-i.pdf . Visually inspected printed pp. 47 and 55 (zero-based scan indices 65 and 73). The reading-board diagram and text confirm a different age code: one five-year group position and one offset position. The stated reason was to simplify common five-year tabulations and reduce single-year relay requirements from ten to five. The digitized text on p. 67 describes age 22 as group 20, offset 2, and special infant codes; page image at index 85 was blocked. This is a retrospective official history, not a contemporary operating log; the foreword acknowledges gaps in early records.
* Columbia's historical equipment gallery: https://www.columbia.edu/cu/computinghistory/census-tabulator.html ; reproduces the reading board. US National Archives, “First in the Path of the Firemen”: https://www.archives.gov/publications/prologue/1996/spring/1890-census ; context for missing original schedules, not evidence that punch cards survive.

The redesign and its rationale were already documented by Truesdell. Our contribution is a conditional quantitative comparison, not rediscovery of the redesign.

## Model

Restrict to ordinary integer ages 1–99, with an idealized balanced 0–99 comparison. Exclude special infant-month, unknown-age and 100-plus codes and all other card fields. The 0 slot in the balanced comparison is hypothetical, not an assertion that infant age zero was encoded this way. For group width b in {10,5}, let q=floor(a/b), r=a mod b, and encode age as one hole in each of disjoint fields of sizes 100/b and b. Code length n=100/b+b. Ages 1–99 use a subset of this product; this is the modeled ordinary-age field, not the full historical physical card.

The code has minimum Hamming distance 2. Any single bit flip is detectable by a validator that tests membership in the code, but the validator cannot uniquely repair every one-bit fault. Two bit flips change a valid code to another valid code exactly when they remove one hole and add another in the same field, preserving the other field. Distinguish bit-flip detection by the modeled validator from historical machine control: Truesdell p. 55 explicitly leaves extent of 1890 consistency checking uncertain. His district checks do not imply full age-code checking. No historical failure frequencies are assumed.

Balanced case: each age has (100/b-1)+(b-1) valid alternative codewords at distance 2. Each 5-year group is a single main-field hole under b=5, versus a decimal tens condition AND a five-offset condition under b=10; conversely a decade is a single hole under b=10 and combines two main-field holes under b=5. These are logical comparisons, not detailed relay or labor costs. For the full age range, losing the main hole leaves 100/b candidate ages; losing offset leaves b. Exact formulas for the restricted case use membership enumeration.

## Results

Uniformly enumerate all unordered two-bit position pairs independently for every valid input age. Also independently count ordered pairs of ages whose codes agree in exactly one field. Both methods match. The repository JS script contains deterministic bit enumeration; an independent Python enumeration of ordered age pairs was executed.

| Ordinary ages 1–99 | Decimal proposal | Five-year deployment model |
|---|---:|---:|
| Modeled hole positions | 20 | 25 |
| Single flips (all rejected) | 1980 | 2475 |
| Two-flip cases | 18810 | 29700 |
| Valid wrong-age cases | 1764 | 2254 |
| Valid wrong-age cases preserving five-year group | 392 | 392 |
| Valid wrong-age cases changing five-year group | 1372 | 1862 |
| Valid wrong-age cases preserving decade | 882 | 490 |
| Sum absolute errors among valid wrong-age cases | 35310 | 65380 |
| Maximum valid two-flip age error (years) | 90 | 95 |
| Candidates after main hole deletion | 9–10 | 19–20 |
| Candidates after offset hole deletion | 9–10 | 4–5 |

Balanced 0–99 control: 1800/19000 and 2300/30000 valid wrong-age cases, respectively; 400 preserve five-year group in either model. Single flips rejected: 2000 and 2500. Main/offset deletion candidates 10/10 and 20/5. Proof: with one surviving field coordinate, all compatible values of the other are candidates.

For ages 1–99, the number of valid wrong alternatives is larger in the five-year model, but the fraction among uniformly selected pairs of bit positions is smaller (2254/29700 versus 1764/18810) because there are more modeled positions. Conditional on valid wrong age, average displacement rises from 35310/1764 to 65380/2254 years. Neither denominator defines a historical probability of clerical error. A wrong but valid pair of punches is invisible to membership testing and can shift a person across age groups without changing the total count.

## Interpretation and next step

Encoding was optimized for historical query workloads, not solely compactness or recovery after damage. The choice of grouping coordinate changes both ease of tabulation and information retained under loss of one coordinate. This is particularly relevant to the preceding Du Bois census investigations but establishes no connection to their observed discrepancies. No original cards or individual ages were recovered; the pilot reconstructs a documented coding mechanism and quantifies a hypothetical damage model. Do not infer actual error rates, deliberate suppression, or historical age heaping from these calculations. No exhaustive literature search on coding-theoretic analysis of this system was performed; novelty unestablished.

Next: inspect contemporary punch instructions and surviving card specimens, especially the exceptional infant and elder codes, before attempting a complete decoder. Truesdell's 1900 verification-run discussion is an independent candidate for a later check. No need to extend the abstract two-field model until those materials are located.
