# REC-093 — Recovering the time axis of Muybridge's motion photographs

Date: 2026-12-11. Status: facsimile-based pilot; historical timing metadata recovered, not a new discovery of the photographic technique.

## Question and scope

The static photographs are not a time series unless the inter-exposure intervals and synchronous views are preserved. Audit the contiguous catalogue range 587–638 (52 of the 95 horse plates, not a random sample) and reconstruct nominal timestamps only where supported. This subject was absent from the main README index inspected through REC-092; no open PRs returned.

## Sources and provenance

- Eadweard Muybridge, *Animal Locomotion: Prospectus and Catalogue of Plates*, Philadelphia, J. B. Lippincott, 1887, Penn University Archives UPT 50 M993, box 62 FF 2. https://archives.upenn.edu/digitized-resources/docs-pubs/muybridge/catalogue/ ; scan https://archives.upenn.edu/wp-content/uploads/2018/01/muybridge-animal-locomotion-catalogue.pdf . Visually inspected printed pp. 15–17 (PDF pages 18–20, one-based), xxv–xxvi (PDF pages 46–47). Data transcribed from these last two images, not OCR. Notes 1 and 2 distinguish average/approximation and absent clock records, respectively; notes 13–24 locate extended intervals. Numerical interval units are milliseconds. Multi-view exposures are described as synchronous; these are separate viewpoints, not successive times.
- Library of Congress independent object metadata: plate 621 https://www.loc.gov/item/97515215/ (12 + 12 frames); plate 633 https://www.loc.gov/item/2012646125/ (12 + 12); plate 636 https://www.loc.gov/item/91727224/ (20). NGA plate 636 https://www.nga.gov/artworks/167054-plate-number-636-daisy-jumping-hurdle-saddled-preparing-leap ; Wellcome https://content.www.wellcomecollection.org/works/bmwz58ts identifies the same plate and catalogue entry. NGA plate 603 https://www.nga.gov/artworks/167021-plate-number-603-smith-trotting-saddled-rider-nude identifies the work, but its automatically generated visual description should not be used as a frame-count witness (it says 12, versus the original catalogue's 10 + 10); inspect actual print before adjudicating.
- Existing modern digital edition: Mat Jordan, Northwestern University Libraries, *Muybridge in Motion*, https://nulib-ds.github.io/muybridge/about/index.html ; https://github.com/nulib-ds/muybridge . All 781 plates annotated and animated; the present work is a small timing metadata audit, not a claim to have first digitized/animated the work. Actual IIIF timing implementation was not audited.
- Archival follow-up: Penn Kislak Center https://www.library.upenn.edu/collections/notable/eadweard-muybridge-collections specifically holds 24 dry-plate positives mounted on glass corresponding to plate 621; curatorial permission required. University Archives guide https://archives.upenn.edu/wp-content/uploads/2017/03/upt50m993.pdf . Neither the mounted original nor original chronograph traces inspected; survival of traces not established.

## Reproducible transcription and results

Run `node research/rec093_muybridge.js`. The embedded rows hold serial, per-view phases, number of views, listed interval (null when absent) and notes. All 52 rows have equal counts among their listed views. No spatial or pose coordinates inferred. The function executed successfully before upload.

- 43 rows have numeric interval and no special timing note, one has average/approximate timing (604), one a recorded double interval (603), seven lack a numerical time record (598, 616, 624, 628, 636, 637, 638).
- 1,118 catalogue image slots correspond to 764 distinct per-plate phase slots assuming listed views are synchronous. These are catalogue totals, not audited surviving individual photographs. 27 of the 43 ordinary timed rows are multi-view.
- Ordinary nominal first-to-last spans range from 352 to 1,045 ms. These are not necessarily whole gait periods (the catalogue quantity column may be approximate and is not used).
- Plate 621: 12 phases at 56 ms = 616 ms; wrongly serializing 24 views at 56 ms gives 1,288 ms. Plate 633: 12 phases at 37 ms = 407 ms, versus 851 ms by serializing 24 views.
- Plate 603: 10 phases, two views, listed regular interval 45 ms, note 16 doubles the 5-to-6 interval. Nominal timestamps in ms: 0,45,90,135,180,270,315,360,405,450. Uniform 45-ms assumption yields 405 ms instead of 450; a displacement across the doubled gap divided by 45 rather than 90 ms gives twice the interval-average velocity (not an instantaneous velocity).
- Plate 604: 12 phases, three views, listed average/approximation 46 ms (note 1). Nominal span 506 ms if this is the mean, but exact internal timestamps are not identified. Serializing 36 images would imply 1,610 ms, also unsupported.
- Plate 636: 20 phases, notes 2 and 15, no numerical clock but 4-to-5 double gap. Conditional on all other intervals being regular, normalized timeline has 20 base intervals instead of 19. Relative timing is recoverable, absolute duration is not. No imputed duration.

## Mathematical model and limits

For n distinct time phases, base interval d and documented gap multipliers m_j, nominal t_1=0, t_k=d sum_{j<k} m_j. The first-to-last duration is d sum m_j, not n*d and not (n*views-1)*d. For a single double gap, naive uniform timing underestimates span by one base interval. A fit with equal spacing and fixed first timestamp cannot remove the local distortion: plate 603 has t_5=180 and t_6=270; for uniform spacing q, errors at these phases are 4q-180 and 5q-270. If q>=50 then first error >=20; if q<=50 then second error <=-20. At q=50 all ten absolute errors <=20 ms, proving the sharp fixed-origin minimax error of 20 ms. This is a deterministic comparison of nominal clocks, not a bound on actual historical measurement error. For average timing alone and positive gaps, even exact mean leaves infinitely many interior time vectors; no local velocity inference without further assumptions.

## Limits and next steps

Manual single-pass transcription from two catalogue pages; no independent second transcription of every row. Three plate counts independently cross-checked via LOC descriptive metadata, not visual counts of actual photographs. Treat nominal times and exact gap multipliers as catalogue-derived idealizations; uncertainty of chronograph and synchronization not quantified. No actual speed or gait period estimated. No claim that modern digital editions use wrong timing; compare their IIIF manifests and actual print frames against these data in a subsequent pilot. Expand to the other horse plates, preserve note types including composited or substituted phases, and seek physical chronograph records. No scholarly novelty asserted.
