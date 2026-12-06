#!/usr/bin/env node
// REC-007: historical census accounting. Run: node research/rec007_vermont.js
"use strict";
const assert = require("node:assert/strict");
// 1907 Heads of Families, Vermont, printed pp. 9–10, county total rows.
// Columns: name, white males >=16, white males <16, white females,
// all other free persons, printed total, 1909 white total (indexed text).
// Enslaved column blank throughout these seven county total rows.
const rows = [
  ["Addison",1768,1656,2959,37,6420,6383],
  ["Bennington",3103,3205,5865,33,12206,12173],
  ["Chittenden",2251,1761,3252,23,7287,7264],
  ["Orange",2873,2765,4847,41,10526,10485],
  ["Rutland",3990,4098,7470,32,15590,15558],
  ["Windham",4416,4672,8426,58,17572,17514],
  ["Windsor",4004,4148,7543,45,15740,15695]
];
const sum = i => rows.reduce((s,r)=>s+r[i],0);
for (const [name,a,b,c,d,total,white1909] of rows) {
  assert.equal(a+b+c+d,total,name);
  assert.equal(a+b+c,white1909,name+" cross-edition");
}
const columns = [1,2,3,4,5,6].map(sum);
assert.deepEqual(columns,[22405,22305,40362,269,85341,85072]);
const earlier = [22435,22328,40505,255,16]; // 1907 p.8 historical summary
const earlyTotal=earlier.reduce((a,b)=>a+b,0);
assert.equal(earlyTotal,85539);
const revised=85425; // footnote 2
const detailed=columns[4];
assert.equal(earlyTotal-revised,114);
assert.equal(revised-detailed,84);
assert.equal(earlyTotal-detailed,198);
const change=[columns[0]-earlier[0],columns[1]-earlier[1],columns[2]-earlier[2],columns[3]-earlier[3]-earlier[4]];
assert.deepEqual(change,[-30,-23,-143,-2]);
assert.equal(change.reduce((a,b)=>a+b,0),-198);
const growth=base=>(154465/base-1)*100;
console.log(JSON.stringify({rows,columns,earlyTotal,revised,detailed,change,
  earlyToRevised:114,revisedToDetailed:84,earlyToDetailed:198,
  growth1800:{early:growth(earlyTotal),revised:growth(revised),detailed:growth(detailed)}},null,2));
