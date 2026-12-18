import { useEffect, useId, useState } from "react";

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (id: string, describedBy?: string) => React.ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children(id, describedBy)}
      {hint ? (
        <p id={hintId} className="text-sm text-mute">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm text-alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const inputClass =
  "w-full rounded-2xl border border-line bg-cream px-4 py-3 text-base text-ink outline-none placeholder:text-mute/70";

export function useLocalList<T>(key: string) {
  const [items, setItems] = useState<T[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setItems(JSON.parse(raw) as T[]);
    } catch {
      setItems([]);
    }
    setReady(true);
  }, [key]);

  function save(next: T[]) {
    setItems(next);
    localStorage.setItem(key, JSON.stringify(next));
  }

  return { items, ready, save };
}

export function amsterdamClock(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = get("weekday");
  const hour = Number(get("hour"));
  const minute = get("minute");
  const workday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(weekday);
  const beforeEight = workday && hour < 8;
  const label = new Intl.DateTimeFormat("nl-NL", {
    timeZone: "Europe/Amsterdam",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
  return {
    label,
    beforeEight,
    clock: `${hour.toString().padStart(2, "0")}:${minute}`,
    message: beforeEight
      ? "Het is vóór 08:00 op een werkdag. Een aanvraag die nu binnenkomt, wordt dezelfde werkdag vóór 12:30 bekeken — alleen als er genoeg geld is."
      : "Het is na 08:00, of geen werkdag. Deze aanvraag schuift door naar de eerstvolgende werkdag en wordt dan vóór 12:30 bekeken, mits er saldo is.",
  };
}

export function useAmsterdamNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}
