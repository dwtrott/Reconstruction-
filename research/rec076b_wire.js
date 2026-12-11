// REC-076B: conditional provenance crosswalk and synthetic time warp.
const assert=(x,m)=>{if(!x)throw Error(m)};
const eq=(a,b)=>Math.abs(a-b)<1e-9;
function audit(){
 const H=21/7.5,V=1.8/1.5,g=2*H*V/(H+V),e=(H-V)/(H+V);
 assert(eq(H,2.8)&&eq(V,1.2)&&eq(g,1.68)&&eq(e,.4),"relative optimum");
 assert(eq(Math.abs(g/H-1),e)&&eq(Math.abs(g/V-1),e),"relative witness");
 const ga=(21+1.8)/(7.5+1.5);
 assert(eq(ga,38/15)&&eq(21-7.5*ga,2)&&eq(1.5*ga-1.8,2),"absolute witness");
 const lo=20.5/7.55,hi=1.85/1.45;
 assert(eq(lo,410/151)&&eq(hi,37/29)&&lo>hi,"disjoint rounded gains");
 assert(eq(8/5,1.6)&&eq(15/50,.3)&&eq(50/15,10/3),"scale");
 // Integrate the Fejer kernel by equally spaced periodic samples; exact
 // in exact arithmetic because all nonconstant Fourier modes are < N.
 function F(n,t){
  let a=0,b=0;
  for(let j=0;j<n;j++){a+=Math.cos(2*Math.PI*j*t);b+=Math.sin(2*Math.PI*j*t);}
  return (a*a+b*b)/n;
 }
 const warp=[];
 for(const n of [1,3,11,101]){
  const N=4*n+1;
  let sum=0,min=Infinity;
  for(let k=0;k<N;k++){const v=(1+F(n,k/N))/2;sum+=v/N;min=Math.min(min,v);}
  const peak=(1+F(n,0))/2;
  assert(eq(sum,1)&&min>=.5&&eq(peak,(n+1)/2),"warp");
  warp.push({n,integral:sum,peak});
 }
 // Synthetic collinear wire coordinates, not historical measurements:
 // q=[0,50,150] mm; delta=1 mm, G=50, h=1 second.
 const lower=Math.max(0,Math.abs(150-2*50+0)-4)/(50*1**2);
 assert(eq(lower,.92),"error-aware lower bound");
 return {H,V,g,e,ga,lo,hi,warp,syntheticLower:lower};
}
console.log(JSON.stringify(audit(),null,2));
