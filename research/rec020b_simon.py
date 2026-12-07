"""REC-020B: Simon 1856, Table V, printed pp. 28–29 (IA b24399395).
Rows: street, 1854 houses L,S, deaths L48,L53,S48,S53,U48,U53.
U is unknown sources, not necessarily missing labels. Bounds are a
hypothetical reassignment sensitivity, not recovered exposure histories.
"""
from fractions import Fraction as F
ROWS = [
('Gravel-lane',87,95,7,10,8,11,0,0),
('Thurlow-street',9,14,2,0,2,2,0,0),
("Duke's-court",12,11,1,2,0,1,0,0),
('Ewer-street',63,40,12,5,5,7,0,0),
('Hunter-street',18,55,4,0,10,6,0,0),
('Mason-street',16,18,1,2,1,1,0,0),
('Townsend-street',18,16,1,1,3,1,1,0),
('Friar-street',45,41,5,2,9,4,2,3),
('Hill-street',27,31,0,4,1,2,0,0),
('Gun-street',26,27,3,1,5,6,0,0),
('Suffolk-street',46,100,0,0,10,20,0,2),
('Wellington-street',33,25,6,2,2,2,2,1),
('Brunswick-street',15,16,3,0,1,2,0,6),
("St. Andrew's-road and place",30,59,5,1,4,9,0,0),
('William-street',17,30,0,0,0,0,7,10),
('Trafalgar-street',203,69,14,4,2,4,0,0),
('Lion-street',29,31,10,3,0,0,3,0),
('Manor-place',25,54,2,0,0,4,0,0),
('Staverton-row',8,7,5,1,0,0,0,0),
('Weymouth-street',59,26,9,2,0,0,0,0),
('Brad-street',23,18,5,0,1,4,0,0),
('Webber-street',32,57,1,0,0,3,0,0),
('Gibson-street',25,26,3,0,2,7,0,0),
('Griffen-street',6,14,0,1,3,4,0,0),
('Isabella-street',33,30,0,2,4,5,0,0),
('James-street',67,67,12,1,4,6,1,1),
('Oakley-street',45,31,4,1,4,5,0,0),
('Thomas-street',25,56,7,0,0,4,0,0),
('Canterbury-place',36,29,3,1,0,0,0,0),
('East-street',90,57,15,1,2,8,4,1),
('Jonathan-street',5,7,2,0,0,1,0,0),
('King-street',50,43,6,1,0,0,0,0),
('Richmond-street',27,13,4,1,0,1,0,0),
('Saunders-street',18,17,2,2,0,2,2,0),
('Tyers-terrace',7,7,1,1,1,1,0,0),
('Vauxhall-street',48,24,1,0,1,2,3,0),
('Lower Kennington-green',26,35,0,0,1,3,0,0),
('Mansion House-street',19,28,4,2,0,3,0,0),
("Prince's-square",21,38,1,0,1,4,0,1),
('Regency-place',14,45,0,2,2,3,0,0),
('White Hart-street',77,37,3,0,1,5,1,0),
('Cranmer-road',10,35,0,0,2,4,0,0),
('Pleasant-row',10,22,0,0,2,0,0,0),
('Westmoreland-place',12,8,0,0,1,2,0,0),
('Cumberland-place',5,8,0,1,0,5,0,2),
]

def totals():
    return tuple(sum(r[i] for r in ROWS) for i in range(1,9))

def bounds(t, standardize=True, omit=None):
    # Common weights: total 1854 houses per street, applied to both suppliers.
    # Deaths per reference house, not individual risk.
    lo_l=lo_s=add_l=add_s=F(0)
    for name,hl,hs,l0,l1,s0,s1,u0,u1 in ROWS:
        if name==omit: continue
        l,s,u=(l0,s0,u0) if t==0 else (l1,s1,u1)
        wl,ws=(F(hl+hs,hl),F(hl+hs,hs)) if standardize else (F(1),F(1))
        lo_l+=wl*l; lo_s+=ws*s; add_l+=wl*u; add_s+=ws*u
    return lo_s/(lo_l+add_l),lo_s/lo_l,(lo_s+add_s)/lo_l

def main():
    print('totals',totals())
    assert len(ROWS)==45
    # The late unknown-source column sums to 27, not printed total 21.
    assert totals()==(1517,1517,164,57,95,164,26,27)
    for std in (False,True):
        early,late=[bounds(t,std) for t in (0,1)]
        print('standardized' if std else 'crude',*[tuple(round(float(x),6) for x in b) for b in (early,late)])
        print('late/early',float(late[0]/early[2]),float(late[2]/early[0]))
        assert early[2]<1<late[0]
    for t in (0,1):
        bs=[bounds(t,True,r[0]) for r in ROWS]
        print('leave-one-out extreme bounds',t,float(min(b[0] for b in bs)),float(max(b[2] for b in bs)))
        assert all(b[2]<1 for b in bs) if t==0 else all(b[0]>1 for b in bs)
    for t in (0,1):
        counts=[0,0,0,0] # definite S higher, definite L higher, always tied, ambiguous
        for _,hl,hs,l0,l1,s0,s1,u0,u1 in ROWS:
            l,s,u=(l0,s0,u0) if t==0 else (l1,s1,u1)
            a=hl*s-hs*(l+u); b=hl*(s+u)-hs*l
            k=0 if a>0 else 1 if b<0 else 2 if a==b==0 else 3
            counts[k]+=1
        print('street signs',t,counts)
    # Hypothetical correction, NOT a claim of original intent.
    i=next(i for i,r in enumerate(ROWS) if r[0]=='Brunswick-street')
    old=ROWS[i]
    try:
        ROWS[i]=old[:-1]+(0,)
        assert totals()[-1]==21
        print('hypothetical Brunswick zero',tuple(float(x) for x in bounds(1)))
        assert bounds(1)[0]>1
    finally:
        ROWS[i]=old
if __name__=='__main__': main()
