# REC-005 — Weather in the margins: Martha Ballard's first 59 diary days

**Date:** 2026-12-06. **Status:** completed transcription-based pilot; further manuscript work warranted. No claim of novel historical discovery.

## Question and provenance

Can a personal diary be used as a weather record without first auditing its reporting process? We chose the first two calendar months of Martha Moore Ballard's diary, January 1–February 28, 1785, rather than selecting conspicuous storms. This is an ordinary-life archive, not a meteorological observing log. The original is held at Maine State Library, call number Ms B B189. The McCausland transcription and manuscript images are hosted by DoHistory (see https://dohistory.org/diary/about.html). Source pages consulted on 2026-12-06:
- January 1–22: https://dohistory.org/diary/1785/01/17850101_txt.html
- January 23–February 7: https://dohistory.org/diary/1785/01/17850123_print.html
- February 8–20: https://dohistory.org/diary/1785/02/17850208_print.html
- February 21–March 4 (February portion only): https://dohistory.org/diary/1785/02/17850221_print.html

Cross-checked date grouping and visible wording against https://www.tomorroweditions.com/diaries/martha-ballard/1785/ (another online presentation, likely not independent manuscript transcription). No manuscript image was independently deciphered; omissions cannot be classified as authorial versus transcriptional. DoHistory's introduction explicitly notes early entries are short and become more regular. This project quantifies that observation for the chosen window. Related work: Laurel Thatcher Ulrich, *A Midwife's Tale* (1990); Cameron Blevins, [Topic Modeling Martha Ballard's Diary](https://cblevins.github.io/posts/topic-modeling-martha-ballards-diary/) (2010). These establish extensive prior historical and computational work on the diary; the novelty of this specific coding is not established.

## Coding and reproducibility

Run `node research/rec005_ballard.js`. The file contains one dated categorical record for each entry, no copied transcription text. Jan 14–15 is one joint entry; every calendar date is represented exactly once, across 58 entries and 59 dates. Weather codes: P = explicit rain or snow (including snowy day); S = generic storm without explicit precipitation; W = other legible weather description, without explicit rain/snow; N = no legible weather description. A frost injury, a sleigh, or a reference to the moon alone is not a weather report. N is not evidence for fair weather; W is not evidence that no precipitation occurred.

Location evidence codes: H = explicit home/confinement statement without reported off-home activity in the entry; A = documented travel or off-home presence (including return journeys); U = unresolved. H does not mean home all day unless the text explicitly says so. Household chores, visitors, or travel by other people alone do not establish her location category. Jan 3 and 5 count as H through explicit confinement; Jan 6 barn visit is U because the premises are not established; Jan 9 A is contextual (prior day's visit and bracketed return); Jan 22 and 31 A rely on damaged first-person-context travel passages. Feb 18 U: call late at night, travel that date not explicit. Sensitivity recodes Jan 9, 22, 31 as U and Feb 18 as A. One coder; categories are intentionally conservative and do not measure actual daily movements. Generic storm in joint Jan 14–15 is not assigned to either day.

## Results

| Source-page date group | Entries | Calendar days | Weather described | Explicit rain/snow | Generic storm |
|---|---:|---:|---:|---:|---:|
| Jan 1–22 | 21 | 22 | 5 (23.81%) | 2 | 1 |
| Jan 23–Feb 7 | 16 | 16 | 12 (75.00%) | 3 | 0 |
| Feb 8–20 | 13 | 13 | 12 (92.31%) | 5 | 0 |
| Feb 21–28 | 8 | 8 | 7 (87.50%) | 3 | 0 |
| Total | 58 | 59 | 36 (62.07%) | 13 | 1 |

There are eleven consecutive dates, Jan 3–13, with no legible weather report. The first page group has 5/21 mentions versus 31/37 (83.78%) thereafter, a 59.97 percentage-point descriptive difference. The joint entry prevents assigning the storm to a unique date; weather-mention date coverage is between 36/59 and 37/59 if its weather concerns one or both dates. These are counts of recording, not weather incidence. The break coincides with an archive page boundary; do not interpret it as a proven abrupt change in author behavior.

### Is the difference explained by reported location mix?

| Location evidence | Jan 1–22 | Jan 23–Feb 28 |
|---|---:|---:|
| H | 1/6 (16.67%) | 15/17 (88.24%) |
| A | 2/11 (18.18%) | 5/8 (62.50%) |
| U | 2/4 (50.00%) | 11/12 (91.67%) |

Weather coverage rises in all three coded groups. Applying later group-specific rates to the early group proportions yields 75.41%, still well above 23.81% early. Under the alternate location coding this becomes 81.16%. This is direct descriptive standardization of evidence labels, not a causal adjustment for travel, health, season, transcription quality, or other factors. Small cells and repeated entries from one writer prohibit confident generalization.

### How much precipitation can actually be recovered?

Thirteen single dates explicitly report rain/snow. If those statements are accurate and refer to their dated observations, the fraction of calendar dates with some precipitation where she was is at least 13/59 = 22.03%. The upper bound from these codes alone is 100% because descriptions that omit rain/snow need not exclude it. Under a deliberately stronger and unverified convention that W denotes a wholly precipitation-free day, the upper bound is 37/59 = 62.71% (13 explicit days + 22 N days + 2 possible S days). No regional weather reconstruction or dry-day estimate follows without additional sources or assumptions. These are logical sensitivity bounds, not confidence intervals. Treating all silence as no rain/snow gives the lower endpoint, not an identified prevalence.

## Human context and next steps

The early weeks document her own illness, recovery, and journeys to attend neighbors. On February 24 she records improved health compared with the preceding two months. This offers a plausible contextual lead for changing detail, but neither illness nor travel is identified as its cause. The archive itself says reporting became fuller over time. The pilot provides an explicit coverage audit and a reusable distinction between a recorded observation and its absence.

Next: inspect the original page images for all N entries (especially Jan 3–13 and Feb 17), classify manuscript legibility versus true lack of weather description, double-code an independently selected later winter window and compare with an independent local weather record if one can be located. Before claiming an abrupt authorial transition, audit entry length, transcription gaps and page layout. Do not expand this into a full-diary climate reconstruction until those checks are completed.

The exact calculation function was executed with assertions before committing, but the committed Node wrapper was not separately run under Node. No independent coder or facsimile review has occurred. Established scholarship is acknowledged; the output is an auditable pilot, not a recovered lost document.
