// REC-015: Syme (1821), pp. 25–30; Smithsonian IA wernersnomencla00wern.
// Run: node research/rec015_syme.js
// Internal dependency IDs only; generic color words and off-pilot IDs are boundary terms.
// Pearl Grey (12) has two alternatives, tested separately.
const deps = {
  1:[], 2:[1,9], 3:[1,9], 4:[1,9], 5:[1,9], 6:[1,9], 7:[1,9],
  8:[1,9], 9:[1,10,11,13], 10:[9], 11:[8], 12:[9], 13:[9],
  14:[9], 15:[9], 16:[9], 17:[23,9], 18:[23,16], 19:[23],
  20:[23], 21:[23], 22:[23], 23:[]
};
// Presence flags for animal, vegetable, mineral columns, not number of specimens.
const flags = [
  ...Array(8).fill("111"), "111","101","100","111","111","101","111","111",
  "101","111","101","101","111","011","111"
];
const ids=Object.keys(deps).map(Number);
function assert(b,msg){if(!b) throw Error(msg);}
function reach(start,g){
  const seen=new Set(), todo=[...g[start]];
  while(todo.length){const n=todo.pop(); if(!seen.has(n)){seen.add(n);todo.push(...g[n]);}}
  return seen;
}
for(const choice of [9,14]){
  const g={...deps,12:[choice]};
  const r=Object.fromEntries(ids.map(i=>[i,reach(i,g)]));
  const core=ids.filter(i=>r[9].has(i)&&r[i].has(9));
  const affected=ids.filter(i=>i===9||r[i].has(9));
  assert(core.join()==="8,9,10,11,13","SCC");
  assert(ids.filter(i=>r[i].has(i)).join()===core.join(),"other cycles");
  assert(affected.join()===Array.from({length:17},(_,i)=>i+2).join(),"affected");
  const edges=ids.reduce((s,i)=>s+g[i].length,0);
  console.log({choice,core,affected,edges});
}
const counts=[0,1,2].map(j=>flags.filter(f=>f[j]==="1").length);
assert(flags.length===23 && counts.join()==="22,17,22","reference counts");
assert(flags.filter(f=>f==="111").length===16,"complete triples");
console.log({counts,complete:16,occupied:61,total:69});
// Abstract scalar affine witness, NOT pigment optics, RGB or recovered proportions.
// Row equations after substituting the other four SCC members:
// ash=(68541+50*t)/(70625+250*t), t = integer percentage of brown in Smoke Grey.
// Compare t=5 and t=15, all other weights unchanged.
const vals=[5n,15n].map(t=>[68541n+50n*t,70625n+250n*t]);
assert(vals[0][0]*vals[1][1]!==vals[1][0]*vals[0][1],"distinct solutions");
for(const [num,den] of vals){
  assert(num>0n && num<den,"interior scalar");
  console.log("ash scalar",String(num)+"/"+String(den),Number(num)/Number(den));
}
console.log("All assertions passed.");
