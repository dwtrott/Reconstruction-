// REC-077. Data and arithmetic checks from Dyson et al. 1920 pp. 308–309, 331.
// Run: node research/rec077_eclipse.js
function audit(){
const rows=[
[11,[-18,-51,-46,-7,-4,-72,-43,-34],[0,-8,-3,2,17,16,1,3],[-19,-24,-23,-28,11,-19,-2,-15],[-7,8,-26,-4,-26,-18,-16,-13],[-32,2,-19,16,32,20]],
[5,[-45,-81,-38,-58,-60,-36,-62,-54],[-38,-54,-61,-30,-39,-73,-81,-54],[-42,16,-36,-32,-24,-33,-26,-25],[-23,-3,3,0,-19,3,-20,-8],[-31,-43,-29,-46,53,54]],
[4,[8,11,-8,-11,-11,-16,-18,-6],[119,104,103,98,111,119,124,111],[-1,3,-1,5,-4,23,8,5],[23,5,29,18,45,53,23,28],[-10,74,-11,83,75,84]],
[3,[-23,-11,-19,-5,-2,-2,-1,-9],[142,158,150,139,155,149,149,149],[14,9,28,10,-3,21,-1,11],[64,41,42,36,48,60,54,49],[-12,87,-20,100,88,102]],
[6,[-14,23,-9,-11,-13,13,-8,-3],[65,79,101,97,71,95,101,87],[2,-18,26,6,13,3,14,7],[22,36,33,26,41,21,32,30],[4,40,10,57,40,56]],
[10,[17,6,14,-18,-11,14,-1,3],[62,46,103,54,56,58,74,65],[17,-6,20,18,13,-2,15,11],[28,32,31,36,36,15,29,30],[9,32,-8,35,33,32]],
[2,[75,103,106,109,101,98,130,103],[1,25,-40,-9,-22,-14,-17,-11],[31,18,-16,22,-4,8,-6,8],[25,14,18,21,9,-3,27,16],[85,-9,95,-27,85,97]]
]; // p308: 4 series of 7 readings + printed mean; p309: predicted x,y, observed x,y as printed; p331: predicted and observed radial. All in hundredths of arcsec.
const assert=(a,m)=>{if(!a)throw Error(m)};
let misses=[],radial=[],normMatches=0,rawMatches=0,correctedMatches=0;
for(const [s,ex,ey,cx,cy,p] of rows){
 for(const [i,v] of [ex,ey,cx,cy].entries()){
  const sum=v.slice(0,7).reduce((a,b)=>a+b,0),res=sum-7*v[7];
  if(Math.abs(res)>3.5)misses.push([s,i,res]);
  assert(Math.abs(res)<=7,"rounded inputs and mean incompatible");
 }
 const [x,y,u,v,c,o]=p,uc=s===6?-u:u;
 assert(ex[7]-cx[7]===uc&&ey[7]-cy[7]===v,"mean subtraction");
 const d2=x*x+y*y,raw=x*u+y*v,fixed=x*uc+y*v;
 // Exact rounding to nearest integer: positive values, strict half-unit bounds.
 const inBin=(num,den2,target)=>num>=0&&(2*target-1)**2*den2<4*num*num&&4*num*num<(2*target+1)**2*den2;
 assert(inBin(d2,d2,c),"predicted magnitude");
 rawMatches+=Number(inBin(raw,d2,o));correctedMatches+=Number(inBin(fixed,d2,o));
 const n2=u*u+v*v;
 normMatches+=Number((2*o-1)**2<4*n2&&4*n2<(2*o+1)**2);
 radial.push([s,raw/Math.sqrt(d2)/100,fixed/Math.sqrt(d2)/100,o/100]);
}
assert(JSON.stringify(misses)==="[[11,1,4]]","mean audit");
assert(rawMatches===6&&correctedMatches===7&&normMatches===3,"projection audit");
// Even with rounding uncertainty in both printed vector components, the uncorrected star-6 projection cannot round to .56.
// t=x/y >= 3.5/40.5; with observed components >=9.5,56.5, projection increases over the admissible t interval
// because derivative numerator u-v*t is positive even for u=9.5,v=57.5,t=4.5/39.5.
assert(9.5*39.5>57.5*4.5,"monotonicity");
assert(4*(19*7+113*81)**2>113**2*4*(7*7+81*81),"uncorrected lower projection above 56.5"); // equivalent compare (19*7+113*81)/[2 sqrt(7²+81²)] > 56.5
const results=[175,87,0].map(a=>{
 const residual=rows.map(row=>175*row[5][5]-a*row[5][4]); // integer numerator, units 1/(175*100) arcsec
 const lo=Math.min(...residual),hi=Math.max(...residual);
 return {limb:a/100,max:Math.max(-lo,hi)/17500,offset:(lo+hi)/35000,offsetMax:(hi-lo)/35000};
});
assert(results[0].offsetMax===.14&&Math.abs(results[1].offsetMax-.2708)<1e-12,"offset comparison");
return {readings:196,means:28,misses,subtractions:14,rawMatches,correctedMatches,normMatches,radial,results,robustRadius:(results[1].offsetMax-results[0].offsetMax)/2};
}
console.log(JSON.stringify(audit(),null,2));
