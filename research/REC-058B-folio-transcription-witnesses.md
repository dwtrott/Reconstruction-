# REC-058B — Single-copy transcription witnesses for the Folio triple collisions

Date: 2026-12-10. Follow-up to REC-058, selected to test its concrete predictions rather than start another unvalidated reconstruction. Main index and prior note/code inspected; no open issues or PRs returned.

## Evidence and method

The Bodleian digital edition identifies its source as Arch. G c.7, Shakespeare's 1623 First Folio. Its text is CC BY 3.0. Source: https://firstfolio.bodleian.ox.ac.uk/ and download table https://firstfolio.bodleian.ox.ac.uk/downloads.html . Inspect the page-break markers in the formatted text PDFs, using PDF page indices (zero-based), NOT the original printed numbers as PDF locators. Each of the six listed markers was visually confirmed on the modern PDF page; no original leaf photographs were retrieved. Only labels and locators are recorded, not bulk text.

| Play | Original page marker | PDF index (0-based) | REC-058 predicted position | REC-058 predicted coordinate |
|---|---:|---:|---:|---|
| 2 Henry IV | 91 | 49 | 87 | history-gg2r |
| 2 Henry IV | 92 | 52 | 88 | history-gg2v |
| 2 Henry IV | 91 | 56 | 89 | history-gg3r |
| 2 Henry IV | 92 | 59 | 90 | history-gg3v |
| Henry V | 91 | 71 | 123 | i6r |
| Henry V | 92 | 74 | 124 | i6v |

Sources: https://firstfolio.bodleian.ox.ac.uk/download/text-pdfs/F-2h4.pdf (89 modern PDF pages; indices 49,52,56,59); https://firstfolio.bodleian.ox.ac.uk/download/text-pdfs/F-h5.pdf (86 modern PDF pages; indices 71,74). Both documents identify the same source copy. The first 91 marker occurs at the end of modern PDF index 49, before the running heading on index 50. The gg2 and gg3 signature transcriptions occur immediately before the respective 92 markers on indices 52 and 59, corroborating the association with the preceding rectos. The remaining physical coordinates and absolute positions remain model-derived, not independently inspected. Rosemary Gaby's separate old-spelling transcription https://internetshakespeare.uvic.ca/doc/2H4_F1/scene/4.1/index.html independently records two 91 headers, before through-lines 1868 and 2127 (not an independent physical-copy verification).

## Results

All six targeted marker labels agree with the REC-058 prediction, including the duplicate 91 and 92 within the same play. This upgrades the predicted collision to direct evidence in a copy-specific scholarly transcription. It is not yet a facsimile-level confirmation or proof of the complete 264-side map. The first and second same-label model positions differ by two; the first and third differ by 36, rather than the 34-side nominal repetition offset (the local misprint explains the extra two).

Exact audit on this selected six-record subset, assuming a one-record-per-key policy:

| Key | Distinct | Records lost | Unordered collision pairs |
|---|---:|---:|---:|
| Printed page | 2 | 4 | 6 |
| Play + printed page | 4 | 2 | 2 |
| Inferred physical coordinate | 6 | 0 | 0 |
| Play + modern PDF locator | 6 | 0 | 0 |

At least two additional fixed-width binary bits are required to distinguish a three-member page-label class, or one bit if play is already known. Occurrence ordinals within the ordered copy attain these bounds on the targeted records. These are information-theoretic statements about this subset, not general estimates of real archive failures. Under a uniform distribution over these six selected targets, any single-answer decoder using only the numeric page label can succeed on at most 2/6, or 4/6 with the play label. Sampling is intentionally collision-enriched, so do not extrapolate these rates.

## Retrieval anomaly and limitations

The download table labels F-1h4.pdf as the Henry IV Part 1 text. In this run the web retrieval of that URL (also with #page=1) returned a rendered first page headed Henry V, identical in appearance to the first page of F-h5.pdf; both reported 86 pages. This is an observed retrieval-channel mismatch, not a verified error on the Bodleian server; cached/indexed retrieval could be responsible. No first-part p.69 evidence is added. Direct retrieval of the two original-image PDFs and the XML and IIIF manifest failed. Manifest lead: https://iiif.bodleian.ox.ac.uk/iiif/manifest/390fd0e8-9eae-475d-9564-ed916ab9035c.json . Next step: fetch original canvas images and verify all six headers and actual signatures, then compare the complete sequence with REC-058, including local variants across copies. Established bibliographical irregularities are not claimed as novel.

Reproduction: node research/rec058b_folio_anchors.js. The exact function embedded in the script was executed in a JavaScript runtime and its assertions passed before commit; standalone Node execution was not performed. The data are a manually reviewed, deliberately targeted subset, not an automatic PDF transcription.
