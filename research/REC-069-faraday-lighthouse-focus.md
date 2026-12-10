# REC-069 — Faraday and Chance's lighthouse focal calibration (1860–61)

Date: 2026-12-10. Bounded archival reconstruction, not a claim of rediscovering unpublished optical laws.

## Question and sources

Can the historical shift from one nominal lenticular focus to component-specific focal positions be quantified without pretending that the surviving prescriptions are photometric observations? Separately, can Chance's sea-horizon coverage fractions be reproduced geometrically?

1. Michael Faraday, report to Trinity House, 19 October 1860, [Faraday3865](https://epsilon.ac.uk/view/faraday/letters/Faraday3865), GL MS 30108/5, ff.92–94 and 96, edited correspondence transcription. Four octants, trial comparison and lower-reflector revision. The editor identifies the board reading on 23 October.
2. Faraday, 3 December 1860, [Faraday3917](https://epsilon.ac.uk/view/faraday/letters/Faraday3917), LMA CLC/526/MS 30108/5, ff.150–152b. Birmingham experiments of 26–28 November. Editorial footnote locates working notes at ff.137–143; they were not inspected.
3. James Timmins Chance to Faraday, 12 December 1860, [Faraday3929](https://epsilon.ac.uk/view/faraday/letters/Faraday3929). Manufacturing delay and risk of destroying ribs when removing glass.
4. James Frederick Chance, *The Lighthouse Work of Sir James Chance, Baronet* (London, Smith, Elder, 1902), printed pp. 28, 40, 50, [US Lighthouse Society PDF, p.50](https://uslhs.org/sites/default/files/attached-files/The%20Lighthouse%20Work%20of%20Sir%20James%20T.%20Chance.pdf#page=59), [p.40](https://uslhs.org/sites/default/files/attached-files/The%20Lighthouse%20Work%20of%20Sir%20James%20T.%20Chance.pdf#page=49). Page 50 quotes the January 1861 report, citing Royal Commissioners' Report i.96; page 40 quotes Chance's January paper (i.97–101). A second PDF transcription [p.50](https://pharology.eu/resources/books/3%29%20The%20Lighthouse%20Work%20of%20Sir%20James%20T.%20Chance%2C%20Baronet.pdf#page=70) agrees. Both reproduce the same book; not independent observations. Page-image retrieval failed; these rows are text-crosschecked, not facsimile verified. The original commission volume has not been examined. Contemporary review: [Nature 67, 386–387 (1903)](https://doi.org/10.1038/067386a0). Royal Institution's [correspondence overview](https://www.rigb.org/explore-science/explore/collection/michael-faradays-correspondence) confirms the larger historical research program. No priority claim for our mathematical analysis.

## Recovered prescription sequence

Coordinates (aside toward panel, up above burner), mm, in one meridional section. Do not combine settings for different directions or apparatus without preserving their labels.

October Whitby nominal reflector pairings, upper/lower: I (30,20)/(50,20); II (30,28)/(50,20); III (0,38)/(50,9); IV (40,28)/(50,9). III reflectors aimed at dead level, I/II/IV at sea horizon; shared lenticular setting was nominally 28 mm above burner, with the comparison lens unable to be independently set. Later in the same letter Chance revised the lower-reflector focus to (40,25), used during night observations; the letter does not fully specify its assignment to individual octants. Keep nominal and revised values separate. The reported south lamp used 15 versus 13 pints in 12 h for the north lamp, and the lamps had different operating arrangements; reported visual comparisons do not identify optical efficiency or brightness ratios. The 1902 book p.28 reports the final Whitby South settings (upper reflector (30,28), lower (40,25), lenticular 27 or 28 mm with north-panel exception 25). These are not the Smalls settings.

December Birmingham: former lenticular common axial focus (0,28); central/upper best focus (0,20), lower ribs individually axial ~18–30 mm and common off-axis focus (36,11). Recommendation for Smalls central/upper 20 or 21 mm, lower (36,11), then separate 3 mm sea-horizon dip correction. Do not apply that correction again to January values, which already specify sea-horizon targets. Faraday warns that optimum depends on lamp/flame state and estimates upper limit 23–24 mm for central/upper before brightest light goes skyward. He reports a 107-foot level test and 19 ribs, 17 with error no greater than 1 mm and two no greater than 2 mm. Conditional on absolute errors measured on that reported scale, mean absolute error <=21/19 mm and RMS <=sqrt(25/19) mm; no individual readings recovered.

January Smalls, according to the 1902 quotation of the report after inspection 28 Jan 1861:

| Group | Aside | Up |
|---|---:|---:|
| Upper reflectors A |20|28|
| Lower reflectors B |40|25|
| Central/upper refractors C |0|21|
| Lower refractors D |36|11|

October's revised lower reflector and January B coincide numerically, but site and conditions differ. December's lower refractor and January D coincide as printed; do not infer that dip was omitted or that adjustments are otherwise identical. Chance's 12 Dec letter establishes that the process caused delay and involved irreversible removal of glass.

## Conditional mathematical compression audit

Treat the four nominal January target points as Euclidean vectors, with a freely assignable calibration center for each of k groups. Minimize maximum distance to the nearest center. This is a deliberately abstract geometric surrogate, NOT optical performance, ray-tracing, machining tolerance, photometric error or a reconstruction of an actual alternative lamp.

Squared distances AB=409, AC=449, AD=545, BC=1616, BD=212, CD=1396 (mm squared). Exact optimal squared radii for k=1,2,3,4 are 404, 449/4, 212/4, 0 respectively.

* k=1: BC supplies lower bound; midpoint (20,23) contains all four within radius sqrt(404) (D has squared distance 400).
* k=2: enumerate all seven unordered nonempty two-way partitions. Lower bound for a partition is one fourth of its largest within-cluster squared pair distance. Minimum 449/4; pairing AC and BD attains this with midpoints (10,24.5) and (38,18).
* k=3: pigeonhole requires at least one pair; closest is BD. Pair midpoint and two singleton centers attain the bound.
* k=4: exact.

For December alone, central/upper at (0,20) or (0,21) and lower (36,11) imply a best unrestricted common radius sqrt(1377)/2 or sqrt(1396)/2, respectively. The old axial (0,28) has max geometric discrepancy sqrt(1585) =39.812 mm in either case. No claim that the reported manufacturing error is directly comparable to this surrogate.

## Recovering Chance's horizon fractions

The 1902 book p.40 reproduces Chance's claim that dipping from the horizon by one quarter of its dip covers half the horizon-to-tower distance, and dipping by one full horizon dip covers 0.732 of that distance. These are historical results, not discoveries by this project. Reconstruct the geometry and specify the limiting assumption.

Take a spherical Earth radius R, lamp height h, horizon depression delta=acos(R/(R+h)). A ray at depression alpha=(1+k)delta intersects the near sea surface at central angle theta=alpha-acos(cos(alpha)/cos(delta)) (for the considered small positive angles). Derived from the triangle with sides R and R+h and sine rule, using the near intersection. Fraction of sea-surface arc covered *toward the tower* from the horizon is F=1-theta/delta. As h/R tends to zero, acos(cos((1+k)delta)/cos(delta))/delta tends to sqrt(k(2+k)), by the quadratic expansion of cos. Thus F tends to sqrt(k(2+k))-k. At k=1/4 this is 1/2; at k=1 it is sqrt(3)-1=0.7320508076. Both reproduce the historical fractions. At h=152.4 m (500 ft) and R=6371000 m, exact spherical arc fractions are approximately 0.50000598 and 0.73206462. The small difference from the limiting formula does not imply an error in the historical account; it may have used different distance conventions and approximations. Ignores refraction, wave height, visibility and beam intensity; not a navigation model. For direct use, do not substitute illumination fraction or luminous flux for geometric sea-surface coverage.

## Reproduction and limits

Run `node research/rec069_faraday.js`. Computational checks executed in a JavaScript runtime before upload; standalone Node execution not independently performed. The partition and squared-radius certificates are exact in integer/quarter-integer arithmetic; the spherical examples are floating-point checks, not interval-certified estimates. This pilot documents historical design practice and recovers the conditions under which a stated geometric rule follows; it does not identify lost optical measurements or establish a new optical law.

Next: inspect original commission volume I pp.90–102 and the Birmingham notebooks at LMA CLC/526/MS 30108/5, ff.137–143. Extract rib-level readings and focal geometry, if present, before attempting calibrated optical simulation. The 19-rib summary cannot identify per-rib errors. Pause further geometric extensions until new documentary evidence arrives.
