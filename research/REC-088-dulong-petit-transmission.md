# REC-088 — Dulong–Petit table transmission and conditional atomic-weight selection

Date: 2026-12-11. Status: completed bounded pilot, not a novel physical law or a finding of misconduct.

## Evidence and provenance

- Petit and Dulong, *Recherches sur quelques points importans de la théorie de la chaleur*, Annales de Chimie et de Physique 10 (1819), 395–413. [Digitized original](https://gilles.montambaux.com/files/histoire-physique/Dulong-Petit-1819.pdf#page=9). Printed pp.402, 403, 405 visually inspected; all 39 numeric cells on p.403 transcribed in the companion script. Specific heat relative to water, atomic weight relative to oxygen = 1. P.402 defers reduction formula and corrections and explicitly selects determinations the authors trusted; p.405 acknowledges choice of atomic weights guided by simplicity.
- Dalton, *A New System of Chemical Philosophy*, vol.2 part 1 (1827), p.280, [Gutenberg transcription](https://www.gutenberg.org/cache/epub/74948/pg74948-images.html). All 39 nominal numeric values agree with 1819 (extra trailing zeroes in Dalton's weight column are not evidence of improved precision).
- Thomas Aquinas College, *Atomic Theory Manual*, rev.2017, printed p.193 [PDF](https://www.thomasaquinas.edu/sites/default/files/media/file/atomic-theory-manual-rev-2017.pdf#page=195). Image verified all numeric values agree; footnote already suggests 11.91 for platinum.
- Eric R. Scerri, “Cannizzaro’s legacy: atomic weights, chemical periodicity, and philosophy of chemistry,” *La Chimica nella Scuola*, 4 (2026), fig.3, printed p.52 [PDF](https://chimicanellascuola.it/index.php/cns/issue/download/28/40#page=56). Image checked, three cells differ from 1819, other 36 agree. Not a claim about authorship of transcription errors.
- Carmen J. Giunta, “Dulong and Petit: a case of data fabrication?”, *Bull. Hist. Chem.* 27 (2002), 62–71, especially p.68 Table 5 [PDF](https://acshist.scs.illinois.edu/bulletin_open_access/FullIssues/bhc2002v027f1.pdf#page=70). Visually checked table of Berzelius atomic weights (secondary channel, 1818 values as printed in 1819 Essai); prior scholarship explicitly discusses platinum error and two repair hypotheses, possible reuse of 1817 measurements and suspected fabrication. Robert Fox (1968) [article](https://www.cambridge.org/core/journals/british-journal-for-the-history-of-science/article/abs/background-to-the-discovery-of-dulong-and-petits-law/5450610179D6C067DE4A3A9EFB625A61) and van Spronsen (1967, Chymia 12, 157–169) discussed the historical problem earlier. Do not treat this pilot as adjudicating their debate.

## 1. Numeric transmission

| Cell | 1819 image | 2026 figure image |
| --- | ---: | ---: |
| Pt specific heat | .0314 | .014 |
| Te specific heat | .0912 | .0012 |
| S relative weight | 2.011 | 2.11 |

All three product cells are unchanged. Nominal new products are .15624, .004836, .39668, respectively, not .3740, .3675, .3780. Thus arithmetic redundancy flags all three changes (but the Pt row is already inconsistent in 1819). These are verified differences in the printed witnesses, not OCR alone. Henry's 1823 p.150 extraction also differs on sulfur heat (.1188), but PDF screenshot failed; retain only as provisional digital reading, not another verified printing error.

## 2. Exact closure and repair

Treat each decimal as a closed interval of half its last displayed unit on either side. Positive input intervals imply product interval [c_low*w_low,c_high*w_high], whose intersection with printed product interval is necessary and sufficient for a row to close under this relaxed rounding model. All 12 non-Pt rows close; Pt does not. Its nominal product .350424 differs from .3740 by .023576; even after rounding, the intervals remain separated by exactly .02281075. This is not an uncertainty estimate for physical measurements.

For Pt, preserving the heat and product rounding intervals implies the underlying mass lies in [.37395/.03145,.37405/.03135] = approximately [11.890302,11.931419]. If only the printed mass is replaced on the hundredths grid, exactly five candidates close: 11.89 through 11.93 inclusive. If only the printed heat is replaced on the ten-thousandths grid, exactly .0335 closes (within searched ranges 10–13 and .0250–.0400, which enclose the entire analytic feasible intervals). Both standard historical repair suggestions therefore survive, but mass is not uniquely identified by rounded arithmetic. A product-only repair is also possible; no historical cell is privileged by the closure test itself.

## 3. Conditional inverse problem for atomic weights

A different question: can approximate atomic heat constancy itself choose between competing simple rational atomic weights? Use Giunta's Berzelius numbers B_i as fixed nominal inputs, the original specific heat c_i, and sulfur as fixed reference with multiplier 1. Let A = c_S B_S = .3781808. Candidate multipliers f range over all reduced ratios a/b with 1 <= a,b <= 4. Define e_i(f)=|c_i B_i f/A - 1|. This restricted alphabet and sulfur anchor are analyst choices, not historical priors. No published DP atomic weight or printed product for a target enters its scoring.

At relative tolerance 5%, every one of the 12 non-anchor rows has exactly one candidate. Predicted multipliers (in original order excluding S) are 3/4, 1/2, 1/2, 1, 1/2, 1/4, 1/2, 1/2, 1/2, 1/2, 1/2, 1/3. The 11 non-Pt choices reproduce the ratios discussed by Giunta, including two historically inaccurate mass assignments (Te, Co). Pt selects unscaled Berzelius, 12.1523, which yields near-constant heat but is incompatible with the much tighter original printed product interval. The procedure therefore cannot explain the printed Pt weight.

The exact common tolerance interval for unique candidates across all rows is [max_i min_f e_i(f), min_i second_min_f e_i(f)). Numerically [2.7604786%, 9.9452960%), determined by Te and Bi respectively. Proof: each row contributes precisely one eligible factor iff its minimum is <= tolerance and its second order statistic is strictly > tolerance; intersect these conditions. The finite enumeration verifies uniqueness, not truth. Outside the band, some row lacks a candidate or admits additional ones. The conditional result demonstrates how a simple approximate law can recover a discrete historical convention even if the underlying measurements or inferred masses are inaccurate. It is not independent confirmation of the heat law, because the selection criterion itself uses it.

## 4. Reproduction and next steps

Run python3 research/rec088_dulong.py (standard library only). Original facsimile is linked, not copied. Core exact arithmetic executed independently in Python before commit; verify full committed script separately if necessary. No raw lab notebook, original Berzelius table or German 1817 translation inspected. The project index and open PR/issues were checked for duplication; this subject was not indexed. Scholarly novelty of the interval and candidate-selection pilot is unestablished; known discrepancies, compensating errors and historical controversy credited explicitly.

Next: locate the 1819 German translation (Schweigger 25, p.304) and the Berzelius 1819 Essai original to verify platinum alternatives and the independent atomic-weight channel. Do not infer wrongdoing from table errors alone.
