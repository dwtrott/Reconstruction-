// REC-094. Node >= 16, no dependencies. Numeric strings follow cited transcriptions in REC-094 report.
function verify(){
  // Amounts in quarter-cents; a dollar is 400 units.
  const q = s => { const [a,b=""]=s.split("."); const n=Number(a)*400+Number((b+"0000").slice(0,4))/25; if(!Number.isInteger(n))throw Error(s); return n; };
  const sum=a=>a.reduce((s,x)=>s+q(x),0);
  const house=["8.035","4","1.25","2.43","4","2.40",".31",".15","3.90",".14",".10",".01","1.40"];
  const food=["1.735","1.73","1.0475",".9975",".22",".88",".80",".65",".25",".22",".10",".06",".02",".03"];
  const farm=[".54","7.50","3.125","1.33",".40",".06",".02","1",".75"];
  const sold=["16.94","2.50","2.25","1",".75"];
  const assert=(x,y)=>{if(x!==y)throw Error(`${x} != ${y}`);};
  const H=sum(house), F=sum(food), A=sum(farm), S=sum(sold);
  assert(H,q("28.125"));assert(F,q("8.74"));assert(A,q("14.725"));assert(S,q("23.44"));assert(S-A,q("8.715"));
  const out=H+F+A+q("8.4075")+q("2"), cash=S+q("13.34"), inkind=q("4.50");
  const earlyPrinted=q("60.9975"), earlyIncome=q("41.28"), earlyBalance=q("19.7175"), finalBalance=q("25.2175");
  assert(out,q("61.9975"));assert(cash,q("36.78"));assert(cash+inkind,earlyIncome);
  assert(earlyPrinted-earlyIncome,earlyBalance);assert(out-earlyPrinted,q("1"));
  assert(out-earlyIncome,q("20.7175"));assert(out-cash,finalBalance);
  assert(finalBalance-earlyBalance,q("5.50"));assert(finalBalance-earlyBalance,out-earlyPrinted+inkind);
  const alternateFarm=q("14.175");
  assert(A-alternateFarm,q(".55"));assert(out-A+alternateFarm,q("61.4475"));
  assert(out-A+alternateFarm-earlyPrinted,q(".45"));
  assert(sum(food)-q("1.0475")+q("1.0425"),q("8.735"));
  return {itemRows:house.length+food.length+farm.length+sold.length,house:H/400,food:F/400,farm:A/400,sales:S/400,outgo:out/400,cashIncome:cash/400,earlyBalance:earlyBalance/400,correctedEarlyBalance:(out-earlyIncome)/400,finalBalance:finalBalance/400,arithmeticCorrection:(out-earlyPrinted)/400,inKindRemoval:inkind/400,alternateFarmTotal:(out-A+alternateFarm)/400};
}
console.log(JSON.stringify(verify(), null, 2));
