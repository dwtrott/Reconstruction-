from fractions import Fraction as F
from itertools import product
# 1900 plate 4 (visual reading), 1901 p.650, 2002 table 25
rows = [(1790,29662,29662,29662),(1800,60423,60425,60425),(1810,107019,107019,106957),(1820,151417,151419,151419),(1830,220017,220017,220017),(1840,283697,283697,283697),(1850,384618,384613,384613),(1860,465698,465698,465698),(1870,545142,545142,545142),(1880,725133,725133,725133),(1890,858815,858815,858815)]
assert [(y,a-b) for y,a,b,c in rows if a!=b]==[(1800,-2),(1820,-2),(1850,5)]
assert [(y,b-c) for y,a,b,c in rows if b!=c]==[(1810,62)]
# A-24: total, white, Black, free Black, enslaved Black
old_ga=(252433,145414,107019,1801,105218)
new_ga=(251407,144450,106957,1799,105158)
old_nc=(555500,376410,179090,10266,168824)
new_nc=(556526,377374,179152,10268,168884)
d=tuple(a-b for a,b in zip(old_ga,new_ga))
assert d==tuple(b-a for a,b in zip(old_nc,new_nc))==(1026,964,62,2,60)
for t,w,b,f,s in (old_ga,new_ga,old_nc,new_nc,d):
    assert t==w+b and b==f+s
# Report decadal growth sensitivity over all independent source choices (not historical series).
choices=[sorted(set(r[1:])) for r in rows]
growth=lambda a,b: 100*F(b-a,a)
series=list(product(*choices))
assert len(series)==16
assert all(all(a<b for a,b in zip(s,s[1:])) for s in series)
assert all(max(range(10),key=lambda i:growth(s[i],s[i+1]))==0 for s in series)
assert all(min(range(10),key=lambda i:growth(s[i],s[i+1]))==7 for s in series)
for i in range(10):
    g=[growth(s[i],s[i+1]) for s in series]
    print(rows[i+1][0],f'{float(min(g)):.6f}',f'{float(max(g)):.6f}')
print('Walton vector:',d,'scenarios:',len(series))
print('1810 change effect (percentage points):',float(growth(60425,107019)-growth(60425,106957)))
print('1820 change effect (percentage points):',float(growth(106957,151419)-growth(107019,151419)))
printed=[10371,7711,4149,4530,2894,3557,2108,1706,3302,1844] # hundredths of percentage points
rounded=lambda x: (2*x.numerator+x.denominator)//(2*x.denominator)
computed=[rounded(100*growth(a[2],b[2])) for a,b in zip(rows,rows[1:])]
print('1901 growth entries:',computed)
assert computed==printed
