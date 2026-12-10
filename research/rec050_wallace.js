// REC-050. Wallace 1865 pp. 24-30; positive row IDs transcribed from facsimile.
// Run: node research/rec050_wallace.js
function audit(){
 const pages={
  24:[[9,16],[9,15,16,18,19],[9,15,17]],
  25:[[23,27,39,42,43,46,56,61,63],[22,23,27,42,43,46,58,61,63],[23,26,27,35,42,43,45,46,56,63]],
  26:[[79,82,83,84,99],[79,82,83,84,86,94,96,99],[79,82,85,94,96,99]],
  27:[[110,115,118,119],[108,109,110,113,115,118],[108,109,110,113,115,118,120,123]]
 };
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const sets=[0,1,2].map(j=>new Set(Object.values(pages).flatMap(p=>p[j])));
 const keys=["000","001","010","011","100","101","110","111"];
 const ids=Object.fromEntries(keys.map(k=>[k,[]]));
 for(let i=1;i<=123;i++)ids[sets.map(s=>+s.has(i)).join("")].push(i);
 const counts=Object.fromEntries(keys.map(k=>[k,ids[k].length]));
 const stats=c=>{let s=0,b=0,j=0,sb=0,sj=0,bj=0;for(const k of keys){const n=c[k];const [a,d,e]=k.split("").map(Number);s+=a*n;b+=d*n;j+=e*n;sb+=a*d*n;sj+=a*e*n;bj+=d*e*n}return [s,b,j,sb,sj,bj]};
 const possible=([s,b,j,sb,sj,bj],N)=>{let out=[];for(let t=0;t<=Math.min(sb,sj,bj);t++){let c={"111":t,"110":sb-t,"101":sj-t,"011":bj-t,"100":s-sb-sj+t,"010":b-sb-bj+t,"001":j-sj-bj+t};c["000"]=N-Object.values(c).reduce((a,b)=>a+b,0);if(Object.values(c).every(v=>v>=0))out.push(c)}return out};
 const table=stats(counts), prose=[21,29,27,20,11,20], revised=[21,30,28,20,11,20];
 assert(JSON.stringify(table)===JSON.stringify([20,28,27,17,14,19]),"table statistics");
 const target=possible(prose,123);assert(target.length===1&&target[0]["111"]===11&&target[0]["010"]===0,"unique 1865 summary");
 const rev=possible(revised,123);assert(rev.length===2&&Math.max(...rev.map(c=>c["010"]))===1,"1871 summary");
 // Nine net transfers are necessary. If exactly nine rows change, every
 // transfer must go from a surplus mask to a deficit mask. Mask 101 has
 // surplus one and distance two to each deficit; hence at least ten bit flips.
 const deficits=keys.filter(k=>target[0][k]>counts[k]);const distance=(a,b)=>[...a].filter((x,i)=>x!==b[i]).length;
 const lowerRows=deficits.reduce((a,k)=>a+target[0][k]-counts[k],0);
 assert(lowerRows===9&&counts["101"]-target[0]["101"]===1&&deficits.every(k=>distance("101",k)===2),"lower bound");
 const transfers=[["100","000",1],["010","110",3],["010","011",2],["111","110",1],["111","011",1],["101","110",1]];
 let c={...counts},cost=0;for(const [a,b,n] of transfers){assert(c[a]>=n,"available rows");c[a]-=n;c[b]+=n;cost+=distance(a,b)*n}
 assert(keys.every(k=>c[k]===target[0][k])&&cost===10,"attaining edit certificate");
 const jaccard=([s,b,j,sb,sj,bj])=>[sb/(s+b-sb),sj/(s+j-sj),bj/(b+j-bj)];
 const tableJ=jaccard(table),proseJ=jaccard(prose);
 assert(tableJ[0]>tableJ[1]&&tableJ[2]>tableJ[1]&&proseJ[0]>proseJ[1]&&proseJ[2]>proseJ[1],"qualitative ordering");
 // Each bit flip changes SB-SJ by at most one; attain equality by
 // removing B from three SB-only rows. Similarly BJ-SJ requires five.
 for(const key of keys)for(let z=0;z<3;z++){const a=key.split("").map(Number);const f=v=>[v[0]*(v[1]-v[2]),v[2]*(v[1]-v[0])];const before=f(a);a[z]=1-a[z];assert(f(a).every((v,i)=>Math.abs(v-before[i])<=1),"unit margin bound")}
 let c1={...counts};c1["110"]-=3;c1["100"]+=3;let t1=stats(c1);assert(t1[3]===t1[4],"SB tie witness");
 let c2={...counts};c2["011"]-=5;c2["001"]+=5;let t2=stats(c2);assert(t2[5]===t2[4],"BJ tie witness");
 return {pages,counts,ids,table,prose,revised,target:target[0],revisedFeasible:rev,minimumCellEdits:cost,transfers,tableJ,proseJ,tieFlips:[3,5]};
}
console.log(JSON.stringify(audit(),null,2));
