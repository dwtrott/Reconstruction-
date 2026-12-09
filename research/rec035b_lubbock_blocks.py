"""REC-035B: blockwise two-colour relaxation and two-journey enumeration.
Requires numpy, scipy. Run python research/rec035b_lubbock_blocks.py.
Data inherited from REC-035 (candidate OCR repair, not facsimile verified).
"""
import numpy as np
from itertools import permutations
from scipy.optimize import linprog, milp, Bounds, LinearConstraint
from scipy.sparse import csc_matrix, block_diag, hstack, vstack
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

P=np.array(list(permutations(range(1,8))))
pairs=np.array([(a,b) for a in range(1,8) for b in range(1,8) if a!=b])
H=np.array([(pairs[:,i]==k) for i in range(2) for k in range(1,8)],int)
T=np.vstack([np.ones(42,dtype=int),pairs.T])
c=np.tile((pairs[:,0]<pairs[:,1]).astype(int),8)
A=vstack([hstack([csc_matrix(H)]*8),block_diag([csc_matrix(T)]*8)],format='csc')
expected=[(56,89),(53,86),(65,95),(52,85),(37,78),(48,89)]
for j in range(1,7):
    v=np.r_[R[:,0],R[:,j],np.column_stack([n[1:],B[1:,0],B[1:,j]]).ravel()]
    w=int((D[:,0]<D[:,j]).sum())
    for k,sign in enumerate((1,-1)):
        lp=linprog(sign*c,A_eq=A,b_eq=v,bounds=(0,None),method='highs')
        assert lp.success
        z=milp(sign*c,integrality=np.ones(336),bounds=Bounds(0,np.inf),
               constraints=LinearConstraint(A,v,v),options={'time_limit':30})
        assert z.x is not None
        x=np.rint(z.x).astype(int)
        assert np.all(A@x==v) and min(x)>=0
        # Previously proved pooled transport endpoints are exact outer bounds.
        # Attainment by an integer blockwise witness certifies sharpness here,
        # independent of floating-point solver optimality claims.
        assert int(c@x)+w==expected[j-1][k]
        print(names[j],sign,lp.fun*sign+w,int(c@x)+w,z.status)
        print('integer witness',[(i//42+2,*map(int,pairs[i%42]),int(x[i])) for i in np.flatnonzero(x)])
options=[]
unrestricted=0
for p in P:
    q=B[5]-p
    if np.array_equal(np.sort(q),np.arange(1,8)) and tuple(p)<=tuple(q):
        unrestricted+=1
        counts=np.array([(p==r).astype(int)+(q==r).astype(int) for r in range(1,8)])
        if np.all(counts<=R):options.append((p,q))
assert unrestricted==len(options)==3
for p,q in options:
    print('series six',p.tolist(),q.tolist())
