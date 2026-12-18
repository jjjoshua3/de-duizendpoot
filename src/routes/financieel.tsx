import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Shell, Notice } from "@/components/shell";

export const Route = createFileRoute("/financieel")({
  head: () => ({ meta: [{ title: "Financiële ondersteuning — De Duizendpoot" }] }),
  component: Financieel,
});

function Financieel() {
  return (
    <Shell>
      <PageHero
        kicker="Financiële ondersteuning"
        title="Eerst overzicht. Dan rust."
        lede="Als ziekte, spanning of schulden de administratie te groot maken, zijn er twee trajecten: budgetcoaching of bewindvoering."
        image="/media/tafel.jpg"
        alt="Overzichtelijke tafel met schrift, thee en een plant"
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 md:grid-cols-2">
        <Link to="/budgetcoaching" className="rounded-3xl border border-line bg-cream p-6">
          <p className="text-sm text-copper">U houdt de regie</p>
          <h2 className="mt-2 text-3xl text-moss">Budgetcoaching</h2>
          <p className="mt-3 text-mute">
            Samen de inkomsten, lasten en achterstanden op een rij. U leert het budget
            zelf te voeren. De Duizendpoot beheert uw rekeningen niet.
          </p>
        </Link>
        <Link to="/bewindvoering" className="rounded-3xl border border-line bg-cream p-6">
          <p className="text-sm text-copper">De rechtbank beslist</p>
          <h2 className="mt-2 text-3xl text-moss">Bewindvoering</h2>
          <p className="mt-3 text-mute">
            De praktijk beheert inkomen en vermogen, betaalt de vaste lasten en maakt
            leefgeld over. Alleen als de kantonrechter het bewind uitspreekt.
          </p>
        </Link>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <Notice>
          Maatwerk betekent: samen bepalen welk van de twee past. Waar het kan, blijft
          zelfredzaamheid het uitgangspunt. Bewindvoering en ambulante begeleiding lopen
          niet tegelijk bij De Duizendpoot.
        </Notice>
      </section>
    </Shell>
  );
}
