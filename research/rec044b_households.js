// REC-044B: hand-transcribed summaries; source locations in companion note.
const assert = require('node:assert/strict');
// id, printed equivalent days, cost tenths of cents/day, protein g/day, Calories/day
const rows = [[159,30,163,119,3235],[161,34,145,101,3590],[166,39,207,126,3625],[180,41,196,121,3590]];
const pct=(a,b)=>100*(b/a-1);
for (let i=0;i<4;i+=2) {
  const a=rows[i],b=rows[i+1];
  const out={pair:[a[0],b[0]],metrics:[]};
  for(let j=2;j<5;j++) {
    const scale=j===2?10:1;
    out.metrics.push({normalizedPct:pct(a[j],b[j]),impliedTotals:[a[j]*a[1]/scale,b[j]*b[1]/scale],totalPct:pct(a[j]*a[1],b[j]*b[1])});
  }
  // Cost differences in twentieths of a cent; bounds exact integer arithmetic.
  const d=2*(b[2]*b[1]-a[2]*a[1]), w=a[1]+b[1];
  out.costDifferenceBoundsCents=[(d-w)/20,(d+w)/20];
  assert.deepEqual([d-w,d+w],i===0?[16,144]:[-154,6]);
  console.log(JSON.stringify(out));
}
const a=rows[2], b=rows[3];
const e=b[4]*b[1]-a[4]*a[1], p=b[3]*b[1]-a[3]*a[1];
assert.deepEqual([e-200,e+200],[5615,6015]);
assert.deepEqual([p-40,p+40],[7,87]);
assert.deepEqual([b[4]-a[4]-5,b[4]-a[4]+5],[-40,-30]);
assert.deepEqual([b[3]-a[3]-1,b[3]-a[3]+1],[-6,-4]);
assert.equal(55+24+21+18,118);
assert.equal(50+24+21+18,113);
assert.equal(60+24+21+18,123);
console.log({lunchSensitivityExact:118/113,lunchSensitivityPrinted:117/113});
