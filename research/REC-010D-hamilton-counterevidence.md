# REC-010D — Hamilton's repeated voyages and the limits of thermal navigation

Date: 2026-12-06. Status: source attribution resolved; provisional aggregate audit and completed descriptive reanalysis of existing paired data. Not a navigation recommendation.

## Independent historical counterevidence

The unattributed source lead in REC-010C is John Hamilton, *Tables of Observations on the Winds, the Currents, the Gulph Stream, the Comparative Temperature of the Air and Water, &c.*, Transactions of the American Philosophical Society, new series 2 (1825), pp. 140–155, [DOI 10.2307/1005055](https://doi.org/10.2307/1005055). The title identifies 26 passages during 1799–1817, principally Philadelphia–Liverpool. Attribution checked against [JSTOR issue contents](https://www.jstor.org/stable/i241960), [BHL volume catalog](https://www.biodiversitylibrary.org/itemdetails/26092), and [volume contents, PDF page 20](https://upload.wikimedia.org/wikipedia/commons/4/4e/Transactions_of_the_American_Philosophical_Society_.._%28IA_transactionsofam02amer%29.pdf#page=20).

On printed p.154 ([volume scan, PDF page 176](https://upload.wikimedia.org/wikipedia/commons/4/4e/Transactions_of_the_American_Philosophical_Society_.._%28IA_transactionsofam02amer%29.pdf#page=176)), Hamilton argues that temperature generally decreases northward and with seasonal cooling but exceptions prevent an accurate universal table. He explicitly rejects the prospect of determining a ship's location from thermometry, citing more than a decade of repeated travel along the same track; nevertheless, he retains the thermometer as an auxiliary warning instrument. This is historical testimony about the limits of the method, not a modern validation dataset or a proof that no multivariate geolocation method works. It distinguishes a potentially useful indicator from a uniquely invertible measurement. BHL associates the article with a later entomologist born in 1827, chronologically impossible; we use only the printed author name, without identifying the person further.

## Aggregate arithmetic and a provisional internal discrepancy

Hamilton's prose on p.141, recovered in JSTOR extracted text, reports 1,101 westerly days out of 2,029 recorded days, or 54.2632%. A nineteenth-century secondary source, *Elements of Meteorology* (1855), section 101, [digitized page](https://www.survivorlibrary.com/library/elements_of_meteorology_with_questions_for_examination_1855.pdf#page=46), reproduces both totals, although it gives 1798 rather than the article title's 1799 as the beginning year. This is corroboration of the transmission of the published figures, not independent wind observations.

On p.142 Hamilton also says the monthly fraction was never below half. The p.140 January subtotal in JSTOR extracted text appears to read 98 total days, with counts 20 N, 45 W, 15 E, 8 S, 10 variable. These sum to 98, but imply 45.9184% westerly, 4.0816 percentage points below half. The aggregate can coexist with this candidate monthly exception: removing January leaves 1,056/1,931 = 54.6867%. Aggregate agreement cannot validate the stronger month-by-month claim. This is a candidate discrepancy ONLY. OCR is visibly corrupted elsewhere (e.g., February subtotal and unclear numerals), and column order must be verified visually. No monthly table reconstruction is claimed. The January candidate is retained explicitly as OCR, not substituted into an established dataset. The sample represents recorded travel days, not independent random samples of North Atlantic climate.

Six screenshot attempts for the article (zero-based pages 1, 2, 11–14) returned the JSTOR HTML metadata page rather than facsimile images. Direct PDF/Internet Archive attempts and BHL item access also failed. No claim of visual inspection. Primary prose p.154 is machine-extracted but supported by the clearly identified volume contents. The precise identity of Hamilton and full temperature tables remain open.

## Relative changes rather than absolute temperature

To test the narrower interpretation of Williams's hypothesis, reuse the existing 26 paired observations in REC-010B (facsimile provenance there). For successive *retained paired observations* within each journal, calculate delta T and delta depth and classify the sign of their product. Do not join the two voyages or assume these are consecutive raw measurements or uniformly spaced time points. Zero products are ties.

| Journal | Retained transitions | Same direction | Opposite direction | Tied | Same direction among non-ties |
| --- | ---: | ---: | ---: | ---: | ---: |
| C | 9 | 8 | 1 | 0 | 88.89% |
| D | 15 | 10 | 2 | 3 | 83.33% |
| Pooled within journals | 24 | 18 | 3 | 3 | 85.71% |

Prior within-journal all-pair analysis yielded 115 concordant and 34 discordant (77.18% among non-ties). The adjacent retained-pair analysis is different and not independent: neighboring differences share observations, sounding selection may be outcome-dependent, and the observed changes may span unrecorded reversals. No significance test, warning lead time, or generalizable prediction accuracy is inferred. Same-direction changes are contemporaneous comparisons, not prospective predictions.

Three opposite-direction transitions: C July 13 08–20 (+1 F, -2 fathoms); D July 25 18–midnight (+7 F, -10 fathoms); D July 29 04–22 (+1 F, -12 fathoms). D July 25 midnight–July 26 03 (-7 F, unchanged depth) is tied. These provide concrete limitations even for the relative-change interpretation. They do not establish whether currents, sampling, or bathymetry caused the discrepancies.

## Assessment and next steps

The independently chosen objective was to resolve attribution of the negative evidence and test a relative, not absolute, formulation of Williams's claim on existing data. Hamilton's criticism is not a novel discovery; the contribution is a linked primary-source counterpoint and reproducible reanalysis. Modern scholarship already describes historical thermometric navigation and its limitations: [Navigating a Hostile Medium, Itinerario](https://www.cambridge.org/core/journals/itinerario/article/navigating-a-hostile-medium-observations-of-the-environment-as-an-aid-to-oceanic-voyaging-in-the-age-of-sail/3A9B0C906F4E18DB298987802D0072B6). Exact numerical novelty is not established. No purchases. Reproduce with `node research/rec010d_hamilton.js`; audit function was executed against fetched data with a JS assertion shim, not standalone Node. Independent transcription and modern physical comparisons remain outstanding. Pause Hamilton table reconstruction until readable page images are available; next investigation should diversify into a new source family rather than repeat these calculations.
