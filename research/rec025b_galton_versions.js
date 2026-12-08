// REC-025B: manually coded, semantic crosswalk; not psychometric equivalence.
const rows = [
  [
    1,
    "brightness",
    "1",
    "near"
  ],
  [
    2,
    "object sharpness",
    "2",
    "changed"
  ],
  [
    3,
    "completeness",
    "2",
    "changed"
  ],
  [
    4,
    "scene colour",
    "3",
    "near"
  ],
  [
    5,
    "field extent",
    "4",
    "changed"
  ],
  [
    6,
    "printed pages",
    "",
    "no explicit counterpart"
  ],
  [
    7,
    "furniture",
    "",
    "no explicit counterpart"
  ],
  [
    8,
    "familiar people",
    "7",
    "changed"
  ],
  [
    9,
    "scenery",
    "8",
    "near"
  ],
  [
    10,
    "geography",
    "",
    "no explicit counterpart"
  ],
  [
    11,
    "military movements",
    "",
    "no explicit counterpart"
  ],
  [
    12,
    "mechanism",
    "11",
    "conditional"
  ],
  [
    13,
    "geometry",
    "11",
    "conditional"
  ],
  [
    14,
    "numerals",
    "10,11",
    "changed"
  ],
  [
    15,
    "card playing",
    "",
    "no explicit counterpart"
  ],
  [
    16,
    "chess",
    "11",
    "conditional"
  ],
  [
    17,
    "voice tones",
    "",
    "no explicit counterpart"
  ],
  [
    18,
    "music",
    "13",
    "changed"
  ],
  [
    19,
    "smell",
    "12C",
    "changed"
  ],
  [
    20,
    "taste",
    "12D",
    "changed"
  ]
];
function audit(rows){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const byStatus=Object.fromEntries([...new Set(rows.map(r=>r[3]))].map(s=>[s,rows.filter(r=>r[3]===s).length]));
 const overlap=rows.filter(r=>r[0]<=14);
 const exactNumberNear=overlap.filter(r=>r[2]===String(r[0])&&r[3]==="near").map(r=>r[0]);
 const possibleNumberTopic=overlap.filter(r=>r[2].split(",").includes(String(r[0]))).map(r=>r[0]);
 const profiles=[0,1].flatMap(d=>[0,1].map(c=>({d,c,revised:c})));
 const fibers=[0,1].map(c=>profiles.filter(p=>p.revised===c).length);
 assert(rows.length===20&&rows.every((r,i)=>r[0]===i+1),"all early items");
 assert(byStatus.near===3&&byStatus.changed===8&&byStatus.conditional===3&&byStatus["no explicit counterpart"]===6,"classification totals");
 assert(JSON.stringify(exactNumberNear)==="[1]"&&JSON.stringify(possibleNumberTopic)==="[1,2]","number join");
 assert(fibers.every(x=>x===2),"binary model fibers");
 // For a hypothetical cohort of n, with c positives on coverage, every possible
 // count of joint local sharpness AND coverage is attainable by assigning local
 // sharpness to any j of those c positive cases. No historical response imputed.
 for(let n=0;n<=8;n++)for(let c=0;c<=n;c++){
   const seen=new Set();
   for(let mask=0;mask<(1<<n);mask++){
     let j=0;for(let i=0;i<c;i++)j+=(mask>>i)&1;seen.add(j);
   }
   assert(seen.size===c+1&&Math.min(...seen)===0&&Math.max(...seen)===c,"sharp joint bounds");
 }
 return {byStatus,overlappingNumbers:overlap.length,exactNumberNear,possibleNumberTopic,fibers,syntheticCohortsChecked:45};
}
console.log(JSON.stringify(audit(rows), null, 2));
