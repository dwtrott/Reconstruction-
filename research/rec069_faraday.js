// REC-069; run: node research/rec069_faraday.js
// Sources and scope in REC-069-faraday-lighthouse-focus.md. Coordinates [aside, up], mm.
function audit(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const P=[[20,28],[40,25],[0,21],[36,11]];
const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
const pairs=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)pairs.push([i,j,d2(P[i],P[j])]);
const center=[20,23],r2=404;
assert(d2(P[1],P[2])===4*r2&&P.every(p=>d2(p,center)<=r2),"one center");
const partitions=[];
for(let mask=1;mask<15;mask+=2){const groups=[[],[]];P.forEach((_,i)=>groups[(mask>>i)&1].push(i));const diameter2=g=>Math.max(0,...pairs.filter(([i,j])=>g.includes(i)&&g.includes(j)).map(x=>x[2]));partitions.push([groups,Math.max(...groups.map(diameter2))/4]);}
assert(Math.min(...partitions.map(x=>x[1]))===449/4,"two centers lower bound");
assert([P[0],P[2]].every(p=>d2(p,[10,24.5])<=449/4)&&[P[1],P[3]].every(p=>d2(p,[38,18])<=449/4),"two centers witness");
assert(Math.min(...pairs.map(x=>x[2]))===212,"three centers");
const historical=[.25,1].map(k=>1-(1+k)+Math.sqrt(k*(2+k)));
const R=6371000;
function fraction(h,k){
 const delta=Math.acos(R/(R+h)),alpha=(1+k)*delta;
 return 1-(alpha-Math.acos(Math.cos(alpha)/Math.cos(delta)))/delta;
}
const sphere=[10,50,152.4,1000].map(h=>[h,fraction(h,.25),fraction(h,1)]);
assert(historical[0]===.5&&Math.abs(historical[1]-(Math.sqrt(3)-1))<1e-14,"limit");
assert(sphere.every(a=>Math.abs(a[1]-.5)<.001&&Math.abs(a[2]-historical[1])<.001),"sphere comparison");
const december=[20,21].map(h=>({h,oldMax:Math.max(Math.abs(28-h),Math.sqrt(36**2+17**2)),radius:Math.sqrt(36**2+(h-11)**2)/2}));
return {pairs,partitions,optimalRadii:[Math.sqrt(r2),Math.sqrt(449)/2,Math.sqrt(212)/2,0],december,limitingFractions:historical,sphere,manufacturingSummary:{maxMeanAbs:21/19,maxRMS:Math.sqrt(25/19)}};
}
console.log(JSON.stringify(audit(),null,2));
