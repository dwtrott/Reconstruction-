// REC-018B. Historical tuples from REC-018 (1908 Table VI; 1912 Table I).
// Modern HV, OGLE period, Wesenheit magnitude from Breuval et al. 2025 Table 1, CC BY 4.0, https://arxiv.org/html/2502.17438v2
const rows=[[1505,1.25336,14.8,16.1,0],[1436,1.6637,14.8,16.4,0],[1446,1.762,14.8,16.4,0],[1506,1.87502,15.1,16.3,0],[1413,2.17352,14.7,15.6,1],[1460,2.913,14.4,15.7,1],[1422,3.501,14.7,15.9,1],[842,4.2897,14.6,16.1,0],[1425,4.547,14.3,15.3,0],[1742,4.9866,14.3,15.5,0],[1646,5.311,14.4,15.4,0],[1649,5.323,14.3,15.2,0],[1492,6.2926,13.8,14.8,1],[1400,6.65,14.1,14.8,0],[1355,7.483,14,14.8,1],[1374,8.397,13.9,15.2,0],[818,10.336,13.6,14.7,0],[1610,11.645,13.4,14.6,1],[1365,12.417,13.8,14.8,1],[1351,13.08,13.4,14.4,1],[827,13.47,13.4,14.3,0],[822,16.75,13,14.6,1],[823,31.94,12.2,14.1,0],[824,65.8,11.4,12.8,0],[821,127,11.2,12.1,0]];
const modern=[[1505,1.251,15.96],[1436,1.656,15.784],[1446,1.872,15.679],[1506,1.886,15.634],[1413,2.154,15.473],[1460,2.913,14.689],[1422,3.501,14.93],[842,4.289,14.506],[1425,4.547,14.377],[1742,4.987,14.081],[1646,5.234,14.038],[1649,5.324,14.124],[1492,6.292,13.798],[1400,6.648,13.76],[1355,7.482,13.613],[1374,8.396,13.502],[818,10.333,13.291],[1610,11.643,13.052],[1365,12.409,13.246],[1351,13.091,12.995],[827,13.464,12.788],[822,16.742,12.544],[823,31.928,11.365],[824,65.937,10.111],[821,128.197,9.315]];
function audit(rows,modern){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 assert(rows.length===25&&modern.length===25&&new Set(rows.map(r=>r[0])).size===25&&new Set(modern.map(r=>r[0])).size===25,"unique cohort");
 const map=new Map(modern.map(([id,p,w])=>[id,{p,w}]));
 const data=rows.map(([id,p,hi,lo,newer])=>({id,p,y:(hi+lo)/2,newer,...{q:map.get(id).p,w:map.get(id).w}}));
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
 function fit(train,test,x,y){
  const xs=train.map(x),ys=train.map(y),mx=mean(xs),my=mean(ys);
  const b=mean(xs.map((v,i)=>(v-mx)*(ys[i]-my)))/mean(xs.map(v=>(v-mx)**2));
  const a=my-b*mx;
  const rmse=rs=>Math.sqrt(mean(rs.map(r=>(y(r)-a-b*x(r))**2)));
  return {a,b,train:rmse(train),test:rmse(test),testBaseline:Math.sqrt(mean(test.map(r=>(y(r)-my)**2)))};
 }
 const result={};
 for(const sample of ["all","excludeMixedPhotometry","overlapUnder20"]){
  const train=data.filter(r=>!r.newer&&(sample==="all"||sample==="excludeMixedPhotometry"&&r.id!==824&&r.id!==821||sample==="overlapUnder20"&&r.p<20));
  const test=data.filter(r=>r.newer);
  assert(test.length===9&&train.length===({all:16,excludeMixedPhotometry:14,overlapUnder20:13}[sample]),"cohort count");
  result[sample]={};
  for(const x of ["p","q"]) for(const y of ["y","w"]) result[sample][x+y]=fit(train,test,r=>Math.log10(r[x]),r=>r[y]);
 }
 const errors=data.map(r=>({id:r.id,newer:r.newer,percent:100*(r.q/r.p-1),log:Math.log10(r.q/r.p)})).sort((a,b)=>Math.abs(b.log)-Math.abs(a.log));
 let reversals=[];
 for(let i=0;i<data.length;i++)for(let j=i+1;j<data.length;j++)if((data[i].p-data[j].p)*(data[i].q-data[j].q)<0)reversals.push([data[i].id,data[j].id]);
 const rank={reversals,pairs:25*24/2};
 assert(Math.abs(result.all.py.b+2.0970273681153992)<1e-10,"REC-018 slope reproduction");
 const summary={result,errors,rank};
 return summary;
}
console.log(JSON.stringify(audit(rows,modern),null,2));
