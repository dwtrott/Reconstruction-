# REC-066 — Vail's printer-case frequencies and telegraph resource accounting

Date: 2026-12-10. Status: provisional source-transcription pilot; mathematical assertions checked. Not a claim of a newly discovered historical invention.

## Sources and scope

Alfred Vail, *The American Electro Magnetic Telegraph*, Lea & Blanchard, Philadelphia, 1845, pp. 30–31 and 167–169: [Project Gutenberg 61533](https://www.gutenberg.org/cache/epub/61533/pg61533-images.html). Cross-check: [1847 edition, University of Michigan copy, Princeton-hosted scan](https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2025/12/1847-The_American_Electro_Magnetic_Telegraph.pdf#page=173), extracted text at printed p.168 and table p.169; title page gives 1847. The two text channels agree on the 26 frequencies, 26 one-wire costs, and stated totals. Four attempts to obtain page screenshots failed. Therefore the readings are provisional, not facsimile-verified; the editions are not independent empirical samples. The 1845 electronic transcription's diagram tables are used only as leads. [Harvard copy catalogue](https://books.google.com/books?id=PGw8AAAAYAAJ); [British Library copy catalogue](https://books.google.com/books/about/The_American_electro_magnetic_telegraph.html?id=LTRkAAAAcAAJ).

Vail explicitly uses a printer's type inventory as a proxy for English letter usage. It is not an observed message corpus. His assumed 4 lever motions/second and one extra motion per letter for spacing define a theoretical rate, not measured throughput. His cost comparison excludes other costs and assumes $50/mile per wire over 40 miles. This is distinct from REC-052's longitude work.

## Reconstructed data

Letters A–Z in order. Counts:
`85,16,30,44,120,25,17,64,80,4,8,40,30,80,80,17,5,62,80,90,34,12,20,4,20,2`.
One-wire motion costs:
`3,5,4,4,1,4,5,4,2,6,5,5,4,3,3,5,5,4,3,2,4,5,5,5,5,5`.
These are numeric data, not modern International Morse timings.

The entries sum to **1069**, rather than the stated **1177** (difference 108). Yet the weighted motion total is exactly the stated **3420**. Adding only omitted positive-cost entries cannot reconcile both channels: any addition increases the weighted total. Conditional on fixed costs, nonnegative integer counts, and both printed totals being correct, at least 26 original inventory entries must be removed (and 134 added) in any count-only correction. Proof: if R are removed, R+108 are added, costing at least R+108; removed cost <= min(6R,5R+4), since only four original entries have cost 6. For R<26 the latter bound is smaller. At R=26, removing four J, sixteen B and six G, and adding 134 E attains the two totals. This is an artificial witness, not an inferred historical correction.

## Rate accounting

For count total N, signal motions S, the stated assumptions yield 240N/(N+S) letters/minute. The printed motion totals including spacing are 4597,3372,3094,2683,2354; with the printed denominator 1177 these imply 61.45,83.77,91.30,105.29,120.00 rather than the table's 60,80,85,103,120. The approximate rates need not be printing errors.

Using the listed 1069 frequencies and the literal cost patterns from pp.168–169:

| Wires | Cost assumption | S | Rate | Minimum S under arbitrary relabeling | Best rate under relabeling |
|---|---|---:|---:|---:|---:|
| 1 | as listed | 3420 | 57.153 | 3398 | 57.435 |
| 2 | prose | 2451 | 72.886 | 2243 | 77.464 |
| 2 | diagram hypothesis | 2189 | 78.748 | 1894 | 86.588 |
| 3 | prose | 1801 | 89.394 | 1523 | 98.981 |
| 4 | prose | 1398 | 103.997 | 1174 | 114.383 |
| 4 | nonzero-state hypothesis | 1415 | 103.285 | 1194 | 113.372 |
| 5 | prose | 1069 | 120.000 | 1069 | 120.000 |

The two-wire prose assigns three motions to the first three letters and at least two to all letters; the printed S=2195 is below 2*1177=2354, so this prose and aggregate cannot both hold for any inventory of the stated size. The table on p.30 appears to use one motion for A–C (two pens have three nonzero binary states), suggesting a competing 1/2/3-cost interpretation, not a confirmed correction. The four-wire prose assigns one motion to 16 letters; the p.31 diagram appears to use one motion for A–O, not P. Four binary pens have only 15 nonempty simultaneous states; if silence is reserved for spacing, a 16th nonempty single-slot code is impossible. The 15-letter alternative is conditional on this physical-symbol interpretation. No claim about actual lever timing beyond the stated model.

## Optimization and resource conclusion

For a fixed cost multiset, assigning the smallest costs to the largest frequencies minimizes the weighted sum: exchanging weights f_i>f_j assigned costs c_i>c_j reduces the sum by (f_i-f_j)(c_i-c_j). Repeated exchanges prove the exact optimum. The historical one-wire cost sum 3420 is only 22 motions above the fixed-multiset optimum 3398 (0.643% of original signal motions; 0.490% including spacing). This is not optimality over all possible codes, human readability, different spacing rules or real language distributions. The general frequency assignment idea and nonoptimality of historical code are already discussed, e.g. William G. Pierpont, *The Art and Skill of Radio-Telegraphy*, pp.115–116 [historical comparison](https://esp.mit.edu/download/79404536-b508-45cc-a44e-cb7353fdf456/E16241_TheArtandSkillofRadioTelegraphy.pdf#page=116).

Vail's qualitative conclusion survives this particular reconstruction: k independent copies of the **unmodified** one-wire design outperform one k-wire design for k=2..5 even if the latter receives the optimal relabeling within every tested cost multiset. For example two independent channels give 114.306 letters/min versus the more favorable two-wire optimum of 86.588. The exact inequality is k*(N+S_opt)>N+3420. This is aggregate throughput across independent streams, not single-message latency, and assumes parallel operators/instruments at no extra cost. It is not an endorsement of actual network design. The cost of extra instruments and staff, physical interference, and message scheduling remain outside the model.

## Reproduction, limits, next steps

Run `node research/rec066_vail.js`. The function and its integer assertions were executed in a JavaScript runtime before upload; standalone Node was not used. Floating point is used for displayed rates only. Proofs above are elementary and conditional; scholarly novelty of this specific numerical audit is unestablished.

Next: verify pp.30–31,168–169 in high-resolution original pages and search for errata; do not expand hypothetical corrections until this is done. [Smithsonian Institution Archives, Vail Telegraph Collection, record group RU 7055](https://siarchives.si.edu/collections/siris_arc_217214), Series 2, box 5, includes 1843–45 experiment notebooks and 1844 alpha-code drawing (SIA2011-0828); not inspected. No priority or authorship claim about Morse versus Vail is made.
