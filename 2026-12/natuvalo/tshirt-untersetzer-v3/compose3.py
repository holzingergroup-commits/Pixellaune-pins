"""Natuvalo T-Shirt-Untersetzer v3 (aus v2: + Vorbereitung, + Anfang/Ende des Streifens) – zwei Ausspielungen aus demselben Material.
mode "pin": 1000x1500 (2:3), Pinterest-Abspann.
mode "yt":  1000x1770 (≈9:16, volle Quellhöhe), Abspann nur NATUVALO, Texte außerhalb der Shorts-Oberfläche.
Alle Erklärgrafiken werden in 2:3-Kernkoordinaten (1000x1500) gezeichnet und mit dem Kern-Versatz eingesetzt.
"""
import json, math, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

W, CORE_H, FPS = 1000, 1500, 30
ROOT = '/home/user/nat-shirt'
FONT_SERIF = f'{ROOT}/fonts/DMSerifDisplay-Regular.ttf'
FONT_BOLD = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
GREEN = (31, 58, 44)
RED = (163, 52, 44)
CREAM = (252, 248, 243)
ACCENT = (255, 236, 160)
MODE = {'name': 'pin', 'H': 1500}

def font(p, s):
    return ImageFont.truetype(p, s)

def ease(t, t0, t1):
    a = min(max((t - t0) / (t1 - t0), 0), 1)
    return a * a * (3 - 2 * a)

# ---------- Quellen: liefern (Bild W x H, Kern-Versatz y) ----------
class VideoSrc:
    def __init__(self, path, core_y):
        self.core_y = core_y
        self.H = MODE['H']
        self.proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                                     stdout=subprocess.PIPE)
        self.last = None
    def frame(self, t):
        buf = self.proc.stdout.read(W * self.H * 3)
        if len(buf) == W * self.H * 3:
            self.last = Image.frombuffer('RGB', (W, self.H), buf)
        return self.last.copy(), self.core_y

class StillSrc:
    """box = (cx, cy, w) beschreibt den 2:3-Kern im Quellbild; die Leinwand wird um den Kern zentriert und ins Bild geklemmt."""
    def __init__(self, path, box0, box1, dur):
        self.im = Image.open(path).convert('RGB')
        self.b0, self.b1, self.dur = box0, box1, dur
    def frame(self, t):
        H = MODE['H']
        a = ease(t, 0, self.dur)
        cx, cy, w = [p + (q - p) * a for p, q in zip(self.b0, self.b1)]
        IW, IH = self.im.size
        hc = w * H / W
        if hc > IH:
            hc = IH; w = hc * W / H
        w = min(w, IW); hc = w * H / W
        core_top = cy - w * 1.5 / 2
        cx = min(max(cx, w / 2), IW - w / 2)
        top = min(max(cy - hc / 2, 0), IH - hc)
        img = self.im.resize((W, H), Image.LANCZOS, box=(cx - w / 2, top, cx + w / 2, top + hc))
        return img, (core_top - top) * W / w

# ---------- Grafik ----------
def label(d, xy, txt, size=30):
    f = font(FONT_BOLD, size)
    w = d.textlength(txt, font=f)
    x, y = xy
    d.rounded_rectangle((x - 14, y - 8, x + w + 14, y + size + 12), 14, fill=CREAM + (235,))
    d.text((x, y), txt, font=f, fill=GREEN + (255,))

def text_card(img, lines, step=None, alpha=1.0, big=False, y0=130):
    if alpha <= 0:
        return img
    ov = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    f_main = font(FONT_SERIF, 74 if big else 52)
    f_step = font(FONT_BOLD, 30)
    pad = 38
    widths = [d.textlength(l, font=f_main) for l in lines]
    lh = f_main.size * 1.12
    head = 48 if step else 0
    cw = max(widths + ([d.textlength(step, font=f_step)] if step else [])) + 2 * pad
    ch = head + lh * len(lines) + 2 * pad - 6
    x0 = (W - cw) / 2
    d.rounded_rectangle((x0, y0, x0 + cw, y0 + ch), 28, fill=CREAM + (int(236 * alpha),))
    y = y0 + pad - 4
    if step:
        d.text((W / 2, y), step, font=f_step, fill=RED + (int(255 * alpha),), anchor='ma')
        y += head
    for l in lines:
        d.text((W / 2, y), l, font=f_main, fill=GREEN + (int(255 * alpha),), anchor='ma')
        y += lh
    img = img.convert('RGBA'); img.alpha_composite(ov); return img.convert('RGB')

def ki_tag(img):
    d = ImageDraw.Draw(img)
    f = font(FONT_BOLD, 27)
    txt = 'KI-Visualisierung'
    w = d.textlength(txt, font=f)
    if MODE['name'] == 'yt':
        x, y = (W - w) / 2, 196          # mittig über der Textkarte, unter den Shorts-Symbolen oben
    else:
        x, y = W - w - 40, 48
    d.rounded_rectangle((x - 16, y - 10, x + w + 16, y + 40), 18, fill=GREEN)
    d.text((x, y - 1), txt, font=f, fill=CREAM)
    return img

def footer(img, alpha=1.0):
    ov = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    if MODE['name'] == 'yt':
        f = font(FONT_SERIF, 64)
        d.text((W / 2, 560), 'NATUVALO', font=f, fill=CREAM + (int(255 * alpha),), anchor='ma',
               stroke_width=4, stroke_fill=GREEN + (int(220 * alpha),))
    else:
        f = font(FONT_BOLD, 30)
        d.text((W / 2, MODE['H'] - 150), 'NATUVALO · pinterest.de/natuvalo', font=f, fill=CREAM + (int(255 * alpha),),
               anchor='ma', stroke_width=3, stroke_fill=GREEN + (int(200 * alpha),))
    img = img.convert('RGBA'); img.alpha_composite(ov); return img.convert('RGB')

def dashed_path(d, pts, progress, width=7, dash=22, gap=14, color=ACCENT):
    segs = list(zip(pts[:-1], pts[1:]))
    lens = [math.dist(a, b) for a, b in segs]
    total = sum(lens) * progress
    pos = 0.0
    for (a, b), L in zip(segs, lens):
        s = 0.0
        while s < L and pos + s < total:
            e = min(s + dash, L, total - pos)
            p = (a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L)
            q = (a[0] + (b[0] - a[0]) * e / L, a[1] + (b[1] - a[1]) * e / L)
            d.line([p, q], fill=(40, 40, 40, 140), width=width + 5)
            d.line([p, q], fill=color + (255,), width=width)
            s += dash + gap
        pos += L

def arrow(d, a, b, color=ACCENT, width=8, head=26):
    d.line([a, b], fill=(40, 40, 40, 140), width=width + 5)
    d.line([a, b], fill=color + (255,), width=width)
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    p1 = (b[0] - head * math.cos(ang - 0.45), b[1] - head * math.sin(ang - 0.45))
    p2 = (b[0] - head * math.cos(ang + 0.45), b[1] - head * math.sin(ang + 0.45))
    d.polygon([b, p1, p2], fill=color + (255,), outline=(40, 40, 40, 160))

def bracket(d, x, y0, y1, color=ACCENT):
    d.line([(x, y0), (x, y1)], fill=color + (255,), width=7)
    d.line([(x - 18, y0), (x + 2, y0)], fill=color + (255,), width=7)
    d.line([(x - 18, y1), (x + 2, y1)], fill=color + (255,), width=7)

def dot(d, xy, r=14, color=ACCENT):
    x, y = xy
    d.ellipse((x - r - 3, y - r - 3, x + r + 3, y + r + 3), fill=(40, 40, 40, 160))
    d.ellipse((x - r, y - r, x + r, y + r), fill=color + (255,))

YT = lambda: MODE['name'] == 'yt'

# ---------- Erklärgrafiken (Kernkoordinaten 1000 x 1500) ----------
def d_cut(d, t):
    if t < 0.3: return
    bracket(d, 92, 330, 1360)
    label(d, (120, 1150 if YT() else 1395), 'Steg bleibt stehen', 30)
    arrow(d, (250, 540), (250, 628), width=6, head=18); arrow(d, (250, 628), (250, 540), width=6, head=18)
    label(d, (278, 566), 'ca. 2 cm', 30)

# Diagonalschnitt v2: Standbild = Quellbild bei 2,0 s; Endpunkte im Kern (Kernoberkante = Quell-y 150)
A, B = (595, 451), (713, 646)
NEXT = [((585, 646), (716, 816)), ((640, 816), (718, 981))]

def band_inset(d, x0, y0, t, k=1.7):
    """Schema, abgewickelt: Einschnitte links und rechts vom Steg; die Schrägschnitte im Steg verbinden Reihe k
    mit Reihe k+1. Die Spur zeigt den einen durchgehenden Streifen (am rechten Rand läuft er um das Shirt herum
    und links in der nächsten Reihe weiter)."""
    w, h = 235 * k, 330 * k
    d.rounded_rectangle((x0, y0, x0 + w, y0 + h), 24, fill=CREAM + (245,))
    d.text((x0 + w / 2, y0 + 12), 'So entsteht ein Streifen', font=font(FONT_BOLD, 28), fill=RED + (255,), anchor='ma')
    xl, xr = x0 + 18, x0 + w - 18
    bx0, bx1 = x0 + w * 0.40, x0 + w * 0.60
    top = y0 + 62
    sp = (h - 62 - 22) / 5
    rows = [top + sp / 2 + i * sp for i in range(5)]
    gaps = [top + (i + 1) * sp for i in range(4)]
    d.rectangle((xl, top, xr, y0 + h - 22), fill=(196, 214, 182, 255))
    d.rectangle((bx0, top, bx1, y0 + h - 22), fill=(170, 196, 152, 255))
    d.text(((bx0 + bx1) / 2, y0 + h - 20), 'Steg', font=font(FONT_BOLD, 22), fill=GREEN + (255,), anchor='mb')
    for g in gaps:
        d.line([(xl, g), (bx0, g)], fill=GREEN + (255,), width=5)
        d.line([(bx1, g), (xr, g)], fill=GREEN + (255,), width=5)
    p = ease(t, 0.0, 0.9)
    for i in range(3):
        a, b = (bx0, gaps[i]), (bx1, gaps[i + 1])
        q = min(max((p - i / 3) * 3, 0), 1)
        if q > 0:
            d.line([a, (a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q)], fill=RED + (255,), width=6)
    tr = ease(t, 1.0, 2.4)
    if tr > 0:
        pts = []
        for i in range(4):
            pts += [(xl + 4, rows[i]), (bx0, rows[i]), (bx1, rows[i + 1]), (xr - 4, rows[i + 1])]
        L = [math.dist(a, b) for a, b in zip(pts[:-1], pts[1:])]
        tot = sum(L) * tr
        acc = 0
        for (a, b), l in zip(zip(pts[:-1], pts[1:]), L):
            if acc >= tot: break
            u = min((tot - acc) / l, 1)
            if b[0] >= a[0]:
                d.line([a, (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)], fill=(214, 140, 30, 255), width=11)
            else:  # läuft hinten herum weiter
                d.text((xr - 2, a[1] + 4), '›', font=font(FONT_BOLD, 30), fill=(214, 140, 30, 255), anchor='lm')
            acc += l

def d_diag(d, t):
    if t > 0.1:
        dot(d, A); label(d, (A[0] - 240, A[1] - 24), 'Ende Schnitt 1', 28)
    if t > 0.35:
        dot(d, B); label(d, (B[0] + 26, B[1] - 20), 'Ende Schnitt 2', 28)
    p = ease(t, 0.6, 1.6)
    if p > 0:
        dashed_path(d, [A, B], p, width=9)
    iy = 510 if YT() else 760
    if t > 2.0:
        band_inset(d, 50, iy, t - 2.0)
    if t > 3.9:
        label(d, (90, iy + 330 * 1.7 + 14), '= ein durchgehender Stoffstreifen', 30)

def strand_panel(d, x0, y0, step, prog):
    cols = {'L': (205, 222, 190), 'M': (122, 162, 112), 'R': (52, 92, 64)}
    xs = [x0 + 45, x0 + 102, x0 + 160]
    d.rounded_rectangle((x0, y0, x0 + 205, y0 + 300), 20, fill=CREAM + (240,))
    d.text((x0 + 102, y0 + 12), f'{step}', font=font(FONT_BOLD, 30), fill=RED + (255,), anchor='ma')
    top, mid, bot = y0 + 60, y0 + 130, y0 + 280
    order = ['L', 'M', 'R'] if step == 1 else ['M', 'L', 'R']
    mover = 0 if step == 1 else 2
    def path(i_from, i_to):
        pts = [(xs[i_from], top), (xs[i_from], mid)]
        for k in range(1, 21):
            u = k / 20
            xe = xs[i_from] + (xs[i_to] - xs[i_from]) * prog
            pts.append((xs[i_from] + (xe - xs[i_from]) * (u * u * (3 - 2 * u)), mid + (bot - mid) * u))
        return pts
    paths = []
    for i, name in enumerate(order):
        if i == 1:
            paths.append((name, path(1, mover), False))
        elif i == mover:
            paths.append((name, path(mover, 1), True))
        else:
            paths.append((name, path(i, i), False))
    for name, pts, on_top in sorted(paths, key=lambda p: p[2]):
        if on_top:
            d.line(pts, fill=GREEN + (255,), width=26, joint='curve')
        d.line(pts, fill=cols[name] + (255,), width=18, joint='curve')

def d_braid(d, t):
    strand_panel(d, 560, 440, 1, ease(t, 0.4, 1.8))
    if t > 1.9:
        strand_panel(d, 775, 440, 2, ease(t, 2.0, 3.4))
    if t > 0.4:
        label(d, (566, 756), 'links über Mitte', 24)
    if t > 2.0:
        label(d, (775, 800), 'rechts über Mitte', 24)

def d_stitch(d, t):
    t = t - 1.0
    if t < 0.2: return
    d.ellipse((520, 700, 640, 900), outline=ACCENT + (255,), width=6)
    d.ellipse((370, 730, 500, 930), outline=(255, 250, 225, 255), width=6)
    label(d, (600, 600), 'äußere Windung', 30)
    label(d, (170, 980), 'innere Windung', 30)
    dashed_path(d, [(372, 808), (330, 740), (420, 660), (560, 650), (680, 720), (720, 830)], ease(t, 0.9, 2.6))
    if t > 2.7:
        label(d, (330, 1040) if YT() else (400, 1120), 'Faden festziehen, nächster Stich', 30)

def d_under(d, t):
    if t < 0.4: return
    arrow(d, (820, 560), (640, 680))
    label(d, (660, 500), 'kleine Stiche', 30)


# ---------- v3: Vorbereitung und Anfang/Ende des Streifens ----------
def dashed_line(d, a, b, prog, color=RED, width=7):
    if prog <= 0: return
    L = math.dist(a, b); n = int(L // 30) + 1
    for i in range(n):
        s0, s1 = i * 30, min(i * 30 + 18, L)
        if s0 / L > prog: break
        s1 = min(s1, prog * L)
        p = (a[0] + (b[0] - a[0]) * s0 / L, a[1] + (b[1] - a[1]) * s0 / L)
        q = (a[0] + (b[0] - a[0]) * s1 / L, a[1] + (b[1] - a[1]) * s1 / L)
        d.line([p, q], fill=color + (255,), width=width)

def panel(d, title, y0=380, y1=1090):
    d.rounded_rectangle((80, y0, 920, y1), 30, fill=CREAM + (246,))
    d.text((500, y0 + 22), title, font=font(FONT_BOLD, 32), fill=RED + (255,), anchor='ma')

def d_prep(d, t):
    panel(d, 'Vorbereitung')
    up = ease(t, 1.9, 2.5); down = up
    cut_y, hem_y, bot = 655, 975, 1012
    top_poly = [(440, 500), (330, 522), (225, 600), (288, 690), (330, 660), (330, cut_y), (670, cut_y), (670, 660),
                (712, 690), (775, 600), (670, 522), (560, 500), (500, 540)]
    body = [(330, cut_y), (670, cut_y), (670, hem_y), (330, hem_y)]
    hem = [(330, hem_y), (670, hem_y), (670, bot), (330, bot)]
    g = (122, 162, 112)
    a_top = int(255 * (1 - 0.8 * up)); dy = 0
    d.polygon([(x, y + dy) for x, y in top_poly], fill=g + (a_top,))
    d.polygon(body, fill=g + (255,))
    d.polygon(hem, fill=(92, 132, 84, int(255 * (1 - 0.8 * down))))
    dashed_line(d, (300, cut_y), (700, cut_y), ease(t, 0.2, 0.9))
    dashed_line(d, (300, hem_y), (700, hem_y), ease(t, 0.9, 1.6))
    f = font(FONT_BOLD, 28)
    if t > 0.5: d.text((500, 440), '① quer unter den Ärmeln abschneiden', font=f, fill=GREEN + (255,), anchor='ma')
    if t > 1.2: d.text((500, 1040), '② unteren Saum abschneiden', font=f, fill=GREEN + (255,), anchor='ma')
    if t > 2.5: d.text((500, (cut_y + hem_y) / 2), 'dieser Teil wird\nzu Streifen', font=font(FONT_BOLD, 30),
                       fill=CREAM + (255,), anchor='mm', align='center')

def d_ends(d, t):
    panel(d, 'Anfang und Ende')
    xl, xr, bx0, bx1 = 150, 850, 430, 570
    e0, e1 = 520, 980
    sp = (e1 - e0) / 5
    rows = [e0 + sp / 2 + i * sp for i in range(5)]
    gaps = [e0 + (i + 1) * sp for i in range(4)]
    d.rectangle((xl, e0, xr, e1), fill=(196, 214, 182, 255))
    d.rectangle((bx0, e0, bx1, e1), fill=(170, 196, 152, 255))
    d.text((500, e1 + 6), 'Steg (aufgeklappt)', font=font(FONT_BOLD, 24), fill=GREEN + (255,), anchor='ma')
    for gy in gaps:
        d.line([(xl, gy), (bx0, gy)], fill=GREEN + (255,), width=6)
        d.line([(bx1, gy), (xr, gy)], fill=GREEN + (255,), width=6)
    ends = [e0] + gaps + [e1]
    cuts = [((bx0, ends[i]), (bx1, ends[i + 1])) for i in range(5)]
    f = font(FONT_BOLD, 27)
    for i, (a, b) in enumerate(cuts):
        q = ease(t, 0.2 + i * 0.35, 0.55 + i * 0.35)
        if q <= 0: continue
        col = ACCENT if i in (0, 4) else RED
        w = 10 if i in (0, 4) else 7
        if i in (0, 4):
            d.line([a, (a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q)], fill=(40, 40, 40, 200), width=w + 5)
        d.line([a, (a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q)], fill=col + (255,), width=w)
    if t > 0.5: d.text((500, 440), 'erster Schnitt: von der Kante zum 1. Schlitz', font=f, fill=GREEN + (255,), anchor='ma')
    if t > 1.9: d.text((500, 1040), 'letzter Schnitt: vom letzten Schlitz zur Kante', font=f, fill=GREEN + (255,), anchor='ma')
    tr = ease(t, 2.2, 3.7)
    if tr > 0:
        pts = [(bx1 - 10, e0 + 14), (xr - 4, rows[0])]
        for i in range(5):
            pts += [(xl + 4, rows[i]), (bx0, rows[i])]
            if i < 4: pts += [(bx1, rows[i + 1]), (xr - 4, rows[i + 1])]
        pts += [(bx0 + 12, e1 - 12)]
        L = [math.dist(a, b) for a, b in zip(pts[:-1], pts[1:])]
        tot = sum(L) * tr; acc = 0
        for (a, b), l in zip(zip(pts[:-1], pts[1:]), L):
            if acc >= tot: break
            u = min((tot - acc) / l, 1)
            if b[0] >= a[0] - 1 or abs(b[0] - a[0]) < 200:
                d.line([a, (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)], fill=(214, 140, 30, 255), width=11)
            else:
                d.text((xr - 2, a[1] + 4), '›', font=font(FONT_BOLD, 32), fill=(214, 140, 30, 255), anchor='lm')
            acc += l
    if t > 3.8:
        dot(d, (bx1 - 10, e0 + 14), 11); dot(d, (bx0 + 12, e1 - 12), 11)

DECOR = dict(cut=d_cut, diag=d_diag, braid=d_braid, stitch=d_stitch, under=d_under, prep=d_prep, ends=d_ends)

# ---------- Ablauf ----------
def make_src(sh):
    if sh['type'] == 'video':
        return VideoSrc(sh['src_' + MODE['name']], sh['core_y_' + MODE['name']])
    return StillSrc(sh['src'], sh['box0'], sh['box1'], sh.get('kb', sh['dur']))

def decorate(im, off, sh, t):
    card_y = 245 if YT() else 130
    if sh.get('dim'):
        a = sh['dim'] * ease(t, 0, 0.4)
        im = Image.blend(im, Image.new('RGB', im.size, (20, 26, 22)), a)
    if sh.get('draw'):
        ov = Image.new('RGBA', (W, CORE_H), (0, 0, 0, 0))
        DECOR[sh['draw']](ImageDraw.Draw(ov), t)
        im = im.convert('RGBA'); im.alpha_composite(ov, (0, int(round(off + sh.get('draw_dy', 0))))); im = im.convert('RGB')
    cards = sh.get('cards_' + MODE['name'], sh.get('cards', []))
    for c in cards:
        t0, t1 = c[0], c[1]
        if t < t0 or t > t1:
            continue
        a = (ease(t, 0, sh['xfade_in']) if sh.get('xfade_in') else 1.0) if t0 <= 0 else ease(t, t0, t0 + 0.25)
        im = text_card(im, c[2], c[3] if len(c) > 3 else None, a, big=c[4] if len(c) > 4 else False, y0=card_y)
    if sh.get('footer') is not None:
        im = footer(im, ease(t, sh['footer'], sh['footer'] + 0.3))
    return ki_tag(im)

def build(cfg, mode):
    MODE['name'] = mode
    MODE['H'] = 1500 if mode == 'pin' else 1770
    H = MODE['H']
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                            '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow',
                            '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', cfg['out_' + mode]],
                           stdin=subprocess.PIPE)
    prev = None
    for sh in cfg['shots']:
        if sh.get('only') and sh['only'] != mode:
            continue
        src = make_src(sh)
        n = int(round(sh['dur'] * FPS))
        xf = int(round(sh.get('xfade_in', 0) * FPS))
        for i in range(n):
            t = i / FPS
            raw, off = src.frame(t)
            if xf and prev is not None and i < xf:
                raw = Image.blend(prev, raw, (i + 1) / (xf + 1))
            last = raw
            enc.stdin.write(decorate(raw, off, sh, t).tobytes())
        prev = last
    enc.stdin.close(); enc.wait()

if __name__ == '__main__':
    build(json.load(open(sys.argv[1])), sys.argv[2])
