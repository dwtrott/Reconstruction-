// REC-001: deterministic diploid viability-selection model; no dependencies.
// Run: node research/rec001_model.js
// State [aa,Aa,AA]; sigma = self-fertilization fraction; w = zygote viability.
function allele(x) { return x[1]/2+x[2]; }

function step(x, sigma, w=[1,1,1]) {
  const [aa,het,AA]=x, p=allele(x), q=1-p;
  const z=[sigma*(aa+het/4)+(1-sigma)*q*q,
           sigma*het/2+(1-sigma)*2*p*q,
           sigma*(AA+het/4)+(1-sigma)*p*p];
  const weighted=z.map((v,i)=>v*w[i]), total=weighted.reduce((a,b)=>a+b,0);
  return weighted.map(v=>v/total);
}

function rareGrowth(sigma, wH, wA) {
  const a=(1-sigma/2)*wH,b=2*(1-sigma)*wH,c=sigma*wA/4,d=sigma*wA;
  return (a+d+Math.sqrt((a-d)**2+4*b*c))/2;
}

function check(condition, label) { if(!condition) throw Error(label); }

function main() {
  const x=[0.99,0.01,0];
  const close=(a,b)=>Math.abs(a-b)<1e-12;
  for(const s of [0,.25,.5,.75,1]) {
    for(const init of [x,[.3,.4,.3],[1,0,0],[0,0,1]]) {
      let state=init;
      for(let i=0;i<30;i++) {
        state=step(state,s);
        check(close(state.reduce((a,b)=>a+b,0),1),"normalization");
        check(state.every(v=>v>=0),"nonnegative");
        check(close(allele(state),allele(init)),"neutral allele conservation");
      }
    }
  }
  check(close(step(x,0)[2],0.000025),"outcross recessive");
  check(close(step(x,1)[2],0.0025),"self recessive");
  check(close(rareGrowth(0,1,1.1),1),"outcross recessive eigenvalue");
  check(close(rareGrowth(1,1,1.1),1.1),"self recessive eigenvalue");
  check(close(rareGrowth(0,1.1,1),1.1),"outcross heterozygote advantage");
  check(close(rareGrowth(1,1.1,1),1),"self heterozygote advantage");
  for(const s of [0,.25,.5,.75,1]) {
    const eps=1e-8;
    const h=step([1-eps,eps,0],s,[1,1,1.1]);
    const A=step([1-eps,0,eps],s,[1,1,1.1]);
    check(Math.abs(h[1]/eps-(1-s/2))<1e-6,"Jacobian H,H");
    check(Math.abs(h[2]/eps-s*1.1/4)<1e-6,"Jacobian A,H");
    check(Math.abs(A[1]/eps-2*(1-s))<1e-6,"Jacobian H,A");
    check(Math.abs(A[2]/eps-s*1.1)<1e-6,"Jacobian A,A");
  }
  return {tests:"passed",rows:[0,.25,.5,.75,1].map(s=>({selfing:s,AA_after_one_neutral_generation:step(x,s)[2],allele_frequency:allele(step(x,s)),rare_growth_recessive_advantage:rareGrowth(s,1,1.1),rare_growth_heterozygote_advantage:rareGrowth(s,1.1,1)}))};
}

console.log(JSON.stringify(main(), null, 2));
