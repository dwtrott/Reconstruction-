// REC-060: conditional sensitivity of Jacobi's exercise summary.
"use strict";
function audit() {
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const frac=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]};
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const complete=frac(355*18-102*60,60*18);
  const historical=frac(405*24-114*70,70*24);
  const increase=frac(historical[0]*complete[1]-complete[0]*historical[1],historical[1]*complete[1]);
  check(eq(complete,[1,4]),"complete contrast");
  check(eq(historical,[29,28]),"historical contrast");
  check(eq(increase,[11,14]),"change");
  const num=(h,l,b)=>69+5*h-7*l-7*b; // contrast denominator 84
  let min=Infinity,max=-Infinity,n=0,neg=0,zero=0;
  for(let h=5;h<=20;h++)for(let l=0;l<=2;l++)for(let b=0;b<=20;b++){
    const v=num(h,l,b);
    check(v*70*24===84*((355+10*h)*24-(102+2*h+2*l+2*b)*70),"formula");
    min=Math.min(min,v);max=Math.max(max,v);n++;neg+=v<0;zero+=v===0;
  }
  check(n===1008 && min===-60 && max===169,"grid extrema");
  check(num(5,2,12)===-4 && num(5,2,10)===10,"witnesses");
  check(num(5,2,20)===min && num(20,0,0)===max,"attainment");
  return {complete,historical,increase,integerGrid:{n,neg,zero,positive:n-neg-zero},sharedCodingBounds:[frac(min,84),frac(max,84)],reversal:frac(num(5,2,12),84),minimumIfBlankAtMost10:frac(num(5,2,10),84),blankThreshold:frac(80,7),groupIVMeans:[frac(182,32),frac(106,40)],restCounts:[9+80,46+44,42+30]};
}
if(typeof module!=="undefined")module.exports=audit;
if(typeof require!=="undefined" && require.main===module)console.log(JSON.stringify(audit(),null,2));
