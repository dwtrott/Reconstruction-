// REC-008C: printed-field consistency, not an estimator of true pitch.
const assert = require("node:assert/strict");
const cents = a => 1200*Math.log2(a/370);
const cEq = a => a*2**(3/12);
const bin = (v,d) => [v-0.5*10**(-d),v+0.5*10**(-d)];
const intersect = (...xs) => [Math.max(...xs.map(x=>x[0])),Math.min(...xs.map(x=>x[1]))];
const nonempty = x => x[0] <= x[1];
const inverseCents = s => 370*2**(s/1200);
const implied = (c,s) => intersect(bin(c,1).map(v=>v/2**(3/12)),bin(s,0).map(inverseCents));
const rows = [
 {name:"Berlin",table:435.5,d:1,catalog:435.5,c:517.9,s:282,summary:435.5},
 {name:"Baden",table:434.49,d:2,catalog:434.5,c:516.7,s:278,summary:434.5},
 {name:"St Petersburg",table:435.74,d:2,catalog:435.7,c:518.2,s:283,summary:435.7},
 {name:"Munich",table:435.06,d:2,catalog:436.1,c:518.6,s:285,summary:436.1}
];
for (const r of rows) {
 const i=intersect(bin(r.catalog,1),implied(r.c,r.s),bin(r.summary,1));
 const j=intersect(i,bin(r.table,r.d));
 assert(nonempty(i));
 assert.equal(nonempty(j),r.name!=="Munich");
 console.log(r.name, "catalog-compatible A",i,"with copy table",nonempty(j), "table cents",cents(r.table),"table EC",cEq(r.table));
}
const retained = [[435.5,1],[435.5,1],[435.3,1],[435.5,1],[434.97,2],[435.79,2],[434.95,2],[435.06,2],[435.74,2],[434.95,2],[435.49,2]];
const meanRange = rows => [0,1].map(k=>rows.reduce((t,[v,d])=>t+bin(v,d)[k],0)/rows.length);
const mean = rows => rows.reduce((t,[v])=>t+v,0)/rows.length;
const printed = bin(435.34,2);
const alternative=retained.map(([v,d])=>v===435.06?[436.1,1]:[v,d]);
assert(nonempty(intersect(meanRange(retained),printed)));
assert(!nonempty(intersect(meanRange(alternative),printed)));
console.log("copy table mean",mean(retained),meanRange(retained));
console.log("alternative mean",mean(alternative),meanRange(alternative));
console.log("Munich difference cents",cents(436.1)-cents(435.06));
console.log("Original standard difference Hz",435.45-435.4);
console.log("All assertions passed.");
