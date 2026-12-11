// REC-088B. Nominal decimals in units of 1e-4; no external dependencies.
// Source: https://dingler.bbaw.de/articles/ar042037.html (later paired trials).
// See report for source status, excluded ambiguous rows, and model assumptions.
const assert = (x,msg) => { if(!x) throw new Error(msg); };
const pairs = [
 ["hard steel",1024,1150],["zinc",912,1034],["copper",868,1014],
 ["silver coins",501,669],["tin (2111 grains)",596,542],
 ["tin (2107 grains)",597,588],["gold coins",375,509],["bismuth",390,393]
];
const diffs = pairs.map(([n,h,c])=>c-h);
const min=Math.min(...diffs), max=Math.max(...diffs);
assert(min===-54 && max===168,"extremes");
assert(diffs.filter(x=>x<0).length===2,"reversed pairs");
// h=q-b, c=q+b. Allow unrestricted q per row and common b.
// Use units of 1/40000: b=(min+max)/40000, eps=(max-min)/40000.
const b=(min+max)/40000, eps=(max-min)/40000;
for(const [n,h,c] of pairs) {
 const q=(h+c)/20000;
 assert(Math.abs(q-b-h/10000)<=eps+1e-12,n);
 assert(Math.abs(q+b-c/10000)<=eps+1e-12,n);
}
// Coin mass fractions: silver coins 37/40 silver, 3/40 copper;
// gold coins 11/12 gold, 1/12 copper or silver (or a mixture).
// Under bracketing and linear mass mixing, sharp pure silver bounds:
const silverLo=(40*501-3*1014)/(37*10000);
const silverHi=(40*669-3*868)/(37*10000);
assert(40*669-3*868 < 37*1014,"silver upper below max copper");
// Gold lower attained by copper-only impurity at upper copper endpoint.
// Gold upper attained by silver-only impurity at lower silver endpoint.
const goldLo=(12*375-1014)/(11*10000);
const goldHi=(12*509-silverLo*10000)/(11*10000);
assert(12*375-1014>11*298,"gold lower above DP");
assert(40*501-3*1014<37*557 && 37*557<40*669-3*868,"silver DP feasible");
// Required impurity heat at lowest measured gold-coin endpoint if DP gold holds.
const impurityRequired=(12*375-11*298)/10000;
assert(impurityRequired>1014/10000,"impurity too large");
assert(390>288,"bismuth lower above DP");
console.log(JSON.stringify({pairs,diffs,b,eps,silverLo,silverHi,goldLo,goldHi,impurityRequired,copperMid:(868+1014)/20000},null,2));
