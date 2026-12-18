import { createFileRoute, Link } from "@tanstack/react-router";
import { Notice, PageHero, Shell } from "@/components/shell";

export const Route = createFileRoute("/bewindvoering")({
  head: () => ({ meta: [{ title: "Bewindvoering — De Duizendpoot" }] }),
  component: Page,
});

function Page() {
  return (
    <Shell>
      <PageHero
        kicker="Bewindvoering"
        title="Iemand die de rekeningen draagt, zodat u weer lucht krijgt."
        lede="Als u uw financiële belangen niet meer behoorlijk kunt waarnemen, kan de kantonrechter een bewindvoerder benoemen."
        image="/media/kantoor.jpg"
        alt="Praktijkruimte met mappen en ochtendlicht"
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-10 md:grid-cols-3">
        {[
          ["Beheerrekening", "Inkomen komt hier binnen. Vaste lasten gaan hier vanaf. U kunt hier zelf geen geld opnemen."],
          ["Leefgeld", "Elke week, op een vaste dag, een afgesproken bedrag. Voor eten, kleding en wat u zelf kiest."],
          ["Extra geld", "Iets dat niet uit het leefgeld kan. Aanvragen vóór 08:00, dezelfde werkdag een antwoord als er saldo is."],
        ].map(([title, text]) => (
          <article key={title} className="rounded-3xl border border-line bg-cream p-5">
            <h2 className="text-2xl text-moss">{title}</h2>
            <p className="mt-2 text-sm text-mute">{text}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-16">
        <p className="max-w-3xl text-mute">
          In de eerste maanden worden instanties aangeschreven, toeslagen gecheckt en
          schulden in kaart gebracht. Lukt een betalingsregeling niet, dan volgt
          aanmelding bij de schuldhulp van de gemeente. U ziet de transacties in Onview.
          Elk jaar gaat een rekening en verantwoording naar de rechtbank. U kunt tekenen
          voordat die de deur uit gaat.
        </p>
        <Notice>
          Het bewind stopt alleen via de kantonrechter, of bij overlijden of curatele.
          Tarieven staan in het kostenoverzicht bewindvoering. Griffiekosten van de
          rechtbank zijn € 86.
        </Notice>
        <div className="flex flex-wrap gap-3">
          <Link to="/extra-geld-aanvragen" className="rounded-full bg-copper px-5 py-3 text-sm font-medium text-cream">
            Extra geld aanvragen
          </Link>
          <Link to="/werkwijze/$fase" params={{ fase: "opstart" }} className="rounded-full border border-line px-5 py-3 text-sm font-medium">
            Hoe de opstart werkt
          </Link>
        </div>
      </section>
    </Shell>
  );
}
