// REC-010: Franklin's 1775/1776 published voyage temperature tables.
// Sources: Gutenberg 48137, 1806 vol II pp 199-201; OLL Works vol XI pp 129-131.
// Each row: [MM-DD, local hour as printed/normalized, air F or null, water F].
const rows75 = [
["04-10","?",null,62],["04-11","?",null,61],["04-12","?",null,64],["04-13","?",null,65],["04-14","?",null,65],
["04-26","?",60,70],["04-27","?",60,70],["04-28","08",70,64],["04-28","18",67,60],
["04-29","08",63,71],["04-29","17",65,72],["04-29","23",66,66],["04-30","08",64,70],["04-30","12",62,70],["04-30","18",64,72],["04-30","22",65,65],
["05-01","07",68,63],["05-01","12",65,56],["05-01","16",64,56],["05-01","22",64,57],
["05-02","08",62,53],["05-02","12",60,53],["05-02","18",64,55],["05-02","22",65,55],["05-03","07",62,54]];
const rows76 = [
["10-31","10",76,70],["10-31","16",null,71],["11-01","10",null,78],["11-01","16",71,81],
["11-02","08",71,75],["11-02","12",null,78],["11-02","16",67,76],["11-03","08",null,76],["11-03","12",null,76],["11-03","16",70,76],
["11-04","09",68,76],["11-04","13",null,76],["11-04","16",68,76],["11-04","20",null,78],["11-05","08",68,76],["11-05","12",70,75],["11-05","16",null,75],["11-05","20",null,75],
["11-06","08",null,76],["11-06","12",null,77],["11-07","08",null,78],["11-07","12",null,77],["11-07","16",null,77],
["11-08","09",75,77],["11-08","12",null,77],["11-08","16",null,77],["11-09","09",75,77],["11-09","12",75,70],["11-09","16",null,71],
["11-10","08",70,68],["11-10","12",null,64],["11-11","08",null,63],["11-11","12",null,61],["11-12","08",56,59],["11-12","16",null,69],["11-13","all",null,68],
["11-14","08",70,70],["11-14","12",null,72],["11-14","16",null,71],["11-15","08",61,69],["11-15","12",null,68],["11-15","16",null,67],
["11-16","12",65,67],["11-16","16",null,63],["11-17","08",null,63],["11-18","all",null,65],["11-19","12",65,64],["11-20","08",null,62],["11-20","16",null,60],["11-21","09",null,62],["11-22","10",60,62],["11-23","12",null,61],["11-24","12",null,60],["11-25","12",null,60],["11-26","12",56,60],["11-27","12",null,58],["11-28","12",54,56]];
function summarize(a) {
  const pairs=a.filter(r=>r[2]!==null);
  const d=a.slice(1).map((r,i)=>r[3]-a[i][3]);
  return {n:a.length,pairs:pairs.length,positive:pairs.filter(r=>r[3]>r[2]).length,negative:pairs.filter(r=>r[3]<r[2]).length,equal:pairs.filter(r=>r[3]===r[2]).length,min:Math.min(...a.map(r=>r[3])),max:Math.max(...a.map(r=>r[3])),rise:Math.max(...d),fall:Math.min(...d)};
}
function greatCircle(p,q) {
 const rad=Math.PI/180,a=p[0]*rad,b=q[0]*rad;
 const h=Math.sin((a-b)/2)**2+Math.cos(a)*Math.cos(b)*Math.sin((p[1]-q[1])*rad/2)**2;
 return 2*3440.065*Math.asin(Math.sqrt(h));
}
function audit() {
 const a=summarize(rows75),b=summarize(rows76);
 const p=[41+29/60,-(42+10/60)], q=[42,-(39+57/60)], qAlt=[42,-(49+57/60)];
 const r=[43+3/60,-(35+51/60)], rAlt=[43+3/60,-(35+61/60)];
 const geo={firstPG:greatCircle(p,q),firstOLL:greatCircle(p,qAlt),secondPG:greatCircle(q,r),secondOLL:greatCircle(qAlt,rAlt),secondMixed:greatCircle(q,rAlt)};
 const check=(v,msg)=>{if(!v)throw Error(msg);};
 check(a.n===25&&b.n===57&&a.pairs===20&&b.pairs===21,"row counts");
 check(a.positive===7&&a.negative===11&&a.equal===2&&b.positive===16&&b.negative===4&&b.equal===1,"contrast counts");
 check(a.rise===11&&a.fall===-7&&b.rise===10&&b.fall===-7,"adjacent row extrema");
 check(rows76[26][3]-rows76[33][3]===18&&rows76[34][3]-rows76[33][3]===10,"cooling and rebound");
 check(geo.firstPG<111&&geo.firstOLL>3*111&&geo.secondOLL>3*186,"conditional distance screening");
 return {a,b,geo,events:{westboundWarmReturn:rows75.slice(8,11),eastboundCoolExcursion:rows76.slice(26,39)}};
}
if(typeof module!=="undefined") module.exports={rows75,rows76,audit};
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module) console.log(JSON.stringify(audit(),null,2));
