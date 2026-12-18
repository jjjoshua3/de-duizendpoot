import { useEffect, useState } from "react";

function Mark() {
  return (
    <svg viewBox="0 0 64 40" className="h-7 w-10" aria-hidden="true">
      <path d="M8 22c6-8 10-8 16 0s10 8 16 0 10-8 16 0" fill="none" stroke="#00bed2" strokeWidth="3" strokeLinecap="round" />
      <circle cx="10" cy="20" r="3.2" fill="#e5eeef" />
      <path d="M12 24v7M20 18v8M28 22v8M36 16v8M46 24v7M54 18v7" fill="none" stroke="#e5eeef" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

const DISMISS_KEY = "dp-install-dismiss";

export function InstallCard() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [open, setOpen] = useState(false);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) return;
    if (localStorage.getItem(DISMISS_KEY) === "1") return;
    const apple = /iphone|ipad|ipod/i.test(navigator.userAgent);
    setIos(apple);
    setOpen(true);
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
      setOpen(true);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    if (import.meta.env.PROD && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!open) return null;

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, "1");
    setOpen(false);
  }

  async function install() {
    if (!prompt) return;
    await prompt.prompt();
    const choice = await prompt.userChoice;
    setPrompt(null);
    if (choice.outcome === "accepted") setInstalled(true);
  }

  return (
    <aside className="fixed right-4 bottom-4 z-50 w-80 max-w-full border border-line bg-cream p-4">
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center bg-moss">
          <Mark />
        </span>
        <div>
          <p className="text-xs font-medium tracking-wide text-moss uppercase">Installeren</p>
          <h2 className="mt-1 text-lg text-ink">De Duizendpoot op uw beginscherm</h2>
        </div>
      </div>
      {installed ? (
        <p className="mt-3 text-sm text-mute">De app staat klaar. Open hem vanaf het beginscherm.</p>
      ) : ios ? (
        <ol className="mt-3 grid gap-1 text-sm text-mute">
          <li>1. Tik op deel in Safari.</li>
          <li>2. Kies “Zet op beginscherm”.</li>
          <li>3. Bevestig met “Voeg toe”.</li>
        </ol>
      ) : prompt ? (
        <p className="mt-3 text-sm text-mute">
          Eén tik. Daarna opent de praktijk als een app, met het teal icoon.
        </p>
      ) : (
        <p className="mt-3 text-sm text-mute">
          Open het browsermenu en kies “App installeren” of “Zet op beginscherm”.
        </p>
      )}
      <div className="mt-4 flex gap-2">
        {prompt && !installed ? (
          <button type="button" onClick={install} className="bg-moss px-4 py-2 text-sm font-medium text-cream">
            Installeer
          </button>
        ) : null}
        <button type="button" onClick={dismiss} className="border border-line px-4 py-2 text-sm">
          Niet nu
        </button>
      </div>
    </aside>
  );
}
