"""REC-041: Jevons 1871 response-channel audit. Python 3, standard library."""
from fractions import Fraction as F
# Rows estimated 3..15, columns actual 3..15.
# HistData online example, corroborated by Gross 2011 table 1.
M=[
[23,0,0,0,0,0,0,0,0,0,0,0,0],
[0,65,0,0,0,0,0,0,0,0,0,0,0],
[0,0,102,7,0,0,0,0,0,0,0,0,0],
[0,0,4,120,18,0,0,0,0,0,0,0,0],
[0,0,1,20,113,30,2,0,0,0,0,0,0],
[0,0,0,0,25,76,24,6,1,0,0,0,0],
[0,0,0,0,0,28,76,37,11,1,0,0,0],
[0,0,0,0,0,1,18,46,19,4,0,0,0],
[0,0,0,0,0,0,2,16,26,17,7,2,0],
[0,0,0,0,0,0,0,2,12,19,11,3,2],
[0,0,0,0,0,0,0,0,0,3,6,3,1],
[0,0,0,0,0,0,0,0,0,1,1,4,6],
[0,0,0,0,0,0,0,0,0,0,1,2,2]]
ns=[sum(c) for c in zip(*M)]
assert ns==[23,65,107,147,156,135,122,107,69,45,26,14,11]
assert sum(ns)==1027
assert sum(1 for row in M for v in row if v)==50
mae=[F(sum(abs(i-j)*M[i][j] for i in range(13)),ns[j]) for j in range(13)]
bias=[F(sum((i-j)*M[i][j] for i in range(13)),ns[j]) for j in range(13)]
acc=[F(M[j][j],ns[j]) for j in range(13)]
# Printed summaries provisionally transcribed from primary scan OCR, not facsimile.
printed_abs=[0,0,6,18,27,44,41,65,81,73,108,121,127]
printed_signed=[0,0,6,9,5,0,-5,-27,-46,-51,-85,-93,-127]
assert [j+3 for j in range(13) if abs(mae[j]*100-printed_abs[j])>F(1,2)]==[7,10]
assert [j+3 for j in range(13) if abs(bias[j]*100-printed_signed[j])>F(1,2)]==[7]
for j in range(13):
 print(j+3,ns[j],float(acc[j]),str(mae[j]),float(bias[j]))
weights=[[F(1)]*13,[F(1,n) for n in ns]]
def decode(w):
 # Prefer identity in ties, then smallest actual count.
 return [max(range(13),key=lambda j:(M[i][j]*w[j],j==i,-j)) for i in range(13)]
def evaluate(d,w):
 return sum(M[i][j]*w[j] for i,j in enumerate(d))/sum(n*v for n,v in zip(ns,w))
D=[list(range(13)),*map(decode,weights)]
assert evaluate(D[0],weights[0])==F(678,1027)
assert evaluate(D[1],weights[0])==F(680,1027)
assert evaluate(D[2],weights[1])==F(194330521507,321057516780)
for d in D:
 print('decode',[x+3 for x in d],[(str(evaluate(d,w)),float(evaluate(d,w))) for w in weights])
disjoint=[]
for i in range(13):
 sets=[{j for j in range(13) if M[i][j]*w[j]==max(M[i][k]*w[k] for k in range(13))} for w in weights]
 if not sets[0]&sets[1]:
  disjoint.append(i+3)
  print('disjoint',i+3,[[j+3 for j in s] for s in sets])
assert disjoint==[11,12]
