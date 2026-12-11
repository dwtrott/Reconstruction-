// REC-087: Lavoisier–Laplace, Memoire sur la chaleur.
// Run: node research/rec087_lavoisier.js
// All decimal measurements are represented as integer-scaled readings.
function audit() {
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  const near=(a,b,t=1e-10)=>Math.abs(a-b)<t;
  const round=(x,d)=>Math.round(x*10**d)/10**d;
  // 1894 collected-works transcription, Article II; 8 gros/ounce, 72 grains/gros.
  const t1=336,t2=636,m1=7,m2=117/8;
  const a=m1*600/t1,b=m2*600/t2;
  const printedB=13+6/8+27/576;
  const printedMean=13+1/8+13.5/576;
  assert(a===12.5,"first normalization");
  assert(Math.round(b*576)===printedB*576,"second normalization to grain");
  assert((a+printedB)/2===printedMean,"printed mean");
  const pooled=(m1+m2)*600/(t1+t2);
  const q=26692*224/(1000*576);
  assert(round(q,2)===10.38,"indirect heat");
  // Common nonnegative fixed contribution plus constant rate (ounces/minute).
  const slope=(m2-m1)/(t2-t1), intercept=m1-slope*t1;
  const eps=(m2*t1-m1*t2)/(t1+t2);
  const rate=(m1+m2)/(t1+t2);
  assert(near(intercept,-1.54),"negative intercept");
  assert(near(eps,77/162),"sharp minimax error");
  assert(near(rate*t1-m1,eps)&&near(m2-rate*t2,eps),"attaining witness");
  // Gas volumes in hundredths of historical cubic inches.
  // 1892 printed pp. 37–38 vs 1894 transcription Article IV.
  const initial=24801,after=24025,residual=20056,co2=3796;
  const rawO=initial-residual, rawC=after-residual;
  const oxygenReadings=[4562,4662];
  const commonCorrectionO=rawO-(rawC-co2);
  assert(commonCorrectionO===4572,"common correction reconstruction");
  // Strict rounding-only interval check: every reading +/- 0.005;
  // ratio rounded to three decimal places, integer cross multiplication.
  const compatible=(o)=> (2*co2-1)*2000 < 1629*(2*o+1) &&
                           (2*co2+1)*2000 >= 1627*(2*o-1);
  assert(!compatible(4562)&&compatible(4662)&&!compatible(4572),"ratio interval checks");
  // Raw contraction is invariant to a common additive correction.
  // Difference of the four rounded volumes can change by at most .02.
  assert(oxygenReadings.every(o=>Math.abs((o-co2)-(initial-after))>2),"common correction residual survives rounding");
  // Independent charcoal mass and heat closure using 1894 source values.
  const oMass=4037.5*.47317/576,cMass=3021.1*.7/576;
  assert(round(oMass,4)===3.3167 && round(cMass,4)===3.6715,"mass conversion");
  assert(round(98/3.3167,3)===29.547 && round(98/3.6715,3)===26.692,"heat conversion");
  return {a,b,printedMean,pooled,indirect:q,exactMeanGap:printedMean-q,roundedMeanGap:13-q,indirectFraction:q/printedMean,intercept,eps,rate,firstMassNeeded:m2*t1/t2,firstDurationAlternative:7*600/328,oxygenReadings:oxygenReadings.map(o=>({oxygen:o/100,ratio:co2/o,commonCorrectionResidual:(o-co2-(initial-after))/100})),commonCorrectionO:commonCorrectionO/100,oMass,cMass,oxygenHeat:98/3.3167,ocrOxygenHeat:98/3.3017,apparentReprintOxygenHeat:98/3.3617};
}
console.log(JSON.stringify(audit(),null,2));
