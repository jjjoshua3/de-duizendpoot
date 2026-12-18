import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { phaseById, phases } from "@/lib/content";

export const Route = createFileRoute("/werkwijze_/$fase")({
  head: ({ params }) => {
    const phase = phaseById(params.fase);
    return { meta: [{ title: phase ? `${phase.title} — De Duizendpoot` : "Werkwijze — De Duizendpoot" }] };
  },
  component: PhasePage,
});

function PhasePage() {
  const { fase } = Route.useParams();
  const phase = phaseById(fase);

  return (
    <Shell>
      {!phase ? (
        <section className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="text-4xl text-moss">Deze fase bestaat niet.</h1>
          <Link to="/werkwijze" className="mt-4 inline-block text-copper">
            Terug naar de werkwijze
          </Link>
        </section>
      ) : (
        <article className="mx-auto max-w-3xl px-4 py-12">
          <p className="text-sm text-copper">Fase {phase.n} van 05</p>
          <h1 className="mt-2 text-4xl text-moss md:text-6xl">{phase.title}</h1>
          <p className="mt-5 text-lg text-mute">{phase.lede}</p>
          <div className="mt-8 grid gap-8">
            {phase.blocks.map((block) => (
              <section key={block.heading ?? block.paragraphs[0]}>
                {block.heading ? <h2 className="text-2xl text-moss">{block.heading}</h2> : null}
                <div className="mt-3 grid gap-3 text-mute">
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <nav className="mt-10 flex flex-wrap gap-2" aria-label="Andere fases">
            {phases.map((item) => (
              <Link
                key={item.id}
                to="/werkwijze/$fase"
                params={{ fase: item.id }}
                className={
                  item.id === phase.id
                    ? "rounded-full bg-moss px-4 py-2 text-sm text-cream"
                    : "rounded-full bg-sand px-4 py-2 text-sm"
                }
              >
                {item.n} {item.title}
              </Link>
            ))}
          </nav>
        </article>
      )}
    </Shell>
  );
}
