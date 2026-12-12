"use strict";
// REC-102: source locations and assumptions in accompanying Markdown.
function audit(){
  const check=(x,msg)=>{if(!x)throw Error(msg)};
  // Historical family labels, Part II p.49; two unnamed species in each of Buprestidae and Elateridae.
  const families=[["Buprestidae",2,0],["Carabidae",3,1],["Chrysomelidae",8,0],["Cicindelidae",1,0],["Coccinellidae",2,0],["Scarab aeidae".replace(" ",""),1,0],["Silphidae",1,0],["Tenebrionidae",1,0],["Elateridae",0,2],["Lampyridae",0,1]];
  const u=families.reduce((s,r)=>s+r[1],0),o=families.reduce((s,r)=>s+r[2],0);
  check(u===19&&o===4,"main summary");
  const late=[17,2],all=[u+late[0],o+late[1]],n=all[0]+all[1];
  check(n===42&&all[0]===36&&all[1]===6,"August update");
  check((100*all[0]/n).toFixed(1)==="85.7"&&(100*all[1]/n).toFixed(1)==="14.3","published percentages");
  check(families.filter(r=>r[1]>0).length===8&&families.filter(r=>r[2]>0).length===3,"family totals");
  const familyMean=families.reduce((s,r)=>s+r[1]/(r[1]+r[2]),0)/families.length;
  check(Math.abs(familyMean-.775)<1e-12,"family mean");
  const female=[["Tenebrio molitor",20,20,"unequal"],["Trirhabda virgata",28,28,"unequal"],["Trirhabda canadense",30,30,"unequal"],["Chelymorpha argus",22,22,"unequal"],["Elater unidentified 1",19,20,"odd"]];
  check(female.every(r=>r[2]===r[1]+(r[3]==="odd"?1:0)),"female count predictions");
  // Two illustrative causal models: four equiprobable sperm/latent-egg states.
  const direct=[0,0,0,0],selected=[0,0,0,0];let survivors=0;
  for(let g=0;g<2;g++)for(let e=0;e<2;e++){direct[2*g+g]++;if(g===e){selected[2*g+e]++;survivors++}}
  check(direct.every((v,i)=>v*survivors===selected[i]*4),"observational equivalence conditional on survival");
  check(survivors===2,"different survival under specified models");
  return {initial:[u,o],late,all,initialUnequal:u/(u+o),lateUnequal:17/19,combinedUnequal:36/42,initialFamilyMean:familyMean,combinedWithoutChrysomelidae:22/28,documentedFemaleCoverage:[5,23],documentedFemaleCoverageExpanded:[5,42],initialCompatibilityBounds:[5/23,1],expandedCompatibilityBounds:[5/42,1],iidUpperUnseenType:1-Math.pow(.05,1/42),female,directConditional:direct.map(x=>x/4),selectionConditional:selected.map(x=>x/survivors),selectionSurvival:survivors/4};
}
console.log(JSON.stringify(audit(), null, 2));
