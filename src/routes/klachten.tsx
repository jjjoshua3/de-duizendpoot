import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Field, inputClass, useLocalList } from "@/components/forms";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/klachten")({
  head: () => ({ meta: [{ title: "Klacht — De Duizendpoot" }] }),
  component: Klacht,
});

type KlachtItem = { id: string; naam: string; rol: string; onderwerp: string; tekst: string };

function Klacht() {
  const { save, items } = useLocalList<KlachtItem>("duizendpoot-klachten");
  const [naam, setNaam] = useState("");
  const [rol, setRol] = useState("Cliënt");
  const [onderwerp, setOnderwerp] = useState("");
  const [tekst, setTekst] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<string | null>(null);

  return (
    <Shell>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
        <div>
          <p className="text-sm text-copper">Klachten</p>
          <h1 className="mt-2 text-4xl text-moss md:text-5xl">Liever een gesprek dan een dossier vol boosheid.</h1>
          <div className="mt-5 grid gap-3 text-mute">
            <p>
              De praktijk wil van een klacht leren. Het liefst in een persoonlijk gesprek.
              Tijdens dat gesprek ontvangt u het klachtenreglement. Het reglement staat ook
              bij de downloads en wordt op verzoek toegestuurd.
            </p>
            <p>
              In het jaarverslag, vóór 1 juni, staat of er klachten waren, of die naar
              tevredenheid zijn afgehandeld, en of de werkwijze is aangepast. Incidenten
              bij de Inspectie Gezondheidszorg en Jeugd worden daar ook genoemd.
            </p>
            <p>
              Bij jeugdhulp kunt u ook terecht bij Jeugdstem, 088 555 1000. Dat is
              onafhankelijk van de praktijk.
            </p>
          </div>
          <img
            src="/media/millipede.jpg"
            alt="De duizendpoot, rustig in beeld"
            className="mt-6 aspect-video w-full rounded-3xl object-cover"
          />
        </div>
        <form
          className="grid h-fit gap-5 rounded-3xl border border-line bg-cream p-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (naam.trim().length < 2 || onderwerp.trim().length < 3 || tekst.trim().length < 12) {
              setError("Naam, onderwerp en een korte toelichting zijn nodig.");
              return;
            }
            const id = `KL-${Math.floor(1000 + Math.random() * 9000)}`;
            save([{ id, naam, rol, onderwerp, tekst }, ...items].slice(0, 8));
            setSent(id);
            setError("");
          }}
        >
          {sent ? (
            <div>
              <h2 className="text-3xl text-moss">Vastgelegd als {sent}</h2>
              <p className="mt-3 text-sm text-mute">
                Alleen op dit apparaat. Er is niemand gemaild. Gebruik de tekst gerust
                als voorbereiding op een echt gesprek.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl text-moss">Wat speelt er?</h2>
              <Field label="Naam">
                {(id) => <input id={id} className={inputClass} value={naam} onChange={(event) => setNaam(event.target.value)} />}
              </Field>
              <Field label="U bent">
                {(id) => (
                  <select id={id} className={inputClass} value={rol} onChange={(event) => setRol(event.target.value)}>
                    {["Cliënt", "Ouder of verwant", "Hulpverlener", "Anders"].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label="Onderwerp">
                {(id) => (
                  <input id={id} className={inputClass} value={onderwerp} onChange={(event) => setOnderwerp(event.target.value)} />
                )}
              </Field>
              <Field label="Toelichting">
                {(id) => (
                  <textarea id={id} rows={6} className={inputClass} value={tekst} onChange={(event) => setTekst(event.target.value)} />
                )}
              </Field>
              {error ? <p className="text-sm text-alert">{error}</p> : null}
              <button type="submit" className="rounded-full bg-moss px-5 py-3 text-sm font-medium text-cream">
                Bewaar de klacht lokaal
              </button>
            </>
          )}
        </form>
      </section>
    </Shell>
  );
}
