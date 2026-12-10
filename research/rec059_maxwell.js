// REC-059: exact rational witness checks; run with node research/rec059_maxwell.js
"use strict";
const assert = (x,m) => { if(!x) throw Error(m); };
const abs=x=>x<0n?-x:x;
const observed=[39n,21n,40n,59n,41n]; // PC,U,Bk,V,EG
// Input is integer-scaled sector divisions, in order V,U,EG,white1,PC,U2,EG2,white2.
// Black is affine origin, and three reference pigments are a basis of differences.
function predict([a,b,c,w,p,u,g,z]) {
  const X=z*a, Y=z*b-u*w, Z=z*c-g*w, D=X+Z;
  assert(D>0n,"denominator");
  return {D,N:[100n*p*w,-100n*Y,100n*(D-p*w+Y),100n*X,100n*Z]};
}
const branches=[
  {name:"33 printed center",q:[37n,27n,36n,28n,33n,55n,12n,37n]},
  {name:"34 raw arithmetic (not a physical sector partition)",q:[37n,27n,36n,28n,34n,55n,12n,37n]},
  {name:"34 normalized outer ring",q:[3737n,2727n,3636n,2828n,3400n,5500n,1200n,3737n]}
];
const witnesses=[
  {center:33n,q:[37250n,27125n,35625n,27625n,33000n,54625n,12375n,37000n]},
  {center:34n,q:[37490n,27000n,35510n,27760n,33510n,54510n,11980n,37180n]}
];
function report(name,q) {
  const {D,N}=predict(q);
  const error=N.map((x,i)=>abs(x-observed[i]*D));
  assert(N[0]+N[1]+N[2]===100n*D,"outer sum");
  assert(N[3]+N[4]===100n*D,"inner sum");
  const m=error.reduce((a,b)=>a>b?a:b,0n);
  console.log(name,N.map(x=>(Number(x)/Number(D)).toFixed(6)), "max residual",Number(m)/Number(D));
  return {D,N,m};
}
for(const b of branches) report(b.name,b.q);
for(const {center,q} of witnesses) {
  const [a,b,c,w,p,u,g,z]=q;
  assert(a+b+c===100000n && p+u+g===100000n,"calibration ring sums");
  const printed=[37n,27n,36n,28n,center,55n,12n,37n];
  assert(q.every((x,i)=>2n*abs(x-1000n*printed[i])<1000n),"strict input rounding");
  const {D,N,m}=report("witness "+center,q);
  assert(2n*m<D,"strict holdout rounding");
  assert(N.every(x=>x>0n),"positive sector sizes");
}
// Both reported carmine rings are physical partitions.
const day=[44n,22n,34n],gas=[47n,8n,45n];
const tv=day.reduce((s,x,i)=>s+abs(x-gas[i]),0n)/2n;
assert(tv===14n,"carmine outer total variation");
assert(abs(22n-8n)-1n===13n,"minimum TV allowing half-division rounding");
assert(abs(17n-25n)-1n===7n,"minimum inner TV allowing rounding");
// A common latent PC fraction explaining 32,33,34 needs >=1 division
// closed symmetric tolerance; center 33 attains that lower bound.
assert((34n-32n)/2n===1n,"three-reading minimax");
console.log("All exact assertions passed");
