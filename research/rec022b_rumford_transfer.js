// REC-022B. Run: node research/rec022b_rumford_transfer.js
function audit(){
 const times=[0,15,30,45,60,75,90,120,150,180,210,240];
 // temperatures in eighths F, two OCR readings retained
 const bare=[401,412,420,430,435,444,450,460,466,476,484,488];
 const cover=[394,412,425,439,448,457,468,480,490,497,504,508];
 const altBare=bare.slice(); altBare[4]=433;
 const altCover=cover.slice(); altCover[0]=396;
 const air=[[0,512],[15,516],[30,520],[240,516]];
 const assert=(b,msg)=>{if(!b)throw Error(msg)};
 const results=[];
 for(const [name,series,d] of [["bare",bare,45],["bare alternate",altBare,45],["covered",cover,27.75],["covered alternate",altCover,27.75]]){
  const t0=series[0]/8, tf=series.at(-1)/8;
  const k=Math.log(1.25)/d, q=Math.exp(-240*k);
  const maxPred=65+(t0-65)*q;
  const required=(tf-t0*q)/(1-q);
  // Sensitivity: ±1/8 F on both warming readings, ambient envelope
  // enlarged by 1/8 F, cooling excesses independently ±1/8 F,
  // cooling duration ±1/4 min. Cooling is otherwise constant ambient.
  const A=521, I=series[0]+1, F=series.at(-1)-1, D=BigInt(4*d-1);
  // q_min = (319/401)^(960/D). Exact test q_min > (A-F)/(A-I).
  assert(319n**960n*BigInt(A-I)**D>401n**960n*BigInt(A-F)**D,name+" exact rejection");
  const qmin=(319/401)**(960/Number(D));
  const robustPred=(A+(I-A)*qmin)/8;
  const warmMin=Math.log((A-I)/(A-F))/240;
  const B=511, J=series[0]-1, G=series.at(-1)+1;
  const warmMax=Math.log((B-J)/(B-G))/240;
  const coolMax=-Math.log(319/401)/(d-.25);
  assert(warmMin>coolMax,name+" rate separation");
  results.push({name,k,maxPred,required,robustPred,margin:F/8-robustPred,warmMin,warmMax,coolMax});
 }
 for(const b of [bare,altBare])for(const c of [cover,altCover]){
  assert(times.slice(2).every((_,i)=>c[i+2]-b[i+2]>2),"covered warmer after 30 min even with rounding");
 }
 assert(Math.min(...results.filter(x=>x.name.startsWith("covered")).map(x=>x.warmMin))>Math.max(...results.filter(x=>x.name.startsWith("bare")).map(x=>x.warmMax)),"warming rate ordering");
 return {times,bare,cover,altBare,altCover,air,results};
}
console.log(JSON.stringify(audit(), null, 2));
