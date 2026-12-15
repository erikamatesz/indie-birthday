// Gera a demo estática em demo/dist: mesmos componentes do app, Supabase simulado.
import { build } from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, "../src");

await build({
  entryPoints: [path.join(here, "main.tsx")],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  outfile: path.join(here, "dist/app.js"),
  define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID": '""' },
  logLevel: "warning",
  logOverride: { "unsupported-directive": "silent" },
  plugins: [
    {
      name: "alias",
      setup(b) {
        b.onResolve({ filter: /^@\/lib\/supabase$/ }, () => ({ path: path.join(here, "fake-supabase.ts") }));
        b.onResolve({ filter: /^@\// }, async (args) =>
          b.resolve("./" + args.path.slice(2), { resolveDir: src, kind: args.kind }),
        );
      },
    },
  ],
});
