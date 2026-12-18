import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { areas, phases } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "De Duizendpoot — rust, overzicht, aandacht" },
      {
        name: "description",
        content:
          "Ambulante begeleiding, budgetcoaching, bewindvoering en mentorschap in Friesland, Groningen en Drenthe.",
      },
    ],
  }),
  component: Home,
});

const services = [
  {
    to: "/begeleiding",
    title: "Ambulante begeleiding",
    text: "Thuis, op de momenten dat het nodig is. Voor kinderen, jongeren, volwassenen en gezinnen.",
    image: "/media/gesprek.jpg",
    alt: "Twee mensen aan een houten tafel met een planner, in zacht daglicht",
  },
  {
    to: "/financieel",
    title: "Financiële ondersteuning",
    text: "Budgetcoaching als u de regie houdt. Bewindvoering als de rekeningen overgenomen moeten worden.",
    image: "/media/tafel.jpg",
    textAlt: "Houten tafel met thee, schrift en een plant",
  },
  {
    to: "/mentorschap",
    title: "Mentorschap",
    text: "Iemand die uw persoonlijke belangen bewaakt: zorg, behandeling en afstemming tussen hulpverleners.",
    image: "/media/pad.jpg",
    alt: "Iemand loopt alleen over een pad tussen berken, laat op de dag",
  },
] as const;

function Home() {
  return (
    <Shell>
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="text-sm font-medium text-moss">Haulerwijk · Friesland, Groningen, Drenthe</p>
            <h1 className="mt-3 text-4xl text-ink md:text-5xl">
              Duidelijkheid, met oprechte aandacht.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-mute">
              De Duizendpoot ondersteunt kwetsbare mensen met maatwerk. Specialisatie: autisme.
              Klein van opzet, zodat er ruimte blijft voor een menselijke benadering.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="bg-moss px-5 py-3 text-sm font-medium text-cream">
                Vrijblijvende kennismaking
              </Link>
              <Link to="/extra-geld-aanvragen" className="border border-moss bg-cream px-5 py-3 text-sm font-medium text-moss">
                Extra geld aanvragen
              </Link>
            </div>
          </div>
          <figure>
            <img
              src="/media/millipede.jpg"
              alt="Koperkleurige duizendpoot, het beeld van de praktijk"
              className="aspect-video w-full object-cover"
            />
            <figcaption className="mt-2 text-xs text-mute">
              Veel poten, één aanspreekpunt. Sfeerbeeld.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.to}
              to={service.to}
              className="group overflow-hidden rounded-3xl border border-line bg-cream"
            >
              <img
                src={service.image}
                alt={"alt" in service ? service.alt : service.textAlt}
                className="aspect-video w-full object-cover"
              />
              <div className="p-5">
                <h2 className="text-2xl text-moss">{service.title}</h2>
                <p className="mt-2 text-sm text-mute">{service.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-copper">
                  Lees verder <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-6xl items-center gap-8 px-4 md:grid-cols-12">
        <img
          src="/media/heide.jpg"
          alt="Zandpad tussen berken en heide in zacht ochtendlicht"
          className="aspect-square w-full object-cover md:col-span-5"
        />
        <div className="md:col-span-7">
          <p className="text-sm font-medium text-copper">Waarom een duizendpoot</p>
          <h2 className="mt-2 text-4xl text-moss">Veel poten. Eén richting.</h2>
          <p className="mt-4 text-mute">
            De naam is letterlijk. Ondersteuning heeft meer dan één been: geld, dagritme, zorg,
            een netwerk, een plan. De Duizendpoot brengt die poten bij elkaar, zonder alles door
            elkaar te halen.
          </p>
          <p className="mt-4 text-mute">
            Ambulante begeleiding en bewindvoering of mentorschap zijn twee losse trajecten.
            Vanwege de wet en de praktijk kunnen ze niet allebei bij De Duizendpoot lopen.
            Samen kijken we welk traject hier past, en welk traject bij een andere organisatie.
          </p>
          <Link to="/over" className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-moss">
            Over de praktijk <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl text-moss">Vijf levensgebieden</h2>
          <Link to="/levensgebieden" className="text-sm font-medium text-copper">
            Alle vijf
          </Link>
        </div>
        <ol className="mt-6 grid gap-3 md:grid-cols-5">
          {areas.map((area) => (
            <li key={area.n} className="rounded-3xl bg-foam p-4">
              <p className="font-display text-copper">{area.n}</p>
              <h3 className="mt-2 text-lg">{area.title}</h3>
              <p className="mt-2 text-sm text-mute">{area.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 pb-16">
        <div className="rounded-3xl bg-moss px-6 py-10 text-cream md:px-10">
          <h2 className="text-3xl md:text-4xl">Vijf fases, altijd in dezelfde volgorde</h2>
          <p className="mt-3 max-w-2xl text-sand">
            Aanmelding, intake, opstart, begeleiding, evaluatie. U weet vooraf wat er komt.
          </p>
          <ol className="mt-8 grid gap-3 md:grid-cols-5">
            {phases.map((phase) => (
              <li key={phase.id}>
                <Link
                  to="/werkwijze/$fase"
                  params={{ fase: phase.id }}
                  className="block rounded-2xl bg-leaf/40 px-4 py-4 hover:bg-leaf/60"
                >
                  <span className="text-xs text-sand">{phase.n}</span>
                  <span className="mt-1 block font-display text-lg">{phase.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Shell>
  );
}
