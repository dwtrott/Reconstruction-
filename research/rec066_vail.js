// REC-066 — exact integer assertions; floating point only for rate display.
// Run: node research/rec066_vail.js
function audit(){
 const n=[85,16,30,44,120,25,17,64,80,4,8,40,30,80,80,17,5,62,80,90,34,12,20,4,20,2];
 const c=[3,5,4,4,1,4,5,4,2,6,5,5,4,3,3,5,5,4,3,2,4,5,5,5,5,5];
 const sum=a=>a.reduce((s,x)=>s+x,0), dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
 const check=(b,msg)=>{if(!b)throw Error(msg)};
 const N=sum(n), W=dot(n,c), sorted=[...n].sort((a,b)=>b-a);
 check(N===1069 && W===3420,"single-wire total");
 const rows=[
 [1,"as listed",c,3420,3398],
 [2,"prose",[...Array(3).fill(3),...Array(16).fill(2),...Array(7).fill(3)],2451,2243],
 [2,"diagram hypothesis",[...Array(3).fill(1),...Array(16).fill(2),...Array(7).fill(3)],2189,1894],
 [3,"prose",[...Array(7).fill(1),...Array(19).fill(2)],1801,1523],
 [4,"prose",[...Array(16).fill(1),...Array(10).fill(2)],1398,1174],
 [4,"nonzero-state hypothesis",[...Array(15).fill(1),...Array(11).fill(2)],1415,1194],
 [5,"prose",Array(26).fill(1),1069,1069]];
 const result=rows.map(([k,label,cc,expected,optimal])=>{
  const s=dot(n,cc), opt=dot(sorted,[...cc].sort((a,b)=>a-b));
  check(s===expected && opt===optimal,`cost ${k} ${label}`);
  if(k>1)check(k*(N+opt)>N+W,`independent-channel dominance ${k}`);
  return {k,label,motions:s,optimal,rate:240*N/(N+s),optimal_rate:240*N/(N+opt)};
 });
 check(1177-N===108,"count discrepancy");
 // A correction increasing count by 108 but retaining the exact weighted sum
 // must remove at least 26 entries: the top 25 removable costs total <=129,
 // whereas adding 133 entries costs >=133. More generally for R>=4,
 // removed cost <=5R+4. For R<4 it is <=6R.
 for(let R=0;R<26;R++)check(Math.min(6*R,5*R+4)<R+108,"lower bound");
 const witness=[...n]; witness[4]+=134; witness[9]-=4; witness[1]-=16; witness[6]-=6;
 check(witness.every(x=>x>=0)&&sum(witness)===1177&&dot(witness,c)===3420,"minimum-deletion witness");
 check(2195<2*1177,"two-wire prose contradiction");
 check(2**4-1===15,"nonzero four-pen states");
 const published=[4597,3372,3094,2683,2354].map(m=>240*1177/m);
 return {N,W,missing:108,rows:result,printed_total_rates:published,witness};
}
console.log(JSON.stringify(audit(),null,2));
