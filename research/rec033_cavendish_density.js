"use strict";
function audit(){
 const rows=[[1,895,1342,1,550],[1,895,1317,1,561],[2,882,1469,1,488],[2,882,1414,1,507],[3,879,1356,1,526],[3,894,1328,1,555],[4,414,295,1,536],[4,421,618,2,529],[4,423,592,2,558],[5,425,590,2,565],[5,425,598,2,557],[6,417,290,1,553],[6,417,571,2,562],[7,417,303,1,529],[7,417,590,2,544],[8,417,300,1,534],[8,417,554,2,579],[9,418,632,2,510],[10,419,615,2,527],[11,421,607,2,539],[12,423,609,2,542],[13,426,612,2,547],[13,427,597,2,563],[14,426,627,2,534],[14,426,613,2,546],[15,427,634,2,530],[16,436,610,2,575],[17,422,578,2,568],[17,423,564,2,585]];
 // row: experiment, effective time in seconds, effective full/half displacement in hundredths, multiplier, density in hundredths
 const assert=(c,msg)=>{if(!c)throw Error(msg)};
 const q=(n,d=1n)=>[n,d], cmp=(a,b)=>a[0]*b[1]-b[0]*a[1], max=(a,b)=>cmp(a,b)>=0n?a:b,min=(a,b)=>cmp(a,b)<=0n?a:b, num=a=>Number(a[0])/Number(a[1]);
 const range=(row)=>{const [,t,b,m]=row.map(BigInt);return [q(50n*m*(2n*t-1n)**2n,10844n*(2n*b+1n)),q(50n*m*(2n*t+1n)**2n,10844n*(2n*b-1n))]};
 const target=d=>[q(BigInt(2*d-1),200n),q(BigInt(2*d+1),200n)];
 const compatible=(row,d)=>{const [l,h]=range(row),[a,b]=target(d);return cmp(l,b)<=0n&&cmp(h,a)>=0n};
 assert(rows.every(row=>compatible(row,row[4])),"row compatibility");
 assert(!compatible(rows[2],588),"5.88 impossible");
 const sum=rs=>rs.reduce((s,r)=>s+r[4],0);
 assert(sum(rows.slice(0,6))===3187&&sum(rows.slice(6))===12612&&sum(rows)===15799,"sums");
 const groups=[[0,1],[2,3],[11,12,13,14,15,16]];
 const shared=groups.map(ids=>{const t=BigInt(rows[ids[0]][1]);let l=q((2n*t-1n)**2n,4n),h=q((2n*t+1n)**2n,4n);for(const i of ids){const [, ,b,m,d]=rows[i].map(BigInt);l=max(l,q(10844n*(2n*b-1n)*(2n*d-1n),40000n*m));h=min(h,q(10844n*(2n*b+1n)*(2n*d+1n),40000n*m));}assert(cmp(l,h)<=0n,"shared time");return ids.map(i=>i+1).join(",")+": "+Math.sqrt(num(l))+" .. "+Math.sqrt(num(h));});
 // Every one-cell replacement (at any nonnegative hundredth) that can make first-six mean round to 5.48 requires a change of >=98 hundredths.
 let repairs=0, feasible=0;
 for(let i=0;i<6;i++)for(let d=0;d<=2000;d++){const s=3187-rows[i][4]+d;if(2*s<6*1095||2*s>6*1097)continue;repairs++;if(compatible(rows[i],d))feasible++;}
 assert(repairs===42&&feasible===0,"single density edit audit");
 return {rows:rows.length,means:[3187/600,12612/2300,15799/2900],row3:range(rows[2]).map(num),shared,repairs,feasible};
}
console.log(JSON.stringify(audit(),null,2));
