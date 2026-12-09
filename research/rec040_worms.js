// REC-040; Node.js, no dependencies. Historical inputs and exact interval checks.
function audit(){
  const check=(v,msg)=>{if(!v)throw Error(msg)};
  const factor=4840/2240, mass=29.5/16, yr=365;
  const scenarios=[40,45,52].map(days=>({days,lb:mass*yr/2/days,tons:mass*yr/2/days*factor}));
  const terrace=3.5*yr/369, common=7.453*yr/367, nice=6.75;
  const threshold=x=>mass*yr/2/x;
  const depth=(vol,display,places)=>{
    // Exact overlap of closed half-last-digit intervals: volume in hundredths,
    // depth in 10^-places; multiply both sides by 200*10^places.
    const v=BigInt(vol), p=BigInt(display), s=10n**BigInt(places);
    return (2n*v-1n)*s<=1296n*(2n*p+1n)*100n &&
           (2n*v+1n)*s>=1296n*(2n*p-1n)*100n;
  };
  check(!depth(12477,9612,5),"fifth/sixth terrace contradiction");
  check(!depth(12477,9627,4),"seventh/Gutenberg terrace contradiction");
  check(depth(12477,9627,5),"candidate correction");
  check(depth(19756,1524,4),"common control");
  check(Math.round(8.387*factor*100)===1812,"corrected unit conversion");
  check(Math.round(83.87*factor*100)===18122,"first unit conversion");
  check(scenarios[0].lb>common && scenarios[1].lb>common && scenarios[2].lb<nice && scenarios[2].lb>terrace,"scenario rankings");
  check(threshold(common)>45 && threshold(common)<46 && threshold(nice)>49 && threshold(nice)<50,"rank switches");
  return {scenarios,nice:nice*factor,terrace365:terrace*factor,common365:common*factor,terraceRaw:3.5*factor,commonRaw:7.453*factor,thresholdCommon:threshold(common),thresholdNice:threshold(nice),impliedActiveDays:8.387*40/mass,terraceDepth:124.77/1296,commonDepth:197.56/1296,terraceVolumeGap:124.77-.09612*1296,correctedDepth:(124.77/1296)*16/17,commonDepthCorrected:(197.56/1296)*16/17};
}
console.log(JSON.stringify(audit(), null, 2));
