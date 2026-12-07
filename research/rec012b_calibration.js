"use strict";
function audit() {
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  const hull=xs=>[Math.min(...xs),Math.max(...xs)];
  const cross=(xs,ys,f)=>xs.flatMap(x=>ys.map(y=>f(x,y)));
  const a=(7.7/11.55)/(489/42.1);
  const r1=2.75/41.9,r2=2.85/41.9;
  // Assumed independent nearest-last-place rounding of secondary transcription.
  // Independent wide-length intervals enlarge the feasible set even though the reading is shared.
  const A=[(7.65/11.555)/(489.5/42.05),(7.75/11.545)/(488.5/42.15)];
  const R1=[2.745/41.95,2.755/41.85],R2=[2.845/41.95,2.855/41.85];
  const p=(r,a)=>Math.log(r)/Math.log(a);
  const direct=[hull(cross(R1,A,p)),hull(cross(R2,A,p))];
  const reciprocal=direct.map(([lo,hi])=>[1/hi,1/lo]);
  const k=hull(cross(R1,R2,(x,y)=>Math.log(x)/Math.log(y)));
  const reported=[[.9755,.9765],[.995,1.005]];
  const minRatio=reported[1][0]/reported[0][1];
  const maximumReciprocalSecond=reported[0][1]*k[1];
  const disjoint=([a,b],[c,d])=>b<c||d<a;
  assert(R1[1]<R2[0],"Length ratios must be ordered");
  assert(k[0]>1 && k[1]<minRatio,"Common-calibration reciprocal ordering/gap");
  assert(1/k[0]<minRatio,"Common-calibration direct ratio incompatibility");
  assert(direct.every((b,i)=>disjoint(b,reported[i])),"Direct calibrated intervals disjoint");
  assert(reciprocal.every((b,i)=>disjoint(b,reported[i])),"Reciprocal calibrated intervals disjoint");
  return {a,r1,r2,A,R1,R2,direct,reciprocal,k,minRatio,maximumReciprocalSecond,
    requiredTolerance:1-maximumReciprocalSecond,
    nominalSecondDirect:.976*Math.log(r2)/Math.log(r1),
    nominalSecondReciprocal:.976*Math.log(r1)/Math.log(r2),
    nominalAreaDirect:[r1**(1/.976),r2],nominalAreaReciprocal:[r1**.976,r2]};
}
console.log(JSON.stringify(audit(), null, 2));
