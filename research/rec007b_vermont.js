"use strict";
// Sources and scope: REC-007B-vermont-three-editions.md
function audit() {
 const rows=[
 ["Addison",6449,6449,6420,6412,37,6383,37],
 ["Bennington",12254,12254,12206,12218,36,12173,33],
 ["Chittenden",7301,7295,7287,7272,23,7264,23],
 ["Orange",10529,10526,10526,10485,41,10485,41],
 ["Rutland",15565,15591,15590,15560,31,15558,32],
 ["Windham",17693,17570,17572,17512,58,17514,58],
 ["Windsor",15748,15740,15740,15695,45,15695,45]];
 const towns=[["Shoreham","Addison",721,701],["New Haven","Addison",723,717],["Bennington","Bennington",2377,2350],["Pownal","Bennington",1746,1732]];
 const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
 const eq=(a,b)=>{if(a!==b)throw Error(`${a} != ${b}`)};
 for(const [n,o,m,l,w,f,w2,f2] of rows){eq(m,w+f);eq(l,w2+f2)}
 const totals=[1,2,3,4,5,6,7].map(i=>sum(rows,x=>x[i]));
 eq(totals[0],85539);eq(totals[1],85425);eq(totals[2],85341);
 eq(totals[3],85154);eq(totals[4],271);eq(totals[5],85072);eq(totals[6],269);
 eq(sum(rows,x=>x[1]-x[2]),114);
 eq(sum(rows,x=>x[2]-x[3]),84);
 eq(sum(rows.filter(x=>x[1]===x[2]),x=>x[2]-x[3]),77);
 eq(sum(towns,x=>x[2]-x[3]),67);
 return {totals,county:rows.map(x=>[x[0],x[2]-x[1],x[3]-x[2]]),towns:towns.map(x=>[x[0],x[3]-x[2]]),untouchedCountyShare:77/84,selectedTownNet:67,remainingNet:84-67};
}
console.log(JSON.stringify(audit(), null, 2));
