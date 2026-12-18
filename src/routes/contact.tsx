import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Field, inputClass, useLocalList } from "@/components/forms";
import { Shell } from "@/components/shell";
import { practice } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Kennismaking — De Duizendpoot" }] }),
  component: Contact,
});

type Bericht = {
  id: string;
  naam: string;
  bereikbaar: string;
  gemeente: string;
  voor: string;
  lijn: string;
  vraag: string;
};

const tracks = ["Weet ik nog niet", "Ambulante begeleiding", "Budgetcoaching", "Bewindvoering", "Mentorschap"];
const audiences = ["Een kind", "Een jongere", "Een volwassene", "Een gezin", "Ikzelf"];

function Contact() {
  const { items, save } = useLocalList<Bericht>("duizendpoot-contact");
  const [naam, setNaam] = useState("");
  const [bereikbaar, setBereikbaar] = useState("");
  const [gemeente, setGemeente] = useState("");
  const [voor, setVoor] = useState(audiences[4]);
  const [lijn, setLijn] = useState(tracks[0]);
  const [vraag, setVraag] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<Bericht | null>(null);

  return (
    <Shell>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-sm text-copper">Kennismaking</p>
          <h1 className="mt-2 text-4xl text-moss md:text-5xl">Een uur, vrijblijvend, het liefst bij u thuis.</h1>
          <p className="mt-4 text-mute">
            Binnen twee werkdagen een afspraak. Het gesprek duurt ongeveer een uur en kost niets.
            Drie dagen later hoort u of u verder wilt.
          </p>
          <img
            src="/media/kantoor.jpg"
            alt="Het praktijkhoekje in ochtendlicht"
            className="mt-6 aspect-video w-full rounded-3xl object-cover"
          />
          <address className="mt-4 text-sm not-italic text-mute">
            {practice.person}
            <br />
            {practice.street}, {practice.postcode} {practice.place}
            <br />
            KvK {practice.kvk}
          </address>
        </div>
        <div className="md:col-span-7">
          {sent ? (
            <div className="rounded-3xl bg-cream p-6">
              <h2 className="text-3xl text-moss">Bericht {sent.id} staat hier.</h2>
              <p className="mt-3 text-mute">
                Het is niet verstuurd naar de praktijk. Bewaar het, of gebruik het als
                klad voor een echt gesprek. Op dit apparaat blijven de laatste berichten staan.
              </p>
              <button type="button" className="mt-5 rounded-full bg-moss px-5 py-3 text-sm text-cream" onClick={() => setSent(null)}>
                Nog een bericht
              </button>
            </div>
          ) : (
            <form
              className="grid gap-5 rounded-3xl border border-line bg-cream p-6"
              onSubmit={(event) => {
                event.preventDefault();
                if (naam.trim().length < 2 || vraag.trim().length < 12) {
                  setError("Naam en een korte vraag zijn nodig. Twaalf tekens is genoeg voor de vraag.");
                  return;
                }
                const bericht: Bericht = {
                  id: `KM-${Math.floor(1000 + Math.random() * 9000)}`,
                  naam,
                  bereikbaar,
                  gemeente,
                  voor,
                  lijn,
                  vraag,
                };
                save([bericht, ...items].slice(0, 8));
                setSent(bericht);
                setError("");
                setNaam("");
                setVraag("");
              }}
            >
              <h2 className="text-2xl text-moss">Vertel kort waar het over gaat</h2>
              <Field label="Naam">
                {(id) => (
                  <input id={id} className={inputClass} value={naam} autoComplete="name" onChange={(event) => setNaam(event.target.value)} />
                )}
              </Field>
              <Field label="Telefoon of e-mail" hint="Niet verplicht in deze demo.">
                {(id) => (
                  <input id={id} className={inputClass} value={bereikbaar} onChange={(event) => setBereikbaar(event.target.value)} />
                )}
              </Field>
              <Field label="Gemeente">
                {(id) => (
                  <input id={id} className={inputClass} value={gemeente} onChange={(event) => setGemeente(event.target.value)} />
                )}
              </Field>
              <fieldset className="grid gap-2">
                <legend className="text-sm font-medium">Voor wie</legend>
                <div className="flex flex-wrap gap-2">
                  {audiences.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setVoor(item)}
                      className={item === voor ? "rounded-full bg-moss px-4 py-2 text-sm text-cream" : "rounded-full bg-sand px-4 py-2 text-sm"}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>
              <Field label="Welke lijn denkt u nodig te hebben?">
                {(id) => (
                  <select id={id} className={inputClass} value={lijn} onChange={(event) => setLijn(event.target.value)}>
                    {tracks.map((track) => (
                      <option key={track}>{track}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label="Uw vraag">
                {(id) => (
                  <textarea id={id} rows={5} className={inputClass} value={vraag} onChange={(event) => setVraag(event.target.value)} />
                )}
              </Field>
              {error ? <p className="text-sm text-alert">{error}</p> : null}
              <button type="submit" className="rounded-full bg-copper px-5 py-3 text-sm font-medium text-cream">
                Bewaar op dit apparaat
              </button>
            </form>
          )}
        </div>
      </section>
    </Shell>
  );
}
