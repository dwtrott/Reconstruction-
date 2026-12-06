// REC-002B: p81 daily counts and p82 signed counts, Peirce & Jastrow (1885).
// Run: node research/rec002_deck_audit.js
function audit(){
 const data=[
 ["1884-03-30",4,7,6,10,13,8],
 ["1884-03-31",7,3,5,10,6,15],
 ["1884-04-02",1,10,8,9,8,13],
 ["1884-04-03",4,5,4,14,10,10],
 ["1884-04-06",6,6,8,7,10,11],
 ["1884-04-07",5,2,8,7,8,9]
 ];
 // p81 daily totals, for group 3 and group 4 at the three shared ratios.
 const daily3=[[13,13,14,11,14,12],[16,17,19,21,17,16],[25,18,18,18]];
 const daily4=[[11,10,11,9,12,7],[16,15,17,18,15,15],[21,21,21,20,21,17]];
 const ratios=[1.020,1.010,1.005], sum=x=>x.reduce((a,b)=>a+b,0), mean=x=>sum(x)/x.length;
 const cov=(a,b)=>sum(a.map((v,i)=>(v-mean(a))*(b[i]-mean(b))))/(a.length-1);
 const near=(a,b)=>Math.abs(a-b)<1e-10;
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const results=ratios.map((ratio,i)=>{
  const a=data.map(r=>r[1+2*i]),b=data.map(r=>r[2+2*i]),s=a.map((v,j)=>v+b[j]);
  assert(s.join()===daily4[i].join(),"signed totals agree with p81");
  const va=cov(a,a),vb=cov(b,b),c=cov(a,b),vs=cov(s,s),p=mean(s)/50;
  assert(near(vs,va+vb+2*c),"variance decomposition");
  return {ratio,a,b,s,errors:sum(s),trials:300,accuracy:1-p,va,vb,c,vs,correlation:c/Math.sqrt(va*vb),iidReference:50*p*(1-p),varianceRatio:vs/(50*p*(1-p)),group3Errors:sum(daily3[i]),group3Trials:50*daily3[i].length,combinedDailyErrors:sum(daily3[i])+sum(s)};
 });
 // Printed p79 confidence-table error counts (not corrected).
 const confidenceErrors=[131+6,192+30,203+1];
 const reconciliation=results.map((r,i)=>({ratio:r.ratio,daily:r.combinedDailyErrors,confidence:confidenceErrors[i],difference:confidenceErrors[i]-r.combinedDailyErrors}));
 assert(reconciliation.map(r=>r.difference).join()==="0,20,4","source conflict");
 // Complete-feedback benchmark. Expected correct count for a uniformly shuffled deck
 // whose starting counts and all previously drawn labels are known.
 const memo=new Map();
 function V(a,b){
  if(a+b===0)return 0;
  const key=a+","+b;if(memo.has(key))return memo.get(key);
  const n=a+b;
  const v=Math.max(a,b)/n+(a?a/n*V(a-1,b):0)+(b?b/n*V(a,b-1):0);
  memo.set(key,v);return v;
 }
 assert(near(V(0,5),5),"single color");assert(near(V(1,1),1.5),"two cards");
 assert(near(V(12,13),V(13,12)),"color symmetry");
 const oracle=V(12,13)/25;
 assert(near(oracle,.6090480626117722),"benchmark");
 return {data,daily3,daily4,results,reconciliation,oracle,noInformationBalancedGuess:0.5,knownMajorityNoFeedback:13/25};
}
console.log(JSON.stringify(audit(),null,2));
