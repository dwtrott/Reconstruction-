// REC-046: dependency-free numerical reproduction. Run node research/rec046_wright.js
function audit(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const lift=(s,c,v,k=.005)=>s*c*v*v*k;
 const chanute=[lift(151,.79,20.13),lift(151,.30,20.13)];
 const upper=lift(151.5,.305,20.135), lower=lift(150.5,.295,20.125);
 assert(upper<100.5,"Duchemin rounding obstruction");
 const implied=101/lift(151,1,20.13);
 const rad=x=>x*Math.PI/180, margin=(w,a,d)=>w*Math.tan(rad(a))-d;
 const kite=[[108,13,23],[98,10,18],[108,10.5,18],[108,10.5,20]].map(([w,a,d])=>({w,a,d,margin:margin(w,a,d),tangentLower:margin(w,a,d)*Math.cos(rad(a))}));
 const min13=margin(107.5,12.5,23.5);
 assert(min13>0 && kite[1].margin<0 && kite[3].margin>0,"kite signs");
 const stage=[240,240/1.15**2,240/1.15**2*.8,240/1.15**2*.8/1.5];
 const alternatives=[.8,1/1.2,.0032/.005,.0033/.005].map(k=>({k,predicted:240/1.15**2*k/1.5,additionalFor80:80/(240/1.15**2*k/1.5)}));
 assert(stage[3]>80 && alternatives[3].predicted<80,"calibration scenarios");
 const power=[24*40/375,33*35/375], powerGrowth=power[1]/power[0]-1, rangeGrowth=40/35-1;
 assert(Math.abs(powerGrowth-.203125)<1e-12 && Math.abs(rangeGrowth-1/7)<1e-12,"power");
 return {chanute,lower,upper,implied,kite,min13,stage,alternatives,power,powerGrowth,rangeGrowth};
}
console.log(JSON.stringify(audit(), null, 2));
