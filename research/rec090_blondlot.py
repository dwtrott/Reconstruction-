"""REC-090: historical N-ray claims, not physical measurements of real rays.
Run with Python 3; standard library only. Units are nm.
"""
from fractions import Fraction as F
from itertools import combinations

# Comptes rendus 138 (1904), p. 128, cross-checked with Garcin (1905).
# The grating columns are 200, 100, 50 lines/mm by prose and translation.
ROWS = [('1.04', ['8.13','7.95','8.39'], '8.15', '0.005'),
        ('1.19', ['9.3','10.2','10.6'], '9.9', '0.05'),
        ('1.4', ['11.7',None,None], '11.7', '0.05'),
        ('1.68', ['14.6',None,None], '14.6', '0.05'),
        ('1.85', ['17.6','17.1','18.4'], '17.6', '0.05')]

# Fit y_i = true*(1+e_i), |e_i| <= epsilon. With rounding, choose
# the closest feasible extremes; all remaining intervals intersect the band.
def minimum_error(values, h):
    lo = min(values) + h
    hi = max(values) - h
    return max(F(0), (hi-lo)/(hi+lo))

# A shared convex combination of the three grating estimates, allowing
# each input and summary to vary by its displayed half-unit. With weights
# w=(x,y,1-x-y), each row requires |w dot nominal - target| <= 2h.
def constraints(rounded):
    out = [(F(-1),F(0),F(0)),(F(0),F(-1),F(0)),(F(1),F(1),F(1))]
    for _, xs, t, h in ROWS:
        if None in xs:
            continue
        a,b,c=map(F,xs); t=F(t); h=F(h) if rounded else F(0)
        out.extend([(a-c,b-c,t+2*h-c),(c-a,c-b,c-t+2*h)])
    return out

def vertices(ineq):
    out=set()
    for (a,b,c),(d,e,f) in combinations(ineq,2):
        det=a*e-b*d
        if det:
            x=(c*e-b*f)/det; y=(a*f-c*d)/det
            if all(a*x+b*y<=c for a,b,c in ineq):
                out.add((x,y,1-x-y))
    return sorted(out)

def main():
    errors={}
    for n,xs,t,h in ROWS:
        if None in xs: continue
        xs=list(map(F,xs)); h=F(h); t=F(t)
        nominal=minimum_error(xs,F(0)); rounded=minimum_error(xs,h)
        errors[n]=rounded
        print(n,'mean',sum(xs)/3,'summary',t,'min relative errors',nominal,rounded)
    assert errors == {'1.04':F(1,38),'1.19':F(12,199),'1.85':F(12,355)}
    assert [n for n,e in errors.items() if e>F(4,100)] == ['1.19']
    # Common 4% band for the extreme observations, even after rounding:
    assert F('10.55')/F('1.04') > F('9.35')/F('0.96')
    assert not vertices(constraints(False))
    vs=vertices(constraints(True))
    assert set(vs)=={(F(41,117),F(13,36),F(15,52)),(F(7,13),F(1,4),F(11,52)),(F(50,137),F(43,137),F(44,137)),(F(76,137),F(27,137),F(34,137))}
    # Interior witness, not a claim about Blondlot's actual weights.
    w=(F('0.45'),F('0.30'),F('0.25'))
    for a,b,c in constraints(True): assert a*w[0]+b*w[1]<=c
    print('rounded weight vertices',vs,'interior witness',w)
    print('equal-weight nominal summary residuals:', [sum(map(F,xs))/3-F(t) for _,xs,t,h in ROWS if None not in xs])
    # One row excludes equal weights even allowing all displayed rounding.
    assert abs(sum(map(F,ROWS[1][1]))/3-F(ROWS[1][2])) > 2*F(ROWS[1][3])
    print('All assertions passed.')

if __name__=='__main__': main()
