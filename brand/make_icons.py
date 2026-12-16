# Gera os ícones PNG do app (PWA e tela de início do iPhone) a partir do mesmo bolo do logo.
# Uso: python3 brand/make_icons.py  (grava em public/icons/)
import os
from PIL import Image

exec(open(os.path.join(os.path.dirname(__file__), "make_logo.py")).read().split("body = ")[0])  # reaproveita MAP e rects

BG = (255, 248, 236)

def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def icon(size, grid):
    """Desenha o bolo numa grade grid x grid e amplia sem suavizar (pixel art)."""
    ox, oy = (grid - (W + 2)) // 2 + 1, (grid - (H + 2)) // 2 + 1
    img = Image.new("RGB", (grid, grid), BG)
    for x, y, f in rects:
        img.putpixel((x + ox, y + oy), hexrgb(f))
    scale = -(-size // grid)
    big = img.resize((grid * scale, grid * scale), Image.NEAREST)
    off = (big.width - size) // 2
    return big.crop((off, off, off + size, off + size))

out = os.path.join(os.path.dirname(__file__), "..", "public", "icons")
os.makedirs(out, exist_ok=True)
icon(192, 24).save(os.path.join(out, "icon-192.png"))
icon(512, 24).save(os.path.join(out, "icon-512.png"))
icon(180, 26).save(os.path.join(out, "apple-touch-icon.png"))  # iPhone arredonda os cantos: um pouco de margem
icon(512, 32).save(os.path.join(out, "icon-maskable-512.png"))  # área segura do Android (círculo de 80%)
print("ok")
