import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Shell } from "@/components/shell";
import { areas, downloads } from "@/lib/content";

export const Route = createFileRoute("/levensgebieden")({
  head: () => ({ meta: [{ title: "Vijf levensgebieden — De Duizendpoot" }] }),
  component: Page,
});

function Page() {
  const sheet = downloads.find((item) => item.title.startsWith("De vijf"));
  return (
    <Shell>
      <PageHero
        kicker="Begeleiding"
        title="Vijf levensgebieden, één plan."
        lede="De Duizendpoot begeleidt niet ‘een probleem’, maar kijkt waar het dagelijks leven vastloopt. Het officiële blad staat als download."
        image="/media/handen.jpg"
        alt="Kaarten die een week in kleine stukken verdelen"
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 md:grid-cols-2">
        {areas.map((area) => (
          <article key={area.n} className="rounded-3xl bg-cream p-6">
            <p className="font-display text-4xl text-copper">{area.n}</p>
            <h2 className="mt-2 text-3xl text-moss">{area.title}</h2>
            <p className="mt-3 text-mute">{area.text}</p>
          </article>
        ))}
        <article className="rounded-3xl bg-moss p-6 text-cream md:col-span-2">
          <h2 className="text-3xl">Het blad zelf</h2>
          <p className="mt-3 max-w-2xl text-sand">
            De namen hierboven volgen de begeleiding zoals de praktijk die beschrijft:
            dagstructuur, zelfredzaamheid, netwerk en meedoen. De precieze indeling
            staat in het document De vijf levensgebieden.
          </p>
          {sheet ? (
            <a href={sheet.href} className="mt-5 inline-block rounded-full bg-cream px-5 py-3 text-sm font-medium text-moss">
              Open het document
            </a>
          ) : null}
          <Link to="/begeleiding" className="ml-3 text-sm text-sand">
            Terug naar begeleiding
          </Link>
        </article>
      </section>
      <div className="h-8" />
    </Shell>
  );
}
