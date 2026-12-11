"""REC-085: exact numerical audit of Perrin 1909 §§29,31.
Source locators in companion Markdown. Python 3 standard library only.
No invented trajectories; rounded-cell intervals are conditional.
"""
from fractions import Fraction as F

M = [["50.2","113.5","128","144"],["45","86.5","140","195"]]
N = [["66","59","78","89"],["68","70.5","71","62"]]
T = [30,60,90,120]
hist = [[38,44,33,33,35,11,14,6,5,2],[48,38,36,29,16,15,8,7,4,4]]
calc = [[48,43,40,30,23,16,11,6,4,2],[44,40,35,28,21,15,10,5,4,2]]
def rounding(s):
    d = F(1,20) if "." in s else F(1,2)
    return F(s)-d,F(s)+d
def interval(m,n,t):
    a,b=rounding(m); c,d=rounding(n)
    return a*c/t,b*d/t
def overlap(intervals):
    return max(a for a,b in intervals),min(b for a,b in intervals)
def weighted(rows):
    return sum(F(x)*w for row in rows for x,w in zip(row,[4,3,2,1]))/20
assert weighted(N)==F(2747,40)
print("weighted N:",weighted(N),float(weighted(N)))
repairs=[]
for s,bad in enumerate([3,2]):
    iv=[interval(m,n,t) for m,n,t in zip(M[s],N[s],T)]
    lo,hi=overlap(iv)
    assert lo>hi
    good=overlap([v for i,v in enumerate(iv) if i!=bad])
    assert good[0]<=good[1]
    assert all(overlap([v for i,v in enumerate(iv) if i!=j])[0]>overlap([v for i,v in enumerate(iv) if i!=j])[1] for j in range(4) if j!=bad)
    # Any candidate integer n must fall within the analytic finite interval.
    a,b=rounding(M[s][bad]); t=T[bad]
    lower=good[0]*t/b-F(1,2); upper=good[1]*t/a+F(1,2)
    candidates=[j for j in range(max(0,lower.__ceil__()),upper.__floor__()+1)]
    assert candidates==[[92,93],[65,66]][s]
    repairs.append(candidates)
    print("series",s+1,"intervals",iv,"gap",lo-hi,"candidate repairs",candidates)
weighted_repairs=[]
for a in repairs[0]:
    for b in repairs[1]:
        weighted_repairs.append(weighted([N[0][:3]+[str(a)],N[1][:2]+[str(b),N[1][3]]]))
assert min(weighted_repairs)==F("68.225") and max(weighted_repairs)==F("68.375")
print("candidate weighted repair range:",min(weighted_repairs),max(weighted_repairs))
# affine M = slope*k+intercept, k=t/30; slope,intercept nonnegative.
y1,y2=[list(map(F,row)) for row in M]
e1=(y1[1]-(2*y1[0]+y1[3])/3)/2
s1=(y1[3]-y1[0])/3; c1=y1[0]-s1+e1
e2=(y2[3]-2*y2[1])/3
s2=(y2[3]+y2[1])/6; c2=F(0)
assert e1==F(961,60) and e2==F(22,3)
for y,s,c,e in [(y1,s1,c1,e1),(y2,s2,c2,e2)]:
    assert s>=0 and c>=0 and max(abs(z-(s*k+c)) for k,z in enumerate(y,1))==e
    print("affine witness slope,intercept,error:",s,c,e)
assert [sum(x) for x in hist]==[221,205]
assert [sum(x) for x in calc]==[223,204]
print("histogram totals", [sum(x) for x in hist], [sum(x) for x in calc])
