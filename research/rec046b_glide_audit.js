"use strict";
// REC-046B: printed source and modeled kinematics; see companion note.
function audit(){
  const check=(p,m)=>{if(!p)throw Error(m)};
  const close=(a,b)=>Math.abs(a-b)<1e-9;
  const source={lastSixPrintedExclusive:375,lastSixExtractedExclusive:37,totalEstimate:[700,1000],days:6,headwindMph:9};
  const min=source.lastSixPrintedExclusive+1;
  const minOCR=source.lastSixExtractedExclusive+1;
  let least=1, witness;
  for(let n=source.totalEstimate[0];n<=source.totalEstimate[1];n++){
    for(let k=min;k<=n;k++){
      if(k/n<least){least=k/n;witness=[k,n]}
    }
  }
  check(close(least,.376)&&witness.join()==="376,1000","count bound");
  const glides=[[156.5,6.5,5],[225,10.25,5+25/60]];
  const kinematics=glides.map(([feet,seconds,angle])=>{
    const ground=feet/seconds*3600/5280; // assume horizontal distance
    const slope=Math.tan(angle*Math.PI/180);
    const down=ground*slope;
    const relativeRatio=up=> (ground+source.headwindMph)/(down+up);
    const r={feet,seconds,angle,ground,down,groundRatio:1/slope,airHorizontal:ground+9,ratioNoUpdraft:relativeRatio(0),ratioUpdraft2mph:relativeRatio(2),parallelUpdraft:9*slope,ratioParallel:relativeRatio(9*slope)};
    check(close(r.ratioParallel,r.groundRatio),"parallel flow invariance");
    check(r.ratioNoUpdraft>r.groundRatio&&r.groundRatio>r.ratioUpdraft2mph,"countermodels");
    return r;
  });
  check(close(kinematics[0].ground,16.416083916083917)&&close(kinematics[1].ground,14.966740576496674),"speed");
  const power={reportedDrag:30,geometryDrag:250*Math.tan(7*Math.PI/180),hp18:30*18/375,hp25:30*25/375};
  check(close(power.hp18,1.44)&&close(power.hp25,2),"power");
  return {source,minLastSix:min,minimumShare:least,witness,minPerDay:min/6,minimumShareFromBadExtraction:minOCR/1000,kinematics,power};
}
console.log(JSON.stringify(audit(), null, 2));
