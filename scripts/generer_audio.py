#!/usr/bin/env python3
"""Génère une musique originale et des bruitages pour les vidéos SOLID (aucun droit d'auteur tiers).

Usage : python3 scripts/generer_audio.py [durée_s] [bpm]
Sorties : assets/musiques/solid-pop.wav, assets/sons/*.wav
"""
import sys, wave
import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def ecrire(chemin, sig):
    sig = np.asarray(sig, dtype=np.float64)
    if sig.ndim == 1:
        sig = np.stack([sig, sig], axis=1)
    pk = np.max(np.abs(sig)) or 1
    sig = sig / pk * 0.89  # crête -1 dBFS
    data = (sig * 32767).astype(np.int16)
    with wave.open(chemin, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())


def passe_bas(x, fc):
    a = np.exp(-2 * np.pi * np.asarray(fc) / SR)
    y = np.zeros_like(x); acc = 0.0
    if np.ndim(a) == 0:
        for i in range(len(x)):
            acc = (1 - a) * x[i] + a * acc; y[i] = acc
    else:
        for i in range(len(x)):
            acc = (1 - a[i]) * x[i] + a[i] * acc; y[i] = acc
    return y


def note(m):  # numéro MIDI -> Hz
    return 440 * 2 ** ((m - 69) / 12)


def corde(freq, dur, eclat=0.5):
    """Karplus-Strong : son de corde pincée (guitare / marimba doux)."""
    n = int(dur * SR); p = max(2, int(SR / freq))
    buf = np.convolve(rng.uniform(-1, 1, p + 6), np.ones(7) / 7, mode='valid')[:p] * eclat * 2
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return out


def musique(duree=32.0, bpm=112):
    n = int(duree * SR)
    beat = 60 / bpm
    L = np.zeros(n); R = np.zeros(n); kick_env = np.zeros(n)
    # Do - Sol - La m - Fa
    accords = [[60, 64, 67], [55, 59, 62, 67], [57, 60, 64], [53, 57, 60, 65]]
    basses = [36, 43, 45, 41]
    mesure = 4 * beat
    nb_mesures = int(np.ceil(duree / mesure))

    def ajoute(sig, t, gain=1.0, pan=0.0):
        i = int(t * SR)
        if i >= n: return
        s = sig[: n - i] * gain
        L[i:i + len(s)] += s * (1 - max(0, pan)); R[i:i + len(s)] += s * (1 + min(0, pan))

    for m in range(nb_mesures):
        t0 = m * mesure
        ac = accords[m % 4]
        # nappe douce
        d = mesure
        tt = np.arange(int(d * SR)) / SR
        pad = np.zeros_like(tt)
        for k in ac:
            f = note(k)
            for h in range(1, 6):
                pad += np.sin(2 * np.pi * f * h * tt + h) / h ** 1.6
        env = np.minimum(1, tt / 0.4) * np.minimum(1, (d - tt) / 0.3)
        ajoute(pad * env, t0, 0.09)
        # arpège pincé (croches)
        motif = [0, 1, 2, 1, 2, 0, 1, 2] if m % 2 == 0 else [0, 2, 1, 2, 0, 2, 1, 0]
        for c in range(8):
            k = ac[motif[c] % len(ac)] + 12
            ajoute(corde(note(k), 0.5), t0 + c * beat / 2, 0.22, pan=0.3 if c % 2 else -0.3)
        if m >= 1 and t0 < duree - mesure:
            # basse
            for b, dt in [(0, 0), (0, 1.5), (0, 2), (0, 3.5)]:
                tb = np.arange(int(beat * 0.9 * SR)) / SR
                f = note(basses[m % 4])
                s = np.tanh(2 * np.sin(2 * np.pi * f * tb)) * np.exp(-tb * 3)
                ajoute(s, t0 + dt * beat, 0.32)
            for b in range(4):
                tk = t0 + b * beat
                # grosse caisse
                tkk = np.arange(int(0.35 * SR)) / SR
                fk = 45 + 110 * np.exp(-tkk * 30)
                kick = np.sin(2 * np.pi * np.cumsum(fk) / SR) * np.exp(-tkk * 9)
                ajoute(kick, tk, 0.9)
                i = int(tk * SR); e = np.exp(-np.arange(int(0.3 * SR)) / SR * 10)
                kick_env[i:i + len(e)] = np.maximum(kick_env[i:i + len(e)], e[: max(0, n - i)])
                # charleston sur les contretemps
                th = np.arange(int(0.05 * SR)) / SR
                hat = rng.uniform(-1, 1, len(th)); hat = hat - passe_bas(hat, 6000)
                ajoute(passe_bas(hat, 9000) * np.exp(-th * 80), tk + beat / 2, 0.08, pan=0.4)
                # claquement sur 2 et 4
                if b in (1, 3):
                    tc = np.arange(int(0.2 * SR)) / SR
                    cl = rng.uniform(-1, 1, len(tc)); cl = passe_bas(cl, 3000) - passe_bas(cl, 900)
                    ajoute(cl * np.exp(-tc * 22), tk, 0.6, pan=-0.1)
    duck = 1 - 0.45 * kick_env
    L *= duck; R *= duck
    fade = np.minimum(1, (duree - np.arange(n) / SR) / 2.0).clip(0, 1)
    out = np.stack([L * fade, R * fade], axis=1)
    out = np.tanh(out * 1.2)
    return out


def whoosh(d=0.55):
    t = np.arange(int(d * SR)) / SR
    x = rng.uniform(-1, 1, len(t))
    fc = 300 + 5000 * np.sin(np.pi * t / d) ** 2
    return passe_bas(x, fc) * np.sin(np.pi * t / d) ** 1.5


def pop():
    t = np.arange(int(0.14 * SR)) / SR
    f = 280 + 600 * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30)


def ding():
    t = np.arange(int(0.9 * SR)) / SR
    s = np.zeros_like(t)
    for f0, t0 in [(note(88), 0), (note(93), 0.11)]:
        tt = np.clip(t - t0, 0, None); on = t >= t0
        for r, a in [(1, 1), (2.76, 0.4), (5.4, 0.2)]:
            s += on * a * np.sin(2 * np.pi * f0 * r * tt) * np.exp(-tt * (4 + r))
    return s


def griffonnage(d=0.9):
    t = np.arange(int(d * SR)) / SR
    x = rng.uniform(-1, 1, len(t))
    x = passe_bas(x, 5000) - passe_bas(x, 1500)
    am = (0.5 + 0.5 * np.sin(2 * np.pi * 11 * t + 3 * np.sin(2 * np.pi * 2.3 * t))) ** 2
    return x * am * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.1)


def sonnerie(d=1.6):
    """Sonnerie de téléphone : deux tons alternés, en salves."""
    t = np.arange(int(d * SR)) / SR
    ton = np.sin(2 * np.pi * 880 * t) + 0.6 * np.sin(2 * np.pi * 1320 * t)
    trem = (np.sin(2 * np.pi * 18 * t) > 0).astype(float)
    salves = ((t % 0.8) < 0.5).astype(float)
    env = passe_bas(trem * salves, 400)
    return ton * env * 0.6


def notif():
    t = np.arange(int(0.35 * SR)) / SR
    s = np.zeros_like(t)
    for f0, t0 in [(note(84), 0), (note(91), 0.08)]:
        tt = np.clip(t - t0, 0, None)
        s += (t >= t0) * np.sin(2 * np.pi * f0 * tt) * np.exp(-tt * 14)
    return s


def declic():
    """Déclencheur d'appareil photo."""
    t = np.arange(int(0.18 * SR)) / SR
    x = rng.uniform(-1, 1, len(t))
    a = x * np.exp(-t * 60)
    b = np.roll(x, 2000) * np.exp(-np.clip(t - 0.07, 0, None) * 70) * (t > 0.07)
    return passe_bas(a + b, 7000)


def clic():
    t = np.arange(int(0.05 * SR)) / SR
    return np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 120)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    duree = float(args[0]) if args else 32
    bpm = float(args[1]) if len(args) > 1 else 112
    if "--sons" not in sys.argv:
        ecrire("assets/musiques/solid-pop.wav", musique(duree, bpm))
    for nom, f in [("whoosh", whoosh), ("pop", pop), ("ding", ding), ("griffonnage", griffonnage), ("clic", clic), ("sonnerie", sonnerie), ("notif", notif), ("declic", declic)]:
        ecrire(f"assets/sons/{nom}.wav", f())
    print("ok")
