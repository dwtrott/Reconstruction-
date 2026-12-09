from fractions import Fraction as F
from math import comb

# Modern indices: historical B_(2n-1) = b_(2n).
def reference(N):
    b = [F(1)]
    for j in range(1, 2*N+1):
        b.append(-sum(comb(j+1,k)*b[k] for k in range(j))/(j+1))
    return b

def run(N, faults):
    out = [F(1)]
    for n in range(1,N+1):
        constant = F(2*n-1,2*(2*n+1))
        if n in faults:
            constant = F(2*n+1,2*(2*n-1))
        out.append(constant-sum(F(comb(2*n,2*k),2*n-2*k+1)*out[k] for k in range(1,n)))
    return out

def impulse(n,m,b):
    if n<m: return F(0)
    r=n-m
    return F(4*m,4*m*m-1)*comb(2*n,2*m)*(2-2**(2*r))*b[2*r]

if __name__ == '__main__':
    N=20
    b=reference(N)
    correct=run(N,set())
    assert correct == b[::2]
    for m in range(1,N+1):
        out=run(N,{m})
        assert all(out[n]-correct[n]==impulse(n,m,b) for n in range(1,N+1))
    persistent=run(N,set(range(4,N+1)))
    assert all(persistent[n]-correct[n]==sum(impulse(n,m,b) for m in range(4,n+1)) for n in range(1,N+1))
    once=run(N,{4})
    assert once[4]==F(139,630) and correct[4]==-F(1,30)
    print('n correct once persistent once_error')
    for n in range(4,9): print(n,correct[n],once[n],persistent[n],once[n]-correct[n])
    print('20 single-fault runs, 400 exact identities; 20 persistent-run identities passed')
