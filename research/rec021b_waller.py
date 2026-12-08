from fractions import Fraction as F
from itertools import combinations
# m, Wheatstone integer anchor hull, Waller's Chladni row, Waller's observed row.
# Last two fields strings preserve displayed decimal precision (provisional OCR reading).
rows = [(4,110,112,'18.5','21.5'),(5,180,180,'30','35'),(6,256,264,'42.7','51'),(7,360,364,'60','70.3'),(8,480,480,'80','94.4'),(9,612,612,'102','120')]
def interval(s):
    x=F(s); h=F(1,2*10**len(s.partition('.')[2])); return x-h,x+h

def fit(ratios):
    a,b=max(ratios),min(ratios)
    return 2*a*b/(a+b),(a-b)/(a+b)
C=[F(r[3]) for r in rows]; W=[F(r[4]) for r in rows]
for m,l,u,c,w in rows:
    cl,cu=interval(c)
    assert max(F(l,6),cl)<=min(F(u,6),cu)
ratios=[w/c for c,w in zip(C,W)]
k,e=fit(ratios)
assert max(abs(k*c-w)/w for c,w in zip(C,W))==e
print('crosswalk: 6/6; Waller/Chladni', [round(float(x),6) for x in ratios])
print('fixed calibration max relative error vs Waller',float(max(abs(c-w)/w for c,w in zip(C,W))))
print('optimal multiplier, worst relative error',float(k),float(e), 'exact',k,e)
# Leave one mode out, fit minimax multiplicative calibration to the other five.
loo=[]
for i in range(len(rows)):
    ki,_=fit([v for j,v in enumerate(ratios) if i!=j]); loo.append(abs(ki*C[i]-W[i])/W[i])
print('LOO relative errors', [round(float(x),6) for x in loo], 'max',float(max(loo)))
# More permissive: any Wheatstone value in the anchor hull and any rounded Waller value.
possible=[]
for m,l,u,c,w in rows:
    wl,wu=interval(w); possible.append((6*wl/u,6*wu/l))
a=max(l for l,u in possible); b=min(u for l,u in possible)
assert a>b
print('scale intervals (mode, low, high)',[(r[0],float(l),float(u)) for r,(l,u) in zip(rows,possible)])
print('intersection impossible:', a,b,'minimum relaxed relative error',float((a-b)/(a+b)))
# Compare the within-series quadratic approximations against printed central values.
S=[2*r[0]**2 for r in rows]
for label,ys in [('Chladni',C),('Waller',W)]:
    q,err=fit([y/s for y,s in zip(ys,S)])
    print(label,'quadratic fit',float(q),float(err),'fixed .75 max relative error',float(max(abs(F(3,4)*s-y)/y for s,y in zip(S,ys))))
