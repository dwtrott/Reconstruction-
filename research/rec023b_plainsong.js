// REC-023B — reconstruction from Braille 1829, pp. 8, 16, 18–24.
// No dependencies; run node research/rec023b_plainsong.js
function audit(){
 const base=['L0','LL','B0','BR','LR','BL','BB','LB','RL','RB','R0','RR'];
 const dur=['whole','dotted whole','half','dotted half','quarter','dotted quarter','eighth'];
 const exceptions={1:'0L',3:'0B',11:'0R'};
 const controls={'clef Ut':'HR0','clef Fa':'LH0','clef Sol':'BH0','clef La':'RH0','sharp':'0R0','flat':'0B0','natural':'0H0','repeat':'00L','star':'00B','words':'H0H','music':'HHH','chant':'HLH'};
 const controlRows=Object.entries(controls).map(([id,code])=>({id,code}));
 function notes(skip=[]){return base.flatMap((p,i)=>dur.map((d,j)=>{
  const a=skip.includes(i+1)?p:(exceptions[i+1]||p);
  return {id:`${i+1}/${d}`,index:i+1,duration:d,code:j===0?'H'+a:j===1?a[0]+'H'+a[1]:p+['0','H','L','B','R'][j-2]};
 }))}
 function groups(rows,f=x=>x){const g=new Map();for(const row of rows){const key=f(row.code);if(!g.has(key))g.set(key,[]);g.get(key).push(row)}return g}
 function stats(g){const v=[...g.values()];return {distinct:g.size,singletons:v.filter(a=>a.length===1).length,pairs:v.reduce((s,a)=>s+a.length*(a.length-1)/2,0),max:Math.max(...v.map(a=>a.length))}}
 function clashes(skip){return notes(skip).flatMap(n=>controlRows.filter(c=>c.code===n.code).map(c=>[n.id,c.id,n.code]));}
 function check(condition,message){if(!condition)throw Error(message)}
 const ablation={all:clashes([1,3,11]),one:clashes([1]),three:clashes([3]),eleven:clashes([11])};
 check(ablation.all.length===4&&ablation.one.length===1&&ablation.three.length===1&&ablation.eleven.length===2,'ablation');
 const n=notes(), all=[...n,...controlRows];check(n.length===84&&all.length===96,'sizes');
 const modes={intact:x=>x,erase:x=>x.replace(/H/g,'0'),merge:x=>x.replace(/H/g,'B')};const results={};
 for(const [name,f] of Object.entries(modes)){
  const gn=groups(n,f),ga=groups(all,f);
  results[name]={notes:stats(gn),all:stats(ga),markerGroups:Object.fromEntries(['words','music','chant'].map(id=>[id,ga.get(f(controls[id])).map(r=>r.id)]))};
 }
 check(clashes([]).length===0,'corrected controls');
 check(JSON.stringify(Object.values(results).map(r=>[r.notes.distinct,r.notes.singletons,r.notes.pairs,r.all.distinct,r.all.singletons,r.all.pairs]))===JSON.stringify([[84,84,0,96,96,0],[60,36,24,64,38,38],[51,27,43,55,26,58]]),'channel counts');
 return {notation:'0 empty, L left dot, R right dot, B both dots, H dash; rows top to bottom',notes:n,controls,ablation,results};
}
console.log(JSON.stringify(audit(), null, 2));
