export const practice = {
  name: "De Duizendpoot",
  person: "S. Spriensma-Welfing, MSc",
  kvk: "65905644",
  kiwa: "17207",
  street: "Meester van Ekstraat 31",
  postcode: "8433 KK",
  place: "Haulerwijk",
  region: "Friesland, Groningen en Drenthe",
};

export type DownloadItem = { title: string; note: string; href: string; group: string };

const file = (id: string) => `https://de-duizendpoot.jouwweb.nl/_downloads/${id}`;

export const downloads: DownloadItem[] = [
  { group: "Organisatie", title: "Werkwijze", note: "versie 2211", href: file("c7a2d9a3cbc4db1aa6658831f78fc9c5") },
  { group: "Organisatie", title: "Verklaring uitsluiting belangenverstrengeling", note: "versie 1909", href: file("5ef2c79045dd95e81f818d0bfc536f9b") },
  { group: "Organisatie", title: "Klachtenregeling", note: "versie 2606", href: file("bc74c1fa011d1f3977ee0a5117bf0cf6") },
  { group: "Organisatie", title: "Meldcode", note: "versie 2203", href: file("64c15be088a1dce93b873f082e568044") },
  { group: "Organisatie", title: "Kwaliteitsbeleid", note: "versie 2203", href: file("ea00cca050568fc529194012752417bc") },
  { group: "Organisatie", title: "Privacyverklaring", note: "versie 1907", href: file("de0fab0d5f6923a18b0543e4912c3689") },
  { group: "Organisatie", title: "Algemene voorwaarden", note: "versie 2203", href: file("a7d2efcdb860cc47c18bc9d1855721d1") },
  { group: "Bewindvoering", title: "Info vertegenwoordiging geldzaken", note: "versie 2204", href: file("052f811a7298fc405449134cc5a865e6") },
  { group: "Bewindvoering", title: "Specificatie bewindvoering", note: "versie 2204", href: file("80df6f9b1ee36c1ffe3eda445b961636") },
  { group: "Bewindvoering", title: "Kostenoverzicht bewindvoering", note: "versie 2502", href: file("82cbe8368365632f0047d038d0c21d8a") },
  { group: "Bewindvoering", title: "Waarneming", note: "2025", href: file("367c537832617bf406cb742fb0f9aa68") },
  { group: "Bewindvoering", title: "Werken met een budget", note: "versie 2205", href: file("aac0ebf21318e725de30a93206792c6d") },
  { group: "Bewindvoering", title: "WeVe — jaarlijkse verantwoording", note: "versie 2512", href: file("2b8d24613a4e899065e8824409924aa5") },
  { group: "Bewindvoering", title: "Kostenoverzicht combi bewindvoering & mentorschap", note: "versie 2502", href: file("cb17da01957d664534500a5a1ef66d39") },
  { group: "Mentorschap", title: "Info vertegenwoordiging bij zorg en welzijn", note: "versie 2204", href: file("c991c79b22a29d98b1ddf5105ad49998") },
  { group: "Mentorschap", title: "Specificatie mentorschap", note: "versie 2204", href: file("c3f5fdf65c57d4db8b7ace3552e65a18") },
  { group: "Mentorschap", title: "Kostenoverzicht mentorschap", note: "versie 2502", href: file("c3aef47fc3e2ccf1e2b8e844843cb8ab") },
  { group: "Mentorschap", title: "Waarneming", note: "2025", href: file("7bccfd8f3b4add35442de92f1d601264") },
  { group: "Mentorschap", title: "WeVe — jaarlijkse verantwoording", note: "versie 2502", href: file("57642d922fb54978fde21aef78ebdbbf") },
  { group: "Begeleiding", title: "De vijf levensgebieden", note: "overzicht", href: file("ab8cf03e2c1d34bef833e26d52b3d4f8") },
  { group: "Begeleiding", title: "Informatiesheet jeugdhulp", note: "versie 2204", href: file("a056ca99b851953388e2caaa6b8e768f") },
  { group: "Begeleiding", title: "Verwijsindex Fryslân", note: "toelichting", href: file("6c2cb806be894f5d8877a6292fdd0d38") },
  { group: "Begeleiding", title: "Kostenoverzicht begeleiding", note: "tarieven", href: file("49c0101c8b1a54708d9c3ce2f30375e6") },
  { group: "Begeleiding", title: "Checklist BPB", note: "begeleidingsplan", href: file("f149cf9abd1bf2a173387be1c9491206") },
  { group: "Budgetcoaching", title: "Specificatie budgetcoaching", note: "versie 1909", href: file("bba7fd02c2c6e2912c952dfea445d564") },
  { group: "Budgetcoaching", title: "Kostenoverzicht budgetcoaching", note: "versie 2502", href: file("51ee49fa18c1dcdeb14516419a056f74") },
  { group: "Budgetcoaching", title: "Werken met een budget", note: "versie 2205", href: file("03581edbdfa65060e736d3a10ca29fea") },
];

export const downloadGroups = ["Organisatie", "Begeleiding", "Budgetcoaching", "Bewindvoering", "Mentorschap"];

export const areas = [
  {
    n: "01",
    title: "Dagstructuur en overzicht",
    text: "De dag opdelen zodat die voorspelbaar wordt. Wat eerst, wat later, en wat vandaag niet hoeft.",
  },
  {
    n: "02",
    title: "Wonen en zelfredzaamheid",
    text: "Thuissituatie, huishouden en praktische stappen zodat iemand zoveel mogelijk zelf verder kan.",
  },
  {
    n: "03",
    title: "Sociaal netwerk",
    text: "Contact met familie, school, werk of hulpverleners. Rustig opbouwen, niet overnemen.",
  },
  {
    n: "04",
    title: "School, werk en daginvulling",
    text: "Meedoen in een ritme dat past. Van een kleine afspraak tot een dag die weer draagbaar is.",
  },
  {
    n: "05",
    title: "Gezondheid en welzijn",
    text: "Lichamelijk, psychisch en sociaal hangen samen. De praktijk is gespecialiseerd in het psychische aspect, zonder de rest weg te laten.",
  },
];

export type Phase = {
  id: string;
  n: string;
  title: string;
  lede: string;
  blocks: { heading?: string; paragraphs: string[] }[];
};

export const phases: Phase[] = [
  {
    id: "aanmelding",
    n: "01",
    title: "Aanmelding & kennismaking",
    lede: "Binnen twee werkdagen een afspraak. Het gesprek is kosteloos, vrijblijvend en duurt ongeveer een uur. Het liefst bij u thuis.",
    blocks: [
      {
        paragraphs: [
          "Na een telefonische of digitale aanmelding maakt De Duizendpoot binnen twee werkdagen een afspraak voor een kennismakingsgesprek. In uitzonderlijke gevallen kan dat gesprek ook telefonisch.",
          "U hoort waarvoor begeleiding of ondersteuning gezocht wordt, welke trajecten mogelijk zijn, en wat u van de praktijk kunt verwachten. U krijgt de werkwijze, een specificatie van de werkzaamheden en een kostenoverzicht mee. Die stukken staan ook bij de downloads.",
          "Past de vraag niet bij De Duizendpoot, dan wordt waar mogelijk doorverwezen naar een ketenpartner.",
          "Er komt veel op u af. Drie dagen na het gesprek belt de praktijk. Wilt u verder, dan plannen we een intake.",
        ],
      },
    ],
  },
  {
    id: "intake",
    n: "02",
    title: "Intake en aanvraag",
    lede: "Zo snel mogelijk, bij voorkeur binnen twee weken na de kennismaking. Het gesprek duurt anderhalf tot tweeënhalf uur.",
    blocks: [
      {
        heading: "Bewindvoering en mentorschap",
        paragraphs: [
          "De formulieren voor het verzoek aan de rechtbank vult u samen in, inclusief een plan van aanpak of mentorschapsplan. De Duizendpoot stuurt het verzoek aangetekend naar de rechtbank.",
        ],
      },
      {
        heading: "Budgetcoaching",
        paragraphs: [
          "Er komt een overeenkomst. Daarna neemt u samen een inventarisatie door: inkomen, vaste lasten, achterstanden en of er schulden zijn. Neem uw administratie mee.",
        ],
      },
      {
        heading: "Ambulante begeleiding",
        paragraphs: [
          "Als er recht kan zijn op vergoeding vanuit de Jeugdwet of de Wmo, wordt die aanvraag eerst gedaan. De intake volgt pas na de beslissing van de gemeente. Die termijn is maximaal acht weken.",
        ],
      },
      {
        heading: "Coaching en advisering",
        paragraphs: [
          "Er komt een overeenkomst met de afspraken. Na ondertekening start de ondersteuning.",
        ],
      },
    ],
  },
  {
    id: "opstart",
    n: "03",
    title: "Opstart",
    lede: "Onderzoek waar dat nog nodig is, en daarna een plan dat bij u past: budgetplan of begeleidingsplan.",
    blocks: [
      {
        heading: "Bewindvoering",
        paragraphs: [
          "Na het verzoek ontvangt u van de rechtbank een nota voor de griffiekosten (€ 86). Soms volgt een zitting; soms slaat de rechter die over. Na een beschikking start het bewind.",
          "Er komt een beheerrekening, een leefgeldrekening en zo nodig een spaarrekening bij de Rabobank. Van beheer en spaar kunt u zelf geen geld opnemen. Elke week gaat een vast leefgeld naar de leefgeldrekening, voor eten, kleding en wat u verder zelf kiest. Oude rekeningen gaan dicht zodra het inkomen op de beheerrekening binnenkomt.",
          "Instanties worden aangeschreven. Inkomen, toeslagen en schulden komen in een budgetplan, besproken met u. Het kan een paar maanden duren voor een budget stabiel is. Zijn schulden te groot voor een regeling, dan volgt aanmelding bij de schuldhulp van de gemeente.",
          "De landelijke norm is dat dit binnen drie maanden staat. Daarna gaat een boedelbeschrijving naar de rechtbank. De administratie loopt via Onview; u krijgt een inlog om transacties in te zien.",
          "Extra geld voor iets buiten het leefgeld vraagt u bij voorkeur aan via het formulier op deze site. Op werkdagen, mits er saldo is in de vrije ruimte of een doelreservering.",
        ],
      },
      {
        heading: "Mentorschap",
        paragraphs: [
          "Samen wordt de zorgbehoefte en uw wens in kaart gebracht. De Duizendpoot zoekt contact met betrokken hulpverleners en zet waar nodig aanvullende zorg in beweging.",
        ],
      },
      {
        heading: "Budgetcoaching en begeleiding",
        paragraphs: [
          "Het budgetplan of begeleidingsplan is uiterlijk zes weken na de intake klaar en wordt met u besproken. Bij begeleiding, met uw toestemming, ook met een naastbetrokkene. Het plan is een werkdocument en wordt bijgesteld.",
          "Dossiers zijn deels digitaal (beveiligde laptop met back-up, alleen toegankelijk voor de praktijk) en deels op papier in een afgesloten kast. U mag uw dossier inzien, behalve gegevens die niet over u gaan. U kunt vragen om correctie of verwijdering. Bij meerdere hulpverleners wordt samen1plan gebruikt. U geeft zelf toestemming wie daar nog meer in mag.",
        ],
      },
    ],
  },
  {
    id: "begeleiding",
    n: "04",
    title: "Begeleiding en ondersteuning",
    lede: "Contact blijft lopen: telefonisch, via WhatsApp, per e-mail of op afspraak. Het ritme hangt af van het traject.",
    blocks: [
      {
        paragraphs: [
          "Bij bewindvoering volgt het beheer het budgetplan. De praktijk streeft naar minimaal eens per half jaar persoonlijk contact.",
          "Bij mentorschap is het streven minimaal eens per twee maanden persoonlijk contact, zodat persoonlijke belangen echt bewaakt worden.",
          "Budgetcoaching volgt de overeenkomst en het budgetplan. Hoe vaak u elkaar ziet, staat in die overeenkomst.",
          "Ambulante begeleiding volgt het begeleidingsplan. Coaching en advisering volgen de overeenkomst.",
        ],
      },
    ],
  },
  {
    id: "evaluatie",
    n: "05",
    title: "Evaluatie",
    lede: "Tussentijds scherp houden, en netjes afsluiten als een traject klaar is. Afspraken wijzigen nooit eenzijdig.",
    blocks: [
      {
        heading: "Periodiek",
        paragraphs: [
          "De Duizendpoot streeft naar halfjaarlijks fysiek contact om de samenwerking te bespreken. Eens per jaar horen daar gestandaardiseerde kwaliteitsvragenlijsten bij. Uitkomsten komen anoniem in het maatschappelijk jaarverslag, vóór 1 juni.",
          "Bij bewindvoering gaat elk jaar een rekening en verantwoording naar de rechtbank: alle bij- en afschrijvingen. U kunt tekenen vóór verzending.",
          "Bij ambulante begeleiding wordt het begeleidingsplan minstens eens per jaar besproken, met uw toestemming ook met een naastbetrokkene. De checklist BPB helpt ter voorbereiding.",
          "Cliënten in begeleiding krijgen eens per jaar de Kiwa-vragenlijst Cliëntervaring Keurmerk ZZP'ers Zorg.",
        ],
      },
      {
        heading: "Afsluiten",
        paragraphs: [
          "Een traject stopt als de afgesproken duur voorbij is, of als u samen eerder stopt.",
          "Bewind en mentorschap kan alleen de kantonrechter beëindigen, via een goed gemotiveerd verzoek. Het stopt ook bij overlijden of bij ondercuratelestelling. Opheffing volgt meestal pas als u langere tijd zelf uw zaken weer kunt behartigen. De Duizendpoot kan helpen uitzoeken wat daarvoor nodig is.",
          "Stapt u over naar een andere bewindvoerder, dan wordt het beheer overgedragen. Tot die datum maakt de praktijk een rekening en verantwoording, getekend door u en de praktijk, en stuurt die naar de rechtbank.",
        ],
      },
    ],
  },
];

export function phaseById(id: string) {
  return phases.find((phase) => phase.id === id);
}
