"""REC-007D: small-town controls and conditional omission bounds.
Counts transcribed in printed row order; dots mapped to 0, stars never to 0.
Historical columns: white male 16+, white male under 16, white female,
other free, enslaved. Source locations are in accompanying report.
"""
from itertools import product

CONTROLS = {
    'Hancock': {
        'rows': [(4,2,4),(1,0,5),(2,1,3),(1,2,2),(3,1,5),(1,0,1),(1,1,2),(4,3,4),(1,1,1)],
        'summary': (9,18,11,27,0,0,56), 'earlier': (18,11,27,0,0)},
    'Glastonbury': {
        'rows': [(1,0,4),(1,3,4),(1,2,2),(1,1,1),(1,3,4),(1,2,2)],
        'summary': (6,6,11,17,0,0,34), 'earlier': (6,11,17,0,0)},
}
# Observed marks, provisional completeness: if all marked categories have
# been identified and later summaries omit them, how much of the edition
# difference must be attributed to something other than omitted marks?
CASES = {
    'Shoreham': ((213,167,336,5,0),(198,161,337,5,0),(10,3,0,0,0)),
    'New Haven': ((182,220,321,0,0),(180,218,319,0,0),(1,1,0,0,0)),
}

def omission_bound(earlier, later, marks):
    d = tuple(a-b for a,b in zip(earlier,later))
    omitted = tuple(max(0,x) if m else 0 for x,m in zip(d,marks))
    residual = tuple(x-o for x,o in zip(d,omitted))
    return d, omitted, residual, sum(map(abs,residual))

def main():
    for town, data in CONTROLS.items():
        rows=data['rows']; cols=tuple(map(sum,zip(*rows)))+(0,0)
        result=(len(rows),*cols,sum(cols))
        assert result==data['summary'] and cols==data['earlier'],(town,result)
        print(town, result)
    for town, (a,b,m) in CASES.items():
        result=omission_bound(a,b,m)
        print(town, 'difference, omission, residual, minimum L1:',result)
        assert result[-1] == {'Shoreham':1,'New Haven':2}[town]
        # Brute-force verification on bounded domain sufficient to contain
        # the explicit minimizing omission vector (not a household search).
        d,o,r,bound=result
        ranges=[range(max(0,x)+2) if k else [0] for x,k in zip(d,m)]
        assert min(sum(abs(x-y) for x,y in zip(d,v)) for v in product(*ranges))==bound
    assert sum(omission_bound(*v)[-1] for v in CASES.values()) == 3
    print('PASS: 15 household rows; two summaries; two conditional omission bounds.')

if __name__=='__main__': main()
