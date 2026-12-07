from fractions import Fraction as F

# Watson (1932), Bulletin 93, printed p.46, Table 20; age bins in years.
rows = {
    'Cook': (91,126,176),
    'General houseworker': (86,116,139),
    'Chambermaid': (28,49,61),
    'Waitress': (25,36,67),
    "Child's nurse": (20,49,34),
}
counts = tuple(map(sum, zip(*rows.values())))
assert counts == (250,376,477)
assert tuple(map(sum, rows.values())) == (393,341,138,128,103)
n = sum(counts)
p = tuple(F(x,n) for x in counts)
assert n == 1103
# Current-stock weights at incident duration e, 2, 4 years.
w = (p[0]-p[1]/3, (p[1]-F(3,4)*p[2])/F(3,4), 2*p[2])
assert w == (F(374,3309),F(73,3309),F(2862,3309))
assert sum(w) == 1 and min(w) > 0

def witness(e):
    assert 0 < e <= F(1,2)
    t = (e,F(2),F(4))
    z = sum(v/d for v,d in zip(w,t))
    q = tuple(v/d/z for v,d in zip(w,t))
    mu = sum(v*d for v,d in zip(q,t))
    assert mu == 1/z and sum(q) == 1
    # At equilibrium, each job contributes length of overlap with age bin.
    a = sum(v*min(d,F(1,2)) for v,d in zip(q,t))/mu
    b = sum(v*max(0,min(d,F(2))-F(1,2)) for v,d in zip(q,t))/mu
    c = sum(v*max(0,d-2) for v,d in zip(q,t))/mu
    assert (a,b,c) == p
    return mu,q

upper = F(1,2)/p[0]
assert witness(F(1,2))[0] == upper == F(1103,500)
e_month = w[0]/(12-w[1]/2-w[2]/4)
assert witness(e_month)[0] == F(1,12)
for e in (F(1,2),F(1,12),e_month,F(1,10000)):
    mu,q = witness(e)
    print('short duration days',float(e*365),'mean months',float(mu*12),'incident weights',tuple(map(float,q)))
print('age-bin shares',tuple(map(float,p)))
print('upper mean years',float(upper),'infimum 0 (limit e -> 0)')
for name,r in rows.items():
    print(name, 'age >=2 share',float(F(r[2],sum(r))), 'mean upper years',float(F(sum(r),2*r[0])))
