# REC-010 — Franklin's Atlantic temperature logs and inconsistent coordinates

Date: 2026-12-06. Status: bounded pilot, edition-level comparison verified; original disputed page pending.

## Selection and provenance

After REC-009C the index shows the Ebbinghaus line paused. This pilot moves to historical oceanography, exploiting numerical and geographic redundancy in a different type of record. Benjamin Franklin, *A Letter ... Containing Sundry Maritime Observations*, Transactions of the American Philosophical Society 2 (1786), 294–329, DOI [10.2307/1005200](https://doi.org/10.2307/1005200), describes the Gulf Stream and publishes sea temperatures from multiple crossings. Nantucket captain Timothy Folger and whalers supplied important prior knowledge; this is not a claim that Franklin discovered the current.

Primary-text representations:
- [1806 collected Works, vol. II, pp. 199–201](https://www.gutenberg.org/files/48137/48137-h/48137-h.htm), Project Gutenberg #48137, the 1775 Pennsylvania Packet and 1776 Reprisal tables. Source of working temperature records and first coordinate readings.
- [1904 collected Works, vol. XI, pp. 129–131](https://dev.oll.libertyfund.org/titles/franklin-the-works-of-benjamin-franklin-vol-xi-letters-and-misc-writings-1784-1788/read), OLL transcription of the corresponding tables; temperature fields compared row by row. Separate collected editions, not independent observation records.
- [BioStor facsimile locator](https://biostor.org/reference/315204), original 1786 paper; PDF at archive.org and BHL page access failed, JSTOR PDF URL redirected to metadata.
- [2010 GLOBE poster](https://cpaess.ucar.edu/sites/default/files/meetings/2010/documents/buchanan_3.pdf), visually inspected p. 1, contains a reproduced image of the original p. 326 (first portion of 1776 table) and historical/modern temperature comparisons. It does not contain the disputed continuation page. Original source credit APS Library. No claim of full facsimile verification.

## Temperature reconstruction

The executable companion rec010_franklin.js preserves all 25 and 57 water-temperature entries, respectively, with date, local reported hour and contemporaneous air reading where given. Both online collected texts agree on these temperature fields. Blank air fields stay null; no interpolated coordinates or times. The first five 1775 observations have unspecified hours and no recorded positions; April 15–25 are absent. Noon and evening labels normalized to 24-hour strings, two 1776 all-day records remain labeled 'all'. This is not a complete transcription of wind/course/remarks columns.

| Quantity | 1775 | 1776 |
|---|---:|---:|
| Water observations | 25 | 57 |
| Paired air observations | 20 | 21 |
| Water warmer than air | 7 | 16 |
| Water cooler than air | 11 | 4 |
| Equal | 2 | 1 |
| Water range (F) | 53–72 | 56–81 |
| Largest adjacent rise (F) | 11 | 10 |
| Largest adjacent fall (F) | -7 | -7 |

These adjacent changes are not rates unless elapsed time is known. 1775: April 28 18h 60 F to April 29 08h 71 F, then 72 F at 17h; April 30 18h 72 F to 22h 65 F; May 1 07h 63 F to noon 56 F. In the 1776 record, Nov 9 09h 77 F falls to 70 F by noon, then to 59 F by Nov 12 08h; the same day at 16h it rebounds to 69 F and reaches 72 F at noon Nov 14. Full local peak-to-trough difference 18 F, rebound 10 F in eight reported hours. This supports a strong thermal excursion, not attribution of a specific front or a current velocity.

Jonathan Williams, *Memoir ... on the use of the Thermometer in discovering Banks, Soundings, &c.*, read 1790, printed 1793, pp. 82–86 ([facsimile locator, indexed text](https://upload.wikimedia.org/wikipedia/commons/b/b9/Transactions_of_the_American_Philosophical_Society_.._%28IA_transactionsofam31793amer%29.pdf#page=132)), describes a 10 F fall near the Newfoundland banks and subsequent recovery in Franklin's 1776 log. His retrospective summary is not the full Nov 9–12 peak-to-trough difference. It is compatible with selecting e.g. 71 F on Nov 9 afternoon and 61 F on Nov 11 noon, or another pair; intended endpoints are not stated. No claim of an error in his account. His interpretation of banks is historical testimony, not an independent ground-truth label.

Franklin's claim concerns temperature relative to surrounding water, not relative to air. The paired differences above are merely descriptive and cannot validate a current classifier. Sparse air readings (36 of 57 absent in 1776) mean complete-case statistics are not necessarily representative.

## Geographical edition discrepancy

The Nov 13 position agrees: 41°29′ N, 42°10′ W. Two consecutive longitude entries conflict:

| Date | 1806 PG | 1904 OLL | Latitude | Reported distance |
|---|---|---|---|---:|
| Nov 14 | 39°57′ W | 49°57′ W | 42°00′ N | 111 |
| Nov 15 | 35°51′ W | 35°61′ W | 43°03′ N | 186 |

The latter OLL minutes are outside the conventional sexagesimal range. For a diagnostic only, normalize to 36°01′ W; preserve the literal 35°61′ W in the report. Assuming both coordinates are expressed against the same longitude origin and reported distances approximately describe travel between listed positions in nautical miles, use spherical great-circle separation (earth radius 3440.065 nmi). Results:

| Segment | 1806 pair | 1904 pair (normalized) | Reported distance |
|---|---:|---:|---:|
| Nov 13 → 14 | 104.03 nmi | 349.94 nmi | 111 |
| Nov 14 → 15 | 192.04 nmi | 619.02 nmi | 186 |

The 1806 Nov 14 reading yields plausible separations on both adjacent legs; the alternative requires separations more than three times each reported distance and a westward reversal inconsistent with the listed N74E course (assuming the course describes the incoming leg). This is strong *conditional* support for 39°57′ W over 49°57′ W. It is not proof of where the ship was or what the 1786 page prints. Reported distances may represent logged distance through water, intervals may not align exactly, and historical units, currents and dead reckoning affect agreement. The 1806 second separation slightly exceeds reported 186; do not impose exact distance equality. Holding Nov 14 at 39°57′, the normalized OLL Nov 15 value gives 185.09 nmi, so distance agreement alone cannot select the original minute digits. Preserve both.

This illustrates a useful cross-domain reconstruction technique: constrain disputed numerical coordinates with neighboring observations, distance and direction rather than rely exclusively on visual resemblance. Independent position errors or correlated copied numbers can defeat it. Temperature data alone identify neither front geometry nor ship movement: along a trajectory x(t), dT/dt = partial_t T + grad T dot x'(t), with multiple unknowns. Even a clear thermal jump cannot distinguish changing local water from crossing a static front without additional constraints.

## Prior work, limitations, and next steps

Modern work already discusses these voyages, charts and thermal observations, e.g. [Travis et al., Inventing the Grand Banks](https://doi.org/10.1002/geo2.85) and the 2010 GLOBE poster, so the dataset is not a rediscovery; novelty of the coordinate discrepancy audit is unestablished. Original disputed p. 327 should be inspected first; if available, reconcile all position rows across editions, record uncertainties in time/location and independently compare Williams's 1790 logs. Original logbooks and instrument calibration are unexamined. No modern climate trend, current velocity, front width, or navigation recommendation is inferred. No purchases made.

Reproducibility: run node research/rec010_franklin.js. Committed audit function was fetched from GitHub and executed in a JS runtime with all assertions passing; standalone Node CLI wrapper not separately run. Transcription comparison is author-only; no independent reviewer.
