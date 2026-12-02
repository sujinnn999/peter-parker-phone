#!/usr/bin/env python3
"""Render the 2016 (iOS 6 style) blue 3D wave-grid wallpaper used by the lock
and home screens. Output: public/assets/wall2016.jpg (2x of the 336x504 panel).

The surface is an analytic height field seen in perspective: rows/columns of a
parametric grid are lit like a glossy sheet, so crests glow cyan and troughs
fall into deep blue, the way the classic iOS 6 "wave" wallpaper does.
"""
import numpy as np
from PIL import Image, ImageFilter

W, H = 680, 1020
SS = 2                      # supersample factor
W2, H2 = W * SS, H * SS

HORIZON = 0.285 * H2
P = 1.85                    # perspective falloff of the depth axis
NU, NV = 22, 30             # grid density (columns, rows)
AMP = 0.075                 # wave amplitude (fraction of panel height)


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0.0, 1.0)
    return t * t * (3 - 2 * t)


def render(seed=0):
    ys = np.arange(H2, dtype=np.float64)[:, None]
    xs = np.arange(W2, dtype=np.float64)[None, :]

    t = np.clip((ys - HORIZON) / (H2 - HORIZON), 0.0, 1.0)
    v = t ** P
    dv_dt = P * np.maximum(t, 1e-4) ** (P - 1.0)
    px_per_v = ((H2 - HORIZON) / np.maximum(dv_dt, 1e-6))
    s = 0.26 + 1.22 * v ** 1.25
    u = (xs / W2 - 0.5) / s + 0.5
    px_per_u = W2 * s

    # ---- height field (in units of panel height) -------------------------
    def height(u, v):
        a = np.sin(2 * np.pi * (1.55 * u + 0.16) + 1.9 * v)
        b = np.sin(2 * np.pi * (0.95 * v - 0.22) + 2.4 * u)
        c = np.sin(2 * np.pi * (3.4 * u - 0.6 * v) + 0.7)
        d = np.cos(2 * np.pi * (2.2 * v + 1.5 * u) - 0.4)
        return 0.55 * a * (0.35 + 0.65 * np.exp(-1.4 * v)) + 0.32 * b + 0.10 * c + 0.12 * d

    # perspective-aware amplitude: nearer rows show bigger waves
    amp = AMP * (0.28 + 1.5 * v ** 0.85)

    h0 = height(u, v)
    disp = -amp * h0  # in panel-height fraction

    # refine parametric coords so grid lines sit on the displaced surface
    vv, uu = v, u
    for _ in range(2):
        y_eff = (ys - disp * H2)
        t1 = np.clip((y_eff - HORIZON) / (H2 - HORIZON), 0.0, 1.0)
        vv = t1 ** P
        s1 = 0.26 + 1.22 * vv ** 1.25
        uu = (xs / W2 - 0.5) / s1 + 0.5
        disp = -amp * height(uu, vv)

    # ---- grid lines ------------------------------------------------------
    fu = np.abs(((uu * NU) % 1.0) - 0.5) / NU * px_per_u
    fv = np.abs(((vv * NV) % 1.0) - 0.5) / NV * px_per_v
    dist = np.minimum(fu, fv)
    lw = 0.62
    line = np.exp(-((dist / lw) ** 2))

    # ---- shading ---------------------------------------------------------
    hu = (height(uu + 0.0025, vv) - height(uu - 0.0025, vv)) / 0.005
    hv = (height(uu, vv + 0.004) - height(uu, vv - 0.004)) / 0.008
    nx = -hu * 0.55
    ny = -hv * 0.55
    nz = np.ones_like(hu)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz)
    nx, ny, nz = nx / norm, ny / norm, nz / norm

    L = np.array([-0.42, 0.62, -0.66])
    L = L / np.linalg.norm(L)
    diff = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)

    Hh = np.array([-0.20, 0.55, -0.81])
    Hh = Hh / np.linalg.norm(Hh)
    ndoth = np.clip(nx * Hh[0] + ny * Hh[1] + nz * Hh[2], 0, 1)
    spec = ndoth ** 26
    spec2 = ndoth ** 7

    # ---- colours ---------------------------------------------------------
    # deep base with a lighter cyan-tinted band right under the horizon
    base = np.zeros((H2, W2, 3))
    g = np.clip(v, 0, 1)
    deep = np.array([0.010, 0.075, 0.42])
    mid = np.array([0.030, 0.235, 0.80])
    lit = np.array([0.090, 0.430, 0.95])
    for i in range(3):
        base[..., i] = (
            deep[i] * (1 - g) ** 1.2
            + mid[i] * (np.exp(-((g - 0.30) ** 2) / 0.055))
            + lit[i] * (np.exp(-((g - 0.62) ** 2) / 0.09)) * 0.55
            + deep[i] * 0.35 * g
        )
    base += np.array([0.02, 0.10, 0.22]) * np.exp(-(((g - 0.02) ** 2) / 0.004))[..., None]

    shade = 0.45 + 0.95 * diff + 0.35 * spec2
    img = base * shade[..., None]
    # cyan specular sheen on the lit faces
    sheen = (spec * 1.55 + spec2 * 0.25)[..., None] * np.array([0.62, 0.95, 1.0])
    img += sheen
    # crest glow: where the surface is high, bleed cyan
    crest = np.clip(h0, 0, None) ** 1.4
    img += (crest * 0.55)[..., None] * np.array([0.10, 0.55, 0.80])

    # ---- mesh lines ------------------------------------------------------
    lit_line = 0.30 + 1.05 * spec2 + 0.55 * diff
    line_col = np.array([0.66, 0.90, 1.0])
    lm = (line * np.clip(lit_line, 0, 1.8))[..., None]
    img = img * (1 - 0.45 * lm) + line_col * 1.05 * lm

    # subtle vertical sheen from the top-left, like a lit sheet
    sheen_band = np.exp(-((xs / W2 - 0.32) ** 2) / 0.10) * np.exp(-((ys / H2 - 0.42) ** 2) / 0.05)
    img += (sheen_band * 0.16)[..., None] * np.array([0.3, 0.7, 1.0])

    # ---- above the horizon: night-blue sky ------------------------------
    sky = np.zeros((H2, W2, 3))
    sy = np.clip(ys / HORIZON, 0, 1)
    for i in range(3):
        sky[..., i] = (
            np.array([0.008, 0.030, 0.085])[i] * (1 - sy) ** 1.5
            + np.array([0.020, 0.090, 0.230])[i] * sy ** 2.2
        )
    above = (ys < HORIZON)
    img = np.where(above[..., None], sky, img)
    # soft bright rim where the sheet meets the sky
    rim = np.exp(-((ys - HORIZON) ** 2) / 26.0)
    img += (rim * 0.22)[..., None] * np.array([0.25, 0.65, 1.0])

    img = np.clip(img, 0, 1)

    # ---- vignette + slight bloom ----------------------------------------
    xg = (xs / W2 - 0.5) * 2
    yg = (ys / H2 - 0.5) * 2
    vig = np.clip(1.06 - 0.34 * (xg ** 2 * 0.8 + yg ** 2 * 0.55), 0, 1.2)
    img *= vig[..., None]

    out = np.clip((img ** 0.94) * 255, 0, 255)
    im = Image.fromarray(np.ascontiguousarray(out.astype(np.uint8)), 'RGB')
    im = im.resize((W, H), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=55, threshold=2))
    return im


if __name__ == '__main__':
    im = render()
    im.save('public/assets/wall2016.jpg', quality=92, optimize=True, progressive=True)
    print('wrote public/assets/wall2016.jpg', im.size)
