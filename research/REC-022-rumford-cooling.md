# REC-022 — Rumford's 1798 cooling curve: a certified single-rate obstruction

Date: 2026-12-07. Status: bounded pilot; model audit, not a new thermodynamic discovery.

## Evidence and provenance
Benjamin Count of Rumford, "An Inquiry concerning the Source of the Heat which is excited by Friction," Philosophical Transactions 88 (1798), pp. 80–102, read January 25. Primary facsimile: https://academicweb.nd.edu/~powers/ame.20231/thompson1798.pdf#page=6 . Visually inspected PDF pages 6–7 (printed pp. 85–86) on 2026-12-07. The starting air and cylinder temperature was 60 F. After 30 minutes of friction, the thermometer read 130 F, then the author recorded the following cooling readings. Treat the first 130 reading as time zero, as does the secondary Harvard Case Histories table. The initial ambient temperature is documented; constancy throughout cooling is an assumption, not a measured fact.

Time (min): 0, 4, 5, 7, 12, 14, 16, 20, 24, 28, 31, 34, 37.5, 41.
Temperature (F): 130, 126, 125, 123, 120, 119, 118, 116, 115, 114, 113, 112, 111, 110.

Cross-check: https://www.pctresources.com/Public/harvardcasehistoriesvol1.pdf#page=199 (printed p. 179; search-extracted table, image not inspected); all 14 values agree. Also https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-106970/ (OCR of same publication; not independent experimental evidence). Catalogue: https://www.si.edu/object/siris_sil_774186 .

## Model and proof
Test T(t)=A+C exp(-kt), C>0, k>=0. Allow the initial reading to vary within the same uniform absolute error d as all other readings. The half-degree rounding assumption is a hypothetical tolerance, not a claim about instrument calibration. For known A and positive excess intervals, pair i<j implies
 log((T_i-A-d)/(T_j-A+d))/(t_j-t_i) <= k <= log((T_i-A+d)/(T_j-A-d))/(t_j-t_i).
All pair bounds plus k>=0 are sufficient as well: for any such k the intervals [(T_i-A-d) exp(k t_i), (T_i-A+d) exp(k t_i)] intersect pairwise, hence share a common C. This gives a one-dimensional monotone feasibility test.

At A=60 and d=0.5, the 0–7 minute pair alone requires k>=0.01289812/min, while 20–41 requires k<=0.00629847/min. Inconsistent.

A separate exact certificate uses t=0,14,28, since exponential excess must have middle value squared equal to the product of endpoints. For any fixed A<109.5, all relevant excesses positive, half-degree rounding implies the product is at least (129.5-A)(113.5-A) and the middle square at most (119.5-A)^2. The difference is 418-4A, positive for A<104.5. Thus even an uncertain constant ambient anywhere in, e.g., [55,65] cannot make the three readings compatible. At A=60 the three points alone require d >= 299/242 = 1.235537 F (expand (70-d)(54-d) <= (59+d)^2).

## Certified minimax error
All 91 pairs, numerical bisection: minimum maximum error approx 1.70666949 F, k approx 0.00845167428/min, C approx 68.29333051 F. Active readings 0,12,41. Exact bracket 1.7066 < d* <= 1.7067 F. Lower certificate: at d=1.7066, ((70-d)/(60+d))^29 > ((60+d)/(50-d))^12, so the two pair constraints are inconsistent. Verified with integer powers. Upper witness C=68.29333, exp(-k/2)=0.995783079 (both exact terminating rationals); all 14 residual inequalities at d=1.7067 verified by integer arithmetic, because 2t is integral. No optimizer assumption enters the bracket.

Code: rec022_rumford.js, Node standard library only. Executed the source in a JS isolate with a minimal assert shim; all exact and numerical checks passed. Standalone Node invocation not separately tested.

## Interpretation and limitations
The data are inconsistent with a constant-ambient, single-exponential lumped model at half-degree tolerance. This is a model rejection conditional on the reported readings and exact times, not rejection of Newtonian heat transfer. Thermal gradients, heat exchange with the attached apparatus, ambient changes, or thermometer effects are plausible alternatives, not identified mechanisms. Rumford explicitly recognized nonuniform temperature on p. 86. The observations do not establish energy lost during the preceding driven heating phase, and the best fit must not be extrapolated to infer a mechanical equivalent of heat. The Harvard case history already reproduces the data and discusses cooling losses; a focused literature search did not establish novelty of the specific certified bound. No new experimental data or historical manuscript recovered.

Next: inspect Rumford's 1804 cooling investigations (printed p. 86 onward, https://upload.wikimedia.org/wikipedia/commons/7/70/Philosophical_Transaction_Of_The_Royal_Society_Part-i%281804%29_%28IA_dli.ernet.26955%29.pdf#page=103 ) for explicit cooling-law hypotheses and independent test series before attempting a multi-compartment interpretation. This pilot is complete.
