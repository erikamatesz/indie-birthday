// Ícones pixel de 12x12. Cada letra é uma cor; "." é transparente.
const PALETTE: Record<string, string> = {
  x: "currentColor",
  w: "#ffffff",
  b: "var(--sky)",
  g: "var(--mint)",
  G: "#25d366",
  y: "var(--sun)",
  p: "var(--pink)",
};

const ICONS = {
  printer: [
    "..xxxxxxxx..",
    "..xwwwwwwx..",
    "..xwwwwwwx..",
    "xxxxxxxxxxxx",
    "xbbbbbbbbbbx",
    "xbbbbbbbgpbx",
    "xbbbbbbbbbbx",
    "xbxxxxxxxxbx",
    "xxxwwwwwwxxx",
    "..xwxxxxwx..",
    "..xwxxwwwx..",
    "..xxxxxxxx..",
  ],
  gear: [
    "....xxxx....",
    ".xx.xyyx.xx.",
    ".xyxxyyxxyx.",
    "..xyyyyyyx..",
    "xxxyyxxyyxxx",
    "xyyyx..xyyyx",
    "xyyyx..xyyyx",
    "xxxyyxxyyxxx",
    "..xyyyyyyx..",
    ".xyxxyyxxyx.",
    ".xx.xyyx.xx.",
    "....xxxx....",
  ],
  globe: [
    "....xxxx....",
    "..xxbxxbxx..",
    ".xbbxbbxbbx.",
    ".xbxbbbbxbx.",
    "xxxxxxxxxxxx",
    "xbxbbbbbbxbx",
    "xbxbbbbbbxbx",
    "xxxxxxxxxxxx",
    ".xbxbbbbxbx.",
    ".xbbxbbxbbx.",
    "..xxbxxbxx..",
    "....xxxx....",
  ],
  copy: [
    "............",
    "....xxxxxxx.",
    "....xwwwwwx.",
    ".xxxxxxwwwx.",
    ".xwwwwwxwwx.",
    ".xwxxxwxwwx.",
    ".xwwwwwxwwx.",
    ".xwxxxwxxxx.",
    ".xwwwwwx....",
    ".xwxxwwx....",
    ".xxxxxxx....",
    "............",
  ],
  check: [
    "............",
    "............",
    "..........xx",
    ".........xGx",
    "........xGx.",
    "xx.....xGx..",
    "xGx...xGx...",
    ".xGx.xGx....",
    "..xGxGx.....",
    "...xGx......",
    "....x.......",
    "............",
  ],
  chat: [
    "..xxxxxxxx..",
    ".xGGGGGGGGx.",
    "xGGGGGGGGGGx",
    "xGGwGGwGGwGx",
    "xGGwGGwGGwGx",
    "xGGGGGGGGGGx",
    ".xGGGGGGGGx.",
    "..xxGxxxxx..",
    "...xGx......",
    "...xx.......",
    "............",
    "............",
  ],
} as const;

export function PixelIcon({
  name,
  size = 22,
}: {
  name: keyof typeof ICONS;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      width={size}
      height={size}
      className="pixelated"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {ICONS[name].flatMap((row, y) =>
        [...row].map((c, x) =>
          c in PALETTE ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={PALETTE[c]}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}
