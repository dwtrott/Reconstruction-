function audit() {
  const towns = [
    {name:"Shoreham",old:[213,167,336,5,0],later:[198,161,337,5,0],totals:[721,701]},
    {name:"New Haven",old:[182,220,321,0,0],later:[180,218,319,0,0],totals:[723,717]},
    {name:"Bennington",old:[639,604,1114,11,9],later:[628,601,1101,20,0],totals:[2377,2350]},
    {name:"Pownal",old:[419,499,825,2,1],later:[418,498,815,1,0],totals:[1746,1732]}
  ];
  const sum = a => a.reduce((s,v)=>s+v,0);
  const assert = (v,msg)=>{if(!v)throw Error(msg)};
  const diff = (a,b)=>a.map((v,i)=>v-b[i]);
  const grouped = a=>[...a.slice(0,3),a[3]+a[4]];
  const results=towns.map(t=>{
    assert(sum(t.old)===t.totals[0]&&sum(t.later)===t.totals[1],t.name);
    return {name:t.name,earlierMinusLater:diff(t.old,t.later),groupedEarlierMinusLater:diff(grouped(t.old),grouped(t.later)),net:t.totals[0]-t.totals[1]};
  });
  const marked = [
    ["Wait, Henry",1,1],["West, Barton",1,1],["Peck, Isaac",1,0],
    ["Carpenter, Amos",1,0],["Barnum, Stephen",1,0],["Beebe, Joseph",1,1],
    ["Lost, Jordan",1,0],["Colender, Reuben",1,0],["Treat, John",1,0],["Palmer, Wm.",1,0]
  ];
  const marks=[sum(marked.map(x=>x[1])),sum(marked.map(x=>x[2]))];
  assert(marks.join(",")==="10,3","mark count");
  const combined=results.reduce((a,t)=>a.map((v,i)=>v+t.groupedEarlierMinusLater[i]),[0,0,0,0]);
  assert(sum(combined)===67,"four-town net");
  assert(results[0].earlierMinusLater.join(",")==="15,6,-1,0,0","Shoreham");
  assert(results[2].groupedEarlierMinusLater.join(",")==="11,3,13,0","Bennington");
  // Conditional model only: if all male differences are assigned to the marked
  // cells, no other male edits occur, and both summary counts exclude those cells.
  const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)};
  const weak=choose(15+marks[0]-1,marks[0]-1)*choose(6+marks[1]-1,marks[1]-1);
  const positive=choose(15-1,marks[0]-1)*choose(6-1,marks[1]-1);
  assert(results[0].earlierMinusLater[2]<0,"missing-only explanation fails");
  return {results,combined,marks,weak,positive};
}

if (typeof module !== 'undefined') module.exports = {audit};
if (typeof require !== 'undefined' && require.main === module) console.log(JSON.stringify(audit(), null, 2));
