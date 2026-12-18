import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { Field, amsterdamClock, inputClass, useAmsterdamNow, useLocalList } from "@/components/forms";

export const Route = createFileRoute("/extra-geld-aanvragen")({
  head: () => ({
    meta: [
      { title: "Extra geld aanvragen — De Duizendpoot" },
      {
        name: "description",
        content:
          "Vraag extra geld aan voor een aankoop die niet uit het leefgeld betaald kan worden.",
      },
    ],
  }),
  component: ExtraGeld,
});

type Aanvraag = {
  id: string;
  naam: string;
  aankoop: string;
  bedrag: string;
  toelichting: string;
  wanneer: string;
  gemaaktOp: string;
};

const empty = { naam: "", aankoop: "", bedrag: "", toelichting: "", wanneer: "" };

function ExtraGeld() {
  const now = useAmsterdamNow();
  const clock = now ? amsterdamClock(now) : null;
  const { items, ready, save } = useLocalList<Aanvraag>("duizendpoot-extra-geld");
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<typeof empty>>({});
  const [done, setDone] = useState<Aanvraag | null>(null);

  function set<K extends keyof typeof empty>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate(part: 0 | 1) {
    const next: Partial<typeof empty> = {};
    if (part === 0 && form.naam.trim().length < 2) next.naam = "Vul uw naam in.";
    if (part === 1) {
      if (form.aankoop.trim().length < 3) next.aankoop = "Zeg kort wat u wilt kopen.";
      const amount = Number(form.bedrag.replace(",", "."));
      if (!form.bedrag || Number.isNaN(amount) || amount <= 0) next.bedrag = "Vul een bedrag in, bijvoorbeeld 24,50.";
      if (form.toelichting.trim().length < 8) next.toelichting = "Eén of twee zinnen zijn genoeg: waarvoor is het?";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit() {
    if (!validate(1)) {
      setStep(1);
      return;
    }
    const aanvraag: Aanvraag = {
      id: `DP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      ...form,
      gemaaktOp: new Date().toISOString(),
    };
    save([aanvraag, ...items].slice(0, 12));
    setDone(aanvraag);
    setForm(empty);
    setStep(0);
  }

  return (
    <Shell>
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="text-sm font-medium text-moss">Voor cliënten in bewind</p>
            <h1 className="mt-2 text-4xl text-ink md:text-5xl">Extra geld aanvragen</h1>
            <p className="mt-4 max-w-2xl text-mute">
              Voor een aankoop die niet uit het leefgeld kan. Vul in wat u nodig heeft,
              voor hoeveel, en waarom. Alleen bij genoeg saldo wordt het overgemaakt.
            </p>
          </div>
          <img
            src="/media/millipede.jpg"
            alt="De duizendpoot van de praktijk"
            className="aspect-video w-full object-cover md:col-span-4"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-12">
        <aside className="grid h-fit gap-4 lg:col-span-4">
          <div className="rounded-3xl bg-moss p-5 text-cream">
            <p className="text-sm text-sand">Nu in Nederland</p>
            <p className="mt-1 font-display text-3xl">{clock ? clock.clock : "··:··"}</p>
            <p className="mt-3 text-sm text-sand">{clock ? clock.message : "De klok wordt geladen."}</p>
          </div>
          <ol className="grid gap-3 text-sm">
            {[
              "U vult in wat u wilt kopen, hoeveel het kost, en waarom het niet uit het leefgeld kan.",
              "Insturen vóór 08:00: dezelfde werkdag vóór 12:30 bekeken.",
              "Er wordt alleen overgemaakt als er genoeg geld is, in de vrije ruimte of een doelreservering.",
            ].map((line, index) => (
              <li key={line} className="rounded-3xl border border-line bg-cream p-4">
                <span className="font-display text-copper">0{index + 1}</span>
                <p className="mt-1">{line}</p>
              </li>
            ))}
          </ol>
          <img
            src="/media/tafel.jpg"
            alt="Overzichtelijke tafel: schrift, thee en een plant"
            className="hidden aspect-video w-full object-cover lg:block"
          />
        </aside>

        <div className="lg:col-span-8">
          {done ? (
            <div className="rounded-3xl border border-line bg-cream p-6 md:p-8">
              <p className="text-sm text-copper">Bewaard op dit apparaat</p>
              <h2 className="mt-2 text-4xl text-moss">Aanvraag {done.id}</h2>
              <p className="mt-3 text-mute">
                {done.naam} vraagt € {done.bedrag} voor {done.aankoop}. In deze demo gaat er
                niets naar het kantoor en wordt er geen geld overgemaakt.
              </p>
              <button
                type="button"
                className="mt-6 rounded-full bg-moss px-5 py-3 text-sm font-medium text-cream"
                onClick={() => setDone(null)}
              >
                Nieuwe aanvraag
              </button>
            </div>
          ) : (
            <form
              className="rounded-3xl border border-line bg-cream p-6 md:p-8"
              onSubmit={(event) => {
                event.preventDefault();
                if (step === 0 && validate(0)) setStep(1);
                else if (step === 1 && validate(1)) setStep(2);
                else if (step === 2) submit();
              }}
            >
              <div className="flex gap-2" aria-hidden="true">
                {["Wie", "De aankoop", "Controle"].map((label, index) => (
                  <span
                    key={label}
                    className={
                      index === step
                        ? "rounded-full bg-copper px-3 py-1 text-xs text-cream"
                        : "rounded-full bg-sand px-3 py-1 text-xs text-mute"
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>

              {step === 0 ? (
                <div className="mt-6 grid gap-5">
                  <h2 className="text-3xl text-moss">Wie vraagt het aan?</h2>
                  <Field label="Uw naam" error={errors.naam}>
                    {(id, describedBy) => (
                      <input
                        id={id}
                        aria-describedby={describedBy}
                        aria-invalid={Boolean(errors.naam)}
                        className={inputClass}
                        value={form.naam}
                        autoComplete="name"
                        onChange={(event) => set("naam", event.target.value)}
                      />
                    )}
                  </Field>
                  <Field label="Wanneer heeft u het nodig?" hint="Een datum helpt, maar mag leeg blijven.">
                    {(id) => (
                      <input
                        id={id}
                        type="date"
                        className={inputClass}
                        value={form.wanneer}
                        onChange={(event) => set("wanneer", event.target.value)}
                      />
                    )}
                  </Field>
                </div>
              ) : null}

              {step === 1 ? (
                <div className="mt-6 grid gap-5">
                  <h2 className="text-3xl text-moss">Wat wilt u aanschaffen?</h2>
                  <Field label="De aankoop" error={errors.aankoop} hint="Bijvoorbeeld: winterjas, bril, schoolspullen.">
                    {(id, describedBy) => (
                      <input
                        id={id}
                        aria-describedby={describedBy}
                        aria-invalid={Boolean(errors.aankoop)}
                        className={inputClass}
                        value={form.aankoop}
                        onChange={(event) => set("aankoop", event.target.value)}
                      />
                    )}
                  </Field>
                  <Field label="Bedrag in euro" error={errors.bedrag}>
                    {(id, describedBy) => (
                      <input
                        id={id}
                        inputMode="decimal"
                        aria-describedby={describedBy}
                        aria-invalid={Boolean(errors.bedrag)}
                        className={inputClass}
                        placeholder="0,00"
                        value={form.bedrag}
                        onChange={(event) => set("bedrag", event.target.value)}
                      />
                    )}
                  </Field>
                  <Field label="Waarom kan dit niet uit het leefgeld?" error={errors.toelichting}>
                    {(id, describedBy) => (
                      <textarea
                        id={id}
                        rows={4}
                        aria-describedby={describedBy}
                        aria-invalid={Boolean(errors.toelichting)}
                        className={inputClass}
                        value={form.toelichting}
                        onChange={(event) => set("toelichting", event.target.value)}
                      />
                    )}
                  </Field>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="mt-6">
                  <h2 className="text-3xl text-moss">Klopt dit?</h2>
                  <dl className="mt-4 grid gap-3 text-sm">
                    {[
                      ["Naam", form.naam],
                      ["Aankoop", form.aankoop],
                      ["Bedrag", `€ ${form.bedrag}`],
                      ["Nodig op", form.wanneer || "zo snel als het kan"],
                      ["Toelichting", form.toelichting],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl bg-paper px-4 py-3">
                        <dt className="text-mute">{label}</dt>
                        <dd className="mt-1">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              <div className="mt-8 flex flex-wrap gap-3">
                {step > 0 ? (
                  <button
                    type="button"
                    className="rounded-full border border-line px-5 py-3 text-sm"
                    onClick={() => setStep((value) => value - 1)}
                  >
                    Terug
                  </button>
                ) : null}
                <button type="submit" className="rounded-full bg-copper px-5 py-3 text-sm font-medium text-cream">
                  {step === 2 ? "Aanvraag bewaren" : "Verder"}
                </button>
              </div>
            </form>
          )}

          <section className="mt-8">
            <h2 className="text-2xl text-moss">Aanvragen op dit apparaat</h2>
            {!ready ? <p className="mt-2 text-sm text-mute">Laden…</p> : null}
            {ready && items.length === 0 ? (
              <p className="mt-2 text-sm text-mute">Nog geen aanvraag opgeslagen.</p>
            ) : (
              <ul className="mt-3 grid gap-2">
                {items.map((item) => (
                  <li key={item.id} className="flex items-baseline justify-between gap-3 rounded-2xl bg-sand px-4 py-3 text-sm">
                    <span>
                      <span className="font-medium">{item.id}</span>
                      <span className="text-mute"> · {item.aankoop}</span>
                    </span>
                    <span>€ {item.bedrag}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </section>
    </Shell>
  );
}
