"""Ruhige Bastelmusik, vollständig selbst synthetisiert (keine Samples, keine Fremdquellen).
Karplus-Strong-Zupfklänge (Gitarre/Kalimba-artig) + weiche Flächen, 76 BPM, 44,5 s, Ein-/Ausblenden."""
import numpy as np, wave, sys
SR = 48000; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 44.5; BPM = 76; BEAT = 60 / BPM
rng = np.random.default_rng(7)
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def pluck(m, dur, amp, decay=0.996):
    f = hz(m); p = int(SR / f); n = int(SR * dur)
    buf = rng.uniform(-1, 1, p); buf = np.convolve(buf, np.ones(4) / 4, 'same')
    out = np.empty(n); idx = 0
    for i in range(n):
        out[i] = buf[idx]; nxt = (idx + 1) % p
        buf[idx] = decay * 0.5 * (buf[idx] + buf[nxt]); idx = nxt
    out *= np.exp(-np.arange(n) / (SR * dur * 0.5))
    return amp * out
def pad(ms, dur, amp):
    t = np.arange(int(SR * dur)) / SR; s = np.zeros_like(t)
    for m in ms:
        for det in (-0.06, 0.06):
            s += np.sin(2 * np.pi * hz(m + det) * t) * 0.5 + 0.12 * np.sin(4 * np.pi * hz(m + det) * t)
    env = np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 1.2)
    return amp * s * env / len(ms)
def add(sig, t0, pan=0.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if j <= i: return
    s = sig[:j - i]
    L[i:j] += s * (1 - pan) ; R[i:j] += s * (1 + pan)
# Akkorde (D-Dur, ruhig): D – Bm – G – A ; 2 Takte à 4 Schläge je Akkord
chords = [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]]
melody = [[74, 0, 76, 0, 78, 0, 76, 74], [74, 0, 73, 0, 71, 0, 0, 0], [71, 0, 74, 0, 79, 0, 78, 76], [76, 0, 74, 0, 73, 0, 0, 0]]
bar = 4 * BEAT; t = 0.0; k = 0
while t < DUR:
    ch = chords[k % 4]
    add(pad([c + 12 for c in ch[1:]], 2 * bar + 0.6, 0.05), t)
    add(np.convolve(pluck(ch[0] - 12, 3.0, 0.10, 0.997), np.ones(12) / 12, "same"), t)
    arp = [ch[0], ch[1], ch[2], ch[3], ch[2], ch[1], ch[2], ch[3]]
    for b in range(2):
        for e, m in enumerate(arp):
            tt = t + b * bar + e * BEAT / 2 + rng.normal(0, 0.006)
            add(pluck(m, 1.6, 0.11 * (1.0 if e % 2 == 0 else 0.8)), tt, pan=-0.25)
    if k >= 2:
        mel = melody[(k - 2) % 4]
        for e, m in enumerate(mel):
            if m: add(pluck(m, 2.0, 0.09, 0.998), t + e * BEAT + rng.normal(0, 0.008), pan=0.3)
    t += 2 * bar; k += 1
# einfacher Hall (Feedback-Delays)
for buf, d in ((L, 0.043), (R, 0.051)):
    out = buf.copy()
    for dd, g in ((d, 0.35), (d * 2.7, 0.22), (d * 5.3, 0.14)):
        s = int(dd * SR); out[s:] += g * buf[:-s]
    buf[:] = out
st = np.stack([L, R], 1); tt = np.arange(N) / SR
st *= (np.minimum(1, tt / 1.5) * np.minimum(1, (DUR - tt) / 2.5))[:, None]
st /= np.abs(st).max() * 1.12
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
