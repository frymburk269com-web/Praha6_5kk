# -*- coding: utf-8 -*-
"""Generate a 1-page A4 property presentation PDF (Sibo Estate brand)."""
import os
from PIL import Image, ImageDraw, ImageFont

BASE = os.path.dirname(os.path.abspath(__file__))
IMG  = os.path.join(BASE, "assets", "images")
OUT  = os.path.join(BASE, "assets", "docs", "prezentace-praha6.pdf")
FONTS = r"C:\Windows\Fonts"

# A4 @ 200 dpi
W, H = 1654, 2339
BG     = (24, 24, 26)
CARD   = (34, 34, 38)
CREAM  = (240, 236, 227)
CREAM2 = (168, 160, 152)
GOLD   = (201, 160, 32)
GOLD2  = (154, 124, 24)

def f(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)

serif   = lambda s: f("georgia.ttf", s)
serifB  = lambda s: f("georgiab.ttf", s)
sans    = lambda s: f("segoeui.ttf", s)
sansB   = lambda s: f("segoeuib.ttf", s)
sansL   = lambda s: f("segoeuil.ttf", s)

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)
M = 96
CW = W - 2 * M

def tw(s, font):
    return d.textlength(s, font=font)

def text(x, y, s, font, fill=CREAM, ls=0):
    if ls == 0:
        d.text((x, y), s, font=font, fill=fill)
        return x + tw(s, font)
    cx = x
    for ch in s:
        d.text((cx, y), ch, font=font, fill=fill)
        cx += tw(ch, font) + ls
    return cx

def rtext(x_right, y, s, font, fill=CREAM):
    d.text((x_right - tw(s, font), y), s, font=font, fill=fill)

def cover(path, box):
    bx, by, bw, bh = box
    im = Image.open(path).convert("RGB")
    iw, ih = im.size
    scale = max(bw / iw, bh / ih)
    nw, nh = int(iw * scale), int(ih * scale)
    im = im.resize((nw, nh), Image.LANCZOS)
    ox, oy = (nw - bw) // 2, (nh - bh) // 2
    im = im.crop((ox, oy, ox + bw, oy + bh))
    img.paste(im, (bx, by))

# ---------- header ----------
y = M
lx = text(M, y, "SIBO ", serif(58), CREAM)
text(lx, y, "ESTATE", serif(58), GOLD)
d.text((M + 2, y + 78), "PRÉMIOVÉ NEMOVITOSTI", font=sans(18), fill=CREAM2)
rtext(W - M, y + 8, "PRAHA 6 · AREÁL HVĚZDA", sansB(22), GOLD)
rtext(W - M, y + 44, "Exkluzivně na vyžádání", sans(20), CREAM2)
y += 120
d.line([(M, y), (W - M, y)], fill=GOLD2, width=2)

# ---------- hero ----------
y += 26
cover(os.path.join(IMG, "hero.jpg"), (M, y, CW, 720))
y += 720

# ---------- title + price ----------
y += 34
text(M, y, "Byt 5+1  ·  173 m²", serifB(78), CREAM)
y += 104
text(M, y, "Prostorný byt v uzavřeném rezidenčním areálu se zelení · Praha 6 – Petřiny",
     sans(28), CREAM2)
y += 66
# price
px = text(M, y, "28 999 999 Kč", serifB(66), GOLD)
text(px + 24, y + 26, "≈ 1 199 999 €", sans(34), CREAM2)
y += 110

d.line([(M, y), (W - M, y)], fill=(60, 56, 48), width=2)
y += 36

# ---------- key facts (two columns) ----------
facts = [
    ("Dispozice", "5+1 s balkonem"),
    ("Užitná plocha", "173 m²"),
    ("Patro", "3. z 5"),
    ("Konstrukce", "Cihlová"),
    ("Stav", "Velmi dobrý"),
    ("Koupelna / WC", "1 + samostatné WC"),
    ("Parkování", "Podzemní garáž"),
    ("Sklep / Klimatizace", "Ano / Ano"),
    ("Kuchyně", "Samostatná"),
    ("PENB", "E"),
]
col_w = (CW - 60) // 2
rows = (len(facts) + 1) // 2
rh = 64
lblf, valf = sans(25), sansB(26)
for i, (k, v) in enumerate(facts):
    col = i // rows
    row = i % rows
    x0 = M + col * (col_w + 60)
    ry = y + row * rh
    text(x0, ry, k, lblf, CREAM2)
    rtext(x0 + col_w, ry, v, valf, CREAM)
    d.line([(x0, ry + rh - 16), (x0 + col_w, ry + rh - 16)], fill=(44, 42, 38), width=1)
y += rows * rh + 24

# ---------- three photos ----------
gap = 30
pw = (CW - 2 * gap) // 3
ph = 300
for i, name in enumerate(["kitchen-1.jpg", "bed1-1.jpg", "bath-1.jpg"]):
    cover(os.path.join(IMG, "gallery", name), (M + i * (pw + gap), y, pw, ph))
y += ph + 34

# ---------- contact card ----------
card_h = 188
d.rectangle([M, y, W - M, y + card_h], fill=CARD, outline=GOLD2, width=2)
cx = M + 44
cy = y + 34
text(cx, cy, "Ing. Igor Salikov", serifB(44), CREAM)
text(cx, cy + 64, "Realitní makléř  ·  L.F.SIBO s.r.o.", sans(26), CREAM2)
# right contact lines
rx = W - M - 44
rtext(rx, cy + 2, "+420 702 377 090", sansB(30), GOLD)
rtext(rx, cy + 50, "info@sibo-estate.com", sans(26), CREAM)
rtext(rx, cy + 92, "www.sibo-estate.com", sans(26), CREAM2)
y += card_h + 30

# ---------- footer note ----------
note = "Informativní prezentace nemovitosti. Uvedené údaje a cena nejsou návrhem na uzavření smlouvy. Fotografie ilustrační."
d.text((M, H - M + 6), note, font=sans(17), fill=(120, 114, 102))

img.save(OUT, "PDF", resolution=200.0)
img.save(os.path.join(BASE, "_pdf_preview.png"))
print("saved", OUT, round(os.path.getsize(OUT) / 1024), "KB", img.size)
