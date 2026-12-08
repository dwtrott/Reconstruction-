// REC-029B: 1890 Compendium, table 17, printed pp. 543–544.
 // First numeric column below is total municipal population (male + female);
 // second is the separately reported "Colored" column. Ward rows excluded.
 const rows=[
 ["Albany",4008,2534],["Americus",6398,3955],["Athens",8639,4132],
 ["Atlanta",65533,28098],["Augusta",33300,15875],["Brunswick",8459,3924],
 ["Cartersville",3171,1464],["Columbus",17303,8025],["Dalton",3046,891],
 ["Gainesville",3202,709],["Griffin",4503,2382],["LaGrange",3090,1602],
 ["Macon",22746,11203],["Marietta",3384,1596],["Milledgeville",3322,2040],
 ["Newnan",2859,1279],["Rome",6957,2743],["Savannah",43189,22963],
 ["Thomasville",5514,3549],["Valdosta",2854,1582],["Washington",2631,1729],
 ["Waycross",3364,1587]];
 const total=858815, chart=[78139,8025,37699,734952];
 const sum=a=>a.reduce((x,y)=>x+y,0);
 function group(key){const v=[0,0,0,0];for(const r of rows){const x=r[key];v[x>=10000?0:x>=5000?1:2]+=r[2];}v[3]=total-sum(v);return v;}
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function check(x,label){if(!x)throw Error(label);}
 const literal=group(1), alternative=group(2);
 const threshold4000=sum(rows.filter(r=>r[1]>=4000).map(r=>r[2]));
 const discrepancy=literal.map((v,i)=>chart[i]-v);
 const minimumTransfers=sum(discrepancy.map(Math.abs))/2;
 check(rows.length===22 && new Set(rows.map(r=>r[0])).size===22,"row integrity");
 check(sum(chart)===total,"plate conservation");
 check(eq(literal,[86164,18303,19395,734953]),"literal");
 check(eq(alternative,[78139,8025,37698,734953]),"alternative");
 check(threshold4000===109383,"1901 control");
 check(minimumTransfers===18304,"minimum transfers");
 check(eq(rows.filter(r=>r[2]>=5000&&r[2]<10000).map(r=>r[0]),["Columbus"]),"middle group");
 const below2500=rows.filter(r=>r[2]<2500);
 console.log(JSON.stringify({literal,alternative,chart,threshold4000,minimumTransfers,below2500:below2500.length,below2500Population:sum(below2500.map(r=>r[2])),urbanTotals:[sum(literal.slice(0,3)),sum(chart.slice(0,3))]},null,2));
