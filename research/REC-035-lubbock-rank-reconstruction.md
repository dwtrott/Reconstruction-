# REC-035 — Lubbock's bee colour rankings (1882)

Status: conditional reconstruction, not a recovered trial log. 2026-12-08.

## Sources and provenance

- John Lubbock, Observations on Ants, Bees, and Wasps—Part IX, Journal of the Linnean Society of London, Zoology 16 (1882), 110–121, read 17 Nov 1881. DOI https://doi.org/10.1111/j.1096-3642.1882.tb02275.x . Accessible OCR at https://www.academia.edu/75501430/Observations_on_Ants_Bees_and_Wasps_Part_IX , pp.111–113: protocol, eleven first-day rankings, nine series rank sums, and pooled rank histogram. OCR contains visible corruption; do not treat its text as a verified facsimile.
- W. H. Harris, The Honey-Bee (1884), pp.90–91, https://www.gutenberg.org/files/67435/67435-h/67435-h.htm ; scan extraction https://www.valleybees.org.au/wp-content/uploads/2017/11/the-HONEY-BEE-Its-Nature-Homes-and-Products-W-H-Harris-298p-1884.pdf#page=112 . Both reprint the first-day and block tables. This is a derivative historical channel, not independent experimental evidence. Journal OCR series 3 white reads 63; Harris gives 53, which restores block and column checks. Screenshots of Harris and Darwin Online book failed; the journal histogram is OCR-only.
- Contemporary German review, Biologisches Zentralblatt 2 (1882–83), p.115, https://upload.wikimedia.org/wikipedia/commons/e/ec/Biologisches_Zentralblatt._Bd._002%2C_1882-1883_%28IA_biologischeszent02rose%29.pdf#page=127 : agrees with first two journeys and pooled sums, explicitly notes brightness confounding.
- Lubbock, Part X (read 2 Nov 1882), vol.17 p.41, https://upload.wikimedia.org/wikipedia/commons/f/fc/The_Journal_of_the_Linnean_Society_of_London_%28IA_journaloflinnean17188384linn%29.pdf#page=55 : Müller challenged incomplete position counterbalancing; Lubbock defended ordinal conclusions. Müller subsequently reported paired flower-petal choices, including red and blue shades equally attractive (Biologisches Zentralblatt 3, p.104, https://upload.wikimedia.org/wikipedia/commons/e/e9/Biologisches_Centralblatt._Bd._003%2C_1883-1884_%28IA_biologischeszentr03rose%29.pdf#page=116).
- Modern context: Hempel de Ibarra et al., Mechanisms, functions and ecology of colour vision in the honeybee, https://pmc.ncbi.nlm.nih.gov/articles/PMC4035557/ ; comparative preference study https://pmc.ncbi.nlm.nih.gov/articles/PMC5750331/ . Distinguish learned discrimination, sequential choice and innate preferences. Novelty of the particular audit is not established.

## Protocol and checks

A bee was induced to visit all seven honey-bearing slips by removing the visited drop; positions and upper glasses were changed between journeys. 100 journeys, two hives, repeated bees possible. Every journey is a permutation of 1..7. The 11 full rows and nine block sums are in the script. Every row is a permutation, every block sum is 28 times its journey count, and pooled rank totals (blue, green, orange, plain, red, white, yellow) are 275,427,440,491,413,349,405. Blue is strictly best by rank sum in seven blocks, tied best in two, and remains strictly best after deleting any single block.

## Conditional histogram repair

Raw journal OCR histogram has rank-row totals 99,100,100,100,101,100,100, but each colour column totals 100. Its weighted red rank total is 417 rather than the corroborated 413; every other weighted column agrees. A single unit moved from rank 5 red (17 -> 16) to rank 1 red (14 -> 15) repairs all constraints. This is unique among single within-column unit transfers: the row deficits determine source/destination, the weighted residual determines red. This is a candidate OCR correction, not an allegation of a printed error. The first-day rank table and repaired pooled histogram are compatible.

## Pairwise partial identification

Mean ranks need not identify pairwise majority. Subtract the 11 actual rankings from the repaired histogram. For each competitor j, let z[a,b] count remaining journeys where blue has rank a and j has rank b. Nonnegative integers, diagonal zero, row/column sums equal remaining rank marginals. Minimize/maximize sum over a<b, adding the known first-day wins. The transportation constraint matrix is totally unimodular (bipartite incidence), so the linear relaxation has integral optima; the script checks integer witnesses. Bounds below are sharp for this two-colour relaxation, not necessarily with all nine block sums enforced.

| Competitor | Blue wins, first day | Lower | Upper |
|---|---:|---:|---:|
| Green | 8 | 56 | 89 |
| Orange | 8 | 53 | 86 |
| Plain | 11 | 65 | 95 |
| Red | 10 | 52 | 85 |
| White | 7 | 37 | 78 |
| Yellow | 7 | 48 | 89 |

For white and yellow, a second model uses integer counts of each of 7! permutations, imposing all 49 remaining histogram cells simultaneously. Feasible integer witnesses attaining both transportation endpoints were found and checked in Python. Thus the pooled histogram plus the actual first day alone admits both minority and majority blue precedence versus white or yellow, even while blue is first by mean rank. These witnesses do NOT enforce remaining block-specific rank sums; no claim of nonidentification under all published data is made yet. Nor is a witness an authentic historical log. The first-day actual wins are descriptive and the trials are not assumed independent.

## Reproducibility and next steps

Run python research/rec035_lubbock.py with numpy and scipy (HiGHS). The initial standalone calculation obtained all bounds and all four full-histogram witnesses; committed version includes additional assertions and prints witness permutations. Verify p.113 visually before promoting the correction. Next enforce each block's rank sums simultaneously, or obtain raw notebooks. Separate position and nearest-neighbour effects (Müller's criticism) from colour, brightness, learning, and repeated individual visits. No causal estimate or population-level test is justified by the rank margins.
