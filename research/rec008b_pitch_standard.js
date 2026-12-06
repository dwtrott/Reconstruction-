// REC-008B: historical pitch standard copies. Source: Ellis 1880 pp.323–324,329;
// 1878 Nature 18:381–383 (indexed scan text, not visually verified).
// Run: node research/rec008b_pitch_standard.js
"use strict";
function audit() {
  const copies = [
    ["Secretan","Berlin",435.50],["Secretan","Society of Arts Paris purchase",435.50],
    ["Secretan","Broadwood 1859",435.30],["Secretan","Broadwood 1867",435.50],
    ["Secretan","Baden",434.49],["Secretan","Ellis modele",434.97],
    ["Secretan","Ellis larger copy",435.79],["Secretan","Stone",434.95],
    ["other","Munich",435.06],["other","St Petersburg",435.74],
    ["other","Koenig",434.95],["other","Goumas",435.49]
  ];
  const mean = a => a.reduce((s,x)=>s+x,0)/a.length;
  const round2 = x => Math.round(x*100)/100;
  const check = (b,msg) => { if(!b) throw Error(msg); };
  const kept=copies.filter(r=>r[1]!=="Baden").map(r=>r[2]);
  const secretan=copies.filter(r=>r[0]==="Secretan"&&r[1]!=="Baden").map(r=>r[2]);
  const m7=mean(secretan),m11=mean(kept),m12=mean(copies.map(r=>r[2]));
  check(copies.length===12 && secretan.length===7 && kept.length===11,"counts");
  check(round2(m7)===435.36,"published seven-copy mean");
  check(round2(m11)===435.34,"published eleven-copy mean");
  const old=439, sameCopy=435.3, k=0.9924;
  const corrected=old*k, provisional1878=old*(1-1/123);
  const crystal=458*k;
  check(Math.abs(corrected-435.6636)<1e-9,"correction");
  check(Math.abs((439.59-4.125)-435.465)<1e-9,"first original estimate");
  check(Math.abs((434.44+0.875)-435.315)<1e-9,"alternative original estimate");
  check(Math.abs((439.5-4.1)-435.4)<1e-9,"Hipkins estimate");
  // Rounded whole-Hz input 458 may cover [457.5,458.5); rounded output 454.6
  // is possible, although the printed central values round differently.
  check(457.5*k<454.65 && 458.5*k>454.55,"Crystal Palace rounding overlap");
  return {copies,m7,m11,m12,exclusionEffect:m11-m12,
    selectedRange:Math.max(...kept)-Math.min(...kept),
    selectedMedian:[...kept].sort((a,b)=>a-b)[5],
    alternativeMunichMean:m11+(436.1-435.06)/11,
    old,sameCopy,corrected,provisional1878,residual:corrected-sameCopy,
    observedChange:old-sameCopy,accountedFraction:(old-corrected)/(old-sameCopy),
    cents:1200*Math.log2(old/sameCopy),crystal,
    originalOtherThreeMean:mean([435.465,435.315,435.53])};
}
if(typeof module!=="undefined") module.exports={audit};
if(typeof require!=="undefined" && require.main===module) console.log(JSON.stringify(audit(),null,2));
