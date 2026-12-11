// REC-089: Hubble 1929, PNAS 15:168–173, Tables 1 and 2 (pp.169,171).
// Numeric columns visually transcribed; M uses implied minus signs; null means blank.
// Table 1: ID,r,v,m,M. Table 2: ID,v,v0,r,m,M. Distances Mpc, velocities km/s.
function audit(){
 const t1=[["SMC",.032,170,1.5,-16],["LMC",.034,290,.5,-17.2],[6822,.214,-130,9,-12.7],[598,.263,-70,7,-15.1],[221,.275,-185,8.8,-13.4],[224,.275,-220,5,-17.2],[5457,.45,200,9.9,-13.3],[4736,.5,290,8.4,-15.1],[5194,.5,270,7.4,-16.1],[4449,.63,200,9.5,-14.5],[4214,.8,300,11.3,-13.2],[3031,.9,-30,8.3,-16.4],[3627,.9,650,9.1,-15.7],[4826,.9,150,9,-15.7],[5236,.9,500,10.4,-14.4],[1068,1,920,9.1,-15.9],[5055,1.1,450,9.6,-15.6],[7331,1.1,500,10.4,-14.8],[4258,1.4,500,8.7,-17],[4151,1.7,960,12,-14.2],[4382,2,500,10,-16.5],[4472,2,850,8.8,-17.7],[4486,2,800,9.7,-16.8],[4649,2,1090,9.5,-17]];
 const t2=[[278,650,-110,1.52,12,-13.9],[404,-25,-65,null,11.1,null],[584,1800,75,3.45,10.9,-16.8],[936,1300,115,2.37,11.1,-15.7],[1023,300,-10,.62,10.2,-13.8],[1700,800,220,1.16,12.5,-12.8],[2681,700,-10,1.42,10.7,-15],[2683,400,65,.67,9.9,-14.3],[2841,600,-20,1.24,9.4,-16.1],[3034,290,-105,.79,9,-15.5],[3115,600,105,1,9.5,-15.5],[3368,940,70,1.74,10,-16.2],[3379,810,65,1.49,9.4,-16.4],[3489,600,50,1.1,11.2,-14],[3521,730,95,1.27,10.1,-15.4],[3623,800,35,1.53,9.9,-16],[4111,800,-95,1.79,10.1,-16.1],[4526,580,-20,1.2,11.1,-14.3],[4565,1100,-75,2.35,11,-15.9],[4594,1140,25,2.23,9.1,-17.6],[5005,900,-130,2.06,11.1,-15.5],[5866,650,-215,1.73,11.7,-14.5]];
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length, close=(a,b,e=1e-8)=>Math.abs(a-b)<e, check=(b,m)=>{if(!b)throw Error(m)};
 const m1=mean(t1.map(x=>x[4])), m1field=mean(t1.slice(0,20).map(x=>x[4]));
 const M=(m,r)=>m-25-5*Math.log10(r);
 const summarize=(rows,ref)=>{const u=rows.map(x=>x[1]-x[2]), am=mean(u),gm=10**mean(u.map(Math.log10)),m=mean(rows.map(x=>x[4])),m500=mean(rows.map(x=>M(x[4],(x[1]-x[2])/500))),d=10**((m-ref-25)/5),ka=am/d,kg=gm/d,j=5*Math.log10(am/gm);check(close(ka/kg,am/gm),"AM GM identity");check(close(m500, m-25-5*Math.log10(gm/500)),"mean modulus identity");check(close(m500+5*Math.log10(kg/500),ref),"matching mean");return {n:rows.length,am,gm,m,m500,ref,ka,kg,j}};
 const full=summarize(t2,-15.2), retained=summarize(t2.filter(x=>x[3]!==null),-15.2);
 const mismatch=t2.filter(x=>x[3]!==null && !close(x[3],(x[1]-x[2])/500)).map(x=>[x[0],x[3],(x[1]-x[2])/500]);
 check(t1.length===24&&t2.length===22,"counts");check(JSON.stringify(mismatch)===JSON.stringify([[3115,1,.99]]),"distance closure");check(close(full.am,16400/22)&&close(full.m,10.5),"historical aggregate");check(close(mean(t2.filter(x=>x[5]!==null).map(x=>x[5])),-15.3),"printed M2");
 const match=(base,target)=>base.kg*10**((target-base.ref)/5);
 return {m1,m1field,m1recomputed:mean(t1.map(x=>M(x[3],x[1]))),full,retained,mismatch,kMatchPrinted15_5:match(retained,-15.5),kMatchField:match(retained,m1field),kMatchAllIncluding404:match(full,-15.5),excludedEffect:full.m500-retained.m500,scaleInvariance:"r -> s*r, K -> K/s, M -> M-5 log10(s) in both tables; relative magnitude comparisons unchanged."};
}
console.log(JSON.stringify(audit(),null,2));
