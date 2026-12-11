// REC-079 — Schiehallion calibration audit. Run: node research/rec079_schiehallion.js
function audit() {
  const assert=(x,m)=>{if(!x)throw new Error(m)};
  const close=(x,y,e=1e-9)=>assert(Math.abs(x-y)<=e,`${x} != ${y}`);
  const sum=a=>a.reduce((s,v)=>s+v,0);
  // Maskelyne 1775 pp. 528–531. Arcseconds in tenths; source order preserved.
  const west=[541,547,540,554,550,550,522,540,543,531];
  const east=[545,523,568,535,545,572,561,553,541,551];
  const W=["beta Cas","alpha Cas","eta Cas","iota Dra","eta Dra","beta Dra","39 Dra","45 Dra","46 Dra","53 Dra"];
  const E=["beta Cas","alpha Cas","epsilon UMa","beta Dra","39 Dra","46 Dra","omicron Dra","49 Dra","53 Dra","23 Cyg"];
  const shared=W.filter(s=>E.includes(s));
  const pair=shared.map(s=>[west[W.indexOf(s)],east[E.indexOf(s)]]);
  const dif=pair.map(([w,e])=>e-w);
  assert(sum(west)===5418 && sum(east)===5494,"group sums");
  assert(shared.length===6 && JSON.stringify(dif)==="[4,-24,-15,23,29,10]","matched differences");
  const balanced=(sum(west)+sum(east))/200;
  const matched=sum(pair.map(([w,e])=>w+e))/120;
  const pairedHalfGap=sum(dif)/120;
  const commonOffsetError=(Math.max(...dif)-Math.min(...dif))/40;
  close(balanced,54.56); close(matched,54.125); close(pairedHalfGap,.225); close(commonOffsetError,1.325);
  const midpoint=(Math.max(...dif)+Math.min(...dif))/20; // common E-W difference, arcsec
  close(Math.max(...dif.map(d=>Math.abs(d/10-midpoint)/2)),commonOffsetError);
  // Hutton 1778 pp. 704, 706, 709, 710.
  const coeff=29/2700000;
  const round3=x=>Math.round(x*1000)/1000;
  const north=22*coeff*5897, south=.75*coeff*3011.56;
  close(round3(north*12),16.721); close(round3(south),.024);
  close(round3(south*12),.291);
  close(5897.119-16.721-.327,5880.071);
  close(5897.120-1.394-.327,5895.399);
  close(3011.560+.024-.167,3011.417);
  close(round3(3011.560+12*south-.167),3011.684);
  close(round3(4185*22*coeff),.989);
  close(round3(4183*23.5*coeff),1.056);
  // Literal Hutton formula rounds to 1.393, not printed 1.394.
  close(round3(north),1.393);
  // Fixed-angle north-only counterfactual; NOT Hutton's actual survey adjustment.
  const arcOld=4364.4/101.64, arcNew=arcOld*5895.399/5880.071;
  close(arcNew-arcOld,.11193420327302);
  return {westMean:sum(west)/100,eastMean:sum(east)/100,balanced,shared,pairDifferences: dif.map(x=>x/10),matched,pairedHalfGap,commonOffsetError,north,south,north12:north*12,south12:south*12,arcOld,arcNew,deflectionOld:balanced-arcOld,deflectionNew:balanced-arcNew};
}
console.log(JSON.stringify(audit(), null, 2));
