"use client";

import { useEffect } from "react";
import "@/lib/install";

/** Registra o service worker em produção (no desenvolvimento ele só atrapalharia o recarregamento). */
export function RegisterSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch((e) => console.error("sw", e));
  }, []);
  return null;
}
