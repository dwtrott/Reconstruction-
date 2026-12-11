// REC-086: provisional textual-source audit; see accompanying report for provenance.
function audit(){
 const names=["City of London","Westminster","Chelsea","Marylebone","Finsbury","Hackney","Tower Hamlets","Southwark","West Lambeth","East Lambeth","Greenwich"];
 // Appendix to vol II, 1891, Summary of Table I, PDF pages 128-129, textual extraction.
 // Columns A,B,C+D,poverty,E+F,G+H,comfort,total. Retain literal Southwark reading.
 const raw=[[574,2676,10152,13402,22948,6211,29159,42561],[1314,15998,33395,50707,115151,41323,156474,207181],[3874,17605,83899,105378,188253,134101,322354,427732],[3762,27996,116816,148574,300049,126487,426536,575110],[6886,51818,122539,181243,244420,84895,329315,510558],[4299,47525,97007,148831,229255,53580,282835,431666],[6683,52534,106127,165344,268938,25591,294529,459873],[4489,30603,73199,108291,108708,10534,119242,227553],[1340,26716,128262,156318,311058,119298,430356,586674],[3277,18656,83772,105705,184879,62249,247128,352833],[1047,24711,82882,108640,193467,85342,278809,387449]];
 const published=[37545,316838,938050,1292433,2167126,749611,2916737,4209170];
 const assert=(v)=>{if(!v)throw Error("assertion failed")};
 const sum=a=>a.reduce((s,v)=>s+v,0);
 const totals=rr=>published.map((_,i)=>sum(rr.map(x=>x[i])));
 const residuals=rr=>rr.map(x=>[x[0]+x[1]+x[2]-x[3],x[4]+x[5]-x[6],x[3]+x[6]-x[7]]);
 assert(JSON.stringify(residuals(raw).filter(x=>x.some(v=>v!==0)))==="[[0,0,-20]]");
 assert(totals(raw)[7]===4209190);
 const rows=raw.map(x=>x.slice());rows[7][7]=227533;
 assert(residuals(rows).every(x=>x.every(v=>v===0)));
 assert(JSON.stringify(totals(rows))===JSON.stringify(published));
 const old=[354444,938293,2166503,749930];
 const app=[37545+316838,938050,2167126,749611];
 const N=4209170,I=99830;
 assert(sum(old)===N&&sum(app)===N);
 const delta=app.map((x,i)=>x-old[i]);
 const minMoved=sum(delta.map(x=>Math.max(x,0)));
 assert(minMoved===623);
 const witness=old.map((x,i)=>old.map((_,j)=>i===j?Math.min(x,app[i]):j===2?Math.max(0,x-app[i]):0));
 assert(witness.every((x,i)=>sum(x)===old[i]));
 assert(app.every((x,j)=>sum(witness.map(row=>row[j]))===x));
 assert(sum(witness.flatMap((row,i)=>row.filter((_,j)=>j!==i)))===minMoved);
 const P=app[0]+app[1],Q=old[0]+old[1];
 const bounds=[Math.abs(P-Q),Math.min(P+Q,2*N-P-Q)];
 assert(bounds[0]===304&&bounds[1]===2585170);
 for(const x of [Math.min(P,Q),Math.max(0,P+Q-N)]){
   const table=[[x,Q-x],[P-x,N-Q-P+x]];
   assert(table.flat().every(v=>v>=0));
   assert(bounds.includes(table[0][1]+table[1][0]));
 }
 const secondary=[37610,316834,938293,2166503,749980];
 assert(sum(secondary)-N===50);
 const pcts=[100*P/N,100*Q/N,100*P/(N+I),100*(P+I)/(N+I)];
 assert(pcts.slice(0,2).every(x=>x.toFixed(1)==="30.7"));
 return {names,rawTotals:totals(raw),reconciledTotals:totals(rows),delta,minMoved,witness,binarySwitchBounds:bounds,pcts,secondaryResidual:sum(secondary)-N};
}
console.log(JSON.stringify(audit(),null,2));
