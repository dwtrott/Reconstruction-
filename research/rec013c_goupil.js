"use strict";
function audit(){
 const records=[
 ["notes","1839-11-07","Alexandria harem","point",2.5,"good"],
 ["notes","1839-11-16","Cairo","missing",null,"failed"],
 ["notes","1839-11-20","Giza pyramids and sphinx","point",9.5,"good"],
 ["notes","1839-11-20","afternoon advice","range",[10,11],"recommendation"],
 ["notes","1839-11-23","Valley of Caliphs","point",11,"good"],
 ["notes","1839-12-18","Jerusalem prior attempts","missing",null,"failed"],
 ["notes","1839-12-18","Jerusalem view","point",15,"acceptable, dark"],
 ["notes",null,"fog advice","range",[15,30],"recommendation"],
 ["notes",null,"Malta fog","point",17,"reported image"],
 ["notes",null,"Rhamses deck","missing",null,"good"],
 ["notes",null,"Rome morning","point",20,"good"],
 ["notes",null,"Villa Borghese","point",32,"good"],
 ["Vernet letter","1839-11-21 (letter)","Alexandria harem","point",2,"reported exposure"],
 ["Vernet letter","1839-11-21 (letter)","Pompey pillar","point",4,"reported exposure"],
 ["Vernet letter","1839-11-21 (letter)","Cairo and pyramids","lower",9,"no success below threshold"],
 ["Hubert manual","1840 (publication)","Alexandria harem","point",2.5,"reported exposure"],
 ["Hubert manual","1840 (publication)","pyramids","point",15,"reported exposure"],
 ["travelogue","1839-11-22 (narrated)","Giza pyramids and sphinx","point",15,"multiple imperfect images"],
 ["travelogue","1843 (publication)","Alexandria","upper",2,"retrospective generalization"],
 ["travelogue","1843 (publication)","pyramids","listed",[15,20],"retrospective generalization"]
 ];
 const check=(b,m)=>{if(!b)throw Error(m)};
 const g=records.filter(x=>x[0]==="notes"&&x[3]==="point");
 check(g.length===7,"seven timed observations");
 check(Math.max(...g.map(x=>x[4]))/Math.min(...g.map(x=>x[4]))===12.8,"span");
 const noteContrast=9.5/2.5, manualContrast=15/2.5;
 check(noteContrast===3.8&&manualContrast===6,"contrasts");
 check(15-9.5===5.5,"difference");
 // If (counterfactually) reports refer to same two exact quantities, a common
 // scale s cannot reconcile both, because required scales are 1 and 30/19.
 const ratio=manualContrast/noteContrast;
 const s=Math.sqrt(ratio);
 check(Math.abs(s- ratio/s)<1e-12,"minimax scale witness");
 // No inference of a physical exposure ratio from unmatched plates.
 return {records, timedNotes:g.length, min:2.5,max:32,noteContrast,manualContrast,contrastInflation:ratio,conditionalMinimaxScaleError:s,conditionalSymmetricPerSourceFactor:Math.sqrt(s)};
}
console.log(JSON.stringify(audit(), null, 2));
