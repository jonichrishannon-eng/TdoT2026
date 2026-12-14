export type AccentKey = 'amber' | 'red' | 'lime';

export interface NavItem {
  id: string;
  num: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  path: string;
  accent: AccentKey;
}

export interface IcpPillar {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  accent: AccentKey;
  station: string;
}

export interface ProgramItem {
  id: string;
  time: string;
  title: string;
  category: 'vortrag' | 'fuehrung' | 'mitmachen' | 'beratung';
  categoryLabel: string;
  location: string;
  description: string;
  accent: AccentKey;
  accessibleNote: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  accent: AccentKey;
}

/**
 * Resolves internal paths cleanly with Astro's configured BASE_URL
 * (ensures local dev and GitHub Pages `/TdoT2026/` both resolve properly).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export const EVENT_META = {
  title: 'Tag der offenen Tür',
  organization: 'Stiftung ICP München',
  motto: 'Rehabilitation | Integration',
  dateLabel: 'Samstag · 10:00 – 15:00 Uhr',
  addressShort: 'Garmischer Straße 241, 81377 München',
  transit: 'U6 Westpark · Bus 54 & 63 Luise-Kiesselbach-Platz',
  admission: 'Eintritt frei · 100 % barrierefrei',
  parkingNote:
    'Hinweis zur Anfahrt mit dem PKW: Die Stiftung ICP München liegt seit Dezember 2025 in einem Parklizenzgebiet (kostenpflichtiges Parken mit Parkschein). Wir empfehlen die bequeme Anreise mit U6 oder Bus.',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    num: '01',
    label: 'Tag der offenen Tür',
    shortLabel: 'Start',
    subtitle: 'Willkommen, Highlights & Überblick auf einen Blick',
    path: '',
    accent: 'amber',
  },
  {
    id: 'programm',
    num: '02',
    label: 'Programm & Stationen',
    shortLabel: 'Programm',
    subtitle: 'Vorträge, Hausführungen, Mitmach-Parcours & Beratung',
    path: 'programm/',
    accent: 'red',
  },
  {
    id: 'about',
    num: '03',
    label: 'Über unsere Stiftung',
    shortLabel: 'Stiftung',
    subtitle: 'Philosophie, Förderkonzept & Menschen hinter dem ICP',
    path: 'about/',
    accent: 'lime',
  },
  {
    id: 'kontakt',
    num: '04',
    label: 'Anfahrt & Kontakt',
    shortLabel: 'Kontakt',
    subtitle: 'ÖPNV, Barrierefreiheit, Parkinfo & Ansprechpersonen',
    path: 'kontakt/',
    accent: 'amber',
  },
];

export const ICP_PILLARS: IcpPillar[] = [
  {
    id: 'medizin-therapie',
    title: 'Medizin & Therapie',
    tag: 'Unter einem Dach',
    description:
      'Fachärztliche Betreuung, Physio-, Ergo- und Sprachtherapie, MZEB sowie postoperative Rehabilitation – individuell abgestimmt und voller Lebensfreude.',
    highlights: ['Physio-, Ergo- & Sprachtherapie', 'Fachärztliche Begleitung & MZEB', 'Pflegedienst & Intensive!'],
    accent: 'red',
    station: 'Ebene 1 · Therapiezentrum',
  },
  {
    id: 'bildung-erziehung',
    title: 'Bildung & Erziehung',
    tag: 'Von Krippe bis Berufsschule',
    description:
      'Inklusive Kindertageseinrichtungen (IKF), Inklusive Grundschule, Luise-Kiesselbach-Schulen, Heilpädagogische Tagesstätte und Schülerwohnheim.',
    highlights: ['IKF Krippe & Kita', 'Luise-Kiesselbach-Schulen', 'Heilpädagogische Tagesstätte'],
    accent: 'amber',
    station: 'Campus Ost · Schultrakt',
  },
  {
    id: 'berufsbildung',
    title: 'Ausbildung & Beruf (BBW)',
    tag: 'Zukunft gestalten',
    description:
      'Im Berufsbildungswerk (BBW) und Berufsbildungsbereich starten junge Menschen mit Körperbehinderung selbstbewusst in Wirtschaft, IT und Technik.',
    highlights: ['Digitale & kaufmännische Berufe', 'Metalltechnik & VR-Training', 'Individuelle Begleitung ins Berufsleben'],
    accent: 'lime',
    station: 'BBW · Werkstätten & Labs',
  },
  {
    id: 'wohnen-arbeit',
    title: 'Wohnen & Arbeit (MFZ)',
    tag: 'Selbstbestimmt leben',
    description:
      'Wohnangebote im Münchner Förderzentrum (Giesing & Freimann), Förderstätten und Werkstätten für Menschen mit Behinderung (WfbM).',
    highlights: ['MFZ Giesing & MFZ Freimann', 'Ambulant betreutes & eigenes Wohnen', 'Sinnstiftende Arbeitsplätze'],
    accent: 'amber',
    station: 'Foyer · Infostand MFZ',
  },
  {
    id: 'karriere-ehrenamt',
    title: 'Karriere mit Herz & Ehrenamt',
    tag: 'Gemeinsam Barrieren abbauen',
    description:
      'Ob Ausbildung zur Heilerziehungspflegerin, FSJ, Praktikum, Festanstellung oder Ehrenamt im Förderverein: Werde Teil unseres interdisziplinären Teams.',
    highlights: ['FSJ, Praktika & Ausbildung', 'Innovationskompass B³', 'Ehrenamt & Förderverein'],
    accent: 'lime',
    station: 'Atrium · Karriere-Lounge',
  },
];

export const TDOT_PROGRAM: ProgramItem[] = [
  {
    id: 'eroeffnung',
    time: '10:00',
    title: 'Begrüßung & Offener Auftakt im Atrium',
    category: 'vortrag',
    categoryLabel: 'Vortrag',
    location: 'Hauptfoyer · Erdgeschoss',
    description:
      'Herzlich willkommen! Kurze Einführung in die Geschichte, den Spirit und die Tages-Highlights der Stiftung ICP München.',
    accent: 'amber',
    accessibleNote: 'Induktive Höranlage & stufenloser Zugang',
  },
  {
    id: 'hausfuehrung-1',
    time: '10:30',
    title: 'Campus-Führung: Schule, HPT & Therapie live erleben',
    category: 'fuehrung',
    categoryLabel: 'Führung',
    location: 'Treffpunkt Infopoint · Foyer',
    description:
      'Ein Blick hinter die Kulissen der Luise-Kiesselbach-Schulen, der modernen Therapieräume und des Schülerwohnheims.',
    accent: 'red',
    accessibleNote: 'Komplett rollstuhlgerecht (breite Aufzüge)',
  },
  {
    id: 'rolli-parcours',
    time: '11:00',
    title: 'E-Rollstuhl & Mobilitäts-Mitmach-Parcours',
    category: 'mitmachen',
    categoryLabel: 'Mitmachen',
    location: 'Turnhalle & Innenhof',
    description:
      'Perspektivwechsel hautnah: Probiere Geschicklichkeit im Rollstuhl-Parcours aus und entdecke moderne Hilfsmittel-Technik.',
    accent: 'lime',
    accessibleNote: 'Für Groß & Klein, begleitet von Therapeut:innen',
  },
  {
    id: 'bbw-showcase',
    time: '11:45',
    title: 'BBW Live-Werkstätten & VR-Training',
    category: 'mitmachen',
    categoryLabel: 'Mitmachen',
    location: 'Berufsbildungswerk · Trakt B',
    description:
      'Auszubildende zeigen ihre Projekte aus IT, Wirtschaft, Metalltechnik und digitalem VR-Training zum Ausprobieren.',
    accent: 'lime',
    accessibleNote: 'Barrierefreie Arbeitsplätze & Live-Demos',
  },
  {
    id: 'beratung-aufnahme',
    time: '12:30',
    title: 'Persönliche Beratung: Kita, Schule, BBW & Wohnen',
    category: 'beratung',
    categoryLabel: 'Beratung',
    location: 'Beratungslounge · Ebene 1',
    description:
      'Individuelle Gespräche mit Fachkräften aus Pädagogik, Klientenmanagement, Therapie und unseren Wohnangeboten.',
    accent: 'amber',
    accessibleNote: 'Ruhige Gesprächsräume verfügbar',
  },
  {
    id: 'karriere-talk',
    time: '13:30',
    title: 'Karriere mit Herz: Insidertipps & Speed-Kennenlernen',
    category: 'beratung',
    categoryLabel: 'Beratung',
    location: 'Atrium · Karriere-Lounge',
    description:
      'Direkter Austausch mit unserem Recruiting-Team und Mitarbeitenden zu Jobs, Heilerziehungspflege-Ausbildung und FSJ.',
    accent: 'red',
    accessibleNote: 'Unkompliziert & ohne Voranmeldung',
  },
  {
    id: 'hausfuehrung-2',
    time: '14:00',
    title: 'Nachmittags-Rundgang: Medizin, Therapie & Förderkonzept',
    category: 'fuehrung',
    categoryLabel: 'Führung',
    location: 'Treffpunkt Infopoint · Foyer',
    description:
      'Zweite geführte Tour durch das gesamte Haus inklusive Cafeteria-Stopp für Kaffee, Kuchen und persönliche Fragen.',
    accent: 'amber',
    accessibleNote: 'Stufenlos & familienfreundlich',
  },
];

export const ICP_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Die individuellen Bedürfnisse und Wünsche der Kinder stehen bei uns an oberster Stelle – getragen von hoher Fachkompetenz, Vertrauen und echter Empathie.',
    author: 'Anon',
    role: 'anonymes Mitglied des Therapeut:innen-Teams · Stiftung ICP München',
    accent: 'amber',
  },
  {
    quote:
      ' Wir Menschen sind wie Puzzle Teile. Zusammen können wir eine vollständige und erfüllende Lebenswelt schaffen. Durch meine Behinderungen achte ich sehr auf die Details. Die Stiftung ICP München ist genau der Ort, an dem Menschen mit Behinderung (Egal ob psychologisch, neurologisch oder Physisch etc.) selbstbestimmt leben, lernen und arbeiten können – und das größbild der Gemeinschaft erstellen können.',
    author: 'Jonathan Hannon',
    role: 'Bewohner im MFZ Giesing, Auszubildender im BBW (Fach IT) & Webdesigner von dieser Website.',
    accent: 'red',
  },
  {
    quote:
      'Therapie soll Spaß machen! Wir gehen auf die Wünsche unserer Patientinnen und Patienten ein und bringen Abwechslung und Freude in jede Einheit.',
    author: 'Anon',
    role: 'anonymes Mitglied des Therapeut:innen-Teams · Stiftung ICP München',
    accent: 'lime',
  },
];

export const CONTACT_INFO = {
  organization: 'Stiftung ICP München',
  street: 'Garmischer Straße 241',
  zipCity: '81377 München (Sendling-Westpark)',
  phone: '+49 89 71007-0',
  fax: '+49 89 71007-102',
  email: 'info@icp.de',
  website: 'https://www.icpmuenchen.de/',
  recruiting: [
    {
      name: 'Michael Schmid',
      role: 'Recruiting',
      phone: '+49 89 71007-69420',
      email: 'michael.schmid@icp.de',
    },
    {
      name: 'Sophia Müller',
      role: 'Recruiting & Öffentlichkeitsarbeit',
      phone: '+49 89 71007-42069',
      email: 'sophia.mueller@icp.de',
    },
  ],
};
