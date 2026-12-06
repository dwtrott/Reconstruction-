# REC-006 — The frost that a thermometer threshold misses
Date: 2026-12-06. Status: bounded cross-record pilot; source verification incomplete.

## Question and selection
REC-005 showed that missing weather descriptions cannot be read as dry weather. This pilot tests the complementary failure: whether an instrumental temperature series can replace a contemporaneous report of crop-damaging frost. Chose the well-documented late-August 1816 cold episodes as a positive control for cross-archive reconciliation, not as an unexplored climatic event. Window August 20–31, inclusive, brackets two reported cold episodes; selected after seeing the event, not a preregistered sample. No population inference.

## Sources and tiers (accessed 2026-12-06)
A. Thomas Jefferson, Daily Record, 1 November 1802–29 June 1826, p. 79 (July–August 1816), Coolidge Collection of Thomas Jefferson Manuscripts, Massachusetts Historical Society, Weather Recordings 1782–1826. Documentary edition https://jefferson-weather-records.org/node/40993 ; collection description https://jefferson-weather-records.org/node/8 ; image locator http://www.masshist.org/collection-guides/digitized/fa0031/weather#79 . The indexed page transcription returned the complete relevant temperature rows; direct page opening failed. Individual Aug 22 record https://jefferson-weather-records.org/node/40070 corroborates 50.75 F, north wind, local frost and damage to sweet potato and gourd vines. Filtered archive result additionally corroborates Aug 28–31 morning values and Aug 29 frost tag: https://jefferson-weather-records.org/search?f%5B0%5D=am_pm%3A8&f%5B1%5D=observer%3A107&f%5B2%5D=season%3A9&f%5B3%5D=weather_conditions%3A203 (filter link is a navigational aid; not a separate observer). Manuscript image not examined; corroboration is within the same edition, not independent transcription.

B. Ric Werme, “Summer of 1816 in New Hampshire: A Tale of Two Freezes,” 2016, updated 2018, August chronology https://wermenh.com/1816/1816-Weather.html . Reports William Plumer's journal morning values 72,45,38 F for Aug 20–22 and quotes Aug 21 note about severe frost and damage to corn, potatoes, pumpkins and cucumbers. Journal scan https://wermenh.com/1816/PlumerJournal.pdf did not open. This is a mediated contemporary record; Plumer traveled during the period, so do not assert a fixed measurement station or exact frost location. The reported crop damage encompasses multiple places.

C. Shirley T. Wajda, “Eighteen-hundred-and-froze-to-death: 1816, The Year Without a Summer,” Connecticut History, Aug 17 2020, https://connecticuthistory.org/eighteen-hundred-and-froze-to-death-1816-the-year-without-a-summer/ . Summarizes Thomas Robbins's East Windsor diary: frost Aug 22 and Aug 28, rain Aug 25. Printed diary edited by Increase N. Tarbox, vol 1, 1887, IA diaryofthomasro01robb, https://archive.org/details/diaryofthomasro01robb ; OCR fetch failed. Dates coded at secondary-mediated tier, not independently checked against printed pages.

D. North Carolina Department of Natural and Cultural Resources, Aug 22 2016, https://www.dncr.nc.gov/blog/2016/08/22/north-carolinas-year-without-summer-1816 : reports heavy frost Aug 22, referencing Records of the Moravians in North Carolina. Relevant volume VII, 1809–1822, edited Adelaide Fries (1947), source locator https://moravianarchives.org/records-of-the-moravians-in-north-carolina/ . Exact diary page not located; state-level attribution only, provisional. Do not assign an exact station or claim first-person observation.

E. Jefferson's Notes on Virginia, Query VII (climate), public-domain text https://www.gutenberg.org/files/56313/56313-h/56313-h.htm (locate paragraph on white frosts). Jefferson explicitly recognized frost at readings above freezing and different frost exposure at higher and lower elevations. This is historical context from the same observer, not independent corroboration. His general twice-daily measurement convention is described at https://www.monticello.org/encyclopedia/weather-observations . Readings are not daily extrema.

## Reconstructed data
All temperatures Fahrenheit. A.M./P.M. from reading order; no exact times asserted. No frost flag means not explicitly noted in local temperature row, not a verified absence. Page 79 also records a Vermont snowfall on Aug 21; this is a remote report, not local snow, and not treated as independent Vermont evidence.

| August 1816 | AM | PM | Local explicit frost note |
|---|---:|---:|---|
|20|74|84|unknown|
|21|62|68|unknown|
|22|50.75|74|yes; vine damage|
|23|63|80|unknown|
|24|72|78|unknown|
|25|74|82|unknown|
|26|76|84|unknown|
|27|68|74|unknown|
|28|52.5|70|unknown|
|29|52|72|yes|
|30|54|72|unknown|
|31|66|80|unknown|

Cross-source positive date sets (not complete frost calendars): Jefferson {22,29}, Robbins {22,28}, Plumer {21}, NC archive summary {22}. Multiple modern websites citing the same diary are not extra evidence.

## Results
1. Lowest AM reading in the 12-day window is 50.75 F. A rule AM <= 32 F recovers 0/2 explicit neighborhood frost notes. A rule using either AM or PM also recovers none. Neither rule is an instrument error diagnostic: sampled air temperature and frost in the neighborhood are not the same observable. The two noted frost dates are the two lowest AM readings; the third lowest, Aug 28 (52.5 F), is unlabeled, not a false positive. Precision, specificity and true frost recall are not estimable from these notes.
2. Differences from 32 F on explicit frost dates: 18.75 and 20 F. These are gaps between a reading and a nominal reference threshold, NOT measured gradients or guaranteed local temperature deficits. If one models frost as ice on a separate surface at some possibly earlier time and at <=32 F, that model needs the combined spatial/temporal/surface difference to be at least the corresponding gap. No decomposition into altitude, radiative cooling, or observation time is identifiable.
3. Monticello AM fell 23.25 F Aug 20–22, and 16 F Aug 27–29. The mediated Plumer series fell 34 F Aug 20–22; difference of drops 10.75 F, descriptive only. Movement of observers, instruments, differing clock conventions and unknown minima preclude interpreting this as a precise latitudinal gradient or propagation speed.
4. Jefferson and Robbins share one exact positive date (22); both Jefferson dates match a Robbins date within one calendar day (22 and 28/29). Plumer's 21 is within a day of Jefferson's 22; the NC summary also matches 22. This is date concordance among selected reports, not evidence of causal identity of weather systems. Exact-day matching alone would miss the second CT/VA correspondence. A +/-1 day tolerance is an exploratory choice, not a correction of historical dates.
5. Source ontology matters: an instrument sample, nearby crop impact, a second-hand weather report, and a later edition are different evidence objects. Mixing them can silently lose information or manufacture spurious agreement.

## Established context and novelty
The 1816 cold waves and multi-source historical reconstructions are well studied. Michael Chenoweth, “Daily Synoptic Weather Map Analysis of the New England Cold Wave and Snowstorms of 5 to 11 June 1816” (2009), DOI 10.1007/978-90-481-2828-0_8, is a precedent (June, not our August window). Jefferson's own climate discussion already describes frost above freezing readings. This is a methodology pilot and transparent numerical illustration, not a discovery of the 1816 frost or a new physical mechanism.

## Reproduction and gates
Run node research/rec006_frost.js from repo root. The audit function was executed in JS before upload; the Node wrapper was not separately executed locally. Twelve temperature pairs, one observer; all code assertions passed. No manuscript facsimile inspection or independent transcription. Do not promote the other three sources to primary-verified status until the specific printed or manuscript pages are inspected. Do not use the unlabeled dates as negatives. Future work: locate volume VII exact pages and Robbins 1816 printed page, add separate event/record date, observation location versus impact location, direct/indirect provenance, and repeat against an unselected month or independent archive. Stop this pilot rather than fit a climate model to twelve days.
