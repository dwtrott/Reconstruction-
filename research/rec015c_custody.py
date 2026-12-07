"""REC-015C: deterministic audit of manually coded historical checklist facts."""
from fractions import Fraction as F
from collections import Counter

cohort=set(range(1008,1019))
rows=[
    (1011,"IV.61","1939",True),
    (1012,"II.252","1939",True),
    (1014,"II.105","not_found_1999",True),
    (1017,"II.253","1939",True),
    (1017,"II.253","1939",False),
]
linked={n for n,k,s,c in rows if c}
checked={n for n,k,s,c in rows if c and s=="1939"}
missing={n for n,k,s,c in rows if c and s=="not_found_1999"}
unresolved=cohort-linked
standard={1008,1009,1010,1014,1015,1016,1017}
assert len(cohort)==11
assert linked=={1011,1012,1014,1017}
assert checked=={1011,1012,1017}
assert missing=={1014}
assert unresolved=={1008,1009,1010,1013,1015,1016,1018}
assert Counter(k for n,k,s,c in rows)["II.253"]==2
assert sum(not c for n,k,s,c in rows)==1
assert standard & linked=={1014,1017}
small=F(13,2)*12
large=11*12+5
gap=large-small
threshold=gap/2
assert gap==59 and threshold==F(59,2)
assert small+threshold==large-threshold
assert small+29 < large-29
assert small+30 > large-30
print(f"cohort={len(cohort)}, rows={len(rows)}, linked={len(linked)}, 1939={len(checked)}, not_found_1999={len(missing)}, unresolved={len(unresolved)}")
print(f"candidate colour IDs with historical links: {sorted(standard & linked)}")
print(f"size gap={gap} lines; disjoint for tolerance < {threshold} lines")
