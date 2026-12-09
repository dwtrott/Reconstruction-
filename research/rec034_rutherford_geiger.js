// REC-034. Source: Rutherford & Geiger (1910), pp. 701, 703. Raw observed bins, including printed inconsistencies.
// Run: node research/rec034_rutherford_geiger.js
function audit(){
const I=[[15,56,106,152,170,122,88,50,17,12,3,0,0,1,0],[17,39,88,116,120,98,63,37,4,9,4,1,0,0,0],[15,56,97,139,118,96,60,26,18,3,3,1,0,0,0],[10,52,92,118,124,92,62,26,6,3,0,2,0,0,1]];
const A=[[0,3,4,7,17,35,42,60,71,49,46,22,19,11,2,5,1,2,0,0,0,0],[0,2,3,6,19,33,34,56,32,34,27,24,11,7,5,3,1,1,0,0,0,0],[0,0,6,8,25,39,39,51,42,38,26,17,11,6,5,2,1,0,0,0,0,0],[0,1,7,11,14,30,40,47,48,36,27,18,8,4,1,0,1,1,0,0,1,0]];
const B=[[0,2,4,9,21,35,46,56,68,48,35,30,15,12,6,8,0,0,0,0,1,0],[0,1,5,7,21,27,38,46,40,38,28,16,12,9,3,5,0,1,0,1,0,0],[0,0,5,12,32,38,32,41,36,50,32,14,11,6,5,1,0,0,0,0,0,1],[0,0,3,18,25,26,35,44,36,37,36,15,6,8,2,0,1,0,2,0,0,0]];
const printedI=[57,203,383,525,532,408,273,139,45,27,10,4,0,1,1], printedA=[0,6,20,32,75,137,155,214,193,157,126,81,49,28,13,10,4,4,0,0,1,0],printedB=[0,3,17,46,99,126,151,187,180,173,131,75,44,35,16,14,1,1,2,1,1,1],printedAB=[0,9,37,78,174,263,306,401,373,330,257,156,93,63,29,24,5,5,2,1,2,1];
const m=(h,p)=>h.reduce((s,v,k)=>s+v*k**p,0);
const pool=t=>t[0].map((_,k)=>t.reduce((s,h)=>s+h[k],0));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const stats=h=>{const n=m(h,0),s=m(h,1),q=m(h,2);return {n,s,q,fano:(n*q-s*s)/(n*s)}};
for(const [t,p] of [[I,printedI],[A,printedA],[B,printedB],[A.concat(B),printedAB]])check(eq(pool(t),p),"column sum");
check(eq(I.map(h=>m(h,0)),[792,596,632,588]),"I n");
check(eq(A.map(h=>m(h,0)),[396,298,316,295]),"A n");
check(eq(B.map(h=>m(h,0)),[396,298,316,294]),"B n");
check(eq(I.map(h=>m(h,1)),[3179,2334,2373,2211]),"I s");
check(eq(A.map(h=>m(h,1)),[3182,2330,2373,2214]),"A s");
check(eq(B.map(h=>m(h,1)),[3180,2333,2371,2210]),"B s");
const delta=A.map((h,i)=>m(h,1)-m(I[i],1));check(eq(delta,[3,-4,0,3]),"pairing delta");
const h=A[3], repairs=[];
for(let x=0;x<h.length;x++)for(let y=x;y<h.length;y++){
 if(x+y>=h.length||h[x]<1||h[y]<(x===y?2:1))continue;
 const r=h.slice();r[x]--;r[y]--;r[x+y]++;
 check(m(r,0)===294&&m(r,1)===2214,"repair totals");
 const p=pool(A.slice(0,3).concat([r])),n=m(p,0),s=m(p,1),q=m(p,2);
 const numerator=n*q-s*s, denominator=n*s;
 check(numerator<denominator,"A repair dispersion");
 repairs.push({x,y,numerator,denominator});
}
repairs.sort((a,b)=>a.numerator-b.numerator);
check(repairs.length===98,"repair count");
check(eq([repairs[0].x,repairs[0].y,repairs.at(-1).x,repairs.at(-1).y],[1,2,10,11]),"extrema");
check(eq(h.map((c,k)=>c&&m(h,1)-k===m(I[3],1)?k:-1).filter(k=>k>=0),[3]),"unique deletion");
return {rows:{I:I.map(stats),A:A.map(stats),B:B.map(stats)},pooled:{I:stats(pool(I)),A:stats(pool(A)),B:stats(pool(B)),AB:stats(pool(A.concat(B)))},delta,repairCount:repairs.length,min:repairs[0],max:repairs.at(-1)};
}
console.log(JSON.stringify(audit(), null, 2));
