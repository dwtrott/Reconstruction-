// REC-068. Node.js, no dependencies. Counts from Rowntree 1901 p.122.
"use strict";
const assert=require("node:assert/strict");
const known=[81,89,73], missing=146, N=389;
assert.equal(known.reduce((a,b)=>a+b),243);
let n=0, min=N,max=0, majority=0, twoThirds=0;
let lo=[N,N,N],hi=[0,0,0],uniqueLargest=[0,0,0];
for(let a=0;a<=missing;a++) for(let b=0;b<=missing-a;b++){
 const c=missing-a-b, t=[81+a,89+b,73+c], old=t[1]+t[2];
 n++; min=Math.min(min,old);max=Math.max(max,old);
 if(2*old>N)majority++;
 if(3*old>=2*N)twoThirds++;
 for(let i=0;i<3;i++){
  lo[i]=Math.min(lo[i],t[i]);hi[i]=Math.max(hi[i],t[i]);
  if(t.every((v,j)=>j===i||t[i]>v))uniqueLargest[i]++;
 }
 // Older/younger empirical age ascertainment rate ratio <=2 iff older majority.
 assert.equal(162*t[0]<=2*81*old,2*old>N);
}
assert.equal(n,10878);assert.equal(min,162);assert.equal(max,308);
assert.deepEqual(lo,[81,89,73]);assert.deepEqual(hi,[227,235,219]);
const peopleRepairs=Array.from({length:30},(_,i)=>1130+i).filter(p=>569*403<=200*p&&200*p<571*403);
const familyRepairs=Array.from({length:403},(_,i)=>i+1).filter(f=>569*f<=200*1130&&200*1130<571*f);
assert.deepEqual(peopleRepairs,[1147,1148,1149,1150]);assert.deepEqual(familyRepairs,[396,397]);
assert.equal(Math.round(100*1130/403),280);assert.equal(Math.round(100*370/146),253);
const pence=200*240+11*12;
assert.equal(Math.round(pence/367),131);
assert.equal(1130+370,1500);assert.equal(403+146,549);
const result={n,min,max,majority,twoThirds,lo,hi,uniqueLargest,peopleRepairs,familyRepairs,olderPercent:[100*min/N,100*max/N],ascertainmentAtNonmajority:2*195/194,ascertainmentAtMajority:2*194/195,raisedThresholdShare:100*(7230+2312)/20302,originalShare:100*7230/20302};
console.log(JSON.stringify(result,null,2));
