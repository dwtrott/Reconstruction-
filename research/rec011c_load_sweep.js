'use strict';
function audit(){
  // Smeaton 1759 journal pp.110–112; separate printing pp.13–15.
  // [payload lb, rpm, printed payload* rpm]; stall is a separate observation.
  const rows=[[4,45,180],[5,42,210],[6,36.25,217.5],[7,33.75,236.25],[8,30,240],[9,26.5,238.5],[10,22,220],[11,16.5,181.5]];
  const stall={payload:12,status:"ceased working",rpm:null};
  const tare=10/16, dryAt30=(10+2)/16, travel=9/2;
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  const near=(a,b)=>Math.abs(a-b)<1e-9;
  const winner=c=>rows.reduce((a,b)=>(a[0]+c)*a[1]>=(b[0]+c)*b[1]?a:b)[0];
  rows.forEach(([l,n,p])=>assert(near(l*n,p),"printed product"));
  const table=rows.map(([l,n,p])=>({payload:l,rpm:n,payloadWork:p*travel,scaleWork:(l+tare)*n*travel,constantCorrectedWork:(l+tare+dryAt30)*n*travel}));
  const w8=table.find(x=>x.payload===8);
  const w7=table.find(x=>x.payload===7);
  const crossing=(240-236.25)/(33.75-30);
  const neededDryAt3375=(8+tare+dryAt30)*30/33.75-7-tare;
  assert(winner(0)===8&&winner(tare)===8&&winner(tare+dryAt30)===7,"ranking reversal");
  assert(near(crossing,1),"crossing");
  assert(near((7+crossing)*33.75,(8+crossing)*30),"tie");
  // Endpoint comparisons with all other affine lines certify the envelope on [0,1.375].
  for(const [l,n] of rows.filter(r=>r[0]!==7&&r[0]!==8)){
    for(const c of [0,crossing])assert((8+c)*30>(l+c)*n,"8 envelope");
    for(const c of [crossing,tare+dryAt30])assert((7+c)*33.75>(l+c)*n,"7 envelope");
  }
  assert(near(w8.constantCorrectedWork,1265.625),"published effect rounding");
  assert(near(neededDryAt3375,17/24),"dry threshold");
  assert(dryAt30>neededDryAt3375,"monotone dry-loss implication");
  return {rows,stall,tare,dryAt30,travel,table,crossing,neededDryAt3375,delta:w7.constantCorrectedWork-w8.constantCorrectedWork,efficiencies:[w8.payloadWork,w8.scaleWork,w8.constantCorrectedWork].map(x=>100*x/3970),fullHeadEfficiencies:[w8.payloadWork,w8.scaleWork,w8.constantCorrectedWork].map(x=>100*x/(264.7*30))};
}
console.log(JSON.stringify(audit(), null, 2));
