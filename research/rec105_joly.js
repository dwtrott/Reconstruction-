'use strict';
// REC-105: run with node research/rec105_joly.js
function audit(){
 const assert=(v,msg)=>{if(!v)throw Error(msg)};
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const near=(x,y,t)=>Math.abs(x-y)<t;
 const river=[326710,112870,34361,2913,31805,20358,26800,16657,2462,1030,74577,13006,14315,5703,79020];
 assert(sum(river)===762587,"Joly river sum");
 assert(sum([35990,5034,2192,1666,1141,100,160])===46283,"Joly ocean sum");
 const na=31805*.324+26800*.2706+16657*.3932;
 assert(Math.round(na)===24106,"sodium conversion");
 assert(24106*6524===157267544,"annual load");
 const crude=15627/157.27, early=14151/157.27, corrected=13655/153.07+.1;
 assert(near(early,90,.05)&&near(crude,99.4,.05)&&near(corrected,89.3,.05),"Joly ages");
 assert(15627-1972===13655&&near(157.27-4.2,153.07,1e-10),"correction chain");
 const b=.14*1972/3049, fixed=(15627-b*(24155+4161)+153.07*.1)/(153.07-b*76);
 assert(near(fixed,(15627-b*(24155+4161-76*fixed))/153.07+.1,1e-10),"fixed point");
 const others=[961350,332030,155350,24614,57982,557670,93264,75213,319170];
 const recovered=2735000-sum(others);
 assert(recovered===158357&&sum(others)+258357===2835000,"Clarke row recovery");
 const clarke=14130/158.357, cycle=14130/148.846, all=14130/142.521;
 assert(Math.round(158357*.94)===148856,"six percent recalculation");
 assert(Math.round(158357*.9)===142521&&near(all,99.143,.0005),"ten percent control");
 assert(Math.abs(cycle-94.712)>.2,"six percent age discrepancy");
 const holmes=1178270*.0108;
 const low=1178269.5*.01075,high=1178270.5*.01085;
 assert(low>12600.5&&high>low,"Holmes rounding incompatibility conditional");
 return {riverTotal:sum(river),na,annual:24106*6524,early,crude,corrected,cyclicFraction:4.2/157.27,wrongDenominator:13655/(157.27*.9)+.1,fixed,clarkeRow:recovered,clarke,clarkeWrong:14130/258.357,cycle,all,holmes,holmesAge:12600/156,holmesAltAge:holmes/156,holmesRoundingInterval:[low,high]};
}
console.log(JSON.stringify(audit(), null, 2));
