// REC-080: 1817 Edinburgh Medical and Surgical Journal, vol 13, p.263, hat-shop table.
// Run: node research/rec080_hatshop.js. Integer arithmetic, no dependencies.
function audit(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const E=[0,285,2285,6285,16428,27428,21571,13000,8428,3142,857,285,0], L=[450,164,4942,11696,25864,28830,13344,10049,3789,328,328,164,0], sum=a=>a.reduce((x,y)=>x+y,0);
 const units=100000, K=5000;
 function match(a,n){
   const c=a.map(x=>Math.floor((x*n+units-1)/units));
   const ok=c.map((v,i)=>Math.floor(units*v/n)===a[i]?i:-1).filter(i=>i>=0);
   const fixed=sum(ok.map(i=>c[i]));
   assert(fixed<=n,"fixed counts exceed total; optimization needs generalization");
   if(ok.length===a.length && fixed!==n) ok.pop();
   return {c,ok,errors:a.length-ok.length};
 }
 function scan(a){
   const rows=Array.from({length:K},(_,i)=>({n:i+1,...match(a,i+1)}));
   const best=Math.min(...rows.map(r=>r.errors));
   return {best,ns:rows.filter(r=>r.errors===best).map(r=>r.n)};
 }
 const e=scan(E),l=scan(L);
 assert(e.best===0&&JSON.stringify(e.ns)===JSON.stringify([700,1400,2100,2800,3500,4200,4900]),"Edinburgh scan");
 assert(l.best===3&&JSON.stringify(l.ns)===JSON.stringify([607,1214,1821,2428,3035,3642,4249,4856]),"London scan");
 assert(sum(E)===99994&&sum(L)===99948,"column sums");
 const ec=match(E,700).c;
 const lc=[3,1,30,71,157,175,81,61,23,2,2,1,0];
 const fixed=match(L,607).ok,missing=Array.from({length:13},(_,i)=>i).filter(i=>!fixed.includes(i));
 assert(JSON.stringify(missing)==="[0,9,10]"&&sum(lc)===607,"London repair");
 const repaired=lc.map(v=>Math.floor(units*v/607));
 assert(JSON.stringify(repaired)==="[494,164,4942,11696,25864,28830,13344,10049,3789,329,329,164,0]","repaired values");
 const base=lc.map((v,i)=>fixed.includes(i)?v:0), rem=607-sum(base);
 assert(rem===7,"missing count mass");
 const x=Array.from({length:13},(_,i)=>156+3*i);
 const dot=(a,b)=>sum(a.map((v,i)=>v*b[i]));
 const outcomes=[];
 for(let a=0;a<=rem;a++)for(let b=0;b<=rem-a;b++){
   const c=base.slice(); c[0]=a;c[9]=b;c[10]=rem-a-b;
   assert(sum(c)===607&&fixed.every(i=>Math.floor(units*c[i]/607)===L[i]),"completion");
   outcomes.push({tail:sum(c.slice(7)),mean8:dot(c,x)});
 }
 const range=key=>[Math.min(...outcomes.map(o=>o[key])),Math.max(...outcomes.map(o=>o[key]))];
 assert(outcomes.length===36&&JSON.stringify(range("tail"))==="[85,92]"&&JSON.stringify(range("mean8"))==="[103347,103557]","sharp bounds");
 assert(sum(ec.slice(7))===180&&180*607>92*700,"tail ordering");
 for(const n of l.ns){
   const k=n/607, m=match(L,n);
   assert(JSON.stringify(m.ok)===JSON.stringify(fixed)&&fixed.every(i=>m.c[i]===k*base[i]),"scale invariance");
 }
 return {e,l,ec,lc,repaired,missing,completions:outcomes.length,tailLondon:range("tail").map(v=>v/607),tailEdinburgh:180/700,meanLondon:range("mean8").map(v=>v/(8*607)),meanEdinburgh:dot(ec,x)/(8*700)};
}
console.log(JSON.stringify(audit(), null, 2));
