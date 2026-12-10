"""REC-061: exact mean-closure and conservative sign bounds (stdlib only)."""
from fractions import Fraction as F

# Table V, p. 654. Integers are printed tenths of seconds per 50 responses.
ROWS = [
    ('RCNb initial',198,183,191), ('RCNd initial',196,191,194),
    ('NC initial',306,265,287), ('NCWd 1',512,478,496),
    ('NCWd 2',416,391,405), ('NCWd 3',382,358,371),
    ('NCWd 4',373,337,357), ('NCWd 5',363,328,349),
    ('NCWd 6',339,323,332), ('NCWd 7',335,316,326),
    ('NCWd 8',334,315,328), ('NC final',259,236,247),
    ('RCNd final',373,320,348), ('RCNd repeat',222,218,220),
]

def residual(row, m=17):
    _, a,b,c = row
    return F(m*a+(32-m)*b,320)-F(c,10)

# Closed rounding intervals (conservative at endpoints): each mean +/- .05.
def compatible(row,m=17):
    return abs(residual(row,m)) <= F(1,10)

def lower_positive(n,mu,s):
    # For k nonpositive changes, population variance >= mu^2*k/(n-k).
    # Sample SD convention only lowers population variance, so this is safe.
    bound = n*s*s/(s*s+mu*mu)
    return n-int(bound)

if __name__ == '__main__':
    failed=[]
    for row in ROWS:
        r=residual(row)
        weights=[m for m in range(33) if compatible(row,m)]
        print(row[0], 'residual',str(r), 'compatible male counts',weights)
        if not compatible(row):
            failed.append(row[0])
    assert failed==['NCWd 5','NCWd 8','NC final']
    assert [residual(ROWS[i]) for i in (7,10,11)]==[F(-77,320),F(-93,320),F(39,320)]
    assert not any(all(compatible(row,m) for row in ROWS) for m in range(33))
    # Published pooled means, conservative rounding, marginal SDs via triangle inequality.
    trained=lower_positive(32,F('16.7'),F('13.3'))
    slowed=lower_positive(32,F('15.3'),F('14.8'))
    assert (trained,slowed,max(0,trained+slowed-32))==(20,17,5)
    # Table VII first row: even favorable rounding cannot yield ratio 2.60.
    assert F('.055')/F('.0335') < F('2.595')
    # Both CV increase and SD decrease survive rounding of Table V means/SDs.
    assert F('6.15')<F('7.05')
    assert F('6.05')/F('32.85') > F('7.15')/F('49.55')
    print('Guaranteed positive counts conditional on pooled channel:',trained,slowed,trained+slowed-32)
    print('All assertions passed.')
