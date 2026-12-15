import { createRoot } from "react-dom/client";
import { App } from "@/components/App";

function DemoTag() {
  return (
    <p className="border-b-2 border-line bg-surface px-4 py-1.5 text-center text-xs font-bold text-ink-soft">
      Demo · dados de exemplo salvos só neste navegador
    </p>
  );
}

createRoot(document.getElementById("root")!).render(
  <>
    <DemoTag />
    <App />
  </>,
);
