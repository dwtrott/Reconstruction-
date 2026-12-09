'use strict';
// REC-038: primary table, AJS 1887 p. 340; values in tenths of divisions.
function audit(){
 const rows=[[447,440,435,397,352,347,343,325,282,262,238,232,203,187,175,168,137],[574,573,582,592,587,602,608,620,615,633,658,673,697,707,730,702,722],[273,235,220,193,192,193,187,188,162,143,133,128,133,123,102,73,65],[612,633,633,682,677,693,703,698,690,713,713,705,712,712,705,725,757],[260,260,282,292,315,320,313,317,330,358,365,373,388,410,427,437,440],[668,665,660,643,622,610,613,597,582,557,537,547,550,582,585,570,560]];
 const printed=[[431,416,412,394,377,381,379,378,353,346,343,344,344,339,336,314,308],[513,519,525,539,538,541,543,537,534,543,538,542,550,568,572,577,586]];
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const results=[];
 for(let g=0;g<2;g++){
  const rr=rows.slice(g*3,g*3+3);
  const s=rr[0].map((_,j)=>rr.reduce((t,r)=>t+r[j],0));
  const mismatches=s.flatMap((v,j)=> Math.round(v/3)!==printed[g][j]?[{j,sum:v,printed:printed[g][j]}]:[]);
  // z numerators in 1/6000 fringe units: average of three quarter contrasts.
  const z=Array.from({length:9},(_,j)=>s[j]-2*s[j+4]+s[j+8]);
  const a=[z[0],-z[4],z[8]],b=[z[2],-z[6]];
  const D=156; // 0.025 residual budget + 0.001 half-unit printing allowance.
  const bounds=v=>[Math.max(...v)-D,Math.min(...v)+D];
  const A=bounds(a),B=bounds(b);
  const ampSq=Math.max(...A.map(x=>x*x))+Math.max(...B.map(x=>x*x));
  const minAxial2=Math.max(Math.max(...a)-Math.min(...a),Math.max(...b)-Math.min(...b));
  assert(A[0]<=0&&A[1]>=0&&B[0]<=0&&B[1]>=0,'zero axial feasible');
  assert(Math.max(...z.map(Math.abs))<=150,'zero all contrasts feasible without rounding allowance');
  assert(ampSq<(1200*1200),'classical amplitude excluded');
  // Numerical full intersection of 18 halfplanes, as independent sensitivity diagnostic.
  const polygon=(d)=>{
   const lines=z.flatMap((v,j)=>{const c=Math.cos(j*Math.PI/4),s=Math.sin(j*Math.PI/4);return [[c,s,v+d],[-c,-s,-v+d]]});
   const pts=[];
   for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
    const [a,b,c]=lines[i],[e,f,h]=lines[j],det=a*f-b*e;
    if(Math.abs(det)<1e-9)continue;
    const x=(c*f-b*h)/det,y=(a*h-c*e)/det;
    if(lines.every(([u,v,w])=>u*x+v*y<=w+1e-7))pts.push([x,y]);
   }
   return Math.max(...pts.map(([x,y])=>Math.hypot(x,y)))/6000;
  };
  const full=polygon(D);
  assert(full<=Math.sqrt(ampSq)/6000+1e-10,'polygon inside axial box');
  let lo=156,hi=2000;
  for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(polygon(mid)<.2)lo=mid;else hi=mid}
  results.push({group:g===0?'noon':'evening',mismatches,z,A,B,ampSq,axialMax:Math.sqrt(ampSq)/6000,fullMax:full,minAxialResidual:minAxial2/12000,zeroResidual:Math.max(...z.map(Math.abs))/6000,printedContrastBudgetAtAmplitudePoint2:hi/6000});
 }
 assert(JSON.stringify(results[0].z)===JSON.stringify([91,2,-10,-51,46,83,87,10,-83]),'noon numerators');
 assert(JSON.stringify(results[1].z)===JSON.stringify([-86,-60,-68,18,60,71,116,94,59]),'evening numerators');
 return results;
}
console.log(JSON.stringify(audit(),null,2));
