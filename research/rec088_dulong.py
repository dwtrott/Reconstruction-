from fractions import Fraction as F
from itertools import product

# 1819 p.403: symbol, specific heat, atomic weight, printed product.
DATA=[('Bi','0.0288','13.30','0.3830'),('Pb','0.0293','12.95','0.3794'),('Au','0.0298','12.43','0.3704'),('Pt','0.0314','11.16','0.3740'),('Sn','0.0514','7.35','0.3779'),('Ag','0.0557','6.75','0.3759'),('Zn','0.0927','4.03','0.3736'),('Te','0.0912','4.03','0.3675'),('Cu','0.0949','3.957','0.3755'),('Ni','0.1035','3.69','0.3819'),('Fe','0.1100','3.392','0.3731'),('Co','0.1498','2.46','0.3685'),('S','0.1880','2.011','0.3780')]
# Berzelius via Giunta (2002), Table 5 p.68; original 1819 edition unchecked.
B=dict(zip([r[0] for r in DATA],map(F,['17.738','25.8900','24.8600','12.1523','14.7058','27.0321','8.0645','8.0645','7.9139','7.3951','6.7843','7.3800','2.0116'])))
# Scerri (2026), fig.3, p.52: changed numeric cells, all others agree.
VARIANTS={'Pt':('0.014','11.16','0.3740'),'Te':('0.0012','4.03','0.3675'),'S':('0.1880','2.11','0.3780')}

def interval(s):
    h=F(1,2*10**len(s.split('.')[1]))
    return F(s)-h,F(s)+h

def gap(x,y):
    return max(F(0),x[0]-y[1],y[0]-x[1])

def closure(c,w,p):
    a,b=interval(c); d,e=interval(w)
    return gap((a*d,b*e),interval(p))

def main():
    failures=[]
    for n,c,w,p in DATA:
        g=closure(c,w,p)
        print(n,'central residual',float(F(c)*F(w)-F(p)),'interval gap',float(g))
        if g: failures.append(n)
    assert failures==['Pt']
    assert closure(*DATA[3][1:])==F('0.02281075')
    for n,v in VARIANTS.items():
        print('2026',n,'central product',float(F(v[0])*F(v[1])),'gap',float(closure(*v)))
        assert closure(*v)>0
    _,c,w,p=DATA[3]
    weights=[i for i in range(1000,1301) if not closure(c,f'{i//100}.{i%100:02d}',p)]
    heats=[i for i in range(250,401) if not closure(f'0.{i:04d}',w,p)]
    assert weights==[1189,1190,1191,1192,1193] and heats==[335]
    print('Pt grid repairs',weights,heats)
    lo,hi=interval(c); pl,ph=interval(p)
    print('Pt implied weight interval',float(pl/hi),float(ph/lo))
    factors=sorted({F(a,b) for a,b in product(range(1,5),repeat=2)})
    anchor=F(DATA[-1][1])*B['S']
    thresholds={}
    for n,c,w,p in DATA[:-1]:
        errs=sorted((abs(F(c)*B[n]*f/anchor-1),f) for f in factors)
        thresholds[n]=errs
        print(n,'best',str(errs[0][1]),float(errs[0][0]),'runner-up',str(errs[1][1]),float(errs[1][0]))
    low=max(es[0][0] for es in thresholds.values())
    high=min(es[1][0] for es in thresholds.values())
    print('unique band',float(low),float(high))
    assert low<F(5,100)<high
    expected=['3/4','1/2','1/2','1','1/2','1/4','1/2','1/2','1/2','1/2','1/2','1/3']
    assert [str(es[0][1]) for es in thresholds.values()]==expected
    assert all(sum(e<=F(5,100) for e,f in es)==1 for es in thresholds.values())
if __name__=='__main__': main()
