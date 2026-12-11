// REC-075: 1867 contents, pp. xxxix-xlii. Run: node research/rec075_slave_songs.js
// Each number denotes a printed entry, not a unique tune or singer.
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const verify=(ok,msg)=>{if(!ok)throw Error(msg)};
const sources={
 CPW:[...range(1,13),...range(15,43),67,68,69,118,119,122,123,124,128],
 WFA:[...range(44,57),...range(74,80),...range(87,92),...range(94,99),107,108],
 LMcKG:[14], Rogers:[58,59,60,62,63,93], Trowbridge:[61,64,65,121],
 ODonnell:[66,82], Bowen:range(70,73), ALWare:[81], MaryMcKim:[83],
 Hammond:[84,85,86,111,125], Barton:range(100,102), GHAllan:[103,104,105,106,112],
 Snow:[109,110], Apthorp:range(113,117), Ruggles:[120], James:[126,127],
 Baker:[129], blank:range(130,136)
};
const places={
 PortRoyal:[...range(1,33),...range(35,57),67,68,69,118,119,120,122,123],
 EdistoProbable:[34], Regiment:range(58,65), Unspecified:[66],
 Charleston:range(70,74), Augusta:range(75,80), Savannah:[81,82], Georgia:[121],
 Delaware:[83], Maryland:[84,85,86,125], Virginia:range(87,99),
 NorthCarolina:[100,101,102,124,126,127,128], Tennessee:range(103,107),
 Arkansas:range(108,110), MississippiRiver:[111], Florida:range(112,117),
 Louisiana:range(130,136), AuburnNY:[129]
};
const parts={I:range(1,82),II:range(83,102),III:range(103,111),IV:range(112,136)};
function partition(o){const all=Object.values(o).flat().sort((a,b)=>a-b);verify(JSON.stringify(all)===JSON.stringify(range(1,136)),"partition");return Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.length]));}
const s=partition(sources),p=partition(places),q=partition(parts);
const variants=[1,4,9,10,11,14,21,26,30,45,49,50,54,55,58,59,63,93,125];
// Includes explicitly designated alternative chorus at 63, not merely full versions.
const secondary={CPW:[14,54,55],WFA:[21,30],LMcKG:[1,9,45]};
const any=Object.fromEntries(Object.entries(secondary).map(([k,v])=>[k,new Set([...sources[k],...v]).size]));
const gulf=parts.IV.filter(i=>places.Florida.includes(i)||places.Louisiana.includes(i));
const southExplicit=["PortRoyal","Charleston","Augusta","Savannah","Georgia"].reduce((a,k)=>a+p[k],0);
verify(s.CPW===51&&s.WFA===35&&s.LMcKG===1&&s.blank===7,"primary sources");
verify(p.PortRoyal===64&&southExplicit===78&&gulf.length===13,"localities");
verify(q.I===82&&q.II===20&&q.III===9&&q.IV===25,"parts");
verify(variants.length===19&&new Set(variants).size===19,"variant entries");
verify(any.CPW===54&&any.WFA===37&&any.LMcKG===4,"primary plus explicitly attributed variants");
const c=[{title:"Caroline",original:133,gmu:134},{title:"Calinda",original:134,gmu:133}];
verify(c.every(r=>r.original!==r.gmu)&&c[0].original===c[1].gmu&&c[1].original===c[0].gmu,"transposition");
console.log(JSON.stringify({primary:s,locality:p,parts:q,editorsPrimary:s.CPW+s.WFA+s.LMcKG,anyEditorCredit:any,variantEntries:variants.length,explicitSouthern:southExplicit,partIVGulf:gulf.length,partIVOther:q.IV-gulf.length,transposition:c},null,2));
