// REC-021. Run: node research/rec021_chladni.js
function audit(){
  // Wheatstone 1833 p. 595. Numeric anchors; preserve flags, not Hz.
  const high=[
    [4,4,"110+ 112"],[5,4,"150 153"],[5,5,"180"],
    [6,4,"189 192 196 198 200-"],[6,5,"224+ 231-"],[6,6,"256 264"],
    [7,4,"240 240"],[7,5,"275 280 286 288"],[7,6,"320 324 325"],[7,7,"360 364"],
    [8,4,"286 288 294 299"],[8,5,"336 338"],[8,6,"377+ 384 390 392"],[8,7,"432 435"],[8,8,"480"],
    [9,4,"360"],[9,5,"390 392"],[9,6,"450"],[9,7,"495 510 512"],[9,8,"561"],[9,9,"612"]
  ];
  const axis=[[2,"9- 10+"],[3,"25"],[4,"49- 50"],[5,"81"],[6,"120 121 125 126"],[7,"169"],[8,"224 225 225? 231?"],[9,"289"]];
  const extra=[9,2,"315"];
  const nums=t=>t.split(" ").map(v=>parseInt(v,10));
  const cells=high.map(([m,n,t])=>{
    const v=nums(t),s=m*m+n*n,l=Math.min(...v),u=Math.max(...v);
    return {m,n,t,s,l,u};
  });
  if(cells.length!==21||new Set(cells.map(c=>c.m+","+c.n)).size!==21)throw Error("cell count");
  const a=cells.reduce((x,y)=>x.l*y.s>=y.l*x.s?x:y);
  const b=cells.reduce((x,y)=>x.u*y.s<=y.u*x.s?x:y);
  const num=a.l*b.s-b.u*a.s,den=a.l*b.s+b.u*a.s;
  const e=num/den,k=2*a.l*b.u/den;
  const kn=2*a.l*b.u;
  for(const c of cells){
    if((den-num)*c.l>kn*c.s||kn*c.s>(den+num)*c.u)throw Error("infeasible");
  }
  if(num<=0)throw Error("lower bound");
  const collision=cells.find(c=>c.m===7&&c.n===6);
  if(extra[0]**2+extra[1]**2!==collision.s||nums(extra[2])[0]>=collision.l)throw Error("collision");
  const axisSquares=axis.map(([m,t])=>({m,t,square:(2*m-1)**2,contains:Math.min(...nums(t))<=(2*m-1)**2&&(2*m-1)**2<=Math.max(...nums(t))}));
  if(!axisSquares.every(c=>c.contains))throw Error("axis");
  const relaxed=cells.map(c=>({...c,l:c.l-1,u:c.u+1}));
  const maxLower=Math.max(...relaxed.map(c=>c.l/c.s)),minUpper=Math.min(...relaxed.map(c=>c.u/c.s));
  return {cells:cells.length,numericAnchors:high.reduce((s,c)=>s+nums(c[2]).length,0),maxLower:a,minUpper:b,minimax:{num,den,e,k,relativeToGravest:k/6},expandedOneUnit:{e:(maxLower-minUpper)/(maxLower+minUpper)},collision:{extra,other:collision,minGap:collision.l-nums(extra[2])[0]},axisSquares,wallerRoughScale:4.5,wallerAnchorEnvelopeCoverage:cells.filter(c=>c.l<=4.5*c.s&&4.5*c.s<=c.u).length};
}
console.log(JSON.stringify(audit(),null,2));
