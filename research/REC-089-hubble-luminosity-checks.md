# REC-089 — Hubble's 1929 luminosity checks: cohort and aggregation dependence

Date: 2026-12-11. Status: facsimile-checked numerical pilot, not a new cosmological determination.

## Question and provenance

Hubble, E. (1929), "A relation between distance and radial velocity among extra-galactic nebulae", PNAS 15, 168–173, https://doi.org/10.1073/pnas.15.3.168 (PMC522427). Tables 1 and 2 (printed pp. 169 and 171) visually checked in https://astronomyforchange.org/wp-content/uploads/2023/08/E.Hubble_19290117_pnas.15.3.168.pdf (PDF pages 2 and 4, one-based). The numerical data are transcribed in rec089_hubble.js; table 1 omits the unused brightest-star magnitude column. Absolute magnitudes use the negative sign indicated at the beginning/end of the printed column; blanks are null. A second textual rendering at https://www.hep.shef.ac.uk/roszkowski/phy306/papers/hubble1929.pdf agrees on the targeted NGC 3115 row. The paper's methods and summary were read from the searchable rendering, pp. 170–173.

The paper uses 24 objects with distance estimates from stellar or cluster luminosity criteria to fit a distance term and solar-motion dipole. It reports K=465 for individual objects and 513 for nine groups, and uses rounded K=500 for the subsequent comparison. Hubble already recognizes the four Virgo objects' shared motion and selection of bright members. He explicitly identifies the 22 remaining objects' individual distances as unavailable and derives Table 2 distances from velocities; this is not concealed circularity. The question is how much two luminosity-based checks share their numerical inputs, and what cohort changes do to their agreement.

## Reproduction

Use u=v-v0, distance r in Mpc, M=m-25-5 log10(r), K in km/s/Mpc. 20 of 21 nonblank Table 2 distances reproduce exactly from u/500 at displayed precision. NGC 3115 has v=600, v0=105, r=1.00; nominal reconstruction is 0.99. A 5 km/s difference is readily compatible with coarse velocity rounding (e.g. both velocities rounded to 5 km/s, and distances rounded to 0.01 Mpc); no correction is warranted. NGC 404 has u=40 but r and M blank; Hubble explains its exclusion from the individual luminosity comparison on p.172, because the peculiar-motion contribution may dominate. The counterfactual including it is intentionally not an advocated physical distance.

The full 22-object sample has mean apparent magnitude 10.5 and mean corrected velocity 16400/22=745.4545, reproducing the reported 745. The published mean distance 1.4 Mpc implies 532.47 using the unrounded mean velocity, consistent with the reported rounded 530. If instead the earlier reference mean M=-15.2 is used without intermediate rounding, the magnitude distance is 10^0.14=1.38038 Mpc and the corresponding K is 540.0341. This is a reconstruction of the rounded summary, not a discrepancy.

Printed Table 1 mean M=-15.479167 (rounds to -15.5), and using the displayed distances directly gives -15.483271. Removing the four bright Virgo members gives printed mean -15.175. Printed Table 2 mean for 21 objects is -15.3; calculation from u/500 gives -15.305536. Inclusion of NGC 404 at the mechanically predicted 0.08 Mpc gives -14.992350 for the 22-object mean, a shift of +0.313186 mag.

## Algebraic dependence of the two checks

Fix a cohort with positive u and a reference absolute magnitude M*. Let A and G be arithmetic and geometric means of u and mbar the mean apparent magnitude. The magnitude distance d*=10^((mbar-M*-25)/5). The aggregate mean-velocity check implies K_A=A/d*. Matching the mean absolute magnitude obtained from r_i=u_i/K to M* implies K_G=G/d*. Hence K_A/K_G=A/G >= 1 (AM-GM), with equality iff all u are equal. Their difference in implied absolute magnitude at common K is 5 log10(A/G). This is an algebraic dependence, not a statistical independence test, and only applies on the same cohort and reference. Hubble actually uses different cohorts and reference means, so these same-cohort calculations diagnose shared inputs rather than claiming his published checks are identical.

| Cohort | A | G | K_A at M*=-15.2 | K_G at M*=-15.2 | Jensen gap (mag) |
|---|---:|---:|---:|---:|---:|
| All 22 | 745.4545 | 627.2491 | 540.0341 | 454.4018 | 0.374905 |
| 21 with published r | 779.0476 | 715.0937 | 571.8450 | 524.9008 | 0.186005 |

For the actual 21-object comparison, matching the rounded Table 1 mean -15.5 exactly implies K=457.1695; matching the 20 non-Virgo Table 1 printed mean -15.175 gives 530.9788. On the counterfactual 22-object sample, matching -15.5 implies 395.7674. These are conditional mean-matching calibrations, not estimates of the modern Hubble constant or confidence intervals. Hubble compares the distributions, not just their means; we do not claim to reproduce a full distribution test.

## Scale nonidentification

If all distance calibrations are jointly rescaled by s>0, r' = s*r and K'=K/s preserve K*r and corrected velocities. Every derived absolute magnitude shifts by -5 log10(s); relative means, ranges and centered distributions remain unchanged if their reference magnitude calibration shifts consistently. Thus the relative luminosity agreement cannot identify the absolute distance scale without an external anchor. This is established distance-modulus algebra, not a novel cosmological claim. Hubble's earlier paper explicitly ties the distance scale to Cepheid calibration; modern distance measurements resolve that dependence using independent anchors.

## Verification and limitations

The JS function was executed before commit with assertions for cohort counts, distance closure, historical means, algebraic identities and exact mean matching (floating-point tolerances). Python independently recomputed the central numerical means, distance discrepancy and matching calibrations. No original notebooks, coordinates, solar-dipole refit, modern distance catalogue, uncertainty model or full selection model were examined. The NGC 404 inclusion, common-cohort reference and Virgo omission are explicitly chosen sensitivity tests; they do not show Hubble's original conclusion was invalid. No scholarly novelty asserted. The repository README index and open PR/issues were inspected; no indexed Hubble investigation found.

## Prior scholarship and next step

Historical context: https://www.mdpi.com/2075-4434/6/4/132 documents Slipher, Lundmark, Lemaître and the large historical distance errors; https://doi.org/10.1088/0264-9381/32/12/124002 reviews the history; https://doi.org/10.3847/1538-4357/adce78 discusses modern independent calibration and systematic uncertainties. The University of Chicago historical papers overview https://astro.uchicago.edu/~kent/fnal/history.html specifically identifies the shared luminosity calibration and the Virgo luminosity-function assumption. These precedents preclude claiming the general insight as new.

The Huntington's Astronomical Working Papers, mssHUB 1–1098, 1925–1929, https://www.huntington.org/collections/lib-msshub-1-1098-aspace-3c03ab28c44f87ce71b39925025bb6d0 , catalogue near-complete Cepheid paper documentation and a few cluster finding charts used in the velocity-distance calculation. This is a verified catalogue lead, not inspected working data. Next: identify specific Virgo and NGC 3115 records or reproduce the 24-object solar-motion fit using historically appropriate coordinates, keeping the two distance-provenance classes separate. No additional mean-only extension without new evidence.
