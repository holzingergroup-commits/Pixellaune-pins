"""Natuvalo T-Shirt-Untersetzer v1 – Schnitt, Typografie, Erklärgrafiken.
Liest vorbereitete 1000x1500-Segmente (seg_*.mp4 / Standbilder) und schreibt den Master über ffmpeg.
"""
import json, math, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1000, 1500, 30
ROOT = '/home/user/nat-shirt'
FONT_SERIF = f'{ROOT}/fonts/DMSerifDisplay-Regular.ttf'
FONT_BOLD = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
FONT_REG = '/usr/share/fonts/opentype/inter/Inter-Medium.otf'
GREEN = (31, 58, 44)
RED = (163, 52, 44)
CREAM = (252, 248, 243)
ACCENT = (255, 236, 160)  # Markierungsfarbe für Linien/Pfeile

def font(p, s):
    return ImageFont.truetype(p, s)

# ---------- Quellen ----------
class VideoSrc:
    def __init__(self, path):
        self.path = path
        self.proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                                     stdout=subprocess.PIPE)
        self.last = None
    def frame(self, t):
        buf = self.proc.stdout.read(W * H * 3)
        if len(buf) == W * H * 3:
            self.last = Image.frombuffer('RGB', (W, H), buf)
        return self.last.copy()

class StillSrc:
    """Standbild mit langsamer Fahrt (Ken Burns). box0/box1 = (cx, cy, w) in Bildkoordinaten, 2:3."""
    def __init__(self, path, box0, box1, dur, flip=False):
        im = Image.open(path).convert('RGB')
        if flip:
            im = im.transpose(Image.FLIP_LEFT_RIGHT)
        self.im, self.b0, self.b1, self.dur = im, box0, box1, dur
    def frame(self, t):
        a = min(max(t / self.dur, 0), 1)
        a = a * a * (3 - 2 * a)
        cx, cy, w = [p + (q - p) * a for p, q in zip(self.b0, self.b1)]
        h = w * 1.5
        IW, IH = self.im.size
        w = min(w, IW); h = min(w * 1.5, IH); w = h / 1.5
        cx = min(max(cx, w / 2), IW - w / 2); cy = min(max(cy, h / 2), IH - h / 2)
        return self.im.resize((W, H), Image.LANCZOS, box=(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2))

# ---------- Grafik ----------
def rounded(d, box, r, fill):
    d.rounded_rectangle(box, r, fill=fill)

def text_card(img, lines, step=None, alpha=1.0, big=False):
    """Textkarte in fester Zone oben Mitte (y ~190–560)."""
    if alpha <= 0:
        return img
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    f_main = font(FONT_SERIF, 74 if big else 52)
    f_step = font(FONT_BOLD, 30)
    pad, gap = 38, 10
    widths = [d.textlength(l, font=f_main) for l in lines]
    lh = f_main.size * 1.12
    head = 48 if step else 0
    cw = max(widths + ([d.textlength(step, font=f_step)] if step else [])) + 2 * pad
    ch = head + lh * len(lines) + 2 * pad - 6
    x0, y0 = (W - cw) / 2, 130
    rounded(d, (x0, y0, x0 + cw, y0 + ch), 28, CREAM + (int(236 * alpha),))
    y = y0 + pad - 4
    if step:
        d.text((W / 2, y), step, font=f_step, fill=RED + (int(255 * alpha),), anchor='ma')
        y += head
    for l in lines:
        d.text((W / 2, y), l, font=f_main, fill=GREEN + (int(255 * alpha),), anchor='ma')
        y += lh
    img = img.convert('RGBA')
    img.alpha_composite(ov)
    return img.convert('RGB')

def ki_tag(img):
    d = ImageDraw.Draw(img)
    f = font(FONT_BOLD, 27)
    txt = 'KI-Visualisierung'
    w = d.textlength(txt, font=f)
    x, y = W - w - 40, 48
    d.rounded_rectangle((x - 16, y - 10, x + w + 16, y + 40), 18, fill=(31, 58, 44))
    d.text((x, y - 1), txt, font=f, fill=CREAM)
    return img

def footer(img, alpha=1.0):
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    f = font(FONT_BOLD, 30)
    d.text((W / 2, H - 150), 'NATUVALO · pinterest.de/natuvalo', font=f, fill=CREAM + (int(255 * alpha),), anchor='ma',
           stroke_width=3, stroke_fill=(31, 58, 44, int(200 * alpha)))
    img = img.convert('RGBA'); img.alpha_composite(ov); return img.convert('RGB')

def dashed_path(d, pts, progress, width=7, dash=22, gap=14, color=ACCENT):
    """zeichnet einen gestrichelten Pfad bis progress (0..1) der Gesamtlänge."""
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

def overlay(img, fn, t):
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    fn(d, t)
    img = img.convert('RGBA'); img.alpha_composite(ov); return img.convert('RGB')

def label(d, xy, txt, size=30):
    f = font(FONT_BOLD, size)
    w = d.textlength(txt, font=f)
    x, y = xy
    d.rounded_rectangle((x - 14, y - 8, x + w + 14, y + size + 12), 14, fill=CREAM + (235,))
    d.text((x, y), txt, font=f, fill=GREEN + (255,))

def ease(t, t0, t1):
    a = min(max((t - t0) / (t1 - t0), 0), 1)
    return a * a * (3 - 2 * a)

# ---------- Ablauf ----------
def build(cfg):
    shots = cfg['shots']
    out = cfg['out']
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                            '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow',
                            '-crf', str(cfg.get('crf', 20)), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out],
                           stdin=subprocess.PIPE)
    prev_tail = None
    for si, sh in enumerate(shots):
        src = make_src(sh)
        n = int(round(sh['dur'] * FPS))
        xf = int(round(sh.get('xfade_in', 0) * FPS))
        for i in range(n):
            t = i / FPS
            raw = src.frame(t)
            if xf and prev_tail is not None and i < xf:
                a = (i + 1) / (xf + 1)
                raw = Image.blend(prev_tail, raw, a)
            last_raw = raw
            im = decorate(raw, sh, t)
            enc.stdin.write(im.tobytes())
            if si + 1 < len(shots) and shots[si + 1].get('xfade_in') and i >= n - 1:
                pass
        # Für weiche Übergänge: nächste Einstellung blendet über das eingefrorene letzte Bild
        prev_tail = last_raw
    enc.stdin.close(); enc.wait()

def make_src(sh):
    if sh['type'] == 'video':
        return VideoSrc(sh['src'])
    return StillSrc(sh['src'], sh['box0'], sh['box1'], sh.get('kb', sh['dur']), sh.get('flip', False))

DECOR = {}

def decorate(im, sh, t):
    for c in sh.get('cards', []):
        t0, t1 = c[0], c[1]
        a = (ease(t, 0, sh['xfade_in']) if sh.get('xfade_in') else 1.0) if t0 <= 0 else ease(t, t0, t0 + 0.25)
        if t1 < sh['dur']:
            a *= 1 - ease(t, t1 - 0.25, t1)
        if t < t0 or t > t1:
            continue
        im = text_card(im, c[2], c[3] if len(c) > 3 else None, a, big=c[4] if len(c) > 4 else False)
    if sh.get('draw'):
        im = overlay(im, DECOR[sh['draw']], t)
    if sh.get('footer') is not None:
        im = footer(im, ease(t, sh['footer'], sh['footer'] + 0.3))
    return ki_tag(im)

# ---------- Erklärgrafiken ----------
def d_cut(d, t):
    a = ease(t, 0.3, 0.8)
    if a <= 0: return
    bracket(d, 92, 330, 1360)
    label(d, (120, 1395), 'Steg bleibt stehen', 30)
    arrow(d, (250, 540), (250, 628), width=6, head=18); arrow(d, (250, 628), (250, 540), width=6, head=18)
    label(d, (278, 566), 'ca. 2 cm', 30)

def d_diag(d, t):
    p = ease(t, 0.2, 1.4)
    dashed_path(d, [(612, 428), (732, 598)], p)
    if t > 1.4:
        q = ease(t, 1.4, 2.4)
        dashed_path(d, [(612, 604), (732, 798)], q, color=(255, 250, 225))
    if t > 0.8:
        label(d, (380, 1300), 'Nur am Steg schräg schneiden', 30)

def strand_panel(d, x0, y0, step, prog):
    """Mini-Schema eines Flechtschritts: äußerer Strang wird ÜBER den mittleren gelegt und wird zur neuen Mitte."""
    cols = {'L': (205, 222, 190), 'M': (122, 162, 112), 'R': (52, 92, 64)}
    xs = [x0 + 45, x0 + 102, x0 + 160]
    d.rounded_rectangle((x0, y0, x0 + 205, y0 + 300), 20, fill=CREAM + (240,))
    d.text((x0 + 102, y0 + 12), f'{step}', font=font(FONT_BOLD, 30), fill=RED + (255,), anchor='ma')
    top, mid, bot = y0 + 60, y0 + 130, y0 + 280
    order = ['L', 'M', 'R'] if step == 1 else ['M', 'L', 'R']
    mover = 0 if step == 1 else 2
    def path(name, i_from, i_to):
        pts = [(xs[i_from], top), (xs[i_from], mid)]
        n = 20
        for k in range(1, n + 1):
            u = k / n
            xe = xs[i_from] + (xs[i_to] - xs[i_from]) * prog
            x = xs[i_from] + (xe - xs[i_from]) * (u * u * (3 - 2 * u))
            pts.append((x, mid + (bot - mid) * u))
        return pts
    paths = []
    for i, name in enumerate(order):
        if i == 1:
            paths.append((name, path(name, 1, mover), False))
        elif i == mover:
            paths.append((name, path(name, mover, 1), True))
        else:
            paths.append((name, path(name, i, i), False))
    for name, pts, on_top in sorted(paths, key=lambda p: p[2]):
        if on_top:
            d.line(pts, fill=(31, 58, 44, 255), width=26, joint='curve')
        d.line(pts, fill=cols[name] + (255,), width=18, joint='curve')

def d_braid(d, t):
    p1 = ease(t, 0.4, 1.8)
    strand_panel(d, 560, 440, 1, p1)
    if t > 1.9:
        strand_panel(d, 775, 440, 2, ease(t, 2.0, 3.4))
    f = font(FONT_BOLD, 22)
    if t > 0.4:
        label(d, (566, 756), 'links über Mitte', 24)
    if t > 2.0:
        label(d, (775, 800), 'rechts über Mitte', 24)

def d_stitch(d, t):
    t = t - 1.0
    # Koordinaten im Zoom von s1 (Box 930/1330/700)
    a = ease(t, 0.2, 0.6)
    if a <= 0: return
    d.ellipse((520, 700, 640, 900), outline=ACCENT + (255,), width=6)
    d.ellipse((370, 730, 500, 930), outline=(255, 250, 225, 255), width=6)
    label(d, (600, 600), 'äußere Windung', 30)
    label(d, (170, 980), 'innere Windung', 30)
    p = ease(t, 0.9, 2.6)
    dashed_path(d, [(372, 808), (330, 740), (420, 660), (560, 650), (680, 720), (720, 830)], p)
    if t > 2.7:
        label(d, (400, 1120), 'Faden festziehen, nächster Stich', 30)

def d_under(d, t):
    if t < 0.4: return
    arrow(d, (820, 560), (640, 680))
    label(d, (660, 500), 'kleine Stiche', 30)

DECOR.update(cut=d_cut, diag=d_diag, braid=d_braid, stitch=d_stitch, under=d_under)

if __name__ == '__main__':
    build(json.load(open(sys.argv[1])))
