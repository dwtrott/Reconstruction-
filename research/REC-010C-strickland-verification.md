# REC-010C — Strickland's change-selected observations and sounding verification

Date: 2026-12-06. Status: provisional text-extraction pilot, not a navigation recommendation.

## Motivation and primary source

REC-010B examined Williams's paired sounding observations; this follow-up asks whether subsequent field observations establish the predictive validity of a thermal warning. William Strickland, *On the Use of the Thermometer in Navigation*, Transactions of the American Philosophical Society 5 (1802), pp. 90–103, [DOI 10.2307/1004982](https://doi.org/10.2307/1004982), letter dated York, April 1798, read May 16, 1800. [Harvard/MCZ digitized volume via Wikimedia](https://upload.wikimedia.org/wikipedia/commons/d/db/Transactions_of_the_American_Philosophical_Society_.._%28IA_transactionsofam51802amer%29.pdf#page=126). Consulted machine-extracted prose pp. 90, 93–95, 98–100; screenshot requests for PDF pages 125–128 failed. No visual validation claimed. Public-domain publication. The 1794 westbound ship was Fair-American (p.96); return journal is Camilla, 1795 (p.101). The source is a retrospective letter, not a prospective controlled experiment or a complete ship log. The BHL author authority link appears to associate the paper with a person born in 1787, inconsistent with the voyage narrative; do not infer author identity from that authority record alone.

Strickland explicitly says the published table retains temperature changes, not all his observations (p.90). This is important evidence about the sampling process, not merely a modern conjecture. Captain's reluctance to cast the lead after a failed attempt (p.93) is direct evidence that availability of depth labels was influenced by previous outcomes and confidence in the thermometer.

## Thermal passage

The retrospective prose summary pp.93–94 gives six successive dates August 21–26, 1794, with water temperatures 72, 68, 62, 58, 56, 52 degrees F. Adjacent changes are -4,-6,-4,-2,-4 F, totaling -20 F. These are the author's selected daily summary values, NOT a consistently timed daily series: August 26 prose additionally reports 51 F at 8 am; the extracted table appears to say 4 am, and 52 F later. The August 21 summary calls 72 F a noon value, while machine-extracted table places it at 6 pm. Preserve discrepancies rather than harmonizing or estimating instantaneous gradients. No modern coordinates are assigned: extracted longitude and date columns show suspicious values and are not sufficiently reliable.

The return passage is described on p.95 as cooling by 20 F southeast of Newfoundland and warming by 9 F in the longitude region associated with the putative Gulf Stream branch. This is qualitative repeat evidence of thermal transitions, not independent validation of their mechanism or exact position.

## Verification audit

Define an analyst-selected pilot of five explicitly described cooling-warning episodes in the retrospective prose and notes; these are not an exhaustive set of all warnings or all casts. Each episode's endpoint is a contemporaneous or subsequent recorded cast within the stated episode, if one exists. A bottom depth no greater than an analyst-selected threshold H defines a positive recorded outcome. Keep episode timing and cast limitations explicit.

| Episode, 1794 | Thermal evidence | Sounding evidence | Page |
| --- | --- | --- | --- |
| Aug 23 | 62 F, after cooling | no bottom with 140 fathoms reported | 93 |
| Aug 26–27 | 51 F early Aug 26; green cast | 37 fathoms next day | 93–94 |
| Sept 5 | 7 F fall in retrospective summary | no attempt reported in notes; Sable Island attribution not verified by cast | 94,99 |
| Sept 7–8 | decline followed by 61 F | 55 fathoms, described on Sept 8 in notes | 94,100 |
| Sept 11 | 9 F fall | 33 fathoms, two hours after reported indication | 100 |

The Aug 25 bank attribution is not promoted to a verified bottom: the extracted p.98 note contains conflicting/unclear sounding language. Sept 8 afternoon warming to 70 F and no bottom (line length not given) is retained here as contextual counterexample to treating no-bottom as an exact depth, but not coded as a cooling warning. No other missing outcomes are imputed. The Sept 7–8 date discrepancy may reflect onset versus confirmation rather than error. Exact timings and extracted notes remain provisional pending image review.

Let k be the number of verified positive labels among N selected episodes, u the unknown labels; the finite-set positive fraction lies between k/N and (k+u)/N if all unknown outcomes could be either label. Both bounds are sharp in the unconstrained binary completion model. If H=60 fathoms, three reported bottom depths are <=60; the two other episodes have unknown true bottom labels. The interval is [3/5,5/5]. **Conditional** on the Aug 23 no-bottom attempt having adequate effective reach and detection to exclude depth <=H, its label is negative, narrowing the interval to [3/5,4/5]. A length of line does not establish vertical depth because of line angle, sea conditions, and technique. This is not a confidence interval, generalizable precision, or performance metric for a defined algorithm. Threshold sensitivity under the adequate-cast assumption: H=40 gives [2/5,3/5], H=30 gives [0,1/5]. If only the Aug 26–27 positive label is made unknown because of delay, the conservative H=60 interval becomes [2/5,5/5]. This last analysis is NOT a general same-day restriction (Sept 7–8 likewise includes delay). No sensitivity or specificity is estimable because the full warning/nonwarning denominator and prospectively applied rule are missing. Confirmed warning episodes do not validate precise lead time.

Even the six selected daily temperatures cannot identify a time-averaged ocean temperature without sampling durations. For example, under a stylized piecewise constant model, retaining successive distinct temperatures while changing their dwell times changes the time-weighted mean. Strickland's explicit change selection is a direct historical reason not to assume uniformly sampled observations. This is an established missing-data issue, not a new statistical theorem.

## Vertical contrast

The extracted p.100 prose reports a surface reading of 78 F and a sample from 55 fathoms at 63 F, a 15 F contrast. This refers to the reported sample depth, not necessarily bottom depth; the exact date attribution in the extracted paragraph is ambiguous. Do not combine it with the 55-fathom bottom cast into a single vertical profile. No measurement-error estimate or inference about temperature gradient shape. This is another reason not to identify a single surface reading with the entire local ocean state.

## Literature and limitations

[Casey, 2016, Mapping Ocean Currents](https://doi.org/10.24926/2471190X.1955) already describes limitations of Williams's model. [Navigating a Hostile Medium, Itinerario](https://www.cambridge.org/core/journals/itinerario/article/navigating-a-hostile-medium-observations-of-the-environment-as-an-aid-to-oceanic-voyaging-in-the-age-of-sail/3A9B0C906F4E18DB298987802D0072B6) contextualizes thermometric navigation and alternative oceanographic mechanisms. Novelty of the exact pilot coding is not established. The key result is historical evidence of change-selected publication and outcome-dependent verification, plus a reproducible conditional identification interval on the selected episodes. The historical usefulness of a thermometer is not refuted.

Reproduce: node research/rec010c_strickland.js. The numerical logic was executed in a JS runtime with an assertion shim, not standalone Node. No original full log, independent facsimile check, chart, bathymetry, or instrument calibration. No purchase. Next: locate a legible standalone facsimile or BHL page images, then investigate independent repeated-track journals (a later APS text on long-term thermometer observations, printed p.154, explicitly critiques Williams's location inference; [digitized volume lead](https://upload.wikimedia.org/wikipedia/commons/4/4e/Transactions_of_the_American_Philosophical_Society_.._%28IA_transactionsofam02amer%29.pdf#page=176), attribution not yet verified). Close this bounded pilot until better sources are obtained.
