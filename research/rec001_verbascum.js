// Run: node research/rec001_verbascum.js
// Source: https://darwin-online.org.uk/converted/pdf/1867_Scott_Verbasca_A5856.pdf
// Transcribed from page images, not OCR. No dependencies.
function audit() {
  // Scott 1867, Table 1 pp.147–148. [row, recipient, pollen, flowers, capsules, seeds].
  const t1=[[1,"violet","rose",10,8,193],[2,"rose","violet",12,9,306],[3,"violet","white",10,6,120],[4,"white","violet",16,11,287],[5,"white","rose",8,4,116],[6,"rose","white",8,0,0],[7,"violet","nigrum",10,3,57],[8,"white","nigrum",10,6,110],[9,"rose","nigrum",10,7,107],[10,"violet","self",18,0,0],[11,"rose","self",18,0,0],[12,"white","self",18,0,0]];
  // Table 2 pp.153–154, successful within-species crosses; herbarium baseline has no flower count.
  const t2=[[1,"violet","natural",null,4,142],[2,"rose","violet",12,9,306],[3,"white","rose",7,5,154],[4,"white","violet",16,11,287],[5,"violet","rose",10,8,193],[6,"violet","white",10,6,120]];
  // Tables 3–7 rows 1–2, pp.155,156,158,159,162: name, table, self N,C,S, cross N,C,S.
  const pairs=[["lychnitis white",3,6,6,250,8,8,274],["lychnitis yellow",4,6,6,226,8,7,249],["blattaria white",5,8,8,438,6,5,217],["blattaria yellow",6,8,7,354,6,3,147],["thapsus yellow",7,8,8,920,4,2,218]];
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const close=(a,b)=>Math.abs(a-b)<1e-10;
  const metrics=(n,c,s)=>({n,c,s,capsuleRate:n===null?null:c/n,seedsPerCapsule:c===0?null:s/c,seedsPerFlower:n===null?null:s/n});
  const rows=(t)=>t.map(([row,recipient,pollen,n,c,s])=>({row,recipient,pollen,...metrics(n,c,s)}));
  const a=rows(t1), b=rows(t2);
  const p=pairs.map(([name,table,n,c,s,m,k,r])=>{
    const self=metrics(n,c,s), cross=metrics(m,k,r);
    return {name,table,self,cross,conditionalRatio:cross.seedsPerCapsule/self.seedsPerCapsule,unconditionalRatio:cross.seedsPerFlower/self.seedsPerFlower};
  });
  for(const r of [...a,...b,...p.flatMap(x=>[x.self,x.cross])]){
    check(r.c>=0&&r.s>=0&&(r.n===null||r.c<=r.n),"counts");
    if(r.c&&r.n!==null)check(close(r.seedsPerFlower,r.capsuleRate*r.seedsPerCapsule),"factorization");
    if(!r.c)check(r.s===0&&r.seedsPerCapsule===null,"zero capsule handling");
  }
  const sum=(rs,key)=>rs.reduce((z,r)=>z+r[key],0);
  check(sum(a.slice(0,6),"n")===64&&sum(a.slice(0,6),"c")===38&&sum(a.slice(0,6),"s")===1022,"cross totals");
  check(sum(a.slice(9),"n")===54&&sum(a.slice(9),"c")===0,"self totals");
  check(a[4].seedsPerCapsule>a[3].seedsPerCapsule&&a[4].seedsPerFlower<a[3].seedsPerFlower,"white recipient reversal T1");
  check(b[2].seedsPerCapsule>b[3].seedsPerCapsule&&b[2].seedsPerFlower>b[3].seedsPerFlower,"white recipient T2 sensitivity");
  check(b[0].n===null&&b[0].seedsPerFlower===null,"unknown herbarium exposure");
  for(const [w,y] of [[0,1],[2,3]]){
    check(p[y].cross.seedsPerCapsule>p[w].cross.seedsPerCapsule&&p[y].cross.seedsPerFlower<p[w].cross.seedsPerFlower,"reciprocal color reversal");
  }
  check(p.every(x=>x.conditionalRatio<1&&x.unconditionalRatio<1),"within-recipient cross deficit survives");
  check(p[4].conditionalRatio>0.94&&p[4].unconditionalRatio<0.48,"thapsus magnitude");
  return {table1:a,table2:b,pairedComparisons:p,allAssertionsPassed:true};
}
console.log(JSON.stringify(audit(), null, 2));
