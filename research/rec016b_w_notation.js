// REC-016B: Petrie 1901, section 13. Run: node research/rec016b_w_notation.js
// Provisional transcription of the structured digital rendering (printed p. 10).
const assert = require('node:assert/strict');
const raw = {
'1':'40','2a':'52,62','2b':'61,62','3a':'42,53','3b':'42,43',
'4':'46-61','6':'46,53','8':'52,68','14':'46-58','19':'52-66',
'23':'61-63','25':'58-62,73','31':'65','37':'64','41':'63,64',
'42':'62-72','43':'59-66','47':'66-71','51a':'71-75','51b':'71-75',
'54':'72','55a':'72-78','55b':'72-78','60':'70-72','61':'73-79',
'62a':'75-79','62b':'77,78','71a':'78-80','80':'79,80','85':'78,80','90':'80'
};
const range = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
const parse = s => new Set(s.split(',').flatMap(p=>{
  const [a,b=a]=p.split('-').map(Number); return range(a,b);
}));
const literal=Object.fromEntries(Object.entries(raw).map(([k,s])=>[k,parse(s)]));
const core={...literal,'25':parse('58-62')};
const hull=Object.fromEntries(Object.entries(literal).map(([k,v])=>[k,new Set(range(Math.min(...v),Math.max(...v)))]));
const keys=Object.keys(raw);
const pairs=keys.flatMap((a,i)=>keys.slice(i+1).map(b=>[a,b]));
const overlap=(d,a,b)=>[...d[a]].filter(x=>d[b].has(x));
const supported=d=>pairs.filter(([a,b])=>overlap(d,a,b).length);
const cells=d=>Object.values(d).reduce((s,v)=>s+v.size,0);
const newPairs=(a,b)=>pairs.filter(([i,j])=>!overlap(a,i,j).length&&overlap(b,i,j).length);
assert.equal(keys.length,31);
assert.equal(pairs.length,465);
assert.deepEqual([cells(core),cells(literal),cells(hull)],[144,145,196]);
assert.deepEqual([supported(core).length,supported(literal).length,supported(hull).length],[114,119,136]);
assert.equal(newPairs(literal,hull).length,17);
assert.equal(newPairs(core,literal).length,5);
assert.deepEqual(overlap(hull,'25','54'),[72]);
assert.deepEqual(overlap(literal,'25','54'),[]);
assert.deepEqual(overlap(hull,'8','31'),[65]);
assert.deepEqual(overlap(literal,'8','31'),[]);
console.log({types:keys.length,pairs:pairs.length,cells:[cells(core),cells(literal),cells(hull)],compatible:[supported(core).length,supported(literal).length,supported(hull).length]});
console.log('Hull-only pairs (not supported by the encoded printed notation):',newPairs(literal,hull));
console.log('Pairs supported only by keeping W25 exceptional grade:',newPairs(core,literal));
console.log('All assertions passed.');
