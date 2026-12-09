from fractions import Fraction as F
# 1843 Supplement, p42 and p248 (Hereford detail; totals preserved separately).
# name, >=10 count, <10 count, total, epidemic, rounded all-age mean
L=[('gentry',1724,529,2253,210,44),('trades',3979,3703,7682,1428,25),('undescribed',2996,2761,5757,1051,28),('labour',12045,13885,25930,5469,22),('paupers',3062,593,3655,557,49)]
H=[('gentry',49,19,68,2,45),('farmers',205,45,250,14,47),('labour',833,324,1157,87,39),('paupers',26,11,37,1,51),('undescribed',124,143,267,19,30)]
def totals(rows): return tuple(sum(r[i] for r in rows) for i in range(1,5))
def bounds(row):
    _,a,c,n,e,m=row
    # conservative closed envelope: all mean m +/- .5, child ages 0..10
    return (max(F(10), (n*(F(m)-F(1,2))-10*c)/a), n*(F(m)+F(1,2))/a)
def gap(a,b):
    x,y=bounds(a),bounds(b)
    return x[0]-y[1],x[1]-y[0]
def f(x): return f'{float(x):.6f}'
assert totals(L)==(23806,21471,45277,8715)
assert totals(H)==(1237,542,1779,123)
assert all(a+c==n for _,a,c,n,_,_ in L+H)
# Raw p248 readings: London trades >=10=3970; Hereford child total=512.
assert 7682-3703==3979 and 3979-3970==9
assert 1779-1237==542 and 542-512==30
for city,rows in [('London',L),('Hereford',H)]:
    for r in rows:
        print(city,r[0],*(f(x) for x in bounds(r)))
    n=sum(r[3] for r in rows)
    m=sum(r[3]*r[5] for r in rows)/F(n)
    print('weighted rounded group means',f(m))
for name,a,b in [('London gentry minus labour',L[0],L[3]),('Hereford labour minus London labour',H[2],L[3]),('London pauper minus gentry',L[4],L[0])]:
    d=gap(a,b); print(name,*(f(x) for x in d),d)
assert gap(L[0],L[3])[0]>0
assert gap(H[2],L[3])[0]>0
assert gap(L[4],L[0])[0]<0<gap(L[4],L[0])[1]
# Standardize the *decedent* age-band mix, not living-population exposure.
def standardized(r,w):
    _,a,c,n,e,m=r
    coef=w-(1-w)*F(c,a)
    base=(1-w)*F(n,a)
    return base*(F(m)-F(1,2))+min(0,10*coef),base*(F(m)+F(1,2))+max(0,10*coef)
for name,a,b in [('gentry/labour London',L[0],L[3]),('labour Hereford/London',H[2],L[3]),('paupers/gentry London',L[4],L[0])]:
    w=F(a[2]+b[2],a[3]+b[3]); x,y=standardized(a,w),standardized(b,w)
    print('standardized',name,f(w),f(x[0]-y[1]),f(x[1]-y[0]))
