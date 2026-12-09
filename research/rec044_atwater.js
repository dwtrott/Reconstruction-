// REC-044: Table 45, pp. 74–75, study ID, cost cents, protein grams, old-factor Calories per adult-male equivalent day.
// 155 retains the provisional summary reading; sensitivity substitutes p.13 Table 3.
const data = "48 9 57 1585\n178 9 86 2255\n185 10 86 2570\n158 10 64 1800\n200 11 67 2085\n210 11 65 1735\n155 12 94 2115\n195 12 88 2225\n196 12 58 2195\n197 12 84 2555\n37 13 87 2255\n167 13 89 2305\n171 13 113 2925\n177 13 98 2555\n187 13 79 2430\n170 14 94 3065\n172 14 102 3605\n34 14 87 2465\n51 15 81 2800\n161 15 101 3590\n183 15 127 3260\n194 15 95 2855\n209 15 95 2685\n35 16 72 2455\n110 16 79 2910\n112 16 84 2335\n159 16 119 3230\n188 16 85 2430\n199 16 105 2745\n83 17 96 2335\n162 17 95 2480\n32 18 101 2610\n52 18 93 3435\n201 18 98 3080\n192 19 123 3115\n111 20 99 2910\n180 20 121 3590\n166 21 126 3625\n107 21 136 4250\n106 22 116 3120\n160 22 120 3470\n206 22 107 3520\n31 23 151 3935\n47 23 104 3030\n96 23 139 3090\n108 23 122 3585\n204 25 113 3640\n33 26 140 4190\n186 26 141 3650\n193 26 156 3540\n205 26 141 4010\n168 27 131 4295\n97 28 142 3720\n30 32 153 4085\n122 37 143 4725\n154 36 171 4175\n147 41 187 5770\n198 41 212 7615\n109 42 204 6220";
function audit(data) {
  const R=data.split("\n").map(s=>s.split(" ").map(Number));
  const check=(b)=>{if(!b)throw Error("assertion failed")};
  check(R.length===59&&new Set(R.map(r=>r[0])).size===59);
  const groups=[R.slice(0,10),R.slice(10,29),R.slice(29,37),R.slice(37,46),R.slice(46,53),R.slice(53)];
  const sums=groups.map(g=>[g.length,...[1,2,3].map(j=>g.reduce((s,r)=>s+r[j],0))]);
  check(sums[2][1]===147); // mean cost 147/8; even allowing half a cent cannot round to 15
  check(147*2-8>31*8);
  const scenarios=[2115,2415].map(e=>{
    const S=R.map(r=>r[0]===155?[...r.slice(0,3),e]:r);
    const pairs=S.flatMap(a=>S.filter(b=>a[1]<b[1]).map(b=>[a,b]));
    const strict=pairs.filter(([a,b])=>a[2]>b[2]&&a[3]>b[3]);
    const robust=strict.filter(([a,b])=>b[1]-a[1]>1&&a[2]-b[2]>1&&a[3]-b[3]>5);
    const bounds=[2,3].map(j=>{
      let gap=0,witness;
      for(const a of S)for(const b of S)if(a[1]<=b[1]&&a[j]-b[j]>gap){gap=a[j]-b[j];witness=[a[0],b[0]]}
      // Twice the prediction and twice the error are integers.
      const pred=c=>Math.max(...S.filter(a=>a[1]<=c).map(a=>2*a[j]-gap));
      check(S.every(a=>Math.abs(pred(a[1])-2*a[j])<=gap));
      return {twiceError:gap,witness};
    });
    check(bounds[0].twiceError===55&&bounds[1].twiceError===1845);
    return {e,pairs:pairs.length,strict:strict.length,robust:robust.length,bounds};
  });
  check(scenarios[0].strict===119&&scenarios[0].robust===73);
  return {sums,scenarios};
}
console.log(JSON.stringify(audit(data),null,2));
