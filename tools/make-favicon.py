"""Generuje favicon z wektorowego opisu znaku (sześcian-labirynt) – wyśrodkowany i ostry.

Uruchomienie z katalogu repo:  python tools/make-favicon.py
Tworzy: src/app/icon.png (512), src/app/apple-icon.png (180), public/favicon.ico (16/32/48).
"""
from PIL import Image, ImageDraw

INK = (17, 16, 15, 255)
CYAN = (8, 251, 250, 255)

# Punkty na siatce izometrycznej: (i, j) -> x = cx + hx*i, y = cy + hy*j, środek = kropka.
STROKES = [
    [(-2, -4), (0, -6)],
    [(-1, -5), (0, -4), (1, -5), (2, -4)],
    [(-3, -3), (-1, -1)],
    [(-2, -2), (-1, -3), (0, -2), (1, -3)],
    [(1, -1), (3, -3)],
    [(2, -2), (2, 0), (1, 1), (1, 3)],
    [(3, -1), (3, 3)],
    [(3, 1), (2, 2), (2, 4), (1, 5)],
    [(-3, -1), (-3, 1), (-2, 2), (-2, 4)],
    [(-3, 3), (-1, 5)],
    [(-2, 0), (-1, 1), (-1, 3), (0, 4)],
    [(0, 2), (0, 6)],
]


def render(size: int, hx_ratio: float, stroke_ratio: float, radius_ratio: float = 0.0) -> Image.Image:
    ss = 8 if size <= 64 else 4  # nadpróbkowanie dla gładkich krawędzi
    n = size * ss
    img = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if radius_ratio:
        d.rounded_rectangle([0, 0, n - 1, n - 1], radius=int(n * radius_ratio), fill=INK)
    else:
        d.rectangle([0, 0, n, n], fill=INK)
    hx = n * hx_ratio
    hy = hx * 0.57735  # tan(30°)
    w = n * stroke_ratio
    c = n / 2

    def pt(p):
        return (c + hx * p[0], c + hy * p[1])

    def dot(xy, r):
        d.ellipse([xy[0] - r, xy[1] - r, xy[0] + r, xy[1] + r], fill=CYAN)

    for s in STROKES:
        pts = [pt(p) for p in s]
        d.line(pts, fill=CYAN, width=round(w))
        for p in pts:  # zaokrąglone końce i łączenia
            dot(p, w / 2)
    dot((c, c), w * 0.85)
    return img.resize((size, size), Image.LANCZOS)


render(512, 0.112, 0.040, 0.0).save("src/app/icon.png", optimize=True)
render(180, 0.108, 0.042, 0.0).save("src/app/apple-icon.png", optimize=True)
# Małe rozmiary: grubsza kreska i mniejszy margines, żeby znak był czytelny na karcie przeglądarki.
ico = [render(s, 0.120, 0.058, 0.18) for s in (48, 32, 16)]
ico[0].save("public/favicon.ico", format="ICO", sizes=[(48, 48), (32, 32), (16, 16)], append_images=ico[1:])
print("ok")
