import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Shell } from "@/components/shell";

export const Route = createFileRoute("/mentorschap")({
  head: () => ({ meta: [{ title: "Mentorschap — De Duizendpoot" }] }),
  component: Page,
});

const rows = [
  ["Eenmalige opstart", "€ 709,06", "€ 1.275,34"],
  ["Standaard, per maand", "€ 125,54", "€ 225,97"],
  ["Jongvolwassene 18–23 met psychische problemen, per maand", "€ 162,44", "€ 292,32"],
];

function Page() {
  return (
    <Shell>
      <PageHero
        kicker="Mentorschap"
        title="Iemand die naast u staat als beslissen over zorg te zwaar wordt."
        lede="De mentor behartigt persoonlijke belangen: verzorging, verpleging, begeleiding en behandeling. Niet het geld — dat is bewind."
        image="/media/pad.jpg"
        alt="Persoon op een rustig bospad, op de rug gezien"
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-10 md:grid-cols-2">
        <div className="grid gap-4 text-mute">
          <p>
            De kantonrechter beslist, op verzoek van u of iemand uit uw omgeving, of een
            mentor nodig is. Stoppen loopt ook via de rechter. Die kijkt of u uw
            persoonlijke belangen weer zelf kunt behartigen.
          </p>
          <p>
            De Duizendpoot beoordeelt de zorgbehoefte, bewaakt de inzet, let op kwaliteit
            en stemt hulpverleners op elkaar af. Contact is bij voorkeur minstens eens
            per twee maanden. Waar het kan, blijft u zelf aan zet.
          </p>
          <p>
            Kennismaken is gratis. Er komt een situatieschets. Drie dagen later bellen
            we of het traject doorgaat. De staatssecretaris stelt de tarieven vast; ze
            hangen af van leeftijd en van een een- of meerpersoonshuishouden. Hieronder
            de meest voorkomende bedragen, inclusief btw, jaarlijks geïndexeerd.
          </p>
        </div>
        <div className="overflow-x-auto rounded-3xl border border-line">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-sand">
              <tr>
                <th className="px-4 py-3 font-medium">Onderdeel</th>
                <th className="px-4 py-3 font-medium">Eenpersoons</th>
                <th className="px-4 py-3 font-medium">Meerpersoons</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-t border-line bg-cream">
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-3 px-4 pb-16 md:grid-cols-3">
        {[
          ["Verhuizing", "€ 442,86 eenmalig"],
          ["Beheren van een pgb", "€ 664,29"],
          ["Griffiekosten rechtbank", "€ 86 bij de aanvraag"],
          ["Zelf mentor voor familie", "De Duizendpoot kan de aanvraag verzorgen voor € 205"],
          ["Bijzondere bijstand", "De praktijk onderzoekt of de gemeente de kosten kan vergoeden, en vraagt die aan"],
          ["Specificatie", "De werkzaamheden staan in de download specificatie mentorschap"],
        ].map(([title, text]) => (
          <article key={title} className="rounded-3xl bg-foam p-5">
            <h2 className="text-xl">{title}</h2>
            <p className="mt-2 text-sm text-mute">{text}</p>
          </article>
        ))}
        <Link to="/downloads" className="rounded-3xl bg-moss p-5 text-cream">
          <h2 className="text-xl">Downloads</h2>
          <p className="mt-2 text-sm text-sand">Kostenoverzicht, specificatie en privacyverklaring.</p>
        </Link>
      </section>
    </Shell>
  );
}
