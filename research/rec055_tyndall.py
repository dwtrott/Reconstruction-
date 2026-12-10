"""REC-055: Tyndall 1861, Tables XVIII–XXII. Python 3, standard library."""
from fractions import Fraction as F
from itertools import combinations

# Table XVIII: historical names, bright tube, blackened tube, printed 4.5x.
rows = [
    ("Bisulphide of Carbon", "5.0", 21, 23),
    ("Iodide of Methyl", "15.8", 60, 71),
    ("Benzol", "17.5", 78, 79),
    ("Chloroform", "17.5", 89, 79),
    ("Iodide of Ethyl", "21.5", 94, 97),
    ("Wood-spirit", "26.5", 123, 120),
    ("Methylic Alcohol", "29.0", 133, 131),
    ("Chloride of Amyl", "30.0", 137, 135),
    ("Amylene", "31.8", 157, 143),
]
x = [F(row[1]) for row in rows]
y = [F(row[2]) for row in rows]
assert all(b > a for a, b in zip(x, y))
mismatches = [(row[0],int(F(9,2)*a+F(1,2)),row[3]) for a,row in zip(x,rows) if int(F(9,2)*a+F(1,2)) != row[3]]
assert mismatches == [("Wood-spirit",119,120)]
assert F(9,2)*(F("26.5")+F(".05")) < F("119.5")
pairs = list(combinations(range(9),2))
assert sum(x[i]<x[j] and y[i]<y[j] for i,j in pairs)==35
assert sum(x[i]==x[j] and y[i]<y[j] for i,j in pairs)==1
r = [b/a for a,b in zip(x,y)]
lo,hi = min(r),max(r)
k = 2*lo*hi/(lo+hi)
e = (hi-lo)/(hi+lo)
assert (k,e)==(F(53400,12281),F(1781,12281))
assert max(abs(k*a/b-1) for a,b in zip(x,y))==e
assert max(abs(F(9,2)*a/b-1) for a,b in zip(x,y))==F(37,200)
# Favorable independent rounding intervals: x +/- .05, y +/- .5.
intervals = [((b-F(1,2))/(a+F(1,20)), (b+F(1,2))/(a-F(1,20))) for a,b in zip(x,y)]
l = min(b for a,b in intervals)
h = max(a for a,b in intervals)
assert (l,h)==(F(242,63),F(590,117))
er = (h-l)/(h+l)
kr = 2*l*h/(l+h)
assert er==F(246,1819)
# Construct attainable ratios by clipping the optimum into each ratio interval.
chosen = [min(b,max(a,kr)) for a,b in intervals]
assert max(abs(kr/q-1) for q in chosen)==er
print("scale, relative error, favorable-rounding error:", k,e,er)

# Tables XIX–XXII: uniform pressure grid 0.5, 1.0, ... inches Hg.
# Pairs are observed absorption and printed linear comparison, NOT deflections.
series = {
    "CO": (["2.5","5.6","8.0","10.0","12.0","15.0","17.5"],["2.5","5.0","7.5","10.0","12.5","15.0","17.5"],5),
    "CO2": (["5.0","7.5","10.5","14.0","17.8","21.8","24.5"],["3.5","7.0","10.5","14.0","17.5","21.0","24.5"],7),
    "H2S": (["7.8","12.5","18.0","24.0","30.0","34.5","36.0","36.5","38.0","40.0"],["6","12","18","24","30","36","42","48","54","60"],12),
    "N2O": (["14.5","23.5","30.0","35.5","41.0","45.0","47.7","49.0","51.5","54.0"],["14.5","29.0","43.5","58.0","71.5","87.0","101.5","116.0","130.5","145.0"],29),
}
expected = {"CO":F(3,8),"CO2":F(61,100),"H2S":F(9,20),"N2O":F(2,5)}
errors=[]
for name,(obs,calc,slope) in series.items():
    a=list(map(F,obs))
    errors.extend((name,F(i+1,2),F(c),F(i+1,2)*slope) for i,c in enumerate(calc) if F(c)!=F(i+1,2)*slope)
    n=len(a)
    def chord(i,j,k):
        return (a[i]*(k-j)+a[k]*(j-i))/(k-i)
    d,i,j,k=max((chord(i,j,k)-a[j],i,j,k) for i,j,k in combinations(range(n),3))
    eps=d/2
    assert eps==expected[name]
    # Least concave majorant at each point = max of all bracketing chords and the point.
    upper=[max([a[j]]+[chord(i,j,k) for i in range(j) for k in range(j+1,n)]) for j in range(n)]
    fit=[v-eps for v in upper]
    assert max(abs(v-w) for v,w in zip(fit,a))==eps
    assert all(2*fit[j]>=fit[j-1]+fit[j+1] for j in range(1,n-1))
    assert all(fit[j]>=fit[j-1] for j in range(1,n))
    print(name, "pressure triple", [F(t+1,2) for t in (i,j,k)], "minimax concavity error",eps,"rounding residual",eps-F(1,20))
assert errors==[("N2O",F(5,2),F(143,2),F(145,2))]
assert sum(len(v[0]) for v in series.values())==34
print("All assertions passed.")
