import { createFileRoute, Link } from "@tanstack/react-router";
import { Notice, PageHero, Shell } from "@/components/shell";

export const Route = createFileRoute("/gemeenten")({
  head: () => ({ meta: [{ title: "Gemeenten en vergoeding — De Duizendpoot" }] }),
  component: Page,
});

function Page() {
  return (
    <Shell>
      <PageHero
        kicker="Werkgebied"
        title="Friesland, Groningen en Drenthe."
        lede="De praktijk werkt in drie provincies. Een contract met de gemeente maakt uit of begeleiding als zorg in natura kan."
        image="/media/heide.jpg"
        alt="Heidelandschap in de vroege ochtend"
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 md:grid-cols-2">
        <article className="rounded-3xl bg-cream p-6">
          <h2 className="text-2xl text-moss">Zorg in natura, jong en oud</h2>
          <p className="mt-3 text-sm text-mute">
            Gecontracteerd in de OWO-gemeenten en de 8KTD-gemeenten. Met een beschikking
            van het gebiedsteam regelen gemeente en praktijk de bekostiging.
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {["Ooststellingwerf", "Weststellingwerf", "Opsterland", "Achtkarspelen", "Tytsjerksteradiel"].map((name) => (
              <li key={name} className="rounded-2xl bg-foam px-4 py-3">{name}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl bg-cream p-6">
          <h2 className="text-2xl text-moss">Alleen jeugd en ouders</h2>
          <p className="mt-3 text-sm text-mute">
            In Smallingerland en Heerenveen is De Duizendpoot gecontracteerd voor
            begeleiding aan kinderen, jongeren en hun ouders. Voor volwassenen daar
            geldt een pgb of eigen betaling.
          </p>
          <p className="mt-4 text-sm text-mute">
            Met de wethouder van Leeuwarden, namens Sociaal Domein Fryslân, is het
            contract voor specialistische jeugdhulp getekend. Daardoor kan begeleiding
            via zorg in natura voor kinderen, jongeren en ouders uit Heerenveen,
            Ooststellingwerf, Weststellingwerf, Opsterland en Smallingerland.
          </p>
        </article>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <Notice>
          Woont u in een gemeente zonder contract, en is er wel een beschikking? Dan kan
          De Duizendpoot via een persoonsgebonden budget, of u bekostigt een korte vraag
          zelf. Kennismaken blijft gratis.{" "}
          <Link to="/contact" className="font-medium text-moss">Plan een gesprek</Link>
        </Notice>
      </section>
    </Shell>
  );
}
