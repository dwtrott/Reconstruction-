// REC-008: source: Ellis, History of Musical Pitch (1880), pp. 300-301.
// Run: node research/rec008_ellis.js (no dependencies).
const rows = [
  // harmonic, calculated Hz, Appunn Hz, printed corrected Hz, corrected decimal places
  [4,256.28,258.4,256.42,2],
  [5,320.30,323.1,320.64,2],
  [6,384.42,387.6,384.64,2],
  [8,512.56,516.7,512.75,2],
  [10,640.70,646.0,641.07,2],
  [14,896.98,905.0,898.10,2],
  [16,1025.12,1032.6,1024.7,1],
  [18,1153.26,1163.3,1154.4,1],
  [20,1281.40,1292.0,1282.1,1]
];
const pairs = [
  // printed labels abbreviated; Ellis Hz, McLeod Hz at 59 F
  ["1812 Conservatoire A",439.54,439.55],
  ["1818 Tuileries A",434.25,434.33],
  ["1820 Feydeau A",423.01,423.02],
  ["1789 Versailles A",395.79,395.83],
  ["Marloye nominal 256",255.96,255.98],
  ["Koenig nominal 256",256.30,256.31],
  ["Koenig nominal 320",320.30,320.37],
  ["Koenig nominal 384",384.43,384.44],
  ["Koenig nominal 512",512.55,512.55]
];
function audit() {
  const k=1-76/10000;
  const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
  const rms=a=>Math.sqrt(mean(a.map(x=>x*x)));
  const cents=(a,b)=>1200*Math.log2(a/b);
  const assert=(p,m)=>{if(!p) throw Error(m)};
  // Rounding of BOTH displayed columns (not exact equality).
  for(const [n,ref,raw,corr,d] of rows) {
    // Printed 5th harmonic is 320.30, not 320.35; retain rather than silently repair.
    assert(Math.abs(ref-n*64.07-(n===5?-0.05:0))<1e-8,'reference harmonic '+n);
    assert(Math.abs(raw*k-corr)<=0.05*k+0.5*10**(-d)+1e-8,'rounding '+n);
  }
  const rawRMS=rms(rows.map(x=>x[2]-x[1]));
  const correctedRMS=rms(rows.map(x=>x[3]-x[1]));
  const pairMax=Math.max(...pairs.map(x=>Math.abs(x[1]-x[2])));
  assert(rows.length===9&&pairs.length===9,'row counts');
  assert(correctedRMS<rawRMS/10,'RMS reduction');
  assert(pairMax<=0.08000001,'cross-instrument maximum difference');
  return {rawRMS,correctedRMS,meanRawCents:mean(rows.map(x=>cents(x[2],x[1]))),
    meanCorrectedCents:mean(rows.map(x=>cents(x[3],x[1]))),
    maxPair:pairMax,pairRMS:rms(pairs.map(x=>x[1]-x[2])),
    maxRecalc:Math.max(...rows.map(x=>Math.abs(x[2]*k-x[3]))),
    shiftCents:cents(k,1), corrected439:439*k,
    fitThroughOrigin:rows.reduce((s,x)=>s+x[1]*x[2],0)/rows.reduce((s,x)=>s+x[2]*x[2],0),
    rowErrorsCents:rows.map(x=>[x[0],cents(x[2],x[1]),cents(x[3],x[1])])};
}
if (typeof module !== "undefined") module.exports={rows,pairs,audit};
if (typeof require !== "undefined" && require.main === module) console.log(JSON.stringify(audit(),null,2));
