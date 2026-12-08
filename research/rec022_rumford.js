// REC-022: Rumford 1798, pp. 85–86, experiment 1.
// Run with node research/rec022_rumford.js (no dependencies).
const assert=require("node:assert/strict");
const t=[0,4,5,7,12,14,16,20,24,28,31,34,37.5,41];
const T=[130,126,125,123,120,119,118,116,115,114,113,112,111,110];
// For A=60 and uniform error d, log-excess intervals must admit a line.
function bounds(d,A=60){
  let lo=0,hi=Infinity,lp,hp;
  for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){
    const l=Math.log((T[i]-A-d)/(T[j]-A+d))/(t[j]-t[i]);
    const h=Math.log((T[i]-A+d)/(T[j]-A-d))/(t[j]-t[i]);
    if(l>lo){lo=l;lp=[t[i],t[j]]}
    if(h<hi){hi=h;hp=[t[i],t[j]]}
  }
  return {lo,hi,lp,hp};
}
assert(bounds(.5).lo>bounds(.5).hi);
// Exact three-point rounding obstruction at t=0,14,28:
// (129.5-A)(113.5-A)-(119.5-A)^2=418-4A.
assert(259n*227n-239n**2n===1672n);
assert(418-4*60===178);
// Exact lower minimax bracket: d=1.7066; incompatible pair slopes
// at (0,12) and (12,41). Denominator 10000 cancels.
const d=17066n,x=700000n-d,y=600000n+d,z=500000n-d;
assert(x**29n*z**12n>y**41n);
// Exact upper bracket: d=1.7067; explicit rational curve
// T(t)=60+(6829333/100000)*(995783079/1000000000)^(2t).
const a=6829333n,b=100000n,q=995783079n,r=1000000000n;
for(let i=0;i<t.length;i++){
 const n=BigInt(2*t[i]),den=b*r**n;
 const diff=a*q**n-BigInt(T[i]-60)*den;
 assert((diff<0n?-diff:diff)*10000n<=17067n*den);
}
let l=0,h=4;
for(let i=0;i<60;i++){const m=(l+h)/2,B=bounds(m);if(B.lo<=B.hi)h=m;else l=m;}
console.log(JSON.stringify({observations:t.length,halfDegree:bounds(.5),minimax:h,active:bounds(h),exactBracket:[1.7066,1.7067],witness:t.map(v=>60+68.29333*.995783079**(2*v))},null,2));
