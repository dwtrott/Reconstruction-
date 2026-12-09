"""REC-035: Lubbock 1882 ranks. Requires numpy, scipy; python research/rec035_lubbock.py."""
import numpy as np
from scipy.optimize import linprog, milp, LinearConstraint, Bounds
from itertools import product, permutations
names=['Blue','Green','Orange','Plain','Red','White','Yellow']
# First-day table reordered to match series and histogram columns.
D=np.array([[1,3,4,6,7,2,5],[5,4,6,7,1,2,3],[1,4,6,7,5,3,2],[2,4,7,6,5,1,3],[1,4,2,7,6,5,3],[1,2,6,3,5,4,7],[2,1,7,4,3,5,6],[3,4,2,6,7,5,1],[5,1,4,7,6,3,2],[1,6,5,7,3,2,4],[4,6,2,5,7,3,1]])
B=np.array([[26,39,51,65,55,35,37],[38,57,59,72,66,58,70],[44,76,82,73,53,53,67],[43,61,64,80,66,50,56],[36,47,39,40,40,36,42],[2,8,9,10,14,6,7],[33,39,50,47,49,41,49],[31,46,48,52,37,35,31],[22,54,38,52,33,35,46]])
n=np.array([11,15,16,15,10,2,11,10,10])
# Raw OCR, journal p113 (not verified against facsimile).
M=np.array([[31,10,11,5,14,19,9],[18,11,13,7,10,21,20],[25,12,8,13,16,13,13],[8,23,15,11,11,12,20],[11,13,15,19,17,16,10],[3,15,22,21,18,12,9],[4,16,16,24,14,7,19]])
assert np.all(np.sort(D,axis=1)==np.arange(1,8))
assert np.all(D.sum(0)==B[0])
assert np.all(B.sum(1)==28*n) and n.sum()==100
assert np.all(M.sum(0)==100)
assert list(M.sum(1))==[99,100,100,100,101,100,100]
assert list(np.arange(1,8)@M-B.sum(0))==[0,0,0,0,4,0,0]
# Unique unit-transfer repair within one column, conditional on all checks.
M[0,4]+=1; M[4,4]-=1
assert np.all(M.sum(0)==100) and np.all(M.sum(1)==100)
assert np.all(np.arange(1,8)@M==B.sum(0))
assert sum(np.all(B[:,0,None]<B[:,1:],axis=1))==7
assert all(np.argmin(B.sum(0)-row)==0 for row in B)
F=np.array([(D==k).sum(0) for k in range(1,8)]); R=M-F
assert np.all(R>=0) and np.all(R.sum(0)==89) and np.all(R.sum(1)==89)
pairs=[(a,b) for a,b in product(range(7),repeat=2) if a!=b]
A=np.array([[int(a==k) for a,b in pairs] for k in range(7)]+[[int(b==k) for a,b in pairs] for k in range(7)])
c=np.array([int(a<b) for a,b in pairs])
expected=[(56,89),(53,86),(65,95),(52,85),(37,78),(48,89)]
for j in range(1,7):
    v=np.r_[R[:,0],R[:,j]]; w=int((D[:,0]<D[:,j]).sum())
    bounds=[]
    for sign in (1,-1):
        res=linprog(sign*c,A_eq=A,b_eq=v,bounds=(0,None),method='highs')
        assert res.success
        x=np.rint(res.x).astype(int)
        assert np.all(A@x==v) and np.all(x>=0)
        bounds.append(int(c@x)+w)
    assert tuple(bounds)==expected[j-1]
    print(names[j], bounds)
# Full seven-colour aggregate histogram witnesses, excluding block sums.
P=np.array(list(permutations(range(1,8))))
Afull=np.array([(P[:,j]==k).astype(float) for k in range(1,8) for j in range(7)])
for j in (5,6):
    cfull=(P[:,0]<P[:,j]).astype(float)
    for sign in (1,-1):
        res=milp(sign*cfull,integrality=np.ones(len(P)),bounds=Bounds(0,np.inf),constraints=LinearConstraint(Afull,R.ravel(),R.ravel()),options={'time_limit':60})
        assert res.x is not None
        x=np.rint(res.x).astype(int)
        assert np.all(x>=0) and np.all(Afull@x==R.ravel())
        total=int(cfull@x)+(D[:,0]<D[:,j]).sum()
        assert total==expected[j-1][0 if sign==1 else 1]
        print('full witness',names[j],total,[(tuple(map(int,P[i])),int(x[i])) for i in np.flatnonzero(x)])
