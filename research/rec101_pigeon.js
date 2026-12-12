// REC-101: exact arithmetic and constructive nonidentification.
// Run: node research/rec101_pigeon.js
function audit() {
  const eq = (a,b,label) => {if(a!==b) throw Error(label+": "+a+" != "+b);};
  const Y=1760n**2n;
  const count=(minutes,milesPerMinute,width,density)=>Y*minutes*milesPerMinute*width*density;
  const A=count(180n,1n,1n,2n), W=count(240n,1n,1n,3n);
  eq(A,1115136000n,"Audubon printed count");
  eq(W,2230272000n,"Wilson reprinted count");
  eq(A/128n,8712000n,"Audubon food");
  eq(W/128n,17424000n,"Wilson food");
  eq(A*2n,W,"ratio");
  eq(W*180n*2n,A*240n*3n,"factor decomposition");
  const Cornell=1150136000n;
  eq(Cornell-A,35000000n,"Cornell discrepancy");
  eq(8712000n*128n,A,"independent inverse food constraint (arithmetic, not independent observation)");
  // Fixed time and speed: two pairs with identical projected flux.
  eq(count(180n,1n,2n,1n),A,"width/density confounding");
  // Same durations but reverse ordering if densities differ.
  const a2=count(180n,1n,1n,3n), w2=count(240n,1n,1n,1n);
  if(!(a2>w2)) throw Error("ordering counterexample");
  // 163 group marks can have distinct positive group sizes; no size measured.
  const groups=(n)=>Array.from({length:163},()=>n).reduce((a,b)=>a+b,0);
  eq(groups(100),16300,"synthetic group model 1");
  eq(groups(1000),163000,"synthetic group model 2");
  return {audubon:String(A),wilson:String(W),audubonBushels:String(A/128n),
    wilsonBushels:String(W/128n),cornellExcess:String(Cornell-A),
    cornellExcessPct:Number(Cornell-A)/Number(A)*100,
    marksPerMinute:163/21,secondsPerMark:21*60/163,
    reverseExample:[String(a2),String(w2)],
    conditional72hPassages:String(A*24n)};
}
console.log(JSON.stringify(audit(),null,2));
