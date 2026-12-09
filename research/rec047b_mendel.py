from fractions import Fraction as F
from itertools import product
from math import comb

# A, B, C order: 0=dominant homozygote, 1=heterozygote, 2=recessive homozygote.
# A rows, B columns, C slices. Abbott/Fairbanks (2016), p. 413.
N={(a,b,c):n for c,mat in enumerate([[[8,15,9],[14,49,20],[8,19,10]],[[22,45,17],[38,78,40],[25,36,20]],[[14,18,11],[18,48,16],[10,24,7]]]) for a,row in enumerate(mat) for b,n in enumerate(row)}
assert sum(N.values())==639
keys=list(product(range(3),repeat=3))
n=[N[k] for k in keys]
w=[2**k.count(1) for k in keys]
g=[sum(N[k] for k in keys if k.count(1)==j) for j in range(4)]
assert g==[77,228,256,78]
assert [sum(N[k] for k in keys if k[2]==i) for i in range(3)]==[152,321,166]

def chi(v,w):
    total=sum(v)
    assert sum(w)==64
    return sum(F(64*x*x,total*q) for x,q in zip(v,w))-total

def optimize(n,w,m):
    lo=n.copy()
    for _ in range(m):
        i=min(range(len(lo)),key=lambda i:F(2*lo[i]+1,w[i]))
        lo[i]+=1
    # Convex maximum over simplex attained at a vertex.
    hi=max(([x+(m if j==i else 0) for j,x in enumerate(n)] for i in range(len(n))),key=lambda v:chi(v,w))
    assert sum(lo)==sum(hi)==sum(n)+m
    assert max(F(2*lo[i]-1,w[i]) for i in range(len(n)) if lo[i]>n[i]) <= min(F(2*lo[i]+1,w[i]) for i in range(len(n)))
    return lo,hi

assert comb(74,26)==66072789997853738148
lo,hi=optimize(n,w,48)
gl,gh=optimize(g,[8,24,24,8],48)
assert gl==[86,258,257,86]
assert [chi(v,w) for v in (n,lo,hi)]==[F(9791,639),F(3247,687),F(179615,687)]
assert [chi(v,[8,24,24,8]) for v in (g,gl,gh)]==[F(3509,1917),F(5,2061),F(47573,2061)]

# Sharp extrema conditional on one fixed, optimally fitting aggregate vector.
low=n.copy(); high=n.copy()
for h in range(4):
    ix=[i for i,k in enumerate(keys) if k.count(1)==h]
    m=gl[h]-g[h]
    for _ in range(m):
        i=min(ix,key=lambda i:F(2*low[i]+1,w[i]))
        low[i]+=1
    high[max(ix,key=lambda i:n[i])]+=m
    assert sum(low[i] for i in ix)==sum(high[i] for i in ix)==gl[h]
    if m:
        assert max(F(2*low[i]-1,w[i]) for i in ix if low[i]>n[i]) <= min(F(2*low[i]+1,w[i]) for i in ix)
assert [chi(v,w) for v in (low,high)]==[F(3823,687),F(56335,687)]
for label,vec,weights in [('observed',n,w),('full min',lo,w),('full max',hi,w),('group observed',g,[8,24,24,8]),('group min',gl,[8,24,24,8]),('group max',gh,[8,24,24,8]),('fixed group min',low,w),('fixed group max',high,w)]:
    print(label,vec,chi(vec,weights),float(chi(vec,weights)))
