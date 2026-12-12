# REC-106 — Two casts, one published depth: Challenger Station 225 (23 March 1875)

Status: completed small primary-source pilot, 2026-12-12. Not a new discovery of the trench or a modern bathymetric estimate.

## Provenance

- John Murray, *A Summary of the Scientific Results of the Voyage of H.M.S. Challenger* (1895), printed [p. 878](https://www.19thcenturyscience.org/HMSC/HMSC-Reports/1895-Summary/PDFpages/0878.pdf), [p. 880](https://www.19thcenturyscience.org/HMSC/HMSC-Reports/1895-Summary/PDFpages/0880.pdf), [p. 882](https://www.19thcenturyscience.org/HMSC/HMSC-Reports/1895-Summary/PDFpages/0882.pdf), all three page images visually inspected. Dartmouth-copy digital library maintained at VLIZ. No scans reproduced.
- Ernst Haeckel, *Report on the Radiolaria*, Zoology part XL (1887), [p. clvii](https://www.19thcenturyscience.org/HMSC/HMSC-Reports/Zool-40/PDFpages/j0157.pdf), image inspected; [Gutenberg transcription](https://www.gutenberg.org/cache/epub/44525/pg44525-images.html), p. clxi station table and section 237, table textual only. Station 225: 23 March, 11°24′ N, 143°16′ E, 4475 fathoms, 35.2 °F bottom temperature field, radiolarian ooze; station 226: 2300 fathoms, 35.5 °F. Haeckel reports specimens from both depths. These are shared expedition data, not independent depth measurements.
- [Year-book of Facts in Science and the Arts for 1875](https://darwin-online.org.uk/converted/pdf/1876_Vincent_year-book_facts_1875_DlibD_A6200.pdf#page=238) (1876), PDF page 238 search extraction only, attributes account to Nature: 4575 and 4475 fathoms, 34.5 °F corrected value associated with 1500 fathoms, uniform lower layer inferred. Do not label that value a second direct bottom reading. Image unavailable in this run.
- [Smithsonian Ocean overview](https://ocean.si.edu/human-connections/exploration/hms-challenger-expedition-discovered-ocean) and [National Oceanography Centre](https://www.noc.ac.uk/who-we-are/our-history/the-challenger-expedition): modern summaries report the adopted 4475 fathoms. Not independent measurements.
- [Royal Museums Greenwich research guide](https://www.rmg.co.uk/sites/default/files/downloads/Challenger%20Expedition%20Research%20Guide.pdf#page=2) is a catalogue lead, not an inspected log.

## Observations and data model

1895 p. 878:

| Channel | Value | Evidential status |
|---|---|---|
| Morning line cast | 4575 fathoms | accumulator indicated detached weights; endpoint uncertain |
| Repeat line cast | 4475 fathoms | 4 cwt instead of usual 3 cwt; adopted station depth |
| Thermometers first cast | 2 deployed, 1 broken | one not reported broken, validity not established here |
| Thermometers second cast | 2 deployed, 2 broken | no intact return |
| Pressure gauge second cast | failed to register pressure | no numerical pressure from this gauge |
| Serial temperature observations | to 1500 fathoms | reported depth limit of separate series |
| Bottom water carbonic acid | 31.2 mg/L | reported chemical quantity; not reinterpreted as modern carbonate chemistry |
| Deposit | radiolarian ooze, trace calcium carbonate | bottom sample evidence |

The two casts differ by exactly 100 fathoms (182.88 m using modern 1.8288 m/fathom). The adopted 4475 is 8183.88 m; the other is 8366.76 m. Distinguish an operational measurement from a selected catalogue field. Do not average the two by default.

## Conditional identification of measurement error

Let L1=4575, L2=4475 be the reported lengths; let D1,D2 be unknown actual local depths in fathoms. Suppose |D1-D2| <= delta, with errors |Li-Di| <= e. Triangle inequality gives 100 <= delta + 2e. Thus e_min=max(0,(100-delta)/2). This is sharp: choose D1=L1-e_min, D2=L2+e_min. For delta=0 the common depth witness is 4525 and e_min=50 fathoms (91.44 m). It is a mathematical midpoint, not a recommended correction.

For the narrower model Li>=Di (line length only overstates vertical depth), e_min=max(0,100-delta) because the two nonnegative errors differ by at most e; attain it by subtracting e from L1 and leaving L2 unchanged. At delta=0, at least 182.88 m of overread is required. Neither model is calibrated. If the two true local depths differ by 100 fathoms, zero error is possible; station identity does not guarantee exact same seafloor position.

Geometric countermodel: assume a common vertical depth equal to L2, a straight taut first line L1, and a vertical second line. The first line's horizontal offset would be sqrt(4575^2-4475^2)=sqrt(905000) fathoms = 1739.76 m, inclination 12.0015° from vertical. This is only a feasible geometric witness, not a physical model of a catenary, stretch, currents or historical drift.

## Temperature and specimen provenance

Three of the four deployed thermometers broke, not a population failure-rate estimate. Serial temperature observations reached 1500/4475=60/179=33.52% of adopted depth; the remaining 2975 fathoms (5440.68 m) were below the serial profile limit. A separate bottom thermometer may preserve a constraint but the gauge failed. The yearbook's 34.5 °F (1.3889 °C) and Haeckel's tabulated 35.2 °F (1.7778 °C) differ by 0.7 °F (0.3889 °C); do not treat them as contradictory replicated same-depth measurements, as the yearbook associates its value with 1500 fathoms. Neither temperature is authenticated against the original station temperature table here. Uniform temperature below 1500 fathoms is not established by these endpoints alone.

1895 pp. 878, 880, 882 distinguish sediment radiolarians from organisms caught by surface nets. The latter p. 882 lists eleven radiolarian entries (five left, six right); the two Phaeodaria immediately above belong to the sediment list, not the surface list. Haeckel's p. clvii confirms actual sediment samples were submitted to him. A shared station-depth field must not be joined to all taxa as their living depth: surface nets and deposited skeletons are different channels. P. 880 also gives approximate individual-abundance fractions, which are not species-list counts. Missing pages 879 and 881 prevent a full sediment list audit.

## Reproduction and next steps

Run `python research/rec106_challenger.py` with Python 3 standard library. Local execution passed all exact Fraction assertions and 151 witness tests for each of the two error models. The analytical choices (one-sided model, common-depth scenario, straight line geometry and finite delta grid) are explicit modern countermodels. No claim that these are historical errors. Original narrative/log, station table p. 877, Haeckel p. clxi and full sediment-list images not recovered in this run. Search for original temperature calibration/pressure correction (P. G. Tait, Narrative vol. 2 appendix A) and navigational logs via RMG. Recover cast-specific coordinates before modern bathymetric matching, and accession identifiers before specimen linkage. Novelty not established.
