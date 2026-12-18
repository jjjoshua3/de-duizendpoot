import { createFileRoute, Link } from "@tanstack/react-router";
import { Notice, PageHero, Shell } from "@/components/shell";
import { practice } from "@/lib/content";

export const Route = createFileRoute("/over")({
  head: () => ({ meta: [{ title: "Over de praktijk — De Duizendpoot" }] }),
  component: Over,
});

const registers = [
  "Lijst professionele bewindvoerders en mentoren (Landelijk Kwaliteitsbureau CBM)",
  "Landelijk register zorgaanbieders",
  `Keurmerk ZZP'ers in de Zorg, Kiwa, nummer ${practice.kiwa} (niveau 7)`,
  "Kwaliteitsregister Jeugd (SKJ)",
  "Jeugdstem, vertrouwenspersonen AKJ",
  "Autisme Netwerk Friesland",
  "Wegwijzer Autisme",
];

const members = [
  "Balans — belangenvereniging voor kinderen met ontwikkelingsproblemen",
  "CVPPP — Christelijke Vereniging voor Psychiaters, Psychologen en Psychotherapeuten",
  "Per Saldo — mensen met een pgb",
  "Nederlandse Vereniging Autisme",
  "Brancheorganisatie SoloPartners",
];

function Over() {
  return (
    <Shell>
      <PageHero
        kicker="Over de praktijk"
        title="Klein, zodat u geen nummer bent."
        lede="De Duizendpoot is een professionele onderneming met een breed palet voor kwetsbare mensen, en een specialisatie in autisme."
        image="/media/kantoor.jpg"
        alt="Rustig praktijkhoekje met eiken bureau, linnen stoel en droog gras in een vaas"
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 md:grid-cols-12">
        <div className="grid gap-4 text-mute md:col-span-7">
          <p>
            Samen brengen we in kaart welke begeleiding of ondersteuning u nodig heeft.
            Het doel is een persoonlijke of financiële balans: rust en duidelijkheid.
            Door de kleinschaligheid blijft de benadering persoonlijk.
          </p>
          <p>
            De werkwijze is open, cliëntgericht, bewogen, deskundig, respectvol, zorgvuldig,
            creatief en divers. De mens wordt gezien als één geheel: lichaam, psyche en
            sociale omgeving werken op elkaar in. De specialisatie zit in het psychische
            aspect, zonder de rest weg te poetsen.
          </p>
          <p>
            {practice.person} handelt onder de naam De Duizendpoot. Beroeps- en
            bedrijfsaansprakelijkheid loopt via VKG service & zekerheid bij Liberty Mutual
            Insurance Europe Limited.
          </p>
          <Notice>
            Kwaliteit wordt minstens eens per jaar geëvalueerd. Uitkomsten komen in het
            maatschappelijk jaarverslag, vóór 1 juni. Een klacht mag, en hoort bij leren.
            <Link to="/klachten" className="ml-1 font-medium text-moss">
              Klacht indienen
            </Link>
          </Notice>
        </div>
        <div className="md:col-span-5">
          <img
            src="/media/mascot.jpg"
            alt="De duizendpoot van de praktijk, zittend op mos"
            className="mb-4 aspect-square w-full rounded-3xl object-cover"
          />
          <h2 className="text-2xl text-moss">Aangesloten en geborgd</h2>
          <ul className="mt-3 grid gap-2 text-sm">
            {registers.map((item) => (
              <li key={item} className="rounded-2xl bg-cream px-4 py-3">{item}</li>
            ))}
          </ul>
          <h3 className="mt-6 text-xl">Lid van</h3>
          <ul className="mt-3 grid gap-2 text-sm text-mute">
            {members.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
