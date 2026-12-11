"use strict";
function audit(){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 // All lengths in inches; scaled integers for the exact rational witness.
 const total=108, neck=48, body=24, headMax=8;
 check(total-neck-headMax===52,"minimum body+tail");
 check(total-neck-headMax-body===28,"minimum tail");
 check(total-2*neck-headMax===4,"closure gap");
 check(13*headMax<total,"head ratio");
 // At tolerance 4/3, multiply every dimension by three.
 const T=320,N=148,H=24,B=72,L=T-N-H-B;
 check(T===H+N+B+L && N===B+L && L>=0,"sharp witness");
 check(Math.abs(T-3*total)===4 && Math.abs(N-3*neck)===4 && 13*H<T,"tolerance witness");
 // Necessity: T>=108-e, N<=48+e, H<=8 => 2N+H-T<=3e-4.
 // Fixed total variant: N>=50; witness H=8, N=50, B=24, L=26.
 check(2*50+8===108 && 50===24+26,"fixed total witness");
 // Currency in shillings, one guinea = 21 shillings.
 const birch=100*21,bunbury=110*20,dukeGS=150*21,dukeWellcome=100*20;
 check(bunbury-birch===100 && dukeGS-dukeWellcome===1150,"price crosswalk");
 check(dukeGS-bunbury===950,"ask versus reported sale");
 return {minimumBodyTail:52,minimumTail:28,exactGap:4,minCommonTolerance:"4/3 inch",witnessScaledBy3:[T,H,N,B,L],fixedTotalNeckCorrection:2,birchPounds:birch/20,bunburyPounds:bunbury/20,dukeGSPounds:dukeGS/20,reportedCentralPriceGap:(dukeGS-dukeWellcome)/20};
}
console.log(JSON.stringify(audit(), null, 2));
