"use client";

import { useEffect, useState } from "react";

/** Revela o texto letra a letra, como a caixa de diálogo de um jogo. */
export function useTypewriter(text: string, speed = 40) {
  const [state, setState] = useState({ text, n: 0 });
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let n = 0;
    const id = setInterval(() => {
      n = reduce ? text.length : n + 1;
      setState({ text, n });
      if (n >= text.length) clearInterval(id);
    }, reduce ? 0 : speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return text.slice(0, state.text === text ? state.n : 0);
}
