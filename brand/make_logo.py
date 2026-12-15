# Gera o logo do Indie Birthday (bolo de 8 bits) como SVG em grade de 24x24 pixels.
MAP = [
  "....F....F....F.....",
  "...FFF..FFF..FFF....",
  "....C....C....C.....",
  "....C....C....C.....",
  "....C....C....C.....",
  "..IIIIIIIIIIIIIIII..",
  ".IIIIIIIIIIIIIIIIII.",
  ".BIIBBIIBBBIIBBIIBB.",
  ".BBSBBBBBTBBBBSBBTB.",
  ".BBBBBTBBBBBSBBBBBB.",
  ".DDDDDDDDDDDDDDDDDD.",
  ".BBTBBBBSBBBBBTBBBB.",
  ".BBBBBBBBBBBBBBBBBB.",
  "PPPPPPPPPPPPPPPPPPPP",
]
INK = "#2b2340"
FILL = {"C": "#4cc9f0", "I": "#fff4e0", "B": "#ff5d73", "D": INK, "S": "#ffb627", "T": "#3ddc97", "P": INK}
W, H = len(MAP[0]), len(MAP)
GRID = 24
OX, OY = (GRID - (W + 2)) // 2 + 1, (GRID - (H + 2)) // 2 + 1  # centraliza o bolo com contorno

def at(x, y):
    return MAP[y][x] if 0 <= y < H and 0 <= x < W else "."

rects = []
for y in range(-1, H + 1):
    for x in range(-1, W + 1):
        c = at(x, y)
        if c == ".":
            if any(at(x + dx, y + dy) not in ".FP" for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                rects.append((x, y, INK))
        elif c != "F":
            rects.append((x, y, FILL[c]))
for cx in (4, 9, 14):  # chamas
    rects += [(cx + 1, 0, "#ffb627"), (cx, 1, "#ffb627"), (cx + 1, 1, "#ff5d73"), (cx + 2, 1, "#ffb627")]

body = "".join(f'<rect x="{x + OX}" y="{y + OY}" width="1" height="1" fill="{f}"/>' for x, y, f in rects)
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {GRID} {GRID}" shape-rendering="crispEdges"><rect width="{GRID}" height="{GRID}" fill="#fff8ec"/>{body}</svg>'
open("logo.svg", "w").write(svg)
print("ok", OX, OY)
