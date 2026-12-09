// REC-036: exact integer / rational arithmetic; node research/rec036_argon.js
const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const a = [23103,23100,23102], n = [23001,22990,22987,22985,22987]; // 0.1 mg
assert(Math.round(a.reduce((s,v)=>s+v,0)/a.length)===23102,"air mean");
assert(n.reduce((s,v)=>s+v,0)===22990*5,"chemical mean");
const gaps=a.flatMap(x=>n.map(y=>x-y));
assert(Math.min(...gaps)===99 && Math.max(...gaps)===118,"method gaps");
// Densities in units 1e-5 g/L; fraction in units 1e-6.
const A=125720n,N=125110n,R=178180n,P=11860n,den=1000000n;
const corners=(x,d)=>[x-d,x+d];
const less=(a,b)=>a[0]*b[1]<b[0]*a[1];
const f=[],res=[];
for(const a of corners(A,5n))for(const n of corners(N,5n))for(const r of corners(R,5n)){
  f.push([a-n,r-n]);
  for(const p of corners(P,5n))res.push((n-a)*den+p*(r-n));
}
const lo=f.reduce((a,b)=>less(a,b)?a:b), hi=f.reduce((a,b)=>less(a,b)?b:a);
const rl=res.reduce((a,b)=>a<b?a:b), rh=res.reduce((a,b)=>a>b?a:b);
assert(hi[0]*den<(P-5n)*hi[1],"disjoint fractions");
assert(rl===9144850n && rh===29675550n,"residual limits");
assert(lo[0]*120n>lo[1],"Cavendish ceiling below density range");
const ratio=([x,y])=>Number(x)/Number(y);
const loss=([x,y])=>[120n*x-y,120n*x];
const mid=(N-A)*den+P*(R-N);
console.log(JSON.stringify({
  pair_count:gaps.length, gap_mg:[Math.min(...gaps)/10,Math.max(...gaps)/10],
  density_fraction:[ratio(lo),ratio([A-N,R-N]),ratio(hi)],
  volume_fraction:[Number(P-5n)/1e6,Number(P+5n)/1e6],
  residual_g_L:[Number(rl)/1e11,Number(mid)/1e11,Number(rh)/1e11],
  conditional_missing_fraction_min:{density:ratio(loss(lo)),volume:ratio(loss([P-5n,den]))}
},null,2));
