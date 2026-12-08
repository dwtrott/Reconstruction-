// REC-024. Whewell (1836), Tables V and III, pp. 311 and 310.
// Provisional digital transcriptions cross-checked between two scans.
// Row: name, least, greatest, difference, reduction, local, west longitude, Greenwich, cotidal; minutes.
// Incomplete rows excluded. Run: node research/rec024_whewell.js
function audit(){
const V=[
["Scilly Isles",210,306,96,41,251,25,276,268],
["Portreath",230,317,87,36,266,21,287,278],
["Padstow",257,350,93,39,296,20,316,306],
["Clovelly",267,360,93,39,305,17,322,312],
["Ilfracombe",278,382,104,45,323,16,339,328],
["Portheinion",285,390,105,45,330,15,345,334],
["Lynmouth",293,393,100,43,336,15,351,340],
["Tenby",400,505,105,45,385,19,404,391]];
const III=[
["Sibyl Head",172,262,90,38,210,41,251,244],
["Shannon Mouth",215,303,88,37,252,39,291,283],
["Clare Coast",228,327,89,37,265,38,303,294],
["Galway Coast",217,319,102,47,264,40,300,291],
["Slyne Head",218,340,122,54,272,41,313,304],
["Inisbofin",249,331,82,34,283,42,325,316],
["Achilbeg",255,355,100,43,298,41,339,329],
["Keel Achil",240,367,127,56,296,42,338,328],
["Blacksod Bay",240,395,155,70,310,41,351,341],
["Ballygloss",242,366,124,55,297,38,335,325],
["Killala Bay",260,364,104,45,305,37,342,332],
["Sligo Bay",280,385,105,45,325,36,361,350],
["Donegal Bay",265,365,100,43,308,35,343,333],
["Teelin Head",270,372,102,44,314,35,349,339],
["Dunaff Head",302,388,86,36,338,30,368,357],
["Malin Head",285,389,104,45,330,30,360,349],
["Port Rush",304,440,136,61,365,27,392,380],
["Rachlin",360,600,240,113,473,25,498,482],
["Torr Head",524,670,146,66,590,24,614,594],
["Glenarm",595,675,80,33,628,23,651,630]];
const check=(p,m)=>{if(!p)throw Error(m)};
const round=(x,d)=>Math.floor((2*x+d)/(2*d));
const residual=([n,l,u,d,r,c,w,h,p])=>[d-u+l,r-Math.floor(d/2)+7,c-l-r,h-c-w,p-h+round(c,30)];
const groups=[["V",V],["III",III]].map(([group,rows])=>({group,n:rows.length,discrepancies:rows.map(row=>[row[0],...residual(row)]).filter(r=>r.slice(1).some(Boolean)),models:["local30","local31","green30","green31"].map((name,i)=>{const errors=rows.map(([n,l,u,d,r,c,w,h,p])=>p-h+round(i<2?c:h,i%2===0?30:31));return [name,errors.filter(x=>x===0).length,errors.reduce((s,x)=>s+Math.abs(x),0)]})}));
check(JSON.stringify(groups.map(x=>x.models.map(m=>m[1])))==="[[8,6,2,7],[20,16,1,3]]","model counts");
const rows=V.concat(III);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const bounds=j=>{
const lo=rows.map(r=>[2*r[j],2*(r[7]-r[8])+1,r[0]]).sort((a,b)=>cmp(b,a))[0];
const hi=rows.map(r=>[2*r[j],2*(r[7]-r[8])-1,r[0]]).sort(cmp)[0];
return {loExclusive:lo,hiInclusive:hi,feasible:cmp(lo,hi)<0};
};
const local=bounds(5),green=bounds(7);
check(local.feasible&&!green.feasible,"scale interval");
check(cmp(local.loExclusive,[628,21])===0&&cmp(local.hiInclusive,[1180,39])===0,"local endpoints");
check(cmp(green.loExclusive,[582,17])===0&&cmp(green.hiInclusive,[1228,39])===0,"Greenwich endpoints");
const tenby=V.at(-1).slice();tenby[1]=340;tenby[2]=445;
const clare=III[2].slice();clare[2]=317;
check(residual(tenby).every(x=>x===0)&&residual(clare).every(x=>x===0),"conditional repairs");
return {groups,local,green,conditionalRepairs:[tenby,clare]};
}
console.log(JSON.stringify(audit(), null, 2));
