// REC-020C: source reconciliation and independent denominator sensitivity.
// Run: node research/rec020c_snow_denominators.js
const assert = require('node:assert/strict');
// Simon (1856), Table III, pp. 22-23, Lambeth rows.
// [S&V houses, S&V population, Lambeth houses, Lambeth population]
const rows = [
 ['Waterloo 1',438,3548,1474,11939],
 ['Waterloo 2',864,7171,1510,12533],
 ['Lambeth Church 1',415,3113,2117,15878],
 ['Lambeth Church 2',1124,7868,2289,16023],
 ['Kennington 1',2586,15775,444,2708],
 ['Kennington 2',1206,7874,986,5620],
 ['Brixton',310,1922,1509,9356],
 ['Norwood',0,0,160,1066],
 ['Streets without deaths',1134,7711,1274,8663]
];
const sum = rows[0].slice(1).map((_,i)=>rows.reduce((s,r)=>s+r[i+1],0));
assert.deepEqual(sum,[8077,54982,11763,83786]);
// Simon Table II p.21 / Snow Table III p.253: S&V district populations,
// including the unidentified-house row. Only Lambeth differs in this column.
const snow = [19617,18638,57884,25039,31940,54982,18390,23472,14951,2712];
const simon = snow.map((n,i)=>i===5?44982:n);
assert.equal(snow.reduce((a,b)=>a+b,0),267625);
assert.equal(simon.reduce((a,b)=>a+b,0),257625);
const choices = [
 ['Simon printed',257625,171528],
 ['Snow district totals',267625,171528],
 ['Registrar-General (Snow)',266516,173748],
 ['Simon supplementary estimate',268171,166906]
];
const ratio=(a,b,p,q)=>[BigInt(a)*BigInt(q),BigInt(b)*BigInt(p)];
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const f=a=>Number(a[0])/Number(a[1]);
const bound=(a,b,u,p,q)=>[ratio(a,b+u,p,q),ratio(a+u,b,p,q)];
const results=choices.map(([name,p,q])=>({name,early:bound(1263,98,22,p,q),late:bound(2443,313,601,p,q)}));
let count=0;
for(const e of results) for(const l of results) {
 assert.equal(cmp(e.early[0],l.late[1]),1);
 count++;
}
const minEarly=results.map(r=>r.early[0]).sort(cmp)[0];
const maxLate=results.map(r=>r.late[1]).sort(cmp).at(-1);
console.log('Lambeth subtotals:',sum);
console.log('District totals (Simon, Snow):',257625,267625);
for(const r of results) console.log(r.name,r.early.map(f),r.late.map(f));
console.log('Independent denominator pairs verified:',count);
console.log('Worst-case early lower / late upper:',f(minEarly),f(maxLate));
console.log('Minimum relative decline:',1-f(maxLate)/f(minEarly));
// Two REC-020 Table III printed rate discrepancies (deaths per 10,000).
console.log('Lambeth S&V:',176*10000/54982,'printed 32.8');
console.log('Wandsworth Lambeth:',10000/3870,'printed 3.3');
