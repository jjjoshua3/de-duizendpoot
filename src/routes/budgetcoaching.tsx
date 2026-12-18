import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Shell } from "@/components/shell";

export const Route = createFileRoute("/budgetcoaching")({
  head: () => ({ meta: [{ title: "Budgetcoaching — De Duizendpoot" }] }),
  component: Page,
});

const steps = [
  "Kennismaking, gratis. Drie dagen later bellen we of u verder wilt.",
  "Intake: overeenkomst, en daarna inkomen, vaste lasten, achterstanden en schulden. Neem de administratie mee.",
  "Binnen zes weken een budgetplan. Dat plan wordt bijgesteld zolang het traject loopt.",
  "Coaching volgens de overeenkomst. Hoe vaak u elkaar ziet, staat daarin.",
];

function Page() {
  return (
    <Shell>
      <PageHero
        kicker="Budgetcoaching"
        title="Het overzicht terug, zonder de rekening uit handen te geven."
        lede="Voor wie tijdelijk of langer vastloopt in geldzaken, maar zelf wil blijven beslissen."
        image="/media/tafel.jpg"
        alt="Stille tafel met een leeg schrift en een kop thee"
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 md:grid-cols-12">
        <ol className="grid gap-3 md:col-span-7">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-4 rounded-3xl bg-cream p-5">
              <span className="font-display text-copper">0{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
        <aside className="md:col-span-5">
          <div className="rounded-3xl bg-foam p-6">
            <h2 className="text-2xl text-moss">Kosten</h2>
            <p className="mt-3 text-sm text-mute">
              De actuele bedragen staan in het kostenoverzicht budgetcoaching (versie 2502)
              en de specificatie van de werkzaamheden. Die pdf’s blijven de bron.
            </p>
            <Link to="/downloads" className="mt-4 inline-block text-sm font-medium text-copper">
              Naar de downloads
            </Link>
          </div>
          <img
            src="/media/millipede.jpg"
            alt="Detail van de koperen duizendpoot"
            className="mt-4 aspect-video w-full rounded-3xl object-cover"
          />
        </aside>
      </section>
    </Shell>
  );
}
