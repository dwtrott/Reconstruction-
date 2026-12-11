// REC-091. Run: node research/rec091_austen.js
// Metadata and manual speaker coding only; see REC-091 report for evidence.
function audit(){
  const assert=(x,m)=>{if(!x)throw Error(m)};
  const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i));
  const physical=[...seq(1,15),"16a","16b",...seq(17,32)];
  const insertion=seq(29,32);
  const reading=[...seq(1,15),"16a",...insertion,"16b",...seq(17,28)];
  const ranks=new Map(reading.map((x,i)=>[x,i]));
  assert(physical.length===33 && ranks.size===33 && physical.every(x=>ranks.has(x)),"unit conservation");
  let inversions=0;
  for(let i=0;i<physical.length;i++)for(let j=i+1;j<physical.length;j++)if(ranks.get(physical[i])>ranks.get(physical[j]))inversions++;
  const edges=x=>new Set(x.slice(1).map((b,i)=>x[i]+">"+b));
  const p=edges(physical),q=edges(reading);
  const removed=[...p].filter(x=>!q.has(x)),added=[...q].filter(x=>!p.has(x));
  assert(inversions===52&&removed.length===2&&added.length===2,"order audit");
  // Hypothesis: ordered four-page block and ordered base of 29 units;
  // allow insertion in any of 30 gaps including endpoints.
  const base=physical.filter(x=>!insertion.includes(x));
  const candidates=Array.from({length:base.length+1},(_,i)=>[...base.slice(0,i),...insertion,...base.slice(i)]);
  const feasible=candidates.filter(x=>{let i=x.indexOf("29");return x[i-1]==="16a"&&x[i+4]==="16b"});
  assert(candidates.length===30&&feasible.length===1&&feasible[0].join()===reading.join(),"anchor constraints");
  // Manual feature coding of the five dialogue turns, manuscript pp 29–32,
  // checked against Memoir pp 188–190 and 1818 ch XI.
  const turns=["Wentworth","Anne","Wentworth","Anne","Wentworth"];
  const firstEdition= ["Wentworth","Anne","Wentworth","Anne","Wentworth"];
  assert(turns.join()===firstEdition.join(),"speaker sequence");
  const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
  const intervals=[days("1816-07-08","1816-07-16"),days("1816-07-16","1816-07-18"),days("1816-07-18","1816-08-06")];
  assert(intervals.join()==="8,2,19","date arithmetic");
  return {physical,reading,inversions,removed,added,candidateGaps:candidates.length,feasibleGaps:feasible.length,turns,intervals};
}
console.log(JSON.stringify(audit(),null,2));
