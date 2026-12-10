// REC-067: minutes, same-row pairs; p270 salt-only value corrected by p279 errata.
const rows = [
  [
    269,
    "sago",
    105,
    195
  ],
  [
    269,
    "tapioca",
    120,
    200
  ],
  [
    269,
    "boiled milk",
    120,
    255
  ],
  [
    269,
    "raw milk",
    135,
    285
  ],
  [
    269,
    "gelatine",
    150,
    285
  ],
  [
    269,
    "brains",
    105,
    270
  ],
  [
    269,
    "spinal marrow",
    160,
    325
  ],
  [
    269,
    "beef liver",
    120,
    390
  ],
  [
    269,
    "hard boiled eggs",
    210,
    480
  ],
  [
    269,
    "soft boiled eggs",
    180,
    390
  ],
  [
    269,
    "raw eggs",
    120,
    255
  ],
  [
    269,
    "whipped eggs",
    90,
    240
  ],
  [
    269,
    "custard",
    165,
    390
  ],
  [
    269,
    "codfish",
    120,
    300
  ],
  [
    270,
    "salmon trout boiled",
    90,
    210
  ],
  [
    270,
    "salted salmon boiled",
    240,
    465
  ],
  [
    270,
    "oysters raw",
    175,
    450
  ],
  [
    270,
    "oysters stewed",
    210,
    505
  ],
  [
    270,
    "beef dry roasted",
    210,
    465
  ],
  [
    270,
    "beef steak broiled",
    180,
    495
  ],
  [
    270,
    "beef with salt only",
    165,
    570
  ],
  [
    270,
    "beef fried",
    240,
    750
  ],
  [
    270,
    "pork recently salted boiled",
    270,
    390
  ],
  [
    270,
    "pork raw",
    180,
    510
  ],
  [
    270,
    "mutton broiled",
    180,
    405
  ],
  [
    270,
    "fowl boiled",
    240,
    390
  ],
  [
    270,
    "beef suet",
    330,
    720
  ],
  [
    271,
    "mutton suet",
    270,
    600
  ],
  [
    271,
    "old cheese",
    210,
    435
  ],
  [
    271,
    "heart",
    240,
    810
  ],
  [
    271,
    "tendon",
    330,
    765
  ],
  [
    271,
    "cartilage",
    255,
    600
  ],
  [
    271,
    "aponeurosis",
    180,
    390
  ],
  [
    271,
    "wheat bread",
    210,
    270
  ],
  [
    271,
    "sponge cake",
    150,
    375
  ],
  [
    271,
    "sour hard apples",
    170,
    1080
  ],
  [
    271,
    "sour mellow apples",
    120,
    510
  ],
  [
    271,
    "sweet mellow apples",
    90,
    405
  ],
  [
    271,
    "parsnips",
    150,
    405
  ],
  [
    271,
    "carrot",
    195,
    375
  ],
  [
    272,
    "potatoes boiled",
    210,
    510
  ],
  [
    272,
    "cabbage raw",
    150,
    750
  ],
  [
    272,
    "cabbage vinegar",
    120,
    615
  ],
  [
    272,
    "cabbage boiled",
    270,
    1200
  ]
];
function audit(rows){
 const by=f=>[...rows].sort((a,b)=>f(a)-f(b));
 const d=by(r=>r[3]-r[2]), q=by(r=>r[3]/r[2]);
 let concord=0,discord=0,ties=0,maxViolation=-1,witness=null;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let p=(rows[i][2]-rows[j][2])*(rows[i][3]-rows[j][3]);if(p>0)concord++;else if(p<0)discord++;else ties++}
 for(const a of rows)for(const b of rows)if(a[2]<=b[2]&&a[3]-b[3]>maxViolation){maxViolation=a[3]-b[3];witness=[a,b]}
 const xs=[...new Set(rows.map(r=>r[2]))].sort((a,b)=>a-b);
 const twicePred=xs.map(x=>Math.max(...rows.filter(r=>r[2]<=x).map(r=>2*r[3]-maxViolation)));
 if(!rows.every(r=>Math.abs(twicePred[xs.indexOf(r[2])]-2*r[3])<=maxViolation))throw Error("isotonic witness fails");
 return {n:rows.length,allSlower:rows.every(r=>r[3]>r[2]),minDiff:d[0],maxDiff:d.at(-1),minRatio:q[0],maxRatio:q.at(-1),concord,discord,ties,maxViolation,witness,twicePred,xs}
}
function run(rows){
 const full=audit(rows),raw=audit(rows.map(r=>r[1]==="beef with salt only"?[r[0],r[1],216,r[3]]:r)),subset=audit(rows.filter(r=>r[0]===269&&r[1]!=="beef liver"));
 if(full.n!==44||!full.allSlower||full.discord!==214||full.concord!==639||full.ties!==93||raw.discord!==202||subset.discord!==7||subset.n!==13)throw Error("count mismatch");
 if(190-216!==-26||210-165!==45||45-(-26)!==71)throw Error("errata mismatch");
 return {full,raw,subset}
}
console.log(JSON.stringify(run(rows),null,2));
