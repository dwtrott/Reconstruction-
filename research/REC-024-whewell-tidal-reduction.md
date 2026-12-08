# REC-024 — Whewell's 1835 tide survey: time reduction and redundant arithmetic

Date: 2026-12-08. Status: bounded pilot, dual digital transcription; page-image verification pending.

## Sources and selection

William Whewell, "Researches on the Tides.—Sixth Series. On the Results of an Extensive System of Tide Observations Made on the Coasts of Europe and America in June 1835," Philosophical Transactions of the Royal Society of London 126 (1836), 289–341, [JSTOR 108036](https://www.jstor.org/stable/108036). Sections 7–9, pp. 292–293, specify the reductions. [Digitized journal](https://upload.wikimedia.org/wikipedia/commons/6/6b/Researches_on_the_Tides._Sixth_Series._On_the_Results_of_an_Extensive_System_of_Tide_Observations_Made_on_the_Coasts_of_Europe_and_America_in_June_1835_%28IA_jstor-108036%29.pdf#page=23). Cross-check [e-rara Table V, printed p. 311](https://www.e-rara.ch/download/pdf/29050449.pdf#page=24) and [Table III, printed p. 310](https://www.e-rara.ch/download/pdf/29050449.pdf#page=23). Both extracted tables agree on the numeric entries used below. These are two digital presentations of the historical publication, not independent observations; extraction can share systematic mistakes. Screenshot request for the journal scan failed and the e-rara direct PDF open failed. No claim of visual verification.

The 2019 review [The Tides They Are A-Changin'](https://doi.org/10.1029/2018RG000636), §2.7, already identifies this survey as a promising target for data archaeology. This investigation does not establish priority or recover new raw observations. The repository index had no tidal survey investigation and searches returned no open issues or PRs. Select Table V as discovery set and Table III as a subsequent geographic comparison. Include all complete rows (8 and 20); omit Barnstaple from V and Mishen, Elly Beg, Port Balinkae, and Larne from III because some numeric columns are absent. The excluded rows are not zeroes. Station names are shortened labels, and some are groups, not individual stations.

## Reconstruction

The eight numeric fields in each row are L (least lunitidal interval), U (greatest), D (difference), R (reduction), C (corrected local establishment), W (west longitude expressed in minutes of time), H (Greenwich establishment), and P (cotidal hour), all converted to integer minutes. Data and executable assertions are in [rec024_whewell.js](rec024_whewell.js).

For these two tables the candidate arithmetic is D=U-L; R=floor(D/2)-7; C=L+R; H=C+W. Flooring half-minute reductions is an empirical convention, not specified in the prose. Section 9 gives an approximate lunar-time phase correction of one minute per half hour. Compare four discrete conventions P=H-round(X/d), X=C or H, d=30 or 31 (the latter is the exact decrement from 12h24m to 12h). Use round-to-nearest with ties up. The ordering is an inference from the printed cells, not a claim of a recovered manuscript algorithm.

| Candidate | Table V exact matches / 8 | Table III exact matches / 20 | Total absolute error (minutes) |
|---|---:|---:|---:|
| local / 30 | 8 | 20 | 0 |
| local / 31 | 6 | 16 | 6 |
| Greenwich / 30 | 2 | 1 | 29 |
| Greenwich / 31 | 7 | 3 | 18 |

The local/30 convention reproduces every published cotidal output, conditional on the intermediate values. The Ireland comparison was made after seeing the England table; this is not preregistered validation. Some upstream cells are inconsistent, so the result does not validate the entire pipeline.

## Exact scale-identification test

Let m=H-P. For a positive denominator d and positive X, round(X/d)=m iff 2X/(2m+1) < d <= 2X/(2m-1), for m>=1. Intersect all 28 intervals using cross-multiplied integer comparisons. For local C the sharp feasible interval is (628/21,1180/39], or approximately (29.90476,30.25641]. Teelin Head and Torr Head attain the endpoints. Thus 30 is the sole integer denominator. For Greenwich H the strongest lower bound is 582/17 (34.23529, Shannon Mouth), greater than the upper bound 1228/39 (31.48718, Torr Head). No positive real denominator satisfies the tested rounded Greenwich-based model, even with the scale freely fitted. This is an exact finite-data conclusion under the declared rounding convention, not proof of the historical intent or of physical accuracy.

## Arithmetic anomalies (retain source readings)

Four complete rows contain upstream residuals:
- Clovelly: C-(L+R)=-1 minute, consistent in size with a rounding or intermediate-value difference.
- Tenby: C-(L+R)=-60 minutes. Recorded L=6h40, U=8h25, D=105m, R=45m, C=6h25, W=19m, H=6h44, P=6h31. Holding downstream cells fixed, L=C-R=5h40 and U=L+D=7h25 restore all five equations. The alternative of retaining the upstream values and recomputing downstream C,H,P yields C=445 (7h25), H=464 (7h44), P=449 (7h29). These are counterfactual reconstructions, not historical corrections.
- Clare Coast: printed extrema 3h48 and 5h27 differ by 99, not 89 minutes. Holding other cells fixed, U=5h17 restores all equations.
- Galway Coast: R=47 rather than 44 and H=5h00 rather than C+W=5h04. No correction adopted.

For Tenby the one-hour discrepancy is far larger than the one-minute Clovelly discrepancy. Neither two-digit transcription agreement nor arithmetic suffices to establish where an error entered. Candidate corrections are conditional on retaining other columns and assuming the declared arithmetic. The raw observations may differ, and not all historical rows need have been processed identically.

## Reproduction and next steps

Run `node research/rec024_whewell.js`. The exact audit function was executed before commit and its source was read back byte-for-byte; the standalone Node wrapper was not separately run. Checks cover 28 rows, five equations per row, four phase conventions and rational endpoint certificates. The source data are included with provenance, not silently repaired.

Archive leads: [Royal Society MA/104/2](https://catalogues.royalsociety.org/CalmView/Record.aspx?id=MA%2F104%2F2&src=CalmView.Catalog) preserves June 1835 tidal curves for five British locations used in the 1837 follow-up; [MA/104/1](https://catalogues.royalsociety.org/CalmView/Record.aspx?id=MA%2F104%2F1&src=CalmView.Catalog) contains Irish curves; [Trinity College R./6.20/23](https://archives.trin.cam.ac.uk/index.php/tide-tables-and-notes-1) catalogues about 290 tidal papers. These catalogue entries are leads, not inspected manuscripts for the particular rows. Priority: visually inspect pp. 310–311, then look for original Tenby and Clare Coast extrema or a second contemporaneous publication, and only afterward extend to the other tables (east longitudes and phase wrap need separate treatment). Do not use these phase estimates as modern tide predictions. Scholarly novelty remains unverified.
