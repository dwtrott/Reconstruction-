"""REC-034B: design-matched conditional pilot, not a historical tape reconstruction.
Run: python rec034b_overlap.py (numpy, scipy)."""
import numpy as np
from scipy.stats import poisson, chi2

SHORT=np.array([57,203,383,525,532,408,273,139,45,27,10,4,0,1,1])
LONG=np.array([0,9,37,78,174,263,306,401,373,330,257,156,93,63,29,24,5,5,2,1,2,1])
BLOCKS=(792,596,632,588)
# Fixed bins: short 0..9, >=10; long <=1, 2..14, >=15.
def bins(k, long):
    return np.clip(k-1,0,14) if long else np.minimum(k,10)

def group(h,long):
    return np.bincount(bins(np.arange(len(h)),long),weights=h,minlength=15 if long else 11)

def probs(mu,long):
    k=np.arange(15 if long else 10)
    p=poisson.pmf(k,mu)
    return np.concatenate(([p[0]+p[1]],p[2:], [poisson.sf(14,mu)])) if long else np.concatenate((p,[poisson.sf(9,mu)]))

def statistic(h,long):
    n=h.sum(); mu=h@np.arange(len(h))/n
    e=n*probs(mu,long)
    return ((group(h,long)-e)**2/e).sum()

def covariance(mu):
    # A single adjacent pair of 15s counts shares a Poi(mu/2) component.
    # Mixture over shared counts 0..14, then shared >=15 is exactly tail/tail.
    p=probs(mu,True); J=np.zeros((15,15)); lam=mu/2
    for z in range(15):
        v=group(np.r_[np.zeros(z),poisson.pmf(np.arange(15-z),lam),poisson.sf(14-z,lam)],True)
        J+=poisson.pmf(z,lam)*np.outer(v,v)
    J[-1,-1]+=poisson.sf(14,lam)
    assert np.allclose(J.sum(0),p,atol=1e-13)
    C=np.diag(p)-np.outer(p,p)+2*(J-np.outer(p,p))
    # Fit ungrouped mean: long-run Cov(indicators, Y)=2*mu*p'(mu), Var(Y)=2*mu.
    # p' calculated by Poisson shift identity.
    dp=group(np.r_[0,poisson.pmf(np.arange(14),mu),poisson.sf(13,mu)],True)-p
    R=C-2*mu*np.outer(dp,dp)
    ev=np.linalg.eigvalsh(R/np.sqrt(np.outer(p,p)))
    return ev

def simulate(reps=20000,seed=341910):
    rng=np.random.default_rng(seed); lam=10097/2608; n=sum(BLOCKS)
    # Four independent circular blocks, so both staggered arrangements have n/2 pairs.
    # Circular wrap is a modeling choice, not a historical boundary claim.
    obsS=statistic(SHORT,False)
    repairs=[]
    # Reuse REC-034's 98 minimal A/IV merges preserving printed particle total.
    h=np.array([0,1,7,11,14,30,40,47,48,36,27,18,8,4,1,0,1,1,0,0,1,0])
    for x in range(len(h)):
        for y in range(x,len(h)-x):
            if h[x] and h[y]>=(2 if x==y else 1):
                r=LONG.copy(); r[x]-=1; r[y]-=1; r[x+y]+=1
                assert r.sum()==2608 and r@np.arange(len(r))==20193
                repairs.append(statistic(r,True))
    assert len(repairs)==98
    thresholds=[obsS,statistic(LONG,True),min(repairs),max(repairs)]
    sims=np.empty((reps,3))
    for i in range(reps):
        b=[rng.poisson(lam,size=m) for m in BLOCKS]; x=np.concatenate(b)
        y=np.concatenate([v+np.roll(v,-1) for v in b]); z=rng.poisson(2*lam,size=n)
        sims[i]=[statistic(np.bincount(x),False),statistic(np.bincount(y),True),statistic(np.bincount(z),True)]
    print('thresholds short, raw long, min/max repair:',thresholds)
    print('empirical tail short:',np.mean(sims[:,0]>=thresholds[0]))
    for t in thresholds[1:]:
        print('long threshold, iid, circular:',t,np.mean(sims[:,2]>=t),np.mean(sims[:,1]>=t))
    print('null means:',sims.mean(0),'95% quantiles:',np.quantile(sims,.95,axis=0))
    print('nominal chi2(13) false rejection iid,circular:',np.mean(sims[:,2]>chi2.ppf(.95,13)),np.mean(sims[:,1]>chi2.ppf(.95,13)))
    ev=covariance(2*lam); print('fitted circular covariance eigenvalues:',ev,'trace',ev.sum())
    assert 13<ev.sum()<15 and np.min(ev)>-1e-10
    assert sims[:,1].mean()>sims[:,2].mean()

if __name__=='__main__':
    assert SHORT.sum()==2608 and SHORT@np.arange(len(SHORT))==10097
    assert LONG.sum()==2609 and LONG@np.arange(len(LONG))==20193
    simulate()
