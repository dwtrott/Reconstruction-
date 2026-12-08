// REC-024C: Woodworth POL Report 56 (1999; 2006 PDF), Table 2 p.66.
// name, speed deg/h, 1834 amplitude cm, 1834 lag deg, 1991-94 amplitude cm, 1991-94 lag deg.
// Secondary published harmonic estimates, not raw observations.
const rows=[
  [
    "O1",
    13.9430356,
    9.94,
    43.49,
    11.6,
    41.42
  ],
  [
    "K1",
    15.0410686,
    9.94,
    184.02,
    12.2,
    190.92
  ],
  [
    "MU2",
    27.9682084,
    6.96,
    74.39,
    5,
    29.39
  ],
  [
    "N2",
    28.4397295,
    55.07,
    298.02,
    58,
    298.22
  ],
  [
    "NU2",
    28.5125831,
    12.4,
    295.42,
    13.3,
    296.32
  ],
  [
    "M2",
    28.9841042,
    294.05,
    321.78,
    304.2,
    321.23
  ],
  [
    "LAM2",
    29.4556253,
    5.89,
    325.37,
    5.8,
    322.71
  ],
  [
    "L2",
    29.5284789,
    17.54,
    337.2,
    7.9,
    341.45
  ],
  [
    "S2",
    30,
    93.28,
    5.27,
    97.5,
    5.83
  ],
  [
    "K2",
    30.0821373,
    25.43,
    4.73,
    27.8,
    4.25
  ],
  [
    "MN4",
    57.4238337,
    8.08,
    198.15,
    9.6,
    175.77
  ],
  [
    "M4",
    57.9682084,
    21.49,
    224.29,
    24.4,
    203.12
  ],
  [
    "MS4",
    58.9841042,
    13.23,
    262.69,
    14.7,
    245.94
  ],
  [
    "M6",
    86.9523127,
    6.29,
    327.51,
    5.3,
    348.15
  ],
  [
    "2MS6",
    87.9682084,
    5.49,
    15.34,
    5,
    30.66
  ]
];
function audit(rows){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const fit=rs=>{const ratios=rs.map(r=>[r[0],r[4]/r[2]]).sort((a,b)=>a[1]-b[1]);const [lo,hi]=[ratios[0],ratios.at(-1)];const k=2*lo[1]*hi[1]/(lo[1]+hi[1]),err=(hi[1]-lo[1])/(hi[1]+lo[1]);assert(Math.abs(Math.max(...rs.map(r=>Math.abs(k*r[2]-r[4])/r[4]))-err)<1e-12,"minimax witness");return {lo,hi,k,err}};
 const major=rows.filter(r=>["M2","S2","N2"].includes(r[0]));
 const get=n=>rows.find(r=>r[0]===n);
 const c=x=>Math.round(100*x);
 const wrap=x=>((x+18000)%36000+36000)%36000-18000;
 const invariants=[["M4",2],["M6",3]].map(([n,j])=>{const r=get(n),m=get("M2");return {name:n,order:j,deltaCentidegrees:wrap(c(r[3])-j*c(m[3])-c(r[5])+j*c(m[5])),roundingRadiusCentidegrees:1+j}});
 assert(invariants[0].deltaCentidegrees===2007&&invariants[1].deltaCentidegrees===-2229,"phase contrasts");
 // Half-last-digit perturbations: amplitudes in thousandths cm.
 const lnum=7950n,lden=17535n,hnum=12150n,hden=9945n;
 const a=hnum*lden, b=lnum*hden, num=a-b,den=a+b;
 assert(1000n*num>458n*den,"rounding-robust relative error >45.8%");
 assert(rows.length===15&&major.length===3,"counts");
 return {major:fit(major),all:fit(rows),amplitudeRoundingLower:Number(num)/Number(den),amplitudeRoundingExact:[String(num),String(den)],majorRawPhaseDifferenceMinutes:major.map(r=>[r[0],60*(r[3]-r[5])/r[1]]),invariants};
}
console.log(JSON.stringify(audit(rows),null,2));
