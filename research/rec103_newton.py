from fractions import Fraction as F
from statistics import median
# Newton Project NATP00036, normalized 1704, Book II Part II p.37.
# Mixed fractions use n+d/f; order labels normalized using color sequence.
DATA = '''1 very-black 1/2 3/8 10/31
1 black 1 3/4 20/31
1 beginning-black 2 1+1/2 1+2/7
1 blue 2+2/5 1+4/5 1+11/20
1 white 5+1/4 3+7/8 3+2/5
1 yellow 7+1/9 5+1/3 4+3/5
1 orange 8 6 5+1/6
1 red 9 6+3/4 5+4/5
2 violet 11+1/6 8+3/8 7+1/5
2 indigo 12+5/6 9+5/8 8+2/11
2 blue 14 10+1/2 9
2 green 15+1/8 11+1/3 9+5/7
2 yellow 16+2/7 12+1/5 10+2/5
2 orange 17+2/9 13 11+1/9
2 bright-red 18+1/3 13+3/4 11+5/6
2 scarlet 19+2/3 14+3/4 12+2/3
3 purple 21 15+3/4 13+11/20
3 indigo 22+1/10 16+4/7 14+1/4
3 blue 22+2/5 17+11/20 15+1/10
3 green 25+1/5 18+9/10 16+1/4
3 yellow 27+1/7 20+1/3 17+1/2
3 red 29 21+3/4 18+5/7
3 bluish-red 32 24 20+2/3
4 bluish-green 34 25+1/2 22
4 green 35+2/7 26+1/2 22+3/4
4 yellowish-green 36 27 23+2/9
4 red 40+1/3 30+1/4 26
5 greenish-blue 46 34+1/2 29+2/3
5 red 52+1/2 39+3/8 34
6 greenish-blue 58+3/4 44 38
6 red 65 48+3/4 42
7 greenish-blue 71 53+1/4 45+4/5
7 ruddy-white 77 57+3/4 49+2/3'''
def parse(s): return sum(map(F,s.split('+')), F(0))
rows={ (int(o),c):tuple(map(parse,(a,w,g))) for o,c,a,w,g in map(str.split,DATA.splitlines()) }
assert len(rows)==33
ratios=(F(3,4),F(20,31))
def errors(row):
    a,w,g=row
    return w-ratios[0]*a,g-ratios[1]*a
for k,row in rows.items():
    print(k,*(round(float(e),6) for e in errors(row)))
for i in range(2):
    e=sorted(abs(errors(r)[i]) for r in rows.values())
    print('channel',i,'median',float(median(e)),'max',float(e[-1]),'second',float(e[-2]),'within .125',sum(x<=F(1,8) for x in e))
key=(3,'blue')
a,w,g=rows[key]
controls=[errors(r) for k,r in rows.items() if k!=key]
limits=tuple(max(abs(e[i]) for e in controls) for i in range(2))
assert limits==(F(1,12),F(4,31))
assert errors(rows[key])==(F(3,4),F(201,310))
lo=max((v-t)/r for v,t,r in zip((w,g),limits,ratios))
hi=min((v+t)/r for v,t,r in zip((w,g),limits,ratios))
assert (lo,hi)==(F(1048,45),F(1058,45))
candidate=F(117,5)
assert errors((candidate,w,g))==(0,F(1,310))
assert lo<=candidate<=hi and not lo<=a<=hi
assert [F(n,5) for n in range(100,130) if lo<=F(n,5)<=hi]==[candidate]
# 1718 normalized witness (same project, not independent transcription).
changes1718={(1,'white'):(2,'3+1/5'),(2,'indigo'):(0,'12+1/6'),(2,'orange'):(2,'9+5/8'),(2,'scarlet'):(0,'19+1/3'),(3,'green'):(1,'8+2/10')}
# 1730 Gutenberg has two absent rows and three changed cells in the remaining rows.
changes1730={(1,'blue'):(2,'1+11/22'),(2,'green'):(1,'11+2/3'),(3,'blue'):(0,'23+2/5')}
def variant(changes,missing=()):
    result={k:list(r) for k,r in rows.items() if k not in missing}
    for k,(i,s) in changes.items(): result[k][i]=parse(s)
    return {k:tuple(r) for k,r in result.items()}
v1718=variant(changes1718)
v1730=variant(changes1730,((3,'purple'),(4,'bluish-green')))
for name,v in [('1718',v1718),('1730',v1730)]:
    print(name,'rows',len(v),'cell changes',sum(a!=b for k,r in v.items() for a,b in zip(r,rows[k])))
    print('outliers above control limits',[(k,errors(r)) for k,r in v.items() if any(abs(e)>lim for e,lim in zip(errors(r),limits))])
assert len(v1718)==33 and len(v1730)==31
assert errors(v1730[key])==(0,F(1,310))
assert parse('4+3/5')+9-rows[(3,'purple')][2]==F(1,20)
print('conditional interval',lo,hi,'candidate',candidate,'all assertions passed')
