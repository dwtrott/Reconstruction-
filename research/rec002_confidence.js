// REC-002; source: Peirce & Jastrow 1885, p.78 second-group table, checked p.81.
// Run: node research/rec002_confidence.js
function audit(){
 const rows=[
 {ratio:1.015,right:[110,51,3,1],wrong:[66,17,2,0]},
 {ratio:1.030,right:[106,72,23,2],wrong:[35,11,1,0]},
 {ratio:1.060,right:[86,75,54,24],wrong:[8,1,2,0]}
 ];
 const sum=a=>a.reduce((s,v)=>s+v,0);
 const check=(b,m)=>{if(!b)throw Error(m)};
 function metrics({right:r,wrong:w}){
   const R=sum(r),W=sum(w),n=R+W;
   const curves=Array.from({length:4},(_,t)=>{
     const k=sum(r.slice(t)),e=sum(w.slice(t));
     return {threshold:t,retained:k+e,coverage:(k+e)/n,accuracy:k/(k+e),error:e/(k+e)};
   });
   let concordant=0;
   for(let j=0;j<4;j++)concordant+=r[j]*(sum(w.slice(0,j))+w[j]/2);
   return {n,R,W,zeroAccuracy:r[0]/(r[0]+w[0]),zeroN:r[0]+w[0],auc:concordant/(R*W),concordant,pairs:R*W,curves};
 }
 const results=rows.map(row=>({ratio:row.ratio,...metrics(row)}));
 const pooled={right:[0,1,2,3].map(i=>sum(rows.map(r=>r.right[i]))),wrong:[0,1,2,3].map(i=>sum(rows.map(r=>r.wrong[i])))};
 const combined=metrics(pooled);
 check(results.every(r=>r.n===250),'250 per row');
 check(results.map(r=>r.W).join(',')==='85,47,11','errors agree with p81 group 2 means');
 check(combined.n===750,'total');
 check(combined.W===143,'total errors');
 const withinAuc=sum(results.map(r=>r.concordant))/sum(results.map(r=>r.pairs));
 const crossAuc=(combined.concordant-sum(results.map(r=>r.concordant)))/(combined.pairs-sum(results.map(r=>r.pairs)));
 check(results.every(r=>r.zeroAccuracy>0.5),'zero rating above half');
 check(results.every(r=>r.curves[1].accuracy>r.curves[0].accuracy),'selective accuracy improves');
 // Exact one-channel counterexample. Signed evidence E takes four equally probable
 // values under stimulus +: -2,-1,+1,+2 with probabilities below; reflect for stimulus -.
 // Answer sign(E); confidence zero iff |E|=1. No second discrimination channel.
 const singleChannel={negativeStrong:0.05,negativeWeak:0.15,positiveWeak:0.35,positiveStrong:0.45};
 const weak=singleChannel.positiveWeak/(singleChannel.positiveWeak+singleChannel.negativeWeak);
 check(Math.abs(Object.values(singleChannel).reduce((s,v)=>s+v,0)-1)<1e-12,'distribution normalized');
 check(Math.abs(weak-.7)<1e-12,'zero confidence 70% correct in witness');
 return {rows,results,pooled,combined,withinAuc,crossAuc,singleChannel,weak};
}
console.log(JSON.stringify(audit(),null,2));
