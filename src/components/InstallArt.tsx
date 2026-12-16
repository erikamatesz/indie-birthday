import type { InstallText } from "@/content/install";

export type ArtKind =
  | "android-open"
  | "android-menu"
  | "android-sheet"
  | "android-confirm"
  | "ios-open"
  | "ios-share"
  | "ios-sheet"
  | "ios-confirm"
  | "home"
  | "desktop-open"
  | "desktop-icon"
  | "desktop-window";

const URL = "indie-birthday.vercel.app";

/** Destaque do passo: contorno rosa piscando. */
const HL =
  "relative z-10 outline-[3px] outline-offset-2 outline-pink-ink animate-[hl_1.2s_steps(2)_infinite]";

function ShareIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 14"
      width={12}
      height={14}
      className={`pixelated ${className}`}
      aria-hidden="true"
    >
      <path
        d="M5 0h2v1h1v1h1v1H7v6H5V3H3V2h1V1h1zM1 5h3v1H2v6h8V6H8V5h3v8H1z"
        fill="currentColor"
      />
    </svg>
  );
}

function PlusSquare() {
  return (
    <svg
      viewBox="0 0 12 12"
      width={12}
      height={12}
      className="pixelated"
      aria-hidden="true"
    >
      <path
        d="M0 0h12v12H0zM1 1v10h10V1zM5 3h2v2h2v2H7v2H5V7H3V5h2z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

function InstallIcon() {
  return (
    <svg
      viewBox="0 0 14 12"
      width={14}
      height={12}
      className="pixelated"
      aria-hidden="true"
    >
      <path
        d="M0 0h14v9H8v2h2v1H4v-1h2V9H0zM1 1v7h12V1zM6 2h2v3h2L7 8 4 5h2z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

/** Miniatura da tela do app dentro do celular. */
function MiniApp() {
  return (
    <div className="flex flex-1 flex-col gap-2 bg-[#fff8ec] p-3 text-[#2b2340]">
      <div className="flex items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/icon-192.png"
          alt=""
          width={28}
          height={28}
          className="pixelated"
        />
        <span className="font-pixel text-base leading-none">
          Indie <span className="text-[#c42a47]">Birthday</span>
        </span>
      </div>
      {["#ff5d73", "#4cc9f0", "#3ddc97", "#ffb627"].map((c) => (
        <div key={c} className="flex h-7 border-2 border-[#2b2340]">
          <div className="w-6 border-r-2 border-[#2b2340] bg-white" />
          <div className="flex-1" style={{ background: c }} />
        </div>
      ))}
    </div>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto flex h-[300px] w-[172px] flex-col overflow-hidden border-[3px] border-[#2b2340] bg-[#2b2340] p-1.5 shadow-[5px_5px_0_0_var(--shadow)]">
      <div className="relative flex flex-1 flex-col overflow-hidden bg-white text-[11px] text-[#2b2340]">
        <div className="flex items-center justify-between px-2 py-0.5 text-[9px] font-bold">
          <span>9:41</span>
          <span>▮▮▮</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function ChromeTop({ menuHl = false }: { menuHl?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-[#ddd] px-1.5 py-1">
      <div className="flex-1 truncate rounded-full bg-[#eef0f3] px-2 py-1 text-[9px]">
        {URL}
      </div>
      <span className="border border-[#2b2340] px-1 text-[8px] font-bold">
        1
      </span>
      <span
        className={`px-1 text-sm leading-none font-bold ${menuHl ? HL : ""}`}
      >
        ⋮
      </span>
    </div>
  );
}

function SafariBottom({ shareHl = false }: { shareHl?: boolean }) {
  return (
    <div className="flex flex-col gap-1 border-t border-[#ddd] bg-[#f6f6f8] px-2 pt-1 pb-2">
      <div className="truncate rounded-lg bg-white px-2 py-1 text-center text-[9px] shadow-sm">
        {URL}
      </div>
      <div className="flex items-center justify-between px-1 text-[#1f6feb]">
        <span className="text-sm">‹</span>
        <span className="text-sm opacity-40">›</span>
        <span className={shareHl ? `${HL} p-0.5` : ""}>
          <ShareIcon />
        </span>
        <span className="text-[10px]">▢</span>
        <span
          className={`text-[10px] font-bold ${shareHl ? "outline-2 outline-offset-2 outline-dashed outline-pink-ink" : ""}`}
        >
          •••
        </span>
      </div>
    </div>
  );
}

export function InstallArt({
  kind,
  ui,
  cancel,
}: {
  kind: ArtKind;
  ui: InstallText["ui"];
  cancel: string;
}) {
  if (kind.startsWith("desktop")) {
    return (
      <div className="mx-auto w-full max-w-[300px] border-[3px] border-[#2b2340] bg-white text-[10px] text-[#2b2340] shadow-[5px_5px_0_0_var(--shadow)]">
        <div className="flex items-center gap-1 border-b border-[#ddd] bg-[#eef0f3] px-2 py-1.5">
          <span className="size-2 rounded-full bg-[#ff5d73]" />
          <span className="size-2 rounded-full bg-[#ffb627]" />
          <span className="size-2 rounded-full bg-[#3ddc97]" />
          <div className="ml-2 flex flex-1 items-center justify-between rounded-full bg-white px-2 py-0.5">
            <span className="truncate">{URL}</span>
            <span
              className={
                kind === "desktop-icon" ? `${HL} px-0.5` : "opacity-70"
              }
            >
              <InstallIcon />
            </span>
          </div>
          <span className="px-1 font-bold">⋮</span>
        </div>
        <div className="relative flex h-[150px]">
          <MiniApp />
          {kind === "desktop-window" && (
            <div className="absolute inset-0 grid place-items-center bg-black/30">
              <div className="w-[85%] border-2 border-[#2b2340] bg-white p-2">
                <p className="font-bold">Indie Birthday</p>
                <p className="opacity-70">{URL}</p>
                <div className="mt-2 flex justify-end gap-2">
                  <span className="px-2 py-0.5">{cancel}</span>
                  <span
                    className={`bg-[#1f6feb] px-2 py-0.5 font-bold text-white ${HL}`}
                  >
                    {ui.install}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (kind === "home") {
    const apps = [
      "#4cc9f0",
      "#3ddc97",
      "#ffb627",
      "#b48cf2",
      "#ff9e7a",
      "#5b8def",
      "#2ec4b6",
    ];
    return (
      <Phone>
        <div className="grid flex-1 grid-cols-4 content-start gap-x-2 gap-y-3 bg-[linear-gradient(160deg,#b48cf2,#4cc9f0)] p-3">
          {apps.map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <span
                className="size-8 rounded-lg border-2 border-white/60"
                style={{ background: c }}
              />
              <span className="h-1 w-6 rounded bg-white/60" />
            </div>
          ))}
          <div className="flex flex-col items-center gap-0.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/apple-touch-icon.png"
              alt=""
              width={32}
              height={32}
              className={`pixelated size-8 rounded-lg ${HL}`}
            />
            <span className="w-12 truncate text-center text-[7px] font-bold text-white">
              Indie Birthday
            </span>
          </div>
        </div>
      </Phone>
    );
  }

  if (kind.startsWith("android")) {
    return (
      <Phone>
        <ChromeTop menuHl={kind === "android-menu"} />
        <div className="relative flex flex-1">
          <MiniApp />
          {kind === "android-sheet" && (
            <div className="absolute top-0 right-0 w-[78%] border border-[#ccc] bg-white py-1 shadow-lg">
              {ui.androidOther.map((o) => (
                <p key={o} className="truncate px-2 py-1">
                  {o}
                </p>
              ))}
              <p className={`mx-1 truncate px-1 py-1 font-bold ${HL}`}>
                {ui.addHome}
              </p>
              <p className="truncate px-2 py-1 opacity-60">{ui.installApp}</p>
            </div>
          )}
          {kind === "android-confirm" && (
            <div className="absolute inset-0 grid place-items-center bg-black/40">
              <div className="w-[88%] rounded-lg bg-white p-2.5">
                <p className="mb-2 font-bold">{ui.installApp}</p>
                <div className="flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/icons/icon-192.png"
                    alt=""
                    width={24}
                    height={24}
                    className="pixelated"
                  />
                  <span>Indie Birthday</span>
                </div>
                <div className="mt-3 flex justify-end gap-2 text-[#1f6feb]">
                  <span className="px-1">{cancel}</span>
                  <span className={`px-1 font-bold ${HL}`}>{ui.install}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </Phone>
    );
  }

  // iPhone
  return (
    <Phone>
      <div className="relative flex flex-1 flex-col">
        <MiniApp />
        {kind === "ios-sheet" && (
          <div className="absolute inset-x-0 bottom-0 rounded-t-xl bg-[#f2f2f7] px-2 pt-2 pb-3 shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
            <div className="mb-2 flex items-center gap-2 rounded-lg bg-white p-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/icon-192.png"
                alt=""
                width={20}
                height={20}
                className="pixelated"
              />
              <span className="truncate text-[9px]">{URL}</span>
            </div>
            <div className="divide-y divide-[#e5e5ea] rounded-lg bg-white">
              {ui.iosOther.map((o) => (
                <p key={o} className="truncate px-2 py-1.5">
                  {o}
                </p>
              ))}
              <p
                className={`flex items-center justify-between gap-1 px-2 py-1.5 font-bold ${HL}`}
              >
                <span className="truncate">{ui.iosAddHome}</span>
                <PlusSquare />
              </p>
            </div>
          </div>
        )}
        {kind === "ios-confirm" && (
          <div className="absolute inset-0 flex flex-col bg-[#f2f2f7]">
            <div className="flex items-center justify-between px-2 py-1.5 text-[#1f6feb]">
              <span>{cancel}</span>
              <span className={`font-bold ${HL} px-0.5`}>{ui.iosAdd}</span>
            </div>
            <div className="mx-2 flex items-center gap-2 rounded-lg bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/apple-touch-icon.png"
                alt=""
                width={34}
                height={34}
                className="pixelated rounded-lg"
              />
              <div className="min-w-0">
                <p className="font-bold">Indie Birthday</p>
                <p className="truncate text-[9px] opacity-60">{URL}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      {(kind === "ios-open" || kind === "ios-share") && (
        <SafariBottom shareHl={kind === "ios-share"} />
      )}
    </Phone>
  );
}
