"use strict";
// REC-052; historical input from Airy 1853 p. 251; see companion note.
function audit(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const [a1,a2,b1,b2]=[22953,22978,22903,22988]; // integer milliseconds of time
 const R=a1-a2-b1+b2;
 assert(R===60,"interaction");
 const sign=[1,-1,-1,1], y=[a1,a2,b1,b2];
 const fit=y.map((v,i)=>v-sign[i]*R/4);
 assert(fit[0]-fit[1]-fit[2]+fit[3]===0,"additive certificate");
 assert(Math.max(...fit.map((v,i)=>Math.abs(v-y[i])))===15,"minimax witness");
 // For rounded cells, true interaction is within R +/- 2 ms.
 assert(R-2===58 && R+2===62,"rounding interval");
 const n1=145,n2=134,N=n1+n2;
 const weightedB=n1*b1+n2*b2; 
 // Compare doubled numerators to avoid floating-point rounding.
 assert(2*weightedB+N < (2*22946-1)*N,"B weighted rounding disjoint");
 const weightedA=n1*a1+n2*a2;
 assert(2*weightedA+N >= (2*22966-1)*N,"A weighted intervals overlap");
 const balanced=y.reduce((a,b)=>a+b,0)/4;
 const weighted=(weightedA+weightedB)/(2*N);
 assert(balanced===22955.5,"equal-day mean");
 assert(151+139-N===11,"cross-source signal-count gap");
 // Later printed result 22.70 s, precision 10 ms. Earliest table minimum 22903 ms.
 assert(22903-.5-(22700+5)===197.5,"convex hull separation");
 assert(22956-.5-(22700+5)===250.5,"revision lower");
 assert(22956+.5-(22700-5)===261.5,"revision upper");
 return {R,fit,minimax_ms:R/4,rounding_minimax_ms:[(R-2)/4,(R+2)/4],balanced,weighted,weightedA:weightedA/N,weightedB:weightedB/N,weighted_bias_coefficient:(n1-n2)/N,signal_count_gap:11,revision_ms:256,revision_arcsec:256*15/1000,rounding_revision_ms:[250.5,261.5],convex_hull_separation_ms:197.5};
}
console.log(JSON.stringify(audit(),null,2));
