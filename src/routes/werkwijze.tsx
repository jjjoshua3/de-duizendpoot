import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Shell } from "@/components/shell";
import { phases } from "@/lib/content";

export const Route = createFileRoute("/werkwijze")({
  head: () => ({ meta: [{ title: "Werkwijze — De Duizendpoot" }] }),
  component: Page,
});

const marks = [
  "Open, cliëntgericht, bewogen en deskundig",
  "Respectvol, zorgvuldig, creatief en divers",
  "Holistisch: lichaam, psyche en omgeving horen bij elkaar",
  "Dossierinzage, privacyverklaring en een register van verwerkingen",
  "Geen belangenverstrengeling",
  "Jaarverslag vóór 1 juni, inclusief klachten en incidenten",
];

function Page() {
  return (
    <Shell>
      <PageHero
        kicker="Werkwijze"
        title="Vijf fases. Geen verrassingen."
        lede="Een begeleidingstraject en een ondersteuningstraject lopen allebei dezelfde vijf stappen. Klik een fase aan voor wat er precies gebeurt."
        image="/media/handen.jpg"
        alt="Handen die een weekindeling ordenen met kaarten"
      />
      <section className="mx-auto grid max-w-6xl gap-3 px-4 pb-10">
        {phases.map((phase) => (
          <Link
            key={phase.id}
            to="/werkwijze/$fase"
            params={{ fase: phase.id }}
            className="grid gap-2 rounded-3xl border border-line bg-cream p-5 md:grid-cols-12 md:items-center"
          >
            <span className="font-display text-3xl text-copper md:col-span-1">{phase.n}</span>
            <span className="md:col-span-4">
              <span className="block font-display text-2xl text-moss">{phase.title}</span>
            </span>
            <span className="text-sm text-mute md:col-span-7">{phase.lede}</span>
          </Link>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl text-moss">Professioneel en betrouwbaar</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {marks.map((mark) => (
            <li key={mark} className="rounded-3xl bg-foam px-5 py-4 text-sm">{mark}</li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
