# REC-015 — Syme's 1821 colour nomenclature as a dependency graph
Date: 2026-12-07. Status: bounded primary-source pilot; mathematical model is illustrative, not colour restoration.

## Question and provenance
Can the textual mixture descriptions in Patrick Syme's *Werner's Nomenclature of Colours*, 2nd ed. (Edinburgh: Blackwood, 1821), be expanded as a recipe tree without relying on physical standards? What independent reference channels remain if swatches deteriorate?

- Primary text: https://darwin-online.org.uk/content/contentblock?basepage=1&hitpage=9&itemID=A704&viewtype=text (Darwin Online A704), printed pp. 25–30, entries 1–23.
- Primary facsimile: Smithsonian Libraries, Internet Archive wernersnomencla00wern, https://library.si.edu/digital-library/book/wernersnomencla00wern ; accessible PDF via https://commons.wikimedia.org/wiki/File:Werner%27s_nomenclature_of_colours_-_with_additions%2C_arranged_so_as_to_render_it_highly_useful_to_the_arts_and_sciences%2C_particularly_zoology%2C_botany%2C_chemistry%2C_mineralogy%2C_an_(IA_wernersnomencla00wern).pdf . Visually inspected printed pp. 25–30 (zero-based PDF pages 40,41,44,45,52,53), plus unnumbered white, grey, black plates (39,43,47). The scan has visible paper discoloration; no calibrated color measurements attempted.
- Robert Ridgway, *A Nomenclature of Colors for Naturalists* (Boston, 1886), p. 10 (zero-based PDF p. 15, visually checked): https://archive.org/details/nomenclatureofco00ridg . He reports that age had altered the colors in the 1821 copy he consulted so severely that only a small number could be matched to his intended colors. This is historical testimony, not a measurement of fading. The Smithsonian conservation page https://library.si.edu/donate/adopt-a-book/werners-nomenclature-colours identifies its copy as formerly Ridgway's; identity with the particular copy he discussed in 1886 is plausible but not established here.
- Prior work: Nicholas Rougeux's https://c82.net/werner/ (existing complete digital recreation, explicitly preserves aged scan colors); Joyce Welsh Dixon, 2024 thesis, https://era.ed.ac.uk/items/e1dbb570-7694-4529-8dc3-66b385ba08c1 (abstract accessible, full text embargoed until 2029-05-02); *Nature's Palette*, https://www.rijksmuseum.nl/en/collection/publication/Natures-palette-a-colour-reference-system-from-the-natural-world--6eccef4e14f165a18435ea73300cb724 . No scholarly novelty claim.

## Coding and results
A directed edge i -> j is an explicit reference to numbered colour j in the component description of i, restricted to IDs 1–23. Match the specific colour name, normalize case and hyphens, expand coordinated "smoke and French grey" to two names. Generic words (black, brown, red, blue, etc.) and named colours outside the pilot are boundary inputs, NOT mapped to numbered nodes. Exclude comparison, synonym, characteristic-family and example-object clauses; do not silently merge Crimson Red and Carmine Red. For Pearl Grey (12), test the two alternative mixtures separately. The code stores each row, with a three-bit mask indicating whether the animal, vegetable, and mineral reference cells are populated on the plate; multiple examples in one cell count once.

| ID | Colour | Internal dependencies | A/V/M |
|---|---|---|---|
|1|Snow White|none|111|
|2|Reddish White|1,9|111|
|3|Purplish White|1,9|111|
|4|Yellowish White|1,9|111|
|5|Orange-coloured White|1,9|111|
|6|Greenish White|1,9|111|
|7|Skimmed-milk White|1,9|111|
|8|Greyish White|1,9|111|
|9|Ash Grey|1,10,11,13|111|
|10|Smoke Grey|9|101|
|11|French Grey|8|100|
|12|Pearl Grey|9 OR 14|111|
|13|Yellowish Grey|9|111|
|14|Bluish Grey|9|101|
|15|Greenish Grey|9|111|
|16|Blackish Grey|9|111|
|17|Greyish Black|23,9|101|
|18|Bluish Black|23,16|111|
|19|Greenish Black|23|101|
|20|Pitch/Brownish Black|23|101|
|21|Reddish Black|23|111|
|22|Ink Black|23|011|
|23|Velvet Black|none|111|

Both alternatives have 33 internal edges. There is exactly one nontrivial strongly connected component (SCC), IDs 8,9,10,11,13. In particular 9->10->9, 9->13->9 and 9->11->8->9. Every ID 2–18 (17/23, 73.91%) either lies in the SCC or has a directed path to it in both alternatives. This prohibits naive finite recursive expansion into boundary inputs for those nodes, not all simultaneous mathematical solutions. It is a statement about the restricted graph, not the complete 110-color nomenclature or the physical mixing process. Ash Grey is called characteristic, yet its component description supplied by Syme refers back to derivatives; the W marker does not establish that Werner supplied this recipe.

Independent descriptive channels: 22/23 animal cells, 17/23 vegetable cells, 22/23 mineral cells, 61/69 total; 16 rows have all three. All 23 have at least one filled cell. All five SCC members have animal examples, four have mineral examples (8,9,10,13), and three have vegetable examples (8,9,13). These are candidate reference channels, not independent measured ground truth; for example, the mineral label flint occurs in Ash Grey, Smoke Grey and Blackish Grey, so the literal material label alone cannot distinguish them. French Grey has only an animal reference (breast of pied wagtail). These records make species/part/condition identification and controlled measurement potentially more informative than simply assigning present-day RGB values to the text.

## Mathematical control: cycles are not contradictions
Consider a hypothetical affine scalar model of the five SCC nodes, with externally fixed boundary scalars snow=1, brown=0.2, generic black=0, carmine=0.4, lemon=0.8. These invented values are dimensionless, not measured colors. Let A be Ash Grey, S Smoke Grey, G Greyish White, F French Grey, Y Yellowish Grey. Choose positive mixture weights as follows (illustrative interpretations of qualitative amounts only):

G=0.95 snow+0.05 A;
S=(1-u) A+u brown;
F=0.94 G+0.04 black+0.02 carmine;
Y=0.80 A+0.19 lemon+0.01 brown;
A=0.45 snow+0.25 S+0.25 F+0.04 Y+0.01 carmine.

For u=0.05 or 0.15 the internal row sums are at most 0.95, so the affine mapping is a contraction in the infinity norm. Unique simultaneous solutions exist for each assigned set of coefficients. Eliminating G,S,F,Y gives
A=(0.68541+0.05u)/(0.70625+0.25u).
For u=0.05, A=68791/71875=0.95709217; for u=0.15, A=69291/74375=0.93164370. Exact integer cross multiplication establishes that these are distinct. Both models have the same internal graph, fixed boundary values, and positive weights; the text does not supply quantitative definitions for little, minute, etc. This is a counterexample to numeric identification from the graph alone, not to a fully specified physical pigment model. The choice of an affine scalar is a modern simplification; actual pigment mixing is generally nonlinear, spectra and material properties matter, and no color difference or RGB value is claimed.

## Reproduction and limitations
Run node research/rec015_syme.js. Equivalent reachability, reference-cell counts, and rational witness comparisons executed in a JavaScript runtime on 2026-12-07; standalone Node execution of the exact saved file not separately verified. Manual coding based on visual review of nine relevant primary pages plus Ridgway p.10; independent human transcription not yet done. The known modern digital reconstruction is not a calibrated restoration, and the thesis restriction prevents exhaustive literature review. No new artifact or original pigment formula has been recovered.

Next: expand to all 110 descriptions only if useful, preserving alternatives and boundary ambiguities; compare several physically distinct editions with color calibration and provenance if feasible. Prioritize historically plausible material specimens or pigment-analysis studies over uncalibrated pixel comparisons. The 23-node pilot is complete.
