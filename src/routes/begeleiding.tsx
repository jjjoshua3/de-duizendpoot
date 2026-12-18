import { createFileRoute, Link } from "@tanstack/react-router";
import { Notice, PageHero, Shell } from "@/components/shell";

export const Route = createFileRoute("/begeleiding")({
  head: () => ({
    meta: [{ title: "Ambulante begeleiding — De Duizendpoot" }],
  }),
  component: Begeleiding,
});

const rates = [
  ["Intakegesprek", "75–90 minuten plus 20 minuten administratie", "€ 75"],
  ["Uur begeleiding", "45 minuten plus 15 minuten administratie", "€ 40"],
  ["Indirecte begeleiding", "Contact of overleg met derden", "€ 40"],
];

function Begeleiding() {
  return (
    <Shell>
      <PageHero
        kicker="Ambulante begeleiding"
        title="Thuis, op het moment dat het nodig is."
        lede="Voor kinderen, jongeren, volwassenen en gezinnen die vastlopen in het dagelijks leven. Doel: zoveel mogelijk weer zelf verder."
        image="/media/gesprek.jpg"
        alt="Gesprek aan tafel in een lichte woonkamer"
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-8 md:grid-cols-2">
        <div className="grid gap-4 text-mute">
          <p>
            Denk aan dagstructuur, overzicht, of het opbouwen van een sociaal netwerk.
            De sleutelwoorden zijn maatwerk, persoonlijk contact en professionaliteit.
            Oplossingen moeten praktisch zijn, zodat iemand mee kan doen.
          </p>
          <p>
            De Duizendpoot is gespecialiseerd in autisme en begeleidt een brede range
            hulpvragen. Die zijn verdeeld over vijf levensgebieden. De cliënt staat
            centraal, inclusief wat die zelf al kan.
          </p>
          <Link to="/levensgebieden" className="font-medium text-moss">
            Bekijk de vijf levensgebieden
          </Link>
        </div>
        <img
          src="/media/handen.jpg"
          alt="Twee paar handen ordenen gekleurde kaarten op een tafel"
          className="aspect-video w-full rounded-3xl object-cover"
        />
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-8">
        <h2 className="text-3xl text-moss">Tarieven</h2>
        <p className="mt-2 max-w-2xl text-sm text-mute">
          Kennismaken is altijd gratis, net als kort telefonisch overleg tot tien minuten.
          Duurt het langer, dan geldt onderstaand tarief, tenzij in de intake iets anders
          is afgesproken. Specialistische begeleiding heeft een eigen kostenoverzicht bij de downloads.
        </p>
        <div className="mt-5 overflow-x-auto rounded-3xl border border-line">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-sand text-moss">
              <tr>
                <th className="px-4 py-3 font-medium">Onderdeel</th>
                <th className="px-4 py-3 font-medium">Wat erin zit</th>
                <th className="px-4 py-3 font-medium">Tarief</th>
              </tr>
            </thead>
            <tbody>
              {rates.map((row) => (
                <tr key={row[0]} className="border-t border-line bg-cream">
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-mute">
          Na elke afspraak volgt een factuur per e-mail, in tijdseenheden van 15 minuten.
          Betaling binnen 14 dagen.
        </p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 md:grid-cols-2">
        <Notice>
          <strong className="font-medium">Jeugdhulp en een vertrouwenspersoon.</strong> Als u jeugdhulp
          ontvangt, heeft u recht op een onafhankelijke, gratis vertrouwenspersoon van Jeugdstem
          (AKJ). Website jeugdstem.nl, telefoon 088 555 1000.
        </Notice>
        <Notice>
          <strong className="font-medium">Vergoeding.</strong> In een aantal gemeenten kan begeleiding
          als zorg in natura. Elders via een pgb, of u betaalt zelf bij een korte vraag.{" "}
          <Link to="/gemeenten" className="font-medium text-moss">Welke gemeenten</Link>
        </Notice>
      </section>
    </Shell>
  );
}
