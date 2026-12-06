"""REC-003: Newcomb (1881), p. 40; standard library only."""
import math

FIRST = [3010, 1761, 1249, 969, 792, 669, 580, 512, 458]
SECOND = [1197, 1139, 1088, 1043, 1003, 967, 934, 904, 876, 850]

def digit_prob(k, d):
    if k == 1:
        return math.log10(1 + 1/d)
    return math.fsum(math.log10(1 + 1/(10*j+d))
                     for j in range(10**(k-2), 10**(k-1)))

def mix(n, eps):
    # Base log-mantissa is uniform on {0, 1/2} with weight 1-eps,
    # and Haar uniform otherwise. n >= 1: 2**n independent inputs.
    w = (1-eps)**(2**n)
    return w, w/2 + (1-w)*math.log10(2)

if __name__ == '__main__':
    for k, printed in [(1, FIRST), (2, SECOND)]:
        p = [digit_prob(k, d) for d in range(1 if k == 1 else 0, 10)]
        assert abs(sum(p)-1) < 1e-12
        assert [round(x*10000) for x in p] == printed
        print(k, 'all printed entries agree; printed sum', sum(printed)/10000)
    for k in (3, 4, 5):
        p = [digit_prob(k,d) for d in range(10)]
        assert abs(sum(p)-1) < 1e-12
        print(k, 'digit 0, digit 9, TV from uniform', p[0], p[9], sum(abs(x-.1) for x in p)/2)
    for n in (1,2,4,6,8,10):
        w, p1 = mix(n,.01)
        assert 0 <= w <= 1 and math.log10(2) <= p1 <= .5
        print(n, 2**n, w, p1)
    assert mix(10,0) == (1,.5)
    assert mix(1,1) == (0,math.log10(2))
