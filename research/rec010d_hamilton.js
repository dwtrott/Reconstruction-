'use strict';
// REC-010D: Hamilton (1825) provisional aggregate and reuse of REC-010B data.
const {C,D}=require('./rec010b_williams.js');
const assert=require('node:assert/strict');
function transitions(rows){
 const detail=rows.slice(1).map((r,i)=>({from:rows[i][0],to:r[0],dT:r[1]-rows[i][1],dDepth:r[2]-rows[i][2]}));
 const c=detail.filter(r=>r.dT*r.dDepth>0).length;
 const d=detail.filter(r=>r.dT*r.dDepth<0).length;
 return {c,d,t:detail.length-c-d,detail};
}
function audit(){
 const a=transitions(C),b=transitions(D);
 const n=2029,w=1101; // Hamilton p.141 prose; corroborated in 1855 textbook
 const jan={N:20,W:45,E:15,S:8,variable:10,total:98}; // provisional OCR of p.140: check against facsimile
 const rest={w:w-jan.W,n:n-jan.total};
 assert.deepEqual([a.c,a.d,a.t],[8,1,0]);
 assert.deepEqual([b.c,b.d,b.t],[10,2,3]);
 assert.equal(jan.N+jan.W+jan.E+jan.S+jan.variable,jan.total);
 assert.ok(2*jan.W<jan.total && 2*w>n);
 assert.ok(rest.w<=rest.n);
 return {westFraction:w/n,januaryCandidate:jan.W/jan.total,otherMonthsConditional:rest.w/rest.n,C:a,D:b,pooledAdjacentNonTie:(a.c+b.c)/(a.c+b.c+a.d+b.d)};
}
if(require.main===module)console.log(JSON.stringify(audit(),null,2));
module.exports={audit,transitions};
