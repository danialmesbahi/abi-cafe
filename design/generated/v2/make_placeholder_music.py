"""Synthesise three short, gentle placeholder loops for the gramophone (to be replaced
by Cafe Abi's own songs). Soft electric-piano-ish tones + a slow echo. Mono 22.05 kHz WAV."""
import math
import os
import struct
import wave

import numpy as np

SR = 22050
OUT = os.path.join(os.path.dirname(__file__), 'audio')
os.makedirs(OUT, exist_ok=True)

NOTE = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}


def freq(name: str) -> float:
    n, octv = name[:-1], int(name[-1])
    midi = 12 * (octv + 1) + NOTE[n]
    return 440.0 * 2 ** ((midi - 69) / 12)


def tone(f: float, dur: float, vel: float = 0.5) -> np.ndarray:
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 2.2) * (1 - np.exp(-t * 60))
    wave_ = np.sin(2 * math.pi * f * t) + 0.35 * np.sin(4 * math.pi * f * t) * np.exp(-t * 4) + 0.12 * np.sin(6 * math.pi * f * t) * np.exp(-t * 6)
    return (wave_ * env * vel).astype(np.float32)


def render(progression, melody, bpm, bars_repeat=2, seed=0):
    rng = np.random.default_rng(seed)
    beat = 60 / bpm
    total = len(progression) * 4 * beat * bars_repeat + 3
    buf = np.zeros(int(SR * total), dtype=np.float32)

    def add(sig, at):
        i = int(at * SR)
        buf[i : i + len(sig)] += sig[: max(0, len(buf) - i)]

    t = 0.0
    for _ in range(bars_repeat):
        for bar, chord in enumerate(progression):
            for k, n in enumerate(chord):
                add(tone(freq(n), 4 * beat + 1.5, 0.16), t + k * 0.03)
            for step in range(8):
                if rng.random() < 0.62:
                    n = melody[(bar * 3 + step + rng.integers(0, 3)) % len(melody)]
                    add(tone(freq(n), beat * 1.5, 0.22 + rng.random() * 0.08), t + step * beat / 2)
            t += 4 * beat
    # slow echo
    d = int(SR * beat * 0.75)
    out = buf.copy()
    out[d:] += buf[:-d] * 0.32
    out[2 * d :] += buf[: -2 * d] * 0.12
    # fade in/out
    fade = int(SR * 1.2)
    out[:fade] *= np.linspace(0, 1, fade)
    out[-fade * 2 :] *= np.linspace(1, 0, fade * 2)
    out /= max(1e-6, np.abs(out).max()) / 0.8
    return out


def save(name, data):
    path = os.path.join(OUT, name)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(b''.join(struct.pack('<h', int(s * 32767)) for s in data))
    print(path, round(len(data) / SR, 1), 's')


# 1: warm evening (D minor-ish, dastgah-flavoured melody without quarter tones)
save('sample-1.wav', render([['D3', 'A3', 'F4'], ['A#2', 'F3', 'D4'], ['C3', 'G3', 'E4'], ['A2', 'E3', 'C#4']], ['D5', 'E5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5'], 76, seed=1))
# 2: bright morning
save('sample-2.wav', render([['C3', 'G3', 'E4'], ['A2', 'E3', 'C4'], ['F2', 'C3', 'A3'], ['G2', 'D3', 'B3']], ['E5', 'G5', 'A5', 'C6', 'B5', 'G5', 'E5', 'D5'], 92, seed=2))
# 3: blue hour
save('sample-3.wav', render([['E3', 'B3', 'G4'], ['C3', 'G3', 'E4'], ['A2', 'E3', 'C4'], ['B2', 'F#3', 'D#4']], ['B4', 'E5', 'F#5', 'G5', 'B5', 'A5', 'G5', 'F#5'], 68, seed=3))
