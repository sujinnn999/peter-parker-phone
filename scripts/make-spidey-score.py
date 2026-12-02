#!/usr/bin/env python3
"""Synthesise a short, light mystery/adventure synth cue for the y0 sighting clip."""
import numpy as np
import wave

SR = 44100
DUR = 4.6
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(7)


def note_hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12.0)


def adsr(n, a, d, s, r):
    a_n, d_n, r_n = max(1, int(a * SR)), max(1, int(d * SR)), max(1, int(r * SR))
    s_n = max(1, n - a_n - d_n - r_n)
    return np.concatenate([
        np.linspace(0, 1, a_n),
        np.linspace(1, s, d_n),
        np.full(s_n, s),
        np.linspace(s, 0, r_n),
    ])[:n]


def pad(midi, start, length, gain=0.16):
    n = int(length * SR)
    i0 = int(start * SR)
    if i0 >= N:
        return np.zeros(N)
    n = min(n, N - i0)
    f = note_hz(midi)
    tt = np.arange(n) / SR
    vib = 1 + 0.0022 * np.sin(2 * np.pi * 4.7 * tt)
    w = (np.sin(2 * np.pi * f * tt * vib) * 0.6
         + np.sin(2 * np.pi * f * 1.004 * tt) * 0.28
         + np.sin(2 * np.pi * f * 0.996 * tt) * 0.28
         + np.sin(2 * np.pi * f * 2 * tt) * 0.10)
    env = adsr(n, 0.22, 0.35, 0.62, 0.55)
    out = np.zeros(N)
    out[i0:i0 + n] = w * env * gain
    return out


def pluck(midi, start, gain=0.13, pan=0.0):
    n = int(0.5 * SR)
    i0 = int(start * SR)
    if i0 >= N:
        return np.zeros((N, 2))
    n = min(n, N - i0)
    f = note_hz(midi)
    tt = np.arange(n) / SR
    w = np.zeros(n)
    for h, amp in ((1, 1.0), (2, 0.42), (3, 0.18), (4, 0.08)):
        w += amp * np.sin(2 * np.pi * f * h * tt + h)
    env = np.exp(-tt * 7.5) * np.minimum(1, tt / 0.004)
    sig = w * env * gain
    l = np.cos((pan + 1) * np.pi / 4)
    r = np.sin((pan + 1) * np.pi / 4)
    st = np.zeros((N, 2))
    st[i0:i0 + n, 0] = sig * l * np.sqrt(2)
    st[i0:i0 + n, 1] = sig * r * np.sqrt(2)
    return st


def kick(start, gain=0.30):
    n = int(0.32 * SR)
    i0 = int(start * SR)
    if i0 >= N:
        return np.zeros(N)
    n = min(n, N - i0)
    tt = np.arange(n) / SR
    f = 54 * np.exp(-tt * 16) + 38
    ph = 2 * np.pi * np.cumsum(f) / SR
    env = np.exp(-tt * 11)
    out = np.zeros(N)
    out[i0:i0 + n] = np.sin(ph) * env * gain
    return out


def hat(start, gain=0.05):
    n = int(0.06 * SR)
    i0 = int(start * SR)
    if i0 >= N:
        return np.zeros(N)
    n = min(n, N - i0)
    x = rng.normal(0, 1, n)
    x = np.diff(np.concatenate([[0], x]))  # crude high-pass
    env = np.exp(-np.arange(n) / SR * 90)
    out = np.zeros(N)
    out[i0:i0 + n] = x * env * gain
    return out


def shimmer():
    n = int(1.2 * SR)
    out = np.zeros(N)
    for start in (1.15, 2.30, 3.45):
        i0 = int(start * SR)
        if i0 >= N:
            continue
        m = min(n, N - i0)
        x = rng.normal(0, 1, m)
        # moving average low-pass
        k = 24
        x = np.convolve(x, np.ones(k) / k, mode='same')
        env = np.linspace(0, 1, m) ** 1.4 * np.exp(-np.arange(m) / SR * 2.2)
        out[i0:i0 + m] += x * env * 0.10
    return out


# ---------------------------------------------------------------- arrangement
L = np.zeros(N)
R = np.zeros(N)
sh = shimmer()

chords = [
    (0.00, 1.20, [57, 60, 64, 69], 45),   # Am
    (1.15, 1.20, [53, 57, 60, 65], 41),   # F
    (2.30, 1.20, [48, 55, 60, 64], 36),   # C
    (3.30, 1.30, [55, 59, 62, 67], 43),   # G
]
for start, length, notes, bass in chords:
    for m in notes:
        v = pad(m, start, length + 0.35, gain=0.10)
        L += v
        R += v
    b = pad(bass, start, length + 0.3, gain=0.14)
    L += b
    R += b

# arpeggio: eighth notes at 120 bpm
arp = [69, 72, 76, 72, 65, 69, 72, 69, 72, 76, 79, 76, 67, 71, 74, 79]
for i, m in enumerate(arp):
    st = i * 0.25 + 0.02
    if st >= DUR:
        break
    p = pluck(m, st, gain=0.085, pan=(-0.55 if i % 2 else 0.55))
    L += st[:, 0] if False else p[:, 0]
    R += p[:, 1]

for i in range(8):
    st = i * 0.5
    if st >= DUR:
        break
    if i % 2 == 0:
        k = kick(st, 0.26)
        L += k
        R += k
    h = hat(st + 0.25, 0.045)
    L += h
    R += h

L += sh * 0.9
R += sh * 1.1

# gentle stereo width + fade edges
mix = np.stack([L, R], axis=1)
fade_in = int(0.03 * SR)
fade_out = int(0.18 * SR)
mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
mix[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]

# soft limiter
peak = np.max(np.abs(mix))
mix = np.tanh(mix / max(peak, 1e-6) * 1.15) / np.tanh(1.15) * 0.86

pcm = (mix * 32767).astype(np.int16)
with wave.open('media-src/spidey-score.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print('wrote media-src/spidey-score.wav', pcm.shape, 'peak', float(np.max(np.abs(mix))))
