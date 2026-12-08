// REC-028C. Node.js, no dependencies. Obtain Breslau.csv from the documented Rdatasets blob.
// Usage: node research/rec028c_breslau.js /path/to/Breslau.csv
function audit(csv) {
 const check=(b,m)=>{if(!b)throw Error(m)};
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const [header,...lines]=csv.trim().split(/\r?\n/);
 check(header==="rownames,age,year1687,year1688,year1689,year1690,year1691,total,average","header");
 const rows=lines.map(l=>l.split(",").map(Number));
 check(rows.length===100,"100 rows");
 rows.forEach((r,i)=>check(r.length===9&&r[0]===i+1&&r[1]===i+1&&r.slice(2,8).every(v=>Number.isInteger(v)&&v>=0)&&r[7]===sum(r.slice(2,7))&&Math.abs(r[8]*5-r[7])<1e-8,"row "+(i+1)));
 const ages=[40,45,50,55,60,65,70,75,80];
 const D=(a,y)=>2*rows[a-1][2+y]-rows[a-2][2+y]-rows[a][2+y];
 const d=ages.map(a=>Array.from({length:5},(_,y)=>D(a,y)));
 const p=d.map(sum);
 const totals=Array.from({length:5},(_,y)=>sum(rows.map(r=>r[y+2])));
 const annual=totals.map((n,y)=>({year:1687+y,total:n,positive:d.filter(r=>r[y]>0).length,contrast:sum(d.map(r=>r[y])),leaveOutPositive:d.filter((r,i)=>p[i]-r[y]>0).length}));
 const controls=[1,2,3,4].flatMap(k=>ages.slice(0,-1).map(a=>sum(Array.from({length:5},(_,y)=>D(a+k,y)))));
 const cost=z=>Math.max(0,Math.ceil(z/3));
 const pooledMoves=sum(p.map(cost)),yearMoves=sum(d.flat().map(cost));
 // Construct sharp local witness: move the indicated number of center records to left neighbor.
 for(let i=0;i<ages.length;i++){
  const a=ages[i],m=cost(p[i]);
  check(m<=rows[a-1][7]&&p[i]-3*m<=0&&(m===0||p[i]-3*(m-1)>0),"pooled witness");
  for(let y=0;y<5;y++){const m=cost(d[i][y]);check(m<=rows[a-1][2+y]&&d[i][y]-3*m<=0&&(m===0||d[i][y]-3*(m-1)>0),"annual witness");}
 }
 // Halley's 1693 p.599, values doubled to retain exact half units; null = no printed group value.
 const halleyTriples=[[19,19,19],[18,14,14],null,[22,18,18],[20,20,20],[19,19,19],[19,28,18],[19,19,19],[14,14,6]];
 const h=halleyTriples.map(r=>r===null?null:2*r[1]-r[0]-r[2]);
 const matchedRaw=sum(p.filter((_,i)=>h[i]!==null));
 const matchedHalleyTwice=sum(h.filter(x=>x!==null));
 const budget=5869-sum(totals);
 const sorted=p.slice().sort((a,b)=>a-b);
 let removed=0,spent=0;for(const z of sorted){if(spent+z>budget)break;spent+=z;removed++;}
 const result={ages,d,p,annual,controlsPositive:controls.filter(z=>z>0).length,controlsCount:controls.length,pooledMoves,yearMoves,matchedRaw,matchedHalleyTwice,budget,addOnlyMinRemaining:ages.length-removed,addOnlySumLower:sum(p)-budget};
 check(JSON.stringify(totals)==="[1047,985,1136,1370,1226]","totals");
 check(JSON.stringify(p)==="[150,40,69,44,119,70,80,68,35]","pooled");
 check(annual.every(r=>r.leaveOutPositive===9)&&sum(annual.map(r=>r.positive))===42,"replication");
 check(pooledMoves===228&&yearMoves===238&&matchedRaw===606&&matchedHalleyTwice===19&&budget===105&&result.addOnlyMinRemaining===7&&result.addOnlySumLower===570,"bounds");
 return result;
}
if (require.main === module) {
  const fs = require('node:fs');
  if (!process.argv[2]) throw Error('Provide Breslau.csv path');
  const csv=fs.readFileSync(process.argv[2],'utf8');
  const blob=require('node:crypto').createHash('sha1').update('blob '+Buffer.byteLength(csv)+'\0').update(csv).digest('hex');
  if(blob!=='5cf925c0b55d4da695df05c9ed97fcef6dea3996') throw Error('Input blob differs from audited source: '+blob);
  console.log(JSON.stringify(audit(csv),null,2));
}
module.exports={audit};
