# REC-070 — Agnes Pockels: wave persistence, wetting, and a documented change of interpretation

Date: 2026-12-10. Status: bounded pilot, source-qualified; no claim of scholarly novelty.

## Provenance and selection

Reviewed the main README and open issue/PR collections (both empty); no Pockels entry in the index. This pilot follows the neglected-science remit. The main sources are Pockels's own reports and correspondence as transmitted in later editions, not original notebooks.

- Pockels/Rayleigh, “Surface Tension,” Nature 43 (12 March 1891), 437–439, DOI https://doi.org/10.1038/043437c0 . Publisher confirms issue/metadata. Original publisher and ADS PDFs inaccessible.
- Klaus Beneke, Agnes (Luise Wilhelmine) Pockels (July 2005), https://www.uni-kiel.de/anorg/lagaly/group/klausSchiver/pockels.pdf#page=31 , printed pp. 31–32 (English publication reproduction, sections I–II), 33–34 (sections III–IV), 37–38 (6 October 1891 letter to Rayleigh, attributed to Giles & Forrester 1978). Indexed text accessible; page-image requests failed. German January-letter excerpts pp. 20–23 corroborate apparatus and normal/anomalous distinction but do not include the wave table. Do not treat as independent manuscript witnesses.
- Pockels, “Über Randwinkel und Ausbreitung von Flüssigkeiten auf festen Körpern,” Physikalische Zeitschrift 15 (1914), 39–46; observations mainly 1897–98. Modern German retypesetting at https://mouterde-lab.com/wp-content/uploads/2024/07/German-Agnes-Pockels-Uber-Randwinkel-und-Ausbreitung-von-Flussigkeiten-auf-festen-Korpern.pdf (PDF pages 2–3, visually checked). English translation at https://mouterde-lab.com/wp-content/uploads/2024/07/English-Agnes-Pockels-Uber-Randwinkel-und-Ausbreitung-von-Flussigkeiten-auf-festen-Korpern-1.pdf (PDF pages 1–2 visually checked). Both same host, so agreement is not independent corroboration of the 1914 printing.
- Bibliography: https://www.deutsche-biographie.de/pnd121819663.html?language=en (Beisswanger, 2001); historical context https://physicstoday.aip.org/features/organic-thin-films-from-monolayers-on-liquids-to-multilayers-on-solids and https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/surfactants-on-troubled-waters/78B55D525684E334C24E58FC54E05590 . The significance of Pockels's surface balance and wave damping is established, not claimed here as new.

## 1. Early wave persistence table (provisional transcription)

Contamination index in thirtieths of the 30 cm test surface: 0,5,10,15,20,25,30.
Mean visible wave passages: 17,17,17,17,12,8,3.
Pockels explicitly described these approximate averages as uncertain, especially the larger counts, and noted in a February 26 addition that changes in propagation velocity make passage counts different from elapsed damping time. The index is an operational compression threshold, not a measured molecular concentration.

For the seven printed central values, the best global affine fit in absolute maximum error has E=3.5 passages. Because x=15 is midway between 0 and 30, the residual combination 2*r15-r0-r30 has absolute value 14, so E>=14/4. The witness f(x)=20.5-7*x/15 attains it (residuals 3.5,7/6,-7/6,-3.5,-5/6,5/6,3.5).

A continuous plateau-to-line model with a fixed knot at 15, f(x)=16.75-0.9*max(0,x-15), attains maximum error 0.25. Any such model is affine at 20,25,30 and the second difference of those three observations is -1, hence E>=1/4. This is exact for the specified model; the knot was selected descriptively, not estimated independently. Neither bound is a statistical model comparison or proof of a physical phase transition. If the unknown observational errors were at least 3.5, even the global line could be compatible.

## 2. Change of interpretation, not erased observation

In March 1891 Pockels attributed contaminating currents to contact even with supposedly clean glass/metal; she reported eight same-direction glass-versus-metal trials. In the 6 October letter (Beneke pp. 37–38, citing Giles & Forrester), she explicitly acknowledged that her previously used plates had not been clean, and revised her inference about pure inorganic solids. The experiments are not erased; the causal interpretation changed. No claim that all of the March paper was withdrawn. The eight trials cannot establish a clean-material effect absent a valid cleaning control. The October letter is known through a scholarly transcription, not an inspected original.

In the 1914 report (largely 1897–98 observations), she recorded that surface currents persisted after ordinary cleaning but disappeared after flame heating. She also candidly noted inconsistent contact angles across times and incomplete observations. This is later corroboration of the methodological correction, not independent proof of molecular identity or universal purity.

## 3. Quantitative later control

All angles are degrees; retain ranges verbatim as intervals. Advancing water angles in the German and English retypesettings agree visually:
- Window glass, unheated: 27,25,22,27; heated: [3,4],[1,2],0,1.
- Coverslip, unheated: 33,25,29,24; heated: 1,1,2,1.5,0.
- Receding: window unheated not observed, heated four zeros; coverslip unheated 13,10,19,12, heated five zeros. Do not infer pairing or replace missing data with zeros.

There are 16 window and 20 coverslip cross-treatment comparisons; all are strictly separated for every choice of range endpoints. Minimum unheated-minus-heated gaps are 18 and 22 degrees. Pooled 8 by 9 comparisons: 72/72, minimum 18 degrees. This gap is sharp (22 vs 4). Under an extra hypothetical independent per-reading absolute error bound e, pooled strict separation is guaranteed for e<9 degrees, and equality is possible at e=9. This is deterministic sensitivity, not uncertainty estimated from data. Window mean difference lies in [23.5,24] degrees; coverslip difference is 26.65 degrees. These are selected observations, not a randomized treatment study or a causal effect estimate.

Both modern channels also retain a prose/table tension: prose says heated glass never exceeded 2 degrees, but the window-glass table contains 3–4 degrees. Preserve both; scope differences or textual transmission are possible. Her thicker-window-glass preparation difficulties offer context, not a verified resolution. German p. 3 also appears to repeat the advancing-angle symbol in the platinum time discussion where a receding-angle symbol might be expected; no correction proposed, original printing needed.

## 4. Verification and next steps

Run node research/rec070_pockels.js (no dependencies). The central arithmetic was executed in the tool JavaScript runtime using equivalent expressions; the exact committed script has not been run under standalone Node. No new experiments. Next: obtain actual Nature pages, original 1914 journal scan and original October correspondence / Giles–Forrester article (1978, Mitt. TU Braunschweig 13, 15–28); check whether her correction appeared in later public reports, then decide whether a new study of time-dependent wetting is warranted. Do not add further fitted parameters to seven approximate values without additional data.
