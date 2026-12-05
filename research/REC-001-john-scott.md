# REC-001 — John Scott's apparently unpublished theory of reproduction and inheritance

**Date:** 2026-12-05. **Status:** documented historical premise; partial conceptual reconstruction; tested modern baseline; no scientific novelty claim.

## 1. What survives

John Scott, then working at the Edinburgh Botanic Gardens, was investigating the persistence of new plant variations. His general argument survives in correspondence with Charles Darwin, although the planned general paper has not been located. The Darwin Correspondence Project describes it as apparently unpublished (S5, note 13); this is editorial evidence, not proof that no copy exists. Scott did publish other work, notably on fern spores and Primula. The following is an analytical reconstruction, not a purported transcription of his lost manuscript.

| ID | Date / record | Relevant evidence |
|---|---|---|
| S1 | 6 Dec 1862, Scott to Darwin, [3847](https://darwinproject.ac.uk/view/letters/DCP-LETT-3847) | Early concern about how reproductive organization affects variability; refers to fern work. |
| S2 | 17 Dec 1862, Scott to Darwin, [3865](https://darwinproject.ac.uk/view/letters/DCP-LETT-3865) | Generalizes persistence of variation to the degree of separation of sexual organs; nine lines excised in the surviving text. |
| S3 | 16 Jan 1863, Scott to Darwin, [3921](https://darwinproject.ac.uk/view/letters/DCP-LETT-3921), note 11 | Connects fern propagation and his broader thesis. Editors identify blending inheritance as his proposed explanation. |
| S4 | 16 Feb 1863, Darwin to Scott, [3991](https://darwinproject.ac.uk/view/letters/DCP-LETT-3991), note 12 | Editors infer the planned paper from a missing letter. |
| S5 | 3 Mar 1863, Scott to Darwin, [4021](https://darwinproject.ac.uk/view/letters/DCP-LETT-4021), notes 8–13 | Clarifies his claim is about established varieties, not an elevated production of variation; presents a mechanism and criticizes natural selection. |
| S6 | 6 Mar 1863, Darwin to Scott, [4031](https://darwinproject.ac.uk/view/letters/DCP-LETT-4031), note 7 | Darwin challenges Scott's understanding of selection; editors distinguish the apparently unpublished paper from the later Primula paper. |
| S7 | after 12 Apr 1863, Scott to Darwin, [4087](https://darwinproject.ac.uk/view/letters/DCP-LETT-4087) | Scott explains how professional status discouraged him from publishing. No proof that this specifically caused the general paper's nonpublication. |
| S8 | 16 May 1864, Scott to Darwin, [4498](https://darwinproject.ac.uk/view/letters/DCP-LETT-4498) | Acknowledges unexpected reversion in seed-grown red primroses; proposes a separate color–cross-fertility hypothesis. |
| S9 | 1 and 3 Aug 1863, Darwin to Scott, [4260](https://darwinproject.ac.uk/view/letters/DCP-LETT-4260), editorial notes | Later Darwin experiments failed to corroborate important colored-primrose crossing results. |

Accessed 2026-12-05. Source dates follow the archive, including inferred dates. Source descriptions are paraphrases. Original manuscript images were not independently checked in this pass.

## 2. Reconstructing and separating claims

- **H1 (documented):** Scott thought flowers with both sexual functions produced a greater number of established naturally occurring varieties than flowers with the functions separated. He explicitly distinguished establishment from variability (S5). His anatomical categories must not be silently translated into selfing versus outcrossing: hermaphroditic flowers can be obligately outcrossing, and separate flowers on one plant can permit selfing.
- **H2 (documented mechanism):** he thought a new individual variation was likely to be crossed with the ancestral form, making the new characteristics disappear in descendants. He treated this as an objection to the ability of selection to create species (S5).
- **H3 (documented, more specific):** he anticipated greater fidelity of Primula floral forms when crossed within the same morph; his own evidence included a very small progeny sample (S5). Crosses within a morph need not be self-fertilization.
- **M1 (modern analogy, not Scott's own formulation):** mating systems alter the genotype distribution and hence the expression and selective fate of variants. Mendelian alleles are not diluted out of existence merely through random mating. Phenotypic expression, allelic persistence, establishment probability and species formation are different outcomes.

The broad anatomical claim H1 is not established by the historical record or by the model below. H2's general blending mechanism is invalid under Mendelian segregation, though repeated backcrossing can reduce the proportion of descendants carrying a particular allele. A valid narrow analogue of H1/H2 is conditional on genetic architecture. H3 requires a different mechanistic model; do not substitute a selfing calculation for a heterostyly experiment.

## 3. Minimal mathematical reconstruction (modern, not historical attribution)

Take an infinite, deterministic diploid population with genotypes aa, Aa, AA at adult frequencies x,y,z. Let p=y/2+z, q=1-p, and sigma be the fraction of zygotes produced by selfing, with the remainder from random union of gametes. Parents contribute equally before zygote selection; no mutation, migration, drift, pollen discounting, incompatibility, linked loci or inbreeding depression beyond explicitly specified genotype viabilities.

The next zygote frequencies are

    X = sigma*(x+y/4) + (1-sigma)*q^2
    Y = sigma*y/2 + (1-sigma)*2*p*q
    Z = sigma*(z+y/4) + (1-sigma)*p^2

The next adult frequencies are proportional to (X,w_H*Y,w_A*Z), with aa viability set to 1.

**Exact neutral invariant:** Y/2+Z = sigma*(y/2+z)+(1-sigma)*(pq+p^2)=p. Hence neutral allele frequency is conserved at all selfing rates in this deterministic model. It need not be conserved in every realization of a finite population.

For initial adult frequencies (.99,.01,0), a recessive phenotype expressed only in AA has one-generation frequency Z = .000025 + .002475*sigma. At full selfing it is 100 times as common as at zero selfing, even though allele frequency stays .005 in both cases. This is a demonstration of phenotype exposure rather than fixation or population-level establishment.

The Jacobian at the all-aa state, acting on the column vector (y,z), is

    M = [[(1-sigma/2)*w_H, 2*(1-sigma)*w_H],
         [sigma*w_A/4,    sigma*w_A       ]]

Normalizing by mean fitness does not affect the linear terms at this boundary because rare genotype numerators vanish there. Its spectral radius measures maximal asymptotic linear growth of rare genotypes, not fixation probability. At sigma=1 the matrix is reducible, so which eigenmode is accessible depends on initial genotype.

| sigma | Neutral AA after one generation | rho, recessive advantage (w_H=1,w_A=1.1) | rho, heterozygote advantage (w_H=1.1,w_A=1) |
|---:|---:|---:|---:|
| 0 | .000025 | 1.000000 | 1.100000 |
| .25 | .00064375 | 1.014460 | 1.085874 |
| .5 | .0012625 | 1.034057 | 1.067353 |
| .75 | .00188125 | 1.061341 | 1.041398 |
| 1 | .0025 | 1.100000 | 1.000000 |

Under the recessive case, a value of 1 at zero selfing means no *linear* invasion advantage at the all-aa boundary; nonlinear selection can still increase the allele. The heterozygote-advantage example gives the opposite relationship to selfing, demonstrating that the broad analogy is not universally monotone. A radius of 1 is not a statement of extinction or fixation.

Reproduce with Node.js:

    node research/rec001_model.js

The exact invariant was derived algebraically. The script was executed in a JS runtime before committing: all numerical checks passed (600 neutral iterations across 20 initial-condition/rate combinations; positivity, normalization and allele-frequency checks; endpoint comparisons; numerical Jacobian checks at five selfing rates). The initial conditions, fitness values and rates are illustrative choices, not fitted historical data. No stochastic fixation estimate or biological experiment has been performed.

## 4. Prior art and contrary evidence

- B. Charlesworth, [Evolutionary rates in partially self-fertilizing species](https://pubmed.ncbi.nlm.nih.gov/19426068/), American Naturalist 140 (1992), 126–148, DOI 10.1086/285406. Established population genetics predicts an increased chance of fixation for favorable recessive alleles with selfing. The present single-locus demonstration is a control, not a new discovery.
- [Limits to Adaptation in Partially Selfing Species](https://pubmed.ncbi.nlm.nih.gov/27098913/) (2016) describes how selective interference can limit that advantage; single-locus models cannot establish broad adaptation-rate claims.
- [Genetic architecture and evolution of the S locus supergene in Primula vulgaris](https://pubmed.ncbi.nlm.nih.gov/27909301/) (2016): modern genomic evidence of thrum-specific genes and hemizygosity. Scott's specific floral-form conjecture must be evaluated against this architecture.
- Scott's published [Observations on the Functions and Structure of the Reproductive Organs in the Primulaceae](https://doi.org/10.1111/j.1095-8312.1864.tb01074.x), pp. 78–126, September 1864 issue according to the publisher (some bibliographies cite 1865). Full paper not yet transcribed or compared against the general conjecture.
- Ian Hesketh, [Darwin's scientific gardener: John Scott, the 'physiological test' and the importance of character in Victorian science](https://doi.org/10.1017/S0007087425000226), British Journal for the History of Science 58 (2025), 19–37. Recent scholarship already documents Scott's scientific and professional circumstances and Darwin's unsuccessful replication of key results. Do not claim historical rediscovery of Scott as a neglected figure. Our potential contribution is explicit claim reconstruction and quantitative reanalysis, subject to further literature search.

## 5. Next experiment: the historical replication ledger

Prioritize acquiring the published 1864 Primula tables (a possible digitized copy is indexed at [BHL page 226637](https://www.biodiversitylibrary.org/page/226637), not yet inspected), and the 1862 fern-spore article cited in S1–S3. Compare with Darwin's published replication in his 1877 book, *The Different Forms of Flowers on Plants of the Same Species*, pp. 224–235. Build a cross-level ledger with source page, parent morphs, colors, cross direction, flowers pollinated, capsules set, good seed counts, missing denominators, and experiment-level grouping.

Scott's color–fertility conjecture in S8 is a candidate for a second quantitative test. It must be operationalized using independent measures of relatedness/pigment difference and must control for floral morph compatibility. Color labels alone are not a defensible evolutionary distance. If source counts cannot identify an effect, report nonidentifiability, not invented measurements. Before treating this as an original research question, search existing literature on pigment, pollen compatibility and Scott's subsequent Verbascum publication.

## 6. Decision log

- Initialize REC-001 because a specific planned paper is attested in archival editorial notes and the surviving arguments are testable in parts.
- Narrow initial modeling to a known Mendelian baseline; do not equate it with the full historical thesis or a novel mathematical result.
- Retain the documented failed replications as primary targets for the next archival analysis.
- The missing manuscript, uninspected original images, incomplete published-paper comparison, and absence of empirical estimates are explicit blockers to a complete reconstruction.
