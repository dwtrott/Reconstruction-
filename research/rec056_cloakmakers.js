// REC-056; run: node research/rec056_cloakmakers.js
// All inputs from Eaton (1895), pp. 79–87; modeled rounding assumptions in companion note.
function audit(){
 const N=250, v=[[43000,1228,827],[32500,929,625],[23625,675,454]], t=[33042,944,635];
 const exact=[], relaxed=[];let checked=0;
 const assert=(x,m)=>{if(!x)throw Error(m)};
 for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++){
   const c=N-a-b, w=[a,b,c];checked++;
   const sums=t.map((_,j)=>w.reduce((s,n,i)=>s+n*v[i][j],0));
   if(sums.every((s,j)=>2*s>=N*(2*t[j]-1)&&2*s<N*(2*t[j]+1)))exact.push(w);
   if(sums.every((s,j)=>Math.abs(s-N*t[j])<N))relaxed.push(w);
 }
 assert(checked===31626,"count");
 assert(JSON.stringify(exact)==="[[56,143,51],[67,119,64]]","exact");
 assert(JSON.stringify(relaxed)==="[[56,143,51],[67,119,64],[78,95,77]]","rounded");
 assert(t.every((x,j)=>{const s=v.reduce((a,r)=>a+r[j],0);return 2*s>=3*(2*x-1)&&2*s<3*(2*x+1)}),"unweighted");
 const nyCost=29120+5624+12372, nyIncome=32307, chiIncome=33042;
 const nyDeficit=nyCost-nyIncome;
 const chiCosts=[44004,3707*12,715*52+847*12];
 const deficits=chiCosts.map(c=>c-chiIncome);
 assert(nyDeficit===14809&&JSON.stringify(deficits)==="[10962,11442,14302]","budgets");
 assert(715*4+847===3707,"month");
 assert(959*35===33565,"candidate reading");
 assert(43000>1228*35&&2*43000>=35*(2*1228+1),"35-week discrepancy");
 // All amounts in cents. Size ratio is a rational; compare deficits without division.
 const foodCloth=29120+5624,rent=847*12;
 const scaled=(a,b)=>({numerator:foodCloth*a+(rent-chiIncome)*b,denominator:b});
 const lo=scaled(4765,4450),mid=scaled(477,440),hi=scaled(4775,4350);
 assert(lo.numerator<nyDeficit*lo.denominator&&mid.numerator<nyDeficit*mid.denominator&&hi.numerator>nyDeficit*hi.denominator,"size sensitivity");
 return {checked,exact,relaxed,nyDeficit,deficits,scaledDollars:[lo,mid,hi].map(q=>q.numerator/q.denominator/100),thresholdSize:(nyDeficit+chiIncome-rent)*4.4/foodCloth};
}
console.log(JSON.stringify(audit(), null, 2));
