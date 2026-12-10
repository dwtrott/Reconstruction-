// REC-057: nominal frequencies only, not a listening experiment.
// Each row: [lower fork in tenths of single vibrations/s, upper fork
// in single vibrations/s, ratio numerator, denominator, beats in tenths/s].
// Transcribed from König 1876 p. 517; independently compared to 1883 table.
const rows=[
[38400,4096,15,16,1280],[39040,4096,61,64,960],
[39360,4096,123,128,800],[39680,4096,31,32,640],
[39760,4096,497,512,600],[39893,4096,187,192,533],
[40000,4096,125,128,480],[40107,4096,47,48,427],
[40160,4096,251,256,400],[40240,4096,503,512,360],
[79360,8192,31,32,1280],[80640,8192,63,64,640],
[80960,8192,253,256,480],[81067,8192,95,96,427],
[81120,8192,507,512,400],[81200,8192,1015,1024,360],
[81280,8192,127,128,320]];
function audit(){
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const [a,b,p,q,r] of rows){
   // Ratio-implied values must round to the displayed decimal precision.
   const aTol=a%10?1:0, rTol=r%10?1:0;
   assert(2*Math.abs(10*b*p-a*q)<=aTol*q,"fork ratio");
   assert(Math.abs(10*b*(q-p)-2*r*q)<=rTol*q,"beat ratio");
   // The naive interpretation (every printed vibration is a full cycle)
   // is excluded even under conservative half-unit rounding throughout.
   assert(Math.abs(10*b-a-r)>15,"naive full-cycle interpretation");
 }
 const first=rows.slice(0,10),second=rows.slice(10);
 const matches=first.flatMap(a=>second.filter(b=>a[4]===b[4]).map(b=>[a[4]/10,a[1]/2,b[1]/2]));
 assert(same(matches.map(a=>a[0]),[128,64,48,42.7,40,36]),"matched beat rates");
 // Later Thompson demonstration, Nature 43 (1891), Table III.
 // Secure lower-fork numerals only: first row garbled in extraction.
 const later=[[3968,128],[4032,64],[4048,48],[4056,40],[4064,32],[4070,26]];
 for(const [a,r] of later)assert(4096-a===r,"later beat arithmetic");
 const shared=later.filter(([a,r])=>second.some(b=>b[0]===20*a&&b[4]===10*r));
 assert(shared.length===5,"later matches");
 // Last interval's printed 157:158 is approximate, not exactly 4070:4096.
 assert(4096*157!==4070*158,"approximate ratio");
 assert(Math.abs(4096*157-4070*158)*2<158,"ratio rounds to 4070");
 // Three near-octave controls from König p. 420: n=128 single vibrations/s.
 const controls=[[240,8],[244,6],[256,0]].map(([b,r])=>[(b-128)/2,(256-b)/2,r]);
 assert(controls.every(([lo,hi,r])=>hi===r),"upper beats");
 return {rows:rows.length,matchedRates:matches,laterShared:shared,laterNew:later.at(-1),controls};
}
console.log(JSON.stringify(audit(),null,2));
