// REC-095: historical reports, not a corrected person-level manifest.
// Run: node research/rec095_titanic.js
"use strict";
function audit() {
  // Rows: first, second, third, crew. Columns: adult men aboard,
  // women+children aboard, adult men saved, women+children saved.
  // US labels "men" and "women and children"; equivalence is conditional.
  const april=[[173,149,58,144],[160,117,13,102],[454,255,55,121],[875,23,189,21]];
  const july=[[175,150,57,146],[168,117,14,104],[462,244,75,103],[862,23,192,20]];
  const may=[[173,156,54,145],[157,128,15,104],[486,224,69,105],[876,23,194,20]];
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const totals=t=>[sum(t.map(x=>x[0]+x[1])),sum(t.map(x=>x[2]+x[3]))];
  const cells=t=>t.flatMap(([m,w,s,u])=>[s,u,m-s,w-u]);
  const diff=(a,b)=>b.map((v,i)=>v-a[i]);
  const edits=(a,b)=>{const d=diff(a,b), add=sum(d.map(x=>Math.max(x,0))),remove=sum(d.map(x=>Math.max(-x,0)));return {add,remove,minEdits:Math.max(add,remove)}};
  assert(JSON.stringify([totals(april),totals(may),totals(july)])==="[[2206,703],[2223,706],[2201,711]]","report totals");
  for(const t of [april,may,july]) {
    assert(cells(t).every(x=>x>=0),"nonnegative");
    const rate=t.map(([m,w,s,u])=>[s+u,m+w]);
    const gt=(a,b)=>a[0]*b[1]>b[0]*a[1];
    assert(gt(rate[0],rate[1])&&gt(rate[1],rate[2]),"class ranking");
    assert(t.every(([m,w,s,u])=>u*m>s*w),"within-class contrast");
  }
  // Clearance aggregate from National Archives educational transcript p.12;
  // order cabin adults, cabin children, steerage adults, steerage children.
  const clearance=[606-31,31,710-78,78], final=[610-30,30,706-79,79];
  assert(sum(clearance)===1316&&sum(final)===1316,"clearance totals");
  assert(JSON.stringify(diff(clearance,final))==="[5,-1,-5,1]","clearance differences");
  assert(edits(clearance,final).minEdits===6,"sharp minimum");
  // explicit age-preserving witness: five adults steerage -> cabin;
  // one child cabin -> steerage.
  const witness=clearance.map((v,i)=>v+[5,-1,-5,1][i]);
  assert(JSON.stringify(witness)===JSON.stringify(final),"attainment");
  // US summary online transcription says 476 men in third class;
  // printed pp.5-6 both say 486, which also satisfies both closures.
  assert(710-224===486&&69+417===486&&173+157+486===816,"US closure");
  // British adult male denominator is 1667, not 1167 (online text).
  assert(2201-425-109===1667&&175+168+462+862===1667,"UK closure");
  return {totals:[totals(april),totals(may),totals(july)],clearance,final,clearanceEdits:edits(clearance,final),aprilToJuly:edits(cells(april),cells(july)),julyToMay:edits(cells(july),cells(may)),thirdClassSurvivorDelta:diff(april[2].slice(2),july[2].slice(2)),rates:[april,may,july].map(t=>t.map(([m,w,s,u])=>100*(s+u)/(m+w)))};
}
console.log(JSON.stringify(audit(),null,2));
