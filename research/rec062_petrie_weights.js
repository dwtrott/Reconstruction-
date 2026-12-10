"use strict";
// REC-062. Run: node research/rec062_petrie_weights.js
function audit(){
  // Petrie 1883 p.420 table in order. Mass and inferred normalized unit in tenths of grains.
  // n/d denomination is reconstructed from the mass and unit columns, not read independently.
  const rows=[
    ["L domed limestone",523,1,4,2092],["L inscribed limestone (restored)",10380,5,1,2076],
    ["L drum hematite",518,1,4,2072],["L pyramidal jasper",507,1,4,2028],
    ["F conoid with ring",1996,1,1,1996],["F conoid",498,1,4,1992],
    ["L pyramidal hematite",496,1,4,1984],["B domed bronze",496,1,4,1984],
    ["F copper ring",496,1,4,1984],["L conoid",494,1,4,1976],
    ["F conoid",247,1,8,1976],["L pebble",246,1,8,1968],
    ["B domed bronze",485,1,4,1940],["B domed alabaster",485,1,4,1940],
    ["L cylinder",242,1,8,1936],["L lead (restored)",3800,2,1,1900]
  ];
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  check(rows.every(([,m,n,d,u])=>m*d===n*u),"arithmetic closure");
  const small=rows.filter(r=>r[2]===1&&[4,8].includes(r[3]));
  const x=small.map(r=>r[4]);
  const a=Math.min(...x),b=Math.max(...x), sum=a+b;
  check(x.length===13&&a===1936&&b===2092&&sum===4028,"subset extremes");
  check(39*sum===1007*(b-a),"minimax exact fraction");
  // candidate normalized scale in tenths of grains = p/q.
  const hits=(p,q)=>x.filter(v=>20*Math.abs(v*q-p)<=p).length;
  check(hits(2000,1)===13&&hits(2076,1)===9&&hits(5824,3)===11,"5% coverage");
  const closer=x.filter(v=>Math.abs(v-2076)*5824<Math.abs(3*v-5824)*2076).length;
  check(closer===3,"fixed anchor comparison");
  // Show exact physical prediction identity under k=3*g/4.
  for(const [,m,n,d] of small)check((12*n)*4===(16*n)*3&&d*m>0,"alias");
  // At fixed ket 145.6 grains, seven units = 1019.2 grains.
  check(7*1456===10192&&10227-10192===35&&10380-10192===188,"anchor countermodel");
  // 1 grain = 0.06479891 g; tenths of grains.
  const grams=m=>m*0.006479891;
  // Michailidou 2004 p.315, Table 26.1, mass in tenths of grams, inscribed counts.
  const u=[[610,5],[663,5],[745,6],[865,6],[920,7],[1160,9]].map(([m,n])=>m/(10*n));
  const lo=Math.min(...u),hi=Math.max(...u);
  check(Math.abs((hi-lo)/(hi+lo)-133/1597)<1e-12,"Uronarti minimax");
  const mean=u.reduce((s,v)=>s+v,0)/u.length;
  const roundedMean=u.reduce((s,v)=>s+Math.round(v*100),0)/600;
  check(Math.round(mean*100)===1305&&Math.round(roundedMean*100)===1306,"rounding channel");
  return {rows:rows.length,small:small.length,minimaxGold:sum/20,minimaxKet:3*sum/80,relativeError:(b-a)/sum,coverage:[hits(2000,1),hits(2076,1),hits(5824,3)],closerGold:closer,rawAnchorGrams:grams(10227),correctedAnchorGrams:grams(10380),rawKetRelative:35/10192,correctedKetRelative:188/10192,uronartiMean:mean,uronartiMeanRoundedRows:roundedMean,uronartiMinimax:(hi-lo)/(hi+lo)};
}
console.log(JSON.stringify(audit(),null,2));
