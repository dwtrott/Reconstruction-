// REC-083: Fizeau (1859), p. 392. Values in thousandths of a fringe.
// Run: node research/rec083_fizeau.js
function audit() {
  const x=[200,220,240,167,171,225,247,225,214,230,224,247,224,307,307,256,240,240,189];
  const printed=[-30,-10,10,-63,-59,-5,17,-5,-16,0,-6,17,-6,77,77,26,10,10,-41];
  const check=(p,m)=>{if(!p)throw Error(m)};
  const sum=a=>a.reduce((s,v)=>s+v,0);
  const n=x.length, total=sum(x), a=x.slice().sort((u,v)=>u-v);
  check(n===19 && total===4373,'printed total');
  check(Math.round(total/n*100)===23016,'printed mean');
  check(x.every((v,i)=>v-230===printed[i]),'printed deviation column');
  check(sum(printed)===3,'deviation sum');
  const choose=(n,k)=>{let c=1;for(let j=1;j<=k;j++)c=c*(n-j+1)/j;return c};
  let labelings=0;
  for(let h=10;h<=17;h++)labelings+=choose(19,h)*(2**(19-h)-2);
  check(labelings===74750940,'label count');
  const low10=sum(a.slice(0,10)),high10=sum(a.slice(-10));
  check(low10===2059 && high10===2539,'sharp high-group bounds');
  // Both witnesses leave eight records for the middle group, so all three groups are nonempty.
  const minContrast=(low10-10*a[18])/10000;
  const maxContrast=(high10-10*a[0])/10000;
  check(low10-10*a[18]===-1011 && high10-10*a[0]===869,'contrast bounds');
  check(sum(a.slice(0,8))>8*200 && sum(a.slice(0,7))<7*200,'sharp deletion threshold');
  const mean=total/19000, fresnel=.00010634/.000526;
  return {n,total,mean,printedResidualSum:sum(printed),labelings,
    highGroupBounds:[low10/10000,high10/10000],highMinusLowBounds:[minContrast,maxContrast],
    smallestEightMean:sum(a.slice(0,8))/8000,smallestSevenMean:sum(a.slice(0,7))/7000,
    fresnel,requiredGain:mean/fresnel,requiredGainRounded:mean/.2,
    laterGainPrediction:1.165*fresnel};
}
console.log(JSON.stringify(audit(),null,2));
