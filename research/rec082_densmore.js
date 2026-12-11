// REC-082: aggregate-only audit; no song scores, lyrics or audio.
// Densmore, Bulletin 45 (1910), pp. 8, 10, 146–147.
// Run: node research/rec082_densmore.js
function audit(){
  const rows=[
    ["Mide aggregate",90,65,25,83,7],
    ["White Earth/Leech Lake dream",14,12,2,10,4],
    ["White Earth/Leech Lake war",11,5,6,9,2],
    ["White Earth/Leech Lake love",9,6,3,6,3],
    ["White Earth/Leech Lake moccasin game",4,2,2,2,2],
    ["White Earth/Leech Lake unclassified",8,3,5,4,4],
    ["Red Lake war",9,1,7,5,4],
    ["Red Lake love",5,3,2,3,2],
    ["Red Lake moccasin game",9,0,9,2,7],
    ["Red Lake woman's dance",9,3,6,4,5],
    ["Red Lake unclassified",12,4,6,7,5]
  ];
  const assert=(c,m)=>{if(!c)throw Error(m)};
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const totals=[1,2,3,4,5].map(i=>sum(rows.map(r=>r[i])));
  assert(totals.join()==="180,104,73,135,45","printed totals");
  assert(rows.every(([_,n,m,mi,d,u])=>d+u===n&&m+mi<=n),"group closure");
  const bounds=rows.map(([_,n,m,mi,d])=>[Math.max(0,m+d-n),Math.min(m,d)]);
  const major=new Set([114,182,215,271,276]);
  const minor=new Set([116,179,205,229,230,277]);
  const down=new Set([114,179,182,205,229,230,271,276,277]);
  const up=new Set([116,215]);
  assert(major.size+minor.size===11&&down.size+up.size===11&&[...major].every(x=>!minor.has(x))&&[...down].every(x=>!up.has(x))&&[...major,...minor].every(x=>down.has(x)||up.has(x)),"detail partition");
  const x=[...major].filter(v=>down.has(v)).length;
  assert(x===4,"detail joint");
  function enumerate(b){
    let count=0,min=Infinity,max=-Infinity;const possible=new Set();
    function visit(i,s){if(i===b.length){count++;min=Math.min(min,s);max=Math.max(max,s);possible.add(s);return;}
      for(let x=b[i][0];x<=b[i][1];x++){
        const [_,n,m,mi,d]=rows[i];
        const cells=[x,m-x,d-x,n-m-d+x];
        assert(cells.every(y=>y>=0)&&sum(cells)===n,"witness");
        visit(i+1,s+x);
      }
    }
    visit(0,0);return {count,min,max,distinct:possible.size};
  }
  const initial=enumerate(bounds), tightened=enumerate(bounds.map((b,i)=>i===2?[x,x]:b));
  assert(JSON.stringify(initial)==='{"count":414720,"min":73,"max":102,"distinct":30}',"aggregate bounds");
  assert(JSON.stringify(tightened)==='{"count":138240,"min":74,"max":101,"distinct":28}',"tightened bounds");
  const contrast=x=>100*(x/104-(135-x)/76);
  return {totals,bounds,initial,tightened,detail:{majorDown:x,majorUp:1,minorDown:5,minorUp:1},contrastInitial:[contrast(73),contrast(102)],contrastTightened:[contrast(74),contrast(101)]};
}
console.log(JSON.stringify(audit(),null,2));
