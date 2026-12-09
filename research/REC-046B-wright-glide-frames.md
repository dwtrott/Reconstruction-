# REC-046B — Wright's 1902 glides: recovering a count and separating reference frames

Date: 2026-12-09. Status: source-verified digitization correction and conditional kinematic pilot, no novelty claim.

## Selection and provenance
Follow-up to REC-046, but distinct from the 1901 calibration problem. Inspected current research directory, README, REC-046 and open issue/PR lists (both empty). The Jan 5 1902 Chanute enclosure is accessible as a low-resolution diagram at https://www.loc.gov/exhibits/dreamofflight/images/wb0069s.jpg (exhibition object 69, https://www.loc.gov/exhibits/dreamofflight/dream-achieve.html#obj069). It distinguishes the direction of natural wind, path of the machine and relative path. It is not a usable full raw wind-tunnel table; no numerical tunnel data were recovered from it.

Primary source: Wilbur Wright, *Experiments and Observations in Soaring Flight*, read 24 June 1903, advance printing August 1903, LOC Wright Papers item mss46706-04182, https://tile.loc.gov/storage-services/service/mss/mss46706/mss46706-04182/mss46706-04182.pdf . Printed pp. 9–11 (zero-based PDF indices 9–11) visually inspected. The machine-extracted text of p.10 available through the research interface reads 37 where the image clearly reads 375. Do not attribute this to the LOC catalogue or to a historical typographical error; it is a discrepancy in the extraction used here.

Corroboration: *The Aero Manual* (1909), p.29, https://upload.wikimedia.org/wikipedia/commons/6/6f/California_Digital_Library_%28IA_aeromanualmanual00londrich%29.pdf#page=49 , indexed text also reads 375 (page image retrieval failed; secondary transmission, not an independent tally). NPS National Register documentation https://npshistory.com/publications/wrbr/nr-wright-brothers-nmem-ad.pdf#page=18 similarly reports the count in searchable text. These corroborate the reading but cannot independently verify actual flight frequency.

## 1. Verified extraction discrepancy and conditional concentration bound
Printed p.10 gives more than 375 glides over the final six experimental days; the seasonal total is estimated at 700–1,000, with no complete record. The final days included especially productive days. Printed p.9 describes weather-dependent practice, more than 100 glides on a strong-wind day versus 20–30 on some light-wind days.

Let k and N be integers satisfying 376 <= k <= N and 700 <= N <= 1000. Then k/N >= 376/1000 = 37.6%, attained at (k,N)=(376,1000). The mean in the final six experimental days is at least 376/6 = 62 2/3 glides/day. If the corrupted extraction were accepted, it would only certify k >= 38, or 3.8% under the same total assumption. This comparison concerns lower bounds, not exact shares. Since N is a historical estimate rather than a verified hard maximum, 37.6% is conditional. No assumption that six experimental days are consecutive calendar days is needed. The data do not identify flight-by-flight learning rate, risk rate, or earlier active-day average. Selection by weather and improvement of machine/control make extrapolation inappropriate.

## 2. Two last-day glides, primary source p.11
| distance ft | duration s | ground descent angle deg | reported headwind mph |
|---:|---:|---:|---:|
| 156.5 | 6.5 | 5 | about 9 |
| 225 | 10.25 | 5 + 25/60 | about 9 |

The first landing distance was repeated twice out of four trials; only one reported time, not four independent observations. Treat distance as horizontal for the main illustrative reconstruction. If measured along the inclined straight trajectory, multiply horizontal speeds by cos(angle); the ambiguity changes these by less than 0.5%. Constant vector velocities are idealizations of averages. Let u be horizontal ground speed, w = u tan(theta) downward ground speed, H=9 mph horizontal headwind, and U unknown upward air speed. Then relative-to-air horizontal speed is u+H and downward speed is w+U. For a steady, unpowered straight glide with no acceleration and aerodynamic force balanced by gravity, the lift/drag ratio equals (u+H)/(w+U), provided w+U>0. Without those equilibrium assumptions this is only a kinematic ratio.

| glide | ground horizontal mph | ground ratio | relative ratio U=0 | relative ratio U=2 mph | U for equality |
|---|---:|---:|---:|---:|---:|
| 156.5 ft | 16.4161 | 11.4301 | 17.6965 | 7.3965 | 0.7874 mph |
| 225 ft | 14.9667 | 10.5462 | 16.8879 | 7.0095 | 0.8534 mph |

The equality U = H tan(theta) follows by cross multiplication; i.e., rising air parallel to the slope (in the opposite direction to travel) leaves the descent-angle ratio invariant. The two illustrative U values are countermodels, not estimates or assertions that these flows occurred. With unconstrained unknown upward velocity, the data do not identify intrinsic glide efficiency. Even if both glides shared one unknown U, their ratios vary continuously. Ground descent angle is not automatically the aerodynamic glide angle. Wright's own paper and the Jan 5 diagram recognize relative motion; this is a reconstruction of its implications, not a correction to his theory.

## 3. Arithmetic control, p.11
Wright reports approximately 30 lb resistance for 250 lb weight and 7° descent, and approximately 1.5 and 2 mechanical hp at 18 and 25 mph. His stated approximation gives 30*18/375=1.44 and 30*25/375=2.00 hp; the unrounded geometric calculation gives 250*tan(7°)=30.6961 lb. Both are compatible with the intended approximate precision (not an exact modern drag estimate). A resistance inferred from the angle is conditional on the relevant air-relative angle, not an independently measured force. Do not combine the 1901 glider figures from REC-046 with the 1902 glider as a single drag polar.

## Reproduction and next steps
Run node research/rec046b_glide_audit.js. Identical audit function executed in a JS isolate; assertions passed for exhaustive count enumeration, parallel-flow invariance, countermodels and power. Standalone Node execution of committed file not yet done. Original page images were sufficient to verify the numerical source readings, but complete raw flight log, air vertical velocity, distance convention and wind-tunnel measurement tables remain unrecovered. No new aerodynamic discovery or scholarly priority claim. Next: seek date-indexed flight logs and wind measurements rather than fitting a drag polar from selected record glides; if unavailable, retain these bounds and close the pilot.
