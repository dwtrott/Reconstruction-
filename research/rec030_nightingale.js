"use strict";
function audit(){
const rows=[
[8571,1,0,5,14,0,70],[23333,12,0,9,62,0,46],[28333,11,0,6,47,0,25],[28722,359,0,23,1500,0,96],[30246,828,1,30,3285,4,119],[30290,788,81,70,3122,321,277],[30643,503,132,128,1970,517,501],[29736,844,287,106,3406,1158,428],[32779,1725,114,131,6315,417,480],[32393,2761,83,324,10228,307,1200],[30919,2120,42,361,8228,163,1401],[30107,1205,32,172,4803,128,686],[32252,477,48,57,1775,179,212],[35473,508,49,37,1718,166,125],[38863,802,209,31,2476,645,96],[42647,382,134,33,1075,377,93],[44614,483,164,25,1299,441,67],[47751,189,276,20,475,694,50],[46852,128,53,18,328,136,46],[37853,178,33,32,564,105,101],[43217,91,18,28,253,50,78],[44212,42,2,48,114,5,130],[43485,24,0,19,66,0,52],[46140,15,0,35,39,0,91]];
// source: Granchetti et al. 2017, UNIÓN 51, p. 240 Fig.1 historical facsimile.
// row fields strength, disease/wounds/other counts, three printed rates in tenths.
// Blank wound cells interpreted as zero. Months sequential from April 1854.
const check=(b,m)=>{if(!b)throw Error(m)};
const compatible=(s,d,r)=>2*Math.abs(120000*d-r*s)<=s;
const ranges=rows.map(([s,...v],i)=>{
 let lo=1,hi=Infinity;
 for(let c=0;c<3;c++){
  let d=v[c],r=v[c+3];
  check(compatible(s,d,r),"rate mismatch "+i+" "+c);
  if(d){lo=Math.max(lo,Math.ceil(240000*d/(2*r+1)));hi=Math.min(hi,Math.floor(240000*d/(2*r-1)));}
  else check(r===0,"zero mismatch");
 }
 const ok=n=>v.slice(0,3).every((d,c)=>compatible(n,d,v[c+3]));
 check(lo<=s&&s<=hi&&ok(lo)&&ok(hi)&&!ok(lo-1)&&!ok(hi+1),"interval "+i);
 return [lo,hi];
});
const sum=a=>a.reduce((x,y)=>x+y,0);
const years=[0,12].map(i=>{
 const rs=rows.slice(i,i+12),rr=ranges.slice(i,i+12);
 const s=sum(rs.map(r=>r[0])),d=sum(rs.map(r=>r[1]));
 return {s,d,lo:sum(rr.map(r=>r[0])),hi:sum(rr.map(r=>r[1])),weighted:12000*d/s,unweighted:sum(rs.map(r=>12000*r[1]/r[0]))/12};
});
const [a,b]=years;
check(a.s===336072&&b.s===503359&&a.d===11157&&b.d===3319,"annual sums");
check(a.lo===335764&&a.hi===336299&&b.lo===502640&&b.hi===504502,"range sums");
const ratio=[b.d*a.lo/(a.d*b.hi),b.d*a.hi/(a.d*b.lo)];
let reversals=[];
for(let i=0;i<24;i++)for(let j=i+1;j<24;j++){
 const [s,d]=rows[i],[t,e]=rows[j];
 if((d-e)*(d*t-e*s)<0)reversals.push([i,j]);
}
check(reversals.length===9,"rank reversal count");
const matched=rows.slice(0,12).map(([s,d],i)=>{
 const [t,e]=rows[i+12];return [Math.sign(e-d),Math.sign(e*s-d*t)];
});
check(matched.filter(x=>x[0]>0).length===4&&matched.filter(x=>x[1]>0).length===3,"matched signs");
check(!compatible(30426,828,3285)&&!compatible(26722,359,1500),"bad extraction controls");
return {ranges,years,ratio,reversals,matched,countRatio:b.d/a.d,rateRatio:b.weighted/a.weighted};
}
console.log(JSON.stringify(audit(),null,2));
