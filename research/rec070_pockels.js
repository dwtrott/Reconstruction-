// REC-070: exact arithmetic for displayed values, not uncertainty estimates.
// Run: node research/rec070_pockels.js
const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const x = [0,5,10,15,20,25,30], y = [17,17,17,17,12,8,3];
// Affine witness: chord + 3.5, endpoints overshoot by 3.5.
const a6 = x.map(v => 123 - 14*v/5);
const max = a => Math.max(...a);
assert(max(a6.map((v,i)=>Math.abs(v-6*y[i])))===21, "affine witness");
assert(2*y[3]-y[0]-y[6]===14, "affine lower certificate");
const hinge4 = x.map(v=>67-18*Math.max(0,(v-15)/5));
assert(max(hinge4.map((v,i)=>Math.abs(v-4*y[i])))===1, "hinge witness");
assert(Math.abs(y[4]-2*y[5]+y[6])===1, "fixed-knot lower certificate");
// Contact angles in half-degree units. Intervals preserved.
const rows = [
 {name:"window",u:[54,50,44,54],a:[[6,8],[2,4],[0,0],[2,2]]},
 {name:"coverslip",u:[66,50,58,48],a:[[2,2],[2,2],[4,4],[3,3],[0,0]]}
];
const sum = a=>a.reduce((s,v)=>s+v,0);
for(const r of rows){
 const gap=Math.min(...r.u)-max(r.a.map(v=>v[1]));
 const pairs=r.u.flatMap(v=>r.a.map(w=>v-w[1]));
 assert(pairs.every(v=>v>=gap),"pair order");
 console.log(r.name,{comparisons:pairs.length,minGap:gap/2,unheatedMean:sum(r.u)/2/r.u.length,heatedMean:[sum(r.a.map(v=>v[0]))/2/r.a.length,sum(r.a.map(v=>v[1]))/2/r.a.length]});
}
assert(Math.min(...rows[0].u)-max(rows[0].a.map(v=>v[1]))===36,"window gap");
assert(Math.min(...rows[1].u)-max(rows[1].a.map(v=>v[1]))===44,"coverslip gap");
const u=rows.flatMap(r=>r.u), a=rows.flatMap(r=>r.a);
assert(u.length*a.length===72 && u.every(v=>a.every(w=>v>w[1])),"pooled order");
assert(Math.min(...u)-max(a.map(v=>v[1]))===36,"pooled gap");
console.log({affineMinimax:21/6,fixedKnotMinimax:1/4,pooledComparisons:72,pooledMinGap:18});
