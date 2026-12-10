from fractions import Fraction as Q
from math import sqrt
# Printed p.309: gas, theta numerator (denominator 110), H, F/1e10, (m/e)/1e-7, v/1e9; l=5.
rows = [
 ('air','8','5.5','1.5','1.3','2.8'),
 ('air','9.5','5.4','1.5','1.1','2.8'),
 ('air','13','6.6','1.5','1.2','2.3'),
 ('hydrogen','9','6.3','1.5','1.5','2.5'),
 ('carbon dioxide','11','6.9','1.5','1.5','2.2'),
 ('air','6','5','1.8','1.3','3.6'),
 ('air','7','3.6','1','1.1','2.8'),
]
def box(s):
    q=Q(s); h=Q(1,2*10**len(s.partition('.')[2])); return q-h,q+h

def feasible(row, exact_inputs=False, common_field=False):
    n,h,f,c,v= row[1:]
    nl,nu=box(n); hl,hu=box(h); fl,fu=box(f); cl,cu=box(c); vl,vu=box(v)
    if exact_inputs: nl=nu=Q(n); hl=hu=Q(h); fl=fu=Q(f)
    if common_field: fl,fu=Q(f)-Q('0.05'),Q(f)+Q('0.05'); hl,hu=Q(h)-Q('0.05'),Q(h)+Q('0.05')
    a=Q('5.5')
    lo=max(vl,10*fl/hu,a*hl/(cu*nu))
    hi=min(vu,10*fu/hl,a*hu/(cl*nl))
    return max(lo**2,10*a*fl/(cu*nu))<=min(hi**2,10*a*fu/(cl*nl))

if __name__=='__main__':
    for i,row in enumerate(rows,1):
        n,h,f,c,v=map(Q,row[1:]); print(i,float(Q('0.55')*h*h/(f*n)),float(10*f/h),[feasible(row,**kw) for kw in ({'exact_inputs':True},{},{'common_field':True})])
    # Conditional one-sided bias model, using printed output intervals only.
    first=['.57','.34','.43','.32','.48','.4','.4','.35','.5','.4','.4','.39','.53','.47','.47','.53','.51','.54','.63','.53','.46','.61','.48','.9','.7','1.0']
    c1=list(map(box,first)); c2=[box(r[4]) for r in rows]
    lo=max(a for a,b in c1); hi=min(b for a,b in c2)
    assert (lo,hi)==(Q('.95'),Q('1.15'))
    print('common true C interval',lo,hi)
    print('weakest charge retention upper bound for .32 row',Q('.325')/lo)
    print('minimum ratio of largest to smallest beta',sqrt(float(Q('1.45')/Q('1.15'))))
    for group in (c1[:12],c1[12:23],c1[23:],c2):
        a=max(x for x,y in group); b=min(y for x,y in group)
        assert a>b
        print('no common scale, extremal ratio',a/b,float(a/b))
