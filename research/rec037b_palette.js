// REC-037B; Node.js, no dependencies. Data from Church 1890 p. 297.
// Conditional binary palette memberships, not recovered individual identities.
const assert = require('node:assert/strict');
const n=46;
const percentages={"Gamboge":70,"Indian yellow":24,"Vermilion":70,"Carmine":8,"Crimson lake":22,"Purple madder":28,"Brown madder":74,"Brown pink":11,"Vandyke brown":74,"Sepia":65,"Indigo":52};
const candidates=(p,tol2)=>Array.from({length:n+1},(_,k)=>k).filter(k=>2*Math.abs(100*k-n*p)<=n*tol2);
for(const [name,p] of Object.entries(percentages)) console.log(name,p,candidates(p,1),candidates(p,2));
assert.deepEqual(candidates(8,1),[]);
assert.deepEqual(candidates(8,2),[4]);
const [A,B,C]=['Gamboge','Brown madder','Indigo'].map(k=>{
 const a=candidates(percentages[k],1); assert.equal(a.length,1);
 assert.deepEqual(candidates(percentages[k],2),a); return a[0];
});
const t=17;
assert.deepEqual([A,B,C],[32,34,24]);
const rows=[];
for(let ab=0;ab<=A-t;ab++)for(let ac=0;ac<=C-t;ac++)for(let bc=0;bc<=C-t;bc++){
 const a=A-t-ab-ac,b=B-t-ab-bc,c=C-t-ac-bc;
 const none=n-t-a-b-c-ab-ac-bc;
 if(Math.min(a,b,c,none)<0)continue;
 const r=[none,a,b,c,ab,ac,bc,t];
 assert.equal(r.reduce((x,y)=>x+y),n);
 assert.equal(a+ab+ac+t,A);assert.equal(b+ab+bc+t,B);assert.equal(c+ac+bc+t,C);
 rows.push(r);
}
assert.equal(rows.length,278);
const metrics={
 union:r=>n-r[0],exact2:r=>r[4]+r[5]+r[6],atleast2:r=>r[4]+r[5]+r[6]+r[7],
 AB:r=>r[4]+r[7],AC:r=>r[5]+r[7],BC:r=>r[6]+r[7],exact1:r=>r[1]+r[2]+r[3]
};
const expected={union:[37,46],exact2:[10,19],atleast2:[27,36],AB:[20,32],AC:[17,24],BC:[17,24],exact1:[1,19]};
for(const [key,f] of Object.entries(metrics)){
 const lo=Math.min(...rows.map(f)),hi=Math.max(...rows.map(f));
 assert.deepEqual([lo,hi],expected[key]);
 console.log(key,lo,hi,rows.find(r=>f(r)===lo),rows.find(r=>f(r)===hi));
}
console.log('PASS',rows.length,'feasible anonymous profile tables');
