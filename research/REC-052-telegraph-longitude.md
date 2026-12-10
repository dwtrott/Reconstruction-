# REC-052 — Cambridge–Greenwich telegraphic longitude, 1853–1855

Status: completed bounded text-channel pilot; facsimile and full reduction pending. 2026-12-09.

## Provenance

- G. B. Airy, "On the Determination of the Longitude of the Observatory of Cambridge by means of Galvanic Signals", MNRAS 13 (1853), pp. 248–251, especially p. 251: https://academic.oup.com/mnras/article-pdf/13/8/248/8075405/mnras13-0248b.pdf . The indexed PDF text reports two nights, two reductions, the observer exchange, three transported chronometers (one comparison rejected).
- Airy's 1853 report addendum, independently accessible transcription at https://www.royalobservatorygreenwich.org/articles.php?article=1357 ; all seven numerical longitude entries and both signal counts match the MNRAS text. These accounts likely share the same underlying reduction; they are not independent measurements.
- Proceedings of the Cambridge Philosophical Society, vol. I, p. 146, 1854 meeting account: https://upload.wikimedia.org/wikipedia/commons/b/b5/Proceedings_-_Cambridge_Philosophical_Society_%28IA_proceedingscambr01camb%29.pdf#page=152 . Reports 151 and 139 signals, initial calculation 23.03 s, then pivot-form-corrected 22.70 s; earlier adopted value implied 23.54 s.
- MNRAS 15 (1855), Council report, Cambridge Observatory section: https://academic.oup.com/mnras/article-pdf/15/4/101/8079359/mnras15-0101.pdf#page=29 . Confirms 22.70 s and the pivot-form correction.
- Full Challis paper located bibliographically: Transactions of the Cambridge Philosophical Society 9 (1856), 487–514, https://upload.wikimedia.org/wikipedia/commons/8/85/Transactions_of_the_Cambridge_Philosophical_Society_%28IA_transactionsofca09camb%29.pdf ; confirmed by society index https://www.cambridgephilosophicalsociety.org/files/archives/author-index-to-proceedings-of-the-cambridge-philosophical-society-volumes-1-to-50-%281843-1954%29.pdf#page=24 . Full reduction not retrieved in this pilot. Screenshot retrieval failed for all attempted PDF pages, so numeric readings are cross-checked text, not visually verified facsimiles.
- Related established historical scholarship: Michael Kershaw (2014), on the Paris–Greenwich measurements, DOI https://doi.org/10.1017/S0007087413000988 ; see also Imperial Science preview https://api.pageplace.de/preview/DT0400.9781108906050_A45556744/preview-9781108906050_A45556744.pdf#page=30 , note 36 identifies Cambridge University Library RGO 6/633 (Cambridge and Edinburgh telegraphic arrangements). These are leads, not inspected original correspondence. No novelty claim.

## Data (seconds of time east of Greenwich, Cambridge England)

| Reduction | May 17 (145 signals) | May 18 (134 signals) | Printed mean |
|---|---:|---:|---:|
| A: almanac clock stars | 22.953 | 22.978 | 22.966 |
| B: common stars | 22.903 | 22.988 | 22.946 |

Printed combined mean 22.956. Dunkin and Todd exchanged stations on the second night. The two methods reuse the same signal observations, not 558 independent signals. The Proceedings gives counts 151 and 139 rather than 145 and 134, a gap of 6 and 5 (11 total). Different inclusion/reduction stages could account for this; not evidence of erroneous deletion. No raw logs inspected.

## Exact conditional reconstruction

Work in integer milliseconds. A simple additive two-method/two-night model y[m,d]=mu+a[m]+b[d] (including any common night-specific observer difference) implies interaction contrast R=y[A,17]-y[A,18]-y[B,17]+y[B,18]=0. In fact R=60 ms. The A–B contrast reverses from +50 to -10 ms; the night shift is +25 ms for A versus +85 ms for B.

For residuals bounded by t in absolute value, |R|<=4t by triangle inequality. Subtract R/4 times the sign vector (+,-,-,+) from the observations to construct an additive fit: [22938,22993,22918,22973]. Thus the exact minimax residual is 15 ms. Under independent closed nearest-ms rounding cells, R lies in [58,62] ms, and the optimum is between 14.5 and 15.5 ms, both endpoints attainable in the closed interval model. This establishes incompatibility with rounding alone, not significance or attribution to a specific mechanism.

Equal-night means of the printed values are 22.9655 and 22.9455 s, both compatible with the printed means; grand mean 22.9555 s. Signal-count weighted means are 22.965007 and 22.943824 s. Even allowing +/-0.0005 s rounding on both daily values and published means, weighted B is disjoint from the printed B mean. Weighted A narrowly overlaps. This is evidence against simple count weighting for B, not proof of the entire original reduction procedure.

In the stylized swapped-observer model y1=L+beta, y2=L-beta (stable observer difference; other errors absent), equal-night weights eliminate beta. Count weights leak (145-134)/279 beta = 11/279 beta (~3.94%). The interaction above means this idealized common-offset model cannot explain all four observations. The aggregate count-weighted mean of the four printed cells is 22.95441577 s; the equal-night mean is 22.9555 s. Neither is a new estimate of the true longitude.

## Later revision is not recoverable by averaging alone

The later 22.70 s result is 256 ms (3.84 arcseconds of longitude) below Airy's printed 22.956 s. With nearest rounding at each published precision, the revision magnitude lies in [250.5,261.5] ms. Even the lowest of the four earlier values is 22.903 s. After rounding intervals, any convex combination of the original four cells is at least 197.5 ms above the later result. Thus reweighting alone cannot reproduce the revision. The Proceedings separately documents 23.03 to 22.70 s in Challis's calculation (330 ms); do not equate that 330 ms change with the 256 ms cross-publication difference. The contemporary sources explicitly attribute the later correction to transit-pivot shape; the full numerical mechanism has not been reconstructed.

## Verification and limitations

Run node research/rec052_telegraph.js. The audit function was executed with assertions in a JavaScript runtime before committing; standalone Node execution not performed. No independent raw observational reconstruction, probability claim, modern coordinate comparison, or scholarly novelty claim. The choice of a crossed additive model is our diagnostic, not a claim about the astronomers' complete model. The pilot is deliberately confined to Cambridge, England; do not conflate it with Cambridge, Massachusetts in transatlantic longitude records.

Next: retrieve Challis 1856 pp. 487–514, especially the pivot corrections and individual signal bookkeeping; reconcile the count gap before attributing it to exclusions. If inaccessible, pause rather than invent a repair.
