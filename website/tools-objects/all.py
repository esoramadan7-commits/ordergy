R = lambda a, b, s: ['%g' % (a + i * s) for i in range(int((b - a) / s) + 1)]
J = {'bike': R(-60, 60, 3), 'shop': R(-36, 36, 3), 'pin': R(-36, 36, 3), 'parcel': R(-36, 36, 3), 'money': R(-36, 36, 3), 'phone-ar': R(-32, 32, 4), 'phone-en': R(-32, 32, 4)}
for i in range(0, 41, 9):
    for n, f in J.items():
        if f[i:i + 9]: print(n, ','.join(f[i:i + 9]))
