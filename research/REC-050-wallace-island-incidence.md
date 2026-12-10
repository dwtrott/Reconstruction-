# REC-050 — Wallace's three-island butterfly incidence conflict

Date: 2026-12-09. Status: bounded facsimile and mathematical audit; no claim of scholarly priority or modern biogeographic discovery.

## Question and sources

Can the pairwise butterfly overlap counts underlying Wallace's historical island-affinity argument be recovered from his own species table? The repository index was inspected before selecting this new subject; no open issues/PRs appeared in the open-item search.

* A. R. Wallace (1865), *On the phenomena of variation and geographical distribution as illustrated by the Papilionidae of the Malayan Region*, Transactions of the Linnean Society of London 25(1), 1–71, DOI https://doi.org/10.1111/j.1096-3642.1865.tb00178.x. Read 17 March 1864. Smithsonian copy BHL https://doi.org/10.5962/bhl.title.9531. Facsimile https://upload.wikimedia.org/wikipedia/commons/c/c1/On_the_phenomena_of_variation_and_geographical_distribution_as_illustrated_by_the_Papilionidae_of_the_Malayan_region._Read_March_17%2C_1864_%28IA_onphenomenaofvar00wall%29.pdf ; inspected printed pp. 24–30 (zero-based PDF pages 29–35). Table rows 1–123, columns Sumatra, Borneo, Java; printed column totals p. 27; pairwise summaries p. 29, island-restricted counts p. 30.
* Independent digital transcription for spot checks: https://www.gutenberg.org/cache/epub/74871/pg74871-images.html (same historical work, not independent observations).
* Wallace (1869), *The Malay Archipelago*, vol. 1 pp. 229–230, https://wallace-online.org/content/contentblock?basepage=1&hitpage=285&itemID=S715.1&viewtype=side : repeats all six 1865 pairwise-summary counts, while stating two Borneo-restricted species. Transcription inspected, original page image not separately checked.
* Wallace (1871), *Contributions to the Theory of Natural Selection*, second edition, pp. 193–194 and preface vi–vii. https://people.wku.edu/charles.smith/wallace/arwbooks/xx_Wallace_Contributions_to_the_Theory_of_Natural_Selection_1871.pdf#page=116 . Digitally re-typeset PDF page inspected, not original facsimile. Preface indicates corrections and taxonomic changes, with tables omitted.
* Counterevidence lead: B. Hagen (1894), *Verzeichniss der von mir auf Sumatra gefangenen Rhopaloceren*, Deutsche Entomologische Zeitschrift Iris 7, 1–41, p. 10. https://upload.wikimedia.org/wikipedia/commons/0/09/Deutsche_entomologische_Zeitscrift_%28IA_deutscheentomolo71894gese%29.pdf#page=28 . Extracted text reports later overlap counts 34 (SB), 28 (SJ), 25 (BJ); original image retrieval failed and adjacent arithmetic in extracted text is suspect. Treat as archival lead, not validated data.
* Modern context: https://doi.org/10.1111/jbi.14470 (2022 perspective on Wallace's changing boundary) and https://doi.org/10.1093/BIOLINNEAN/BLAA008 (2020 study of a different butterfly clade and permeability of biogeographic boundaries). https://pmc.ncbi.nlm.nih.gov/articles/PMC12520781/ (2025 longitudinal Sulawesi butterfly study) provides an independent future data lead. Targeted search did not establish whether this exact table conflict was previously documented.

## Method

Transcribe positive marks in the three selected columns by printed row ID, page by page. Other marks/blanks count as no recorded occurrence, not verified biological absence. The companion JS records all positive IDs, reconstructs 369 binary cells over 123 historical taxa, computes all eight incidence masks, and validates exact integer witnesses. Only those three columns were systematically transcribed; no modern synonymization. Gutenberg text spot-checked on pp. 24–26 and 27. Do not confuse author claims with arithmetic inferred from the table.

## Results

| Count | Row-level reconstruction | 1865 printed prose/totals | 1871 revised prose |
|---|---:|---:|---:|
| Sumatra | 20 | 21 | 21 |
| Borneo | 28 | 29 | 30 |
| Java | 27 | 27 | 28 |
| Sumatra–Borneo | 17 | 20 | 20 |
| Sumatra–Java | 14 | 11 | 11 |
| Borneo–Java | 19 | 20 | 20 |

The table yields 13 taxa in all three columns and 38 in their union. Five of the six summary counts conflict with this transcription. Row 56 (historical Papilio Helenus) is marked Sumatra and Java but not Borneo. No attempt is made to infer which channel is the authoritative biological record. Independent double-key transcription of the entire three-column matrix would be valuable.

### Exact cross-source impossibility

Let S,B,J be recorded species sets. In any finite sets, the triple overlap t satisfies t >= |SB|+|BJ|-|B| and t <= |SJ|. The 1865 prose forces t=11 exactly; hence |B minus (S union J)|=29-20-20+11=0. Yet p. 30 claims two species confined to Borneo. Any species restricted to Borneo in the archipelago must lie in this difference. These two statements cannot describe a single consistent incidence matrix, independent of transcription of the table. The 1869 prose repeats the same contradiction. The 1871 reprint allows t=10 or 11 and at most one Borneo-only species in the trio but states three restricted to Borneo. This last finding is conditional on the digitized reprint channel.

### Exact conditional repair distance

Holding fixed the 123 row identifiers, treating all binary marks as editable with unit cost, and targeting all six 1865 prose/totals (but NOT its incompatible endemism claim), the unique target mask counts and observed mask counts are:

| SBJ mask | Table | Target |
|---|---:|---:|
| 000 | 85 | 86 |
| 001 | 7 | 7 |
| 010 | 5 | 0 |
| 011 | 6 | 9 |
| 100 | 2 | 1 |
| 101 | 1 | 0 |
| 110 | 4 | 9 |
| 111 | 13 | 11 |

At least nine rows must change because positive mask deficits sum to nine. If only nine rows change, every change goes from a surplus to a deficit mask; the excess 101 row is distance two from all deficit masks, forcing ten or more bit flips. Ten flips are attained by transferring one 100->000, three 010->110, two 010->011, one 111->110, one 111->011 and one 101->110. These synthetic edits are not proposed historical corrections. They certify that a single wrong binary cell cannot reconcile the six counts under this model.

### What survives

Jaccard overlap (shared / union) for SB, SJ, BJ is respectively 17/31, 14/33, 19/36 in the table and 20/30, 11/37, 20/36 in the prose. Both channels place each Borneo pair above Sumatra–Java, even though raw overlaps and magnitude differ. In the row-level channel the raw SB-SJ margin is 3, BJ-SJ is 5. Each arbitrary incidence-cell flip changes either margin by at most one. Removing B marks from three SB-only rows or five BJ-only rows attains equality for the respective margin. Thus the smaller raw margin cannot vanish under two or fewer flips. These are descriptive finite-data results, not inference about sampling completeness or geological history.

## Reproduction and next steps

Run `node research/rec050_wallace.js` with no dependencies. The exact audit function was executed and assertions passed in JS before committing; standalone Node invocation was not performed. The function prints page-wise positive IDs, masks, row IDs, summary feasibility, edit witness and similarities. Sources are historical taxonomic units and incomplete collections; dates, synonym changes, collection effort and scope are confounders. Later claims may reflect revised material, not necessarily an arithmetic error. Prioritize independent full-table transcription, catalogue habitat statements for mismatched rows, original 1871 facsimile and Hagen's p. 10; only then consider specimen-level or modern taxonomy comparison.
