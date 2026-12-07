// REC-012: ratio audit; input data from Falconer (2015 preprint), p.16,
// NOT an independent transcription of Cavendish's notebooks.
// Run: node research/rec012_cavendish.js
function audit() {
  const a1773=44/250;
  const a1781=(7.7/11.55)/(489/42.1);
  const rows=[
    {id:"1773 initial", a:a1773, ln:6.8, lw:44.25, published:1.08},
    {id:"1781 first", a:a1781, ln:2.75, lw:41.9, published:.976},
    {id:"1781 repeat", a:a1781, ln:2.85, lw:41.9, published:1}
  ].map(o=>{
    const r=o.ln/o.lw, p=Math.log(r)/Math.log(o.a);
    return {...o,r,p,ohmicLength:o.lw*o.a, geometricResistanceRatio:r/o.a,
      equalVoltageCurrentRatio:o.a/r,
      areaForPublishedExponent:r**(1/o.published),
      areaFactorForPublishedExponent:r**(1/o.published)/o.a};
  });
  function check(ok,msg){if(!ok)throw Error(msg);}
  check(Math.abs(rows[0].p-1.0780888261848842)<1e-12,"1773 exponent");
  check(Math.abs(rows[1].p-.9530772318513022)<1e-12,"1781 exponent");
  check(Math.abs(rows[2].p-.9405786894895084)<1e-12,"1781 repeat");
  for (const o of rows) {
    check(Math.abs(o.a**o.p-o.r)<1e-12,"ratio reconstruction");
    for (const p of [.5,1,2]) {
      const q=o.a*o.r**(-1/p);
      check(Math.abs(o.r*(q/o.a)**p-1)<1e-12,"equal voltage countermodel");
    }
  }
  return rows;
}
if(typeof module!=="undefined"){module.exports={audit};if(require.main===module)console.table(audit());}
