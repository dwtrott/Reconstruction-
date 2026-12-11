// REC-084: exact integer-lattice audit of Rayleigh (1879), printed p. 158.
// Run: node research/rec084_rayleigh_pipes.js
function audit(){
  // Original page 158, rows I-IV. Each integer is the printed beat rate times 20.
  // This representation is compatible with the described 20-second count; not independently recovered raw tallies.
  const rows=[
    {id:"I",a:[90,90],b:[100,96],joint:[64,62]},
    {id:"II",a:[96],b:[102],joint:[76]},
    {id:"III",a:[103,104],b:[106,109],joint:[100,103]},
    {id:"IV",a:[116,117],b:[143,150,149],joint:[107,110,109]}
  ];
  const assert=(x,m)=>{if(!x)throw Error(m)};
  const mean120=x=>6*x.reduce((a,b)=>a+b,0)/x.length;
  const results=rows.map(r=>{
    const [a,b,c]=[r.a,r.b,r.joint].map(mean120);
    const gap=Math.min(a,b)-c;
    const shift=a+b-2*c;
    const singles=r.a.concat(r.b);
    const rawGap=Math.min(...singles)-Math.max(...r.joint);
    const comparisons=singles.flatMap(x=>r.joint.map(y=>x-y));
    assert([a,b,c].every(Number.isInteger),"exact mean lattice");
    // Witnesses for sharp L-infinity repairs, scaling each frequency by 480.
    const A=4*a,B=4*b,C=4*c;
    const eConvex=2*gap,eOdd=shift;
    assert(C+eConvex===Math.min(A-eConvex,B-eConvex),"convex witness");
    assert(2*(C+eOdd)===(A-eOdd)+(B-eOdd),"odd witness");
    return {id:r.id,mean120:[a,b,c],convexGap120:gap,oddShift240:shift,rawGap20:rawGap,
      convexErrorHz:eConvex/480,oddErrorHz:eOdd/480,strict:comparisons.filter(x=>x>0).length,ties:comparisons.filter(x=>x===0).length,
      n:singles.length+r.joint.length};
  });
  assert(JSON.stringify(results.map(r=>r.convexGap120))==="[162,120,12,47]","convex gaps");
  assert(JSON.stringify(results.map(r=>r.oddShift240))==="[372,276,48,279]","odd shifts");
  assert(JSON.stringify(results.map(r=>r.rawGap20))==="[26,20,0,6]","raw gaps");
  assert(results.reduce((s,r)=>s+r.n,0)===23,"23 observations");
  assert(results.reduce((s,r)=>s+r.strict,0)===32 && results.reduce((s,r)=>s+r.ties,0)===1,"32 strict, one tie");
  return results;
}
console.log(JSON.stringify(audit(), null, 2));
