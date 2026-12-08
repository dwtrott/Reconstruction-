// REC-026: source data and exact integer audit; run with node.
function audit(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const names=["wire","straighten woman","straighten girl","pointing","heads boy","heads man","heading","tinning man","tinning woman","papering"];
 const t=[3636,3000,3000,3000,400,400,40000,1071,1071,21314],c=[12500,2840,1420,17750,147,2103,50000,6666,3333,31973],p=[225,51,26,319,3,38,901,121,60,576],w2=[78,24,12,126,9,129,30,144,72,36];
 const sum=a=>a.reduce((s,x)=>s+x,0);
 assert(sum(t)===76892&&sum(c)===128732&&sum(p)===2320,"English totals");
 const bad=p.map((v,i)=>[i,Math.abs(200*c[i]-2*v*5546)>5546+100]).filter(x=>x[1]).map(x=>names[x[0]]);
 assert(bad.join(",")==="pointing,heading,tinning man","rounding");
 // D bounds from pointing lower and tinning upper, disjoint even with half last-place cost rounding.
 assert( (200*c[3]-100)*(2*p[7]-1) > (200*c[7]+100)*(2*p[3]+1),"denominator conflict");
 const f=[12,12,12,8,12,6,5,8,120,48],fc=[500,625,875,500,500,375,125,375,333,500],fw=[4500,10000,7000,9375,4750,7500,3000,5625,4250,2000];
 assert(sum(f)===243&&sum(fc)===4708,"French totals");
 const fr=[595,12,15,21,12,12,9,3,9,3,8,12,12,12,24,48];
 const b=[24750,500,625,875,500,500,375,125,375,125,333,500,500,500,1000,2000];
 assert(sum(fr)===807,"French ledger total");
 const match=fr.map((v,i)=>Math.abs(v*1000-24*b[i])<=12);
 assert(match.filter(Boolean).length===15&&!match[0],"conversion");
 assert(sum(fr)+88===895&&sum(fr)+88+18===913,"scenario totals");
 // Exact optimal staffing via threshold search and independent dynamic program.
 const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
 const min=(a,b)=>cmp(a,b)<=0?a:b;
 const max=(a,b)=>cmp(a,b)>=0?a:b;
 let prev=Array.from({length:41},(_,n)=>[n,t[0]]);
 for(const ti of t.slice(1)){
   let next=Array.from({length:41},()=>[0,1]);
   for(let n=1;n<=40;n++)for(let k=1;k<=n;k++)next[n]=max(next[n],min(prev[n-k],[k,ti]));
   prev=next;
 }
 const staff=[];
 for(let n=10;n<=40;n++){
   let best=[0,1],alloc=[];
   for(const ti of t)for(let k=1;k<=n-9;k++){
     const a=t.map(x=>Math.floor((k*x+ti-1)/ti));
     if(sum(a)<=n&&cmp([k,ti],best)>0){best=[k,ti];alloc=a;}
   }
   assert(cmp(best,prev[n])===0,"DP crosscheck "+n);
   assert(sum(alloc)<=n&&alloc.every((k,i)=>cmp([k,t[i]],best)>=0),"witness");
   staff.push({n,rate:best[0]*10000/best[1],allocation:alloc});
 }
 assert(staff[11].rate/21>staff[10].rate/20,"21 vs 20");
 assert(staff[19].rate/29>staff[20].rate/30,"29 vs 30");
 return {english:{totals:[sum(t),sum(c),sum(p)],bad,impliedDays:t.map((v,i)=>v*w2[i]/(2*c[i])),headingAndPaperShare:(t[6]+t[9])/sum(t)},french:{totals:[sum(f),sum(fc)],impliedDays:f.map((v,i)=>v*fw[i]/(10*fc[i])),ledgerTotal:sum(fr),conversionMatches:match.filter(Boolean).length,headingScenario:895,headingAndPaperScenario:913},staff};
}
console.log(JSON.stringify(audit(), null, 2));
