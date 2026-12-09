# REC-045 — Maria Mitchell's comet: recovering coordinate provenance

Date: 2026-12-09. Status: bounded pilot, source discrepancies provisional.

## Question and scope

After the household series REC-044–044C, this pilot returns to historical astronomy. The current repository directory and README were inspected; no earlier Mitchell investigation or open issue/PR was present. Can a modern historical compilation be reconciled with its nineteenth-century observational record, and what does coordinate geometry tell us about the early apparent motion? This is not a fresh orbital solution or a claim of newly discovered observations.

## Provenance

- *Monthly Notices of the Royal Astronomical Society*, vol. 8, pp. 9–11 (1847), “Miss Mitchell's Comet,” especially p. 10, Cranbrook, Vienna and Cambridge U.S. sections. [Publisher PDF](https://academic.oup.com/mnras/article-pdf/8/1/9/3082027/mnras8-0009.pdf); [ADS identifier 1847MNRAS...8....9.](https://ui.adsabs.harvard.edu/abs/1847MNRAS...8....9./abstract). Machine-extracted table available; page-image retrieval failed from the publisher and ADS. Thus its numbers are provisional, not independently verified against the type.
- Paul A. Haley, “Maria Mitchell (1818–89): From Nantucket to Vassar,” *The Antiquarian Astronomer* 15 (June 2021), pp. 40ff., [Table 2, p. 46](https://societyforthehistoryofastronomy.com/wp-content/uploads/2023/06/AntAs-15.pdf#page=46), visually checked. The article identifies the original sources in notes 48, 57–60, 68–69. Figure 6, p. 48, also reproduces Mitchell's published orbital elements; the small print is insufficient for a confident complete transcription.
- Phebe Mitchell Kendall (ed.), *Maria Mitchell: Life, Letters, and Journals* (1896), [chapter II](https://www.gutenberg.org/cache/epub/10202/pg10202.html), reproduces William Mitchell's letter to W. C. Bond dated Oct 3, 1847, and Edward Everett's correspondence. This is a later transcription of historical letters, not inspection of manuscripts. William describes motion westward and toward the pole, and gives discovery time 22:30; Haley gives 22:50. Do not assume these are the same timed event.
- [Vassar guide to Maria Mitchell Papers](https://digitallibrary.vassar.edu/sites/default/files/2026-01/Guide%20to%20the%20Maria%20Mitchell%20Papers%2C%201843-2016%20%28bulk%201853-1889%29.pdf#page=19), Reel 2 Item 7, chronometer-related observations 1845–1850 including 1847 comet observations (finding aid only; record not retrieved).
- Next primary source: W. Mitchell, “On the Comet of 10th month, (October 1st) 1847,” *American Journal of Science and Arts*, 5 (1848), 83–85; located bibliographically through Haley note 48, not retrieved. Mitchell's own elements: 1848MNRAS...8..130M, not independently retrieved. The 2021 article already discusses her orbit calculations; no priority or novelty claim.

## Cross-publication control

Select all six complete Bond positions, all three Vienna positions, and the complete absolute Dawes row of Oct 17. This is a bounded subset chosen because the primary text gives both coordinates on one row, avoiding the separate-time RA and NPD readings earlier in Dawes's table. Match on observer/site and date, not on nearest coordinate; same-day distinct observations, corrections, or epochs are possible. RA is right ascension, in time units for Bond/Vienna, in angular degrees in the Dawes row (values exceed 24). Convert north polar distance to declination as 90 degrees minus NPD. The script retains all 10 pairs. Test nearest-minute rounding independently in RA time and declination angle (30 seconds in each respective unit). No uncertainty model beyond that test.

| Oct 1847 | Site | RA difference (time s, modern minus historical) | Declination difference (arcsec) | Spherical separation (arcmin) |
|---|---|---:|---:|---:|
| 7 | Bond | 3.80 | -18.00 | 0.442 |
| 9 | Bond | -14.40 | 9.00 | 2.043 |
| 11 | Bond | -0.20 | -7.00 | 0.123 |
| 14 | Bond | 25.30 | -17.00 | 6.238 |
| 15 | Bond | 1.00 | -13.00 | 0.331 |
| 18 | Bond | -10.10 | -11.00 | 2.464 |
| 12 | Vienna | 26.55 | 5.90 | 5.775 |
| 14 | Vienna | -11.84 | -28.10 | 2.939 |
| 16 | Vienna | 118.12 | 4.20 | 29.509 |
| 17 | Dawes | 260.76 | 132.80 | 64.606 |

Eight of ten pairs agree at the compilation's printed precision. Two candidate cross-source discrepancies merit checking: Vienna Oct 16 primary RA 16h16m1.88s vs Haley 16h18m; Dawes Oct 17 primary 243 degrees 24'48.6" = 16h13m39.24s vs Haley 16h18m, and NPD 97 degrees 56'12.8" implies declination -7 degrees 56'12.8" vs Haley -7 degrees 54'. They are incompatible with simple nearest-minute rounding of these specific primary-text readings. This does not prove errors in the 2021 publication: alternate observational sources, dates/times, reductions, or errors in extracted historical text remain possible. Do not overwrite either channel.

## Coordinate geometry pilot

Use the four Nantucket positions on Oct 1, 2, 3, 5 printed by Haley, explicitly a secondary source. For RA alpha and declination delta in radians, u=(cos(delta)cos(alpha), cos(delta)sin(alpha), sin(delta)). Great-circle separation is 2 asin(||u-v||/2); RA difference is wrapped to [-180,180) degrees. The results measure separation of endpoints, not length along the actual path, and do not require assumed observation intervals.

| Endpoints | Absolute wrapped RA change (degrees) | Spherical separation (degrees) |
|---|---:|---:|
| Oct 1–2 | 36 | 5.413202 |
| Oct 2–3 | 30 | 2.824409 |
| Oct 3–5 | 60 | 8.678268 |
| Oct 1–3 | 66 | 8.218425 |

The first three dates move toward the north celestial pole (declination +81°09', +84°22', +84°52'), corroborating the directional description in William's Oct 3 letter, though not its claim of priority or its exact clock time. Oct 2–3's RA-coordinate change is 10.62 times its actual spherical endpoint separation. This is standard spherical geometry near a coordinate singularity, not a new mathematical theorem. The data do not recover true space velocity, orbital elements, acceleration, or actual swept distance. The source gives some positions only to integer minutes of time and angle; the displayed decimals are computational precision rather than measurement accuracy.

## Reproduction and next steps

Run `python3 research/rec045_mitchell.py` (Python >=3.8; no dependencies). Equivalent local script ran successfully, including the discrepancy and endpoint assertions. Retain both source channels. Next: retrieve p. 10 facsimile and William's 1848 paper; check alternative Dawes/Vienna publications or compare source epochs; investigate original Vassar Reel 2 Item 7 and Mitchell's own orbit calculation only after securing the primary observations. No new comet or orbital solution claimed. The pilot is complete; archival verification is open.
