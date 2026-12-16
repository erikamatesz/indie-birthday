const MAP = [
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
];

const W = MAP[0].length;
const H = MAP.length;

export function PixelCake({
  color = "pink",
  size = 160,
}: {
  color?: string;
  size?: number;
}) {
  const fill: Record<string, string> = {
    C: "var(--sky)",
    I: "#fff4e0",
    B: `var(--${color})`,
    D: "#2b2340",
    S: "var(--sun)",
    T: "var(--mint)",
    P: "var(--line)",
  };
  const at = (x: number, y: number) =>
    y >= 0 && y < H && x >= 0 && x < W ? MAP[y][x] : ".";
  const body: React.ReactNode[] = [];
  const outline: React.ReactNode[] = [];
  const flames: React.ReactNode[] = [];

  for (let y = -1; y <= H; y++) {
    for (let x = -1; x <= W; x++) {
      const c = at(x, y);
      if (c === ".") {
        const solid = [
          at(x + 1, y),
          at(x - 1, y),
          at(x, y + 1),
          at(x, y - 1),
        ].some((n) => n !== "." && n !== "F" && n !== "P");
        if (solid)
          outline.push(
            <rect
              key={`o${x},${y}`}
              x={x + 1}
              y={y + 1}
              width={1}
              height={1}
            />,
          );
      } else if (c !== "F") {
        body.push(
          <rect
            key={`b${x},${y}`}
            x={x + 1}
            y={y + 1}
            width={1}
            height={1}
            fill={fill[c]}
          />,
        );
      }
    }
  }
  // Uma chama por vela, cada uma pisca no seu tempo.
  [4, 9, 14].forEach((cx) =>
    flames.push(
      <g key={cx} className="flame">
        <rect x={cx + 1} y={1} width={1} height={1} fill="var(--sun)" />
        <rect x={cx} y={2} width={3} height={1} fill="var(--sun)" />
        <rect x={cx + 1} y={2} width={1} height={1} fill="var(--pink)" />
      </g>,
    ),
  );

  return (
    <svg
      viewBox={`0 0 ${W + 2} ${H + 2}`}
      width={size}
      height={(size * (H + 2)) / (W + 2)}
      className="pixelated"
      aria-hidden="true"
    >
      <g fill="var(--line)">{outline}</g>
      {body}
      {flames}
    </svg>
  );
}
