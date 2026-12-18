import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Shell } from "@/components/shell";
import { downloadGroups, downloads } from "@/lib/content";

export const Route = createFileRoute("/downloads")({
  head: () => ({ meta: [{ title: "Downloads — De Duizendpoot" }] }),
  component: Page,
});

function Page() {
  return (
    <Shell>
      <PageHero
        kicker="Documenten"
        title="De papieren, gewoon leesbaar."
        lede="Werkwijze, tarieven, privacy, klachten en specificaties. Dit zijn de bestanden van de praktijk, zoals ze ook op de bestaande site staan."
        image="/media/kantoor.jpg"
        alt="Stapel kraftmappen op een eiken bureau"
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16">
        {downloadGroups.map((group) => (
          <div key={group}>
            <h2 className="text-2xl text-moss">{group}</h2>
            <ul className="mt-3 divide-y divide-line rounded-3xl border border-line bg-cream">
              {downloads
                .filter((item) => item.group === group)
                .map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-sand">
                      <span>
                        <span className="block font-medium">{item.title}</span>
                        <span className="text-sm text-mute">{item.note}</span>
                      </span>
                      <span className="text-sm text-copper">Pdf</span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
    </Shell>
  );
}
