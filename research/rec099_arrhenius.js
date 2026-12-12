// REC-099. Run: node research/rec099_arrhenius.js
"use strict";
function audit(){
 const check=(x,msg)=>{if(!x)throw Error(msg)};
 // Upper band boundary, land fraction per thousand, land/ocean/mean factor
 // in thousandths, annual K=1.5 temperature in hundredths (null if missing).
 // Source: Arrhenius (1896), pp. 275, 266.
 const rows=[
 [70,721,899,775,864,352],[60,558,924,763,853,362],
 [50,529,1057,813,942,365],[40,429,1177,939,1041,352],
 [30,388,1296,1009,1120,347],[20,242,1308,1017,1087,325],
 [10,233,1031,903,933,315],[0,242,970,867,892,315],
 [-10,225,1056,932,960,320],[-20,233,1279,979,972,327],
 [-30,125,1152,958,982,352],[-40,25,860,837,838,370],
 [-50,9,749,719,719,null]];
 const num=([lat,p,a,b])=>p*a+(1000-p)*b;
 const bad=rows.filter(r=>Math.abs(num(r)-1000*r[4])>500);
 check(bad.length===1&&bad[0][0]===-20,"unique nominal discrepancy");
 const r=bad[0];
 check(num(r)===1048900&&num(r)-1000*r[4]===76900,"exact weighted value");
 check(r[4]<Math.min(r[2],r[3]),"convex hull obstruction");
 // Input rounding intervals, closed: denominator 2000 for fraction and factors,
 // denominator 4e6 for product. Monotone in each argument on this box.
 const lo=465*2557+1535*1957, hi=467*2559+1533*1959;
 check(lo===4193000&&hi===4198200,"exact extrema");
 check(lo/4e6>(972+.5)/1000,"rounding cannot reconcile");
 const products=[-3.2,3.27].flatMap(t=>[t*r[2]/1000,t*r[3]/1000]);
 check(JSON.stringify(products.map(x=>Math.round(x*10)/10))===JSON.stringify([-4.1,-3.1,4.2,3.2]),"four independent printed product checks");
 const area=lat=>Math.sin(lat*Math.PI/180)-Math.sin((lat-10)*Math.PI/180);
 const mean=(rs,mode)=>rs.reduce((s,r)=>s+area(r[0])*(mode==="recomputed"?num(r)/1e6:mode==="one-repair"&&r[0]===-20?1.049:r[4]/1000),0)/rs.reduce((s,r)=>s+area(r[0]),0);
 const north=rows.filter(r=>r[0]>0),south=rows.filter(r=>r[0]<=0);
 const results=Object.fromEntries(["printed","one-repair","recomputed"].map(mode=>{
 const n=mean(north,mode),s=mean(south,mode);
 return [mode,{north:n,south:s,relativeReduction:1-s/n}]}));
 check(results.printed.north.toFixed(3)==="0.996"&&results.printed.south.toFixed(3)==="0.907","published hemispheric means");
 check(results.recomputed.south.toFixed(3)==="0.921"&&results["one-repair"].south.toFixed(3)==="0.921","conditional repaired means");
 return {rows:rows.map(r=>({upperLatitude:r[0],printed:r[4]/1000,recomputed:num(r)/1e6})),roundingInterval:[lo/4e6,hi/4e6],products,results,anomalyTemperature:{printed:3.27*.972,recomputed:3.27*1.0489}};
}
console.log(JSON.stringify(audit(),null,2));
