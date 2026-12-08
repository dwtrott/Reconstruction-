# REC-026 — Babbage, Perronet, and an inherited pin-making cost anomaly

Date: 2026-12-08. Status: bounded source audit and mathematical pilot; French facsimile verification pending. Selected independently after checking the README and open issue/PR searches (no open results). REC-019 concerns Babbage's logarithms, not manufacturing.

## Sources and provenance
- Charles Babbage, *On the Economy of Machinery and Manufactures*, first edition (London, 1832), §§177–180, printed pp. 145–148; §204, p.172. https://conaenge.com.br/wp-content/uploads/2018/05/Babbage-Charles-On-the-Economy-of-Machinery-and-Manufactures-1832.pdf . Visually checked PDF zero-based pages 168, 169 and 194 (printed 146, 147 and 172). The scan is a Cambridge reissue. English and French tables are transcribed in the companion script.
- Babbage, later edition, §§236–237 and 263: https://www.gutenberg.org/cache/epub/4238/pg4238.html ; validated 1846 English table transcription https://en.wikisource.org/wiki/Page:On_the_economy_of_machinery_and_manufactures_-_Babbage_-_1846.djvu/218 ; French table transcription https://en.wikisource.org/wiki/On_the_Economy_of_Machinery_and_Manufactures/Chapter_19 . Same numerical entries. The later argument changes six to seven processes; the ten-person simplification remains.
- Réaumur, Duhamel du Monceau and Perronet, *Art de l'épinglier* (1761), CNAM Gd Fol Ky 4 (P.2) Res, https://cnum.cnam.fr/redir?GDFOLKY4.2RES ; OCR https://cnum.cnam.fr/pgi/redir.php?ident=GDFOLKY4.2RES&onglet=c . Printed pp.34 (Perronet's throughput and wage remarks), 41 (papering), 43 (cost ledger), 76 (corrections to p.43). Page 43 viewer https://cnum.cnam.fr/pgi/fpage.php?GDFOLKY4.2RES/44/100/92/80/92= . French text is OCR, not visually authenticated. The page viewer was reached but not the image itself; preserve this limitation. Date independently supported by https://books.google.com/books/about/Art_de_l_%C3%A9pinglier.html?id=yglYAAAAcAAJ .
- Related scholarship: Jean-Louis Peaucelle (2008), *Technical and Organizational Innovations in Pin Manufacturing*, DOI 10.3917/inno.027.0027, https://ideas.repec.org/p/hal/journl/hal-01404603.html . Establishes broader historical context; abstract reviewed, not a comprehensive novelty search.

## 1. French source-chain reconstruction

The Babbage table for 12,000 French pins reports heading time 12 h, cost 0.333 British pence, and daily earnings 4.25 pence. Under a constant hourly earnings interpretation, implied hours/day = time × daily wage / cost = 153.153; all nine other populated rows imply 9.6–19.2 h. These are diagnostics, not actual workdays; different production rates and utilization can break the model.

The 1761 source supplies an unusually specific explanation. Its p.43 ledger (OCR) gives eight French deniers for heading; p.34 prose instead gives eight sols for smaller pins and nine for larger, and reports 7–8 sols earned daily and 1,000 pins/hour. One sol = 12 deniers. Crucially the p.76 corrections explicitly flag p.43 line 19 as probably erroneous, citing Chalouziere's rates. The OCR obscures the first numeral in that correction, so use the unambiguous p.34 reading for the eight-sol scenario, not a fabricated corrected quotation. The same corrections give 2 sols 6 deniers for papering rather than the p.43 ledger's one sol; p.41 distinguishes paper insertion alone from insertion plus piercing and sorting. This is a possible scope difference, not necessarily an error in the narrow operation.

Crosswalk in ledger order (French deniers, Babbage British pence):
wire (595,24.75), straighten (12,.5), coarse pointing (15,.625), wheel (21,.875), fine pointing (12,.5), wheel (12,.5), cut pointed ends (9,.375), spiral (3,.125), cut heads (9,.375), annealing fuel (3,.125), heading (8,.333), cleaning (12,.5), whitening (12,.5), papering (12,.5), paper (24,1), tools/overheads (48,2). At an inferred conversion of 24 French deniers per British penny, 15 of 16 agree within .0005 pence (including heading); wire differs by 1 French denier in this conversion. This is inferred from the table, not an independent historical exchange-rate claim. The sum 807 deniers reproduces the printed 3 livres 7 sols 3 deniers exactly. Thus a correctly added historical ledger can still carry a suspect line item; Babbage preserves its anomalous value, even in later transcriptions. The error was already noted in 1761, so this is recovery of known contemporary counterevidence, not discovery of a previously unknown error.

Conditional replacement of 8 deniers by 96 (8 sols) gives 895 deniers (3 livres 14 sols 7 deniers), and 4 British pence for heading, reducing the implied workday to 12.75 h using Babbage's daily wage. Adding the broader papering scope (30 rather than 12 deniers) gives 913 deniers (3 livres 16 sols 1 denier), 13.14% above the printed sum. Conditional reported labor subtotal (4.708 pence) becomes approximately 9.125 pence if both substitutions are made, nearly double. Do not treat these as observed actual wages or definitive corrected historical costs; p.76 flags a likely error and adds another scope, not a revised complete ledger. Source price variation, tools, losses, and outsourcing matter.

## 2. English internal arithmetic

The 10 rows sum to 7.6892 labor hours and 12.8732 pence per pound and 2320 millionths of a penny per pin in the separate rounded column, matching all printed totals. At 5,546 pins per pound, three row-wise conversions (pointing, heading, male tinning) cannot be obtained by nearest-integer rounding even allowing ±.00005 pence on the cost. In particular the pointing row demands a common pin count of at least 5555.399, while male tinning demands at most 5532.365, under this rounding model. No common denominator satisfies both. Alternative rounding or underlying approximations are possible; Babbage §177 explicitly warns that wages and values are approximate.

## 3. Conditional staffing reconstruction

Babbage's §204 assumes equal process times when illustrating factory-size multiples. The actual ten role times are not equal: heading and papering together account for 6.1314/7.6892 = 79.74% of the tabulated labor. Model each row as an indispensable task with independent dedicated integer staffing n_i >= 1, parallel capacity, common hours, fixed labor times t_i per pound, free intermediate inventory and no machine/setup/coordination constraints. Then steady-state fluid capacity is q = min_i n_i/t_i. Achieving target q requires and in this model is sufficient with sum_i ceil(q t_i) workers. The maximum for N workers is attained at a breakpoint k/t_i for 1<=k<=N-9. We enumerate these exact rationals and independently verify all 31 N=10..40 cases by dynamic programming: F_j(N)=max_k min(F_(j-1)(N-k),k/t_j). Code uses safe integer comparisons; decimal output is display only.

| N | Optimal lb/hour | lb/hour/person |
|---:|---:|---:|
| 10 | .250000 | .025000 |
| 19 | 1.750000 | .092105 |
| 20 | 1.876701 | .093835 |
| 21 | 2.000000 | .095238 |
| 29 | 3.250000 | .112069 |
| 30 | 3.284226 | .109474 |

For example 21 workers have a witness (1,1,1,1,1,1,8,1,1,5) in source row order. This conditional model shows that per-worker capacity need not peak at multiples of ten when durations differ. It is not a rebuttal of Babbage's equal-time idealization, a profit calculation, or a recovered factory roster. In particular piece wages, paired work, machinery, worker welfare, child labor, work-at-home and training are outside the model. The historical labels are preserved as source categories, not prescriptions.

## 4. Reproduction and next steps

Run `node research/rec026_babbage.js`. The audit function was executed successfully in JavaScript before commit, including exact arithmetic, source-chain conversion and two independent staffing algorithms. Standalone Node wrapper not separately executed. The English facsimile is verified, French OCR remains provisional. Next: visually inspect French pp.34,41,43,76 and compare other copies/editions, establish Babbage's actual exchange-rate convention and whether later editions ever acknowledge the erratum. Check full Peaucelle article and other scholarship before claiming novelty. No new historical wage estimates asserted.
