"""REC-020: exact partial identification, Snow (1856), Tables III and IV.
Run: python rec020_snow.py (standard library only).
Source: https://www.gutenberg.org/cache/epub/66507/pg66507-images.html
Transcription of original paper, not a facsimile. See companion note.
"""
from fractions import Fraction as F

# district, estimated population S,L; early S,L,unknown; late S,L,unknown
ROWS = [
    ('St Saviour',19617,14201,126,13,1,280,59,2),
    ('St George',25039,23712,134,20,3,254,79,53),
    ('Newington',31940,33531,155,11,2,303,47,174),
    ('Lambeth',54982,83786,176,43,9,349,95,231),
    ('Wandsworth',18390,3870,62,1,0,206,6,40),
    ('Camberwell',23472,10478,185,9,1,167,24,48),
]
TOTAL = ('All reported',267625,171528,1263,98,22,2443,313,601)
REGISTRAR = (266516,173748) # separate denominator in Table V

def bounds(a,b,u,p,q):
    # assign x unknown cases to S, u-x to L; known other sources unchanged
    f=lambda x:F((a+x)*q,(b+u-x)*p)
    lo,hi=f(0),f(u)
    assert all(lo <= f(x) <= hi for x in range(u+1))
    return lo,hi

def audit(row):
    name,p,q,a,b,u,c,d,v=row
    early=bounds(a,b,u,p,q); late=bounds(c,d,v,p,q)
    # Ratio of ratios: fixed denominators cancel. Endpoints attainable independently.
    change=(late[0]/early[1],late[1]/early[0])
    return early,late,change

if __name__=='__main__':
    print('District | early min,max | late min,max | late/early min,max')
    for row in ROWS+[TOTAL]:
        print(row[0], *[' / '.join(f'{float(x):.4f}' for x in z) for z in audit(row)],sep=' | ')
    assert all(audit(row)[0][0]>1 for row in ROWS)
    print('Late robust directions:',[row[0] for row in ROWS if audit(row)[1][0]>1])
    print('Robust decline:',[row[0] for row in ROWS+[TOTAL] if audit(row)[2][1]<1])
    assert audit(TOTAL)[2][1]<1
    # independent check: exact enumeration of all aggregate unknown allocations
    _,p,q,a,b,u,c,d,v=TOTAL
    ratios=[F((c+y)*(b+u-x),(d+v-y)*(a+x)) for x in range(u+1) for y in range(v+1)]
    assert (min(ratios),max(ratios))==audit(TOTAL)[2]
    print('Aggregate exact allocation pairs checked:',len(ratios))
    alt=(TOTAL[0],*REGISTRAR,*TOTAL[3:]); assert audit(alt)[2]==audit(TOTAL)[2]
    print('Registrar denominator:', [[float(x) for x in z] for z in audit(alt)])
    # Audit specific printed Table III rates (per 10000), no silent repairs.
    for label,a,p,printed in [('Lambeth S',176,54982,'32.8'),('Wandsworth L',1,3870,'3.3')]:
        val=F(10000*a,p)
        print(label,'recomputed',float(val),'printed',printed)
        assert abs(val-F(printed))>F(1,20)
