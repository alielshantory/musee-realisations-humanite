import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Lang } from "./types";

const dict = {
  skip: { fr: "Aller au contenu", en: "Skip to content" },
  museum: { fr: "Musée des Réalisations de l'Humanité", en: "Museum of Humanity's Achievements" },
  tagline: {
    fr: "Nous avons aperçu 2046. Nous sommes revenus avec vingt ans de données réelles pour vous montrer comment on y arrive.",
    en: "We glimpsed 2046. We came back with twenty years of real data to show you how we get there.",
  },
  enter: { fr: "Entrer dans le musée", en: "Enter the museum" },
  skipIntro: { fr: "Passer l'intro", en: "Skip intro" },
  introLine1: { fr: "Saut temporel", en: "Time jump" },
  introLine2: { fr: "Destination confirmée", en: "Destination confirmed" },
  wings: { fr: "Les ailes du musée", en: "The museum's wings" },
  rooms: { fr: "salles", en: "rooms" },
  room: { fr: "Salle", en: "Room" },
  inPrep: { fr: "En préparation", en: "In preparation" },
  open: { fr: "Ouverte", en: "Open" },
  milestones: { fr: "jalons", en: "milestones" },
  exhibits: { fr: "souvenirs du futur", en: "memories of the future" },
  dataPoints: { fr: "points de données réelles", en: "real data points" },
  zone1: { fr: "Le Mur du Passé", en: "The Past Wall" },
  zone2: { fr: "L'Horizon des Tendances", en: "The Trend Horizon" },
  zone3: { fr: "Souvenirs du Futur", en: "Memories of the Future" },
  zone4: { fr: "La Rotonde", en: "The Rotunda" },
  zone1Lead: {
    fr: "Vingt ans de réalisations, avec ce qui les limitait encore. Le futur commence là où ces limites tombent.",
    en: "Twenty years of achievements, and what still held them back. The future starts where those limits fall.",
  },
  zone2Lead: {
    fr: "Des données réelles jusqu'à aujourd'hui, puis trois modèles mathématiques pour prolonger la courbe jusqu'en 2046. Aucun chiffre n'est inventé.",
    en: "Real data up to today, then three mathematical models extend the curve to 2046. No number is invented.",
  },
  zone3Lead: {
    fr: "Cinq objets rapportés de l'avenir. Leurs chiffres viennent des courbes ; leurs histoires, des limites que nous aurons résolues.",
    en: "Five objects brought back from the future. Their numbers come from the curves; their stories, from the limits we will have solved.",
  },
  verified: { fr: "Archive vérifiée", en: "Verified archive" },
  toCheck: { fr: "À vérifier", en: "To be checked" },
  memory: { fr: "Souvenir du futur", en: "Memory of the future" },
  keyTech: { fr: "Technologies clés", en: "Key technology" },
  limits: { fr: "Limites", en: "Limits" },
  stillLimits: { fr: "Ce qui n'est pas encore résolu", en: "Still not solved" },
  impact: { fr: "Impact", en: "Impact" },
  source: { fr: "Source", en: "Source" },
  sources: { fr: "Sources et crédits", en: "Sources and credits" },
  photo: { fr: "Photo", en: "Photo" },
  noPhoto: { fr: "Pas de photo sous licence libre", en: "No openly licensed photo" },
  awaiting: { fr: "Image en attente", en: "Image awaiting" },
  aiImage: { fr: "Image générée par IA", en: "AI-generated image" },
  real: { fr: "Données réelles", en: "Real data" },
  projection: { fr: "Projection", en: "Projection" },
  band: { fr: "Fourchette des modèles", en: "Range of the models" },
  now: { fr: "Aujourd'hui", en: "Today" },
  estimated: { fr: "estimation sur l'année complète", en: "full-year estimate" },
  betterLower: { fr: "↓ moins, c'est mieux", en: "↓ lower is better" },
  betterHigher: { fr: "↑ plus, c'est mieux", en: "↑ higher is better" },
  howPredicted: { fr: "Comment nous avons prédit", en: "How we predicted" },
  modelFast: { fr: "Rapide", en: "Fast" },
  modelSteady: { fr: "Régulier", en: "Steady" },
  modelSlowing: { fr: "Ralenti", en: "Slowing" },
  likely: { fr: "Probable", en: "Likely" },
  hopeful: { fr: "Espoir", en: "Hopeful" },
  worst: { fr: "Pire", en: "Worst" },
  scenario2046: { fr: "Choisissez votre 2046", en: "Choose your 2046" },
  scenarioNow: { fr: "Scénario affiché :", en: "Scenario shown:" },
  confidence: { fr: "Confiance", en: "Confidence" },
  conf_low: { fr: "faible", en: "low" },
  conf_medium: { fr: "moyenne", en: "medium" },
  conf_high: { fr: "élevée", en: "high" },
  breakthroughs: { fr: "Ce qu'il a fallu résoudre", en: "What had to be solved" },
  builtOn: { fr: "Construit sur", en: "Built on" },
  lineage: { fr: "Filiation", en: "Lineage" },
  evolved: { fr: "Héritage du design", en: "Design heritage" },
  inNumbers: { fr: "En chiffres", en: "In numbers" },
  comingSoon: { fr: "Ce souvenir arrive bientôt", en: "This memory is on its way" },
  comingSoonText: {
    fr: "L'équipe est en train de le rapporter de 2046. Revenez dans quelques heures.",
    en: "The team is bringing it back from 2046. Come back in a few hours.",
  },
  roomInPrep: {
    fr: "Cette salle est en cours d'installation. Ses jalons, ses courbes et ses souvenirs du futur arrivent pendant la nuit.",
    en: "This room is being installed. Its milestones, curves and memories of the future arrive during the night.",
  },
  backToHub: { fr: "Retour à la rotonde", en: "Back to the rotunda" },
  openExhibit: { fr: "Voir l'objet", en: "View the object" },
  hologram: { fr: "Hologramme", en: "Hologram" },
  studio: { fr: "Studio", en: "Studio" },
  rotundaLead: {
    fr: "Faites tourner l'objet, zoomez, regardez de près. Sans modèle 3D, la rotonde projette une sculpture holographique de la salle.",
    en: "Rotate the object, zoom in, look closely. Without a 3D model, the rotunda projects a holographic sculpture of the room.",
  },
  gallery: { fr: "La Salle Ronde", en: "The Round Room" },
  galleryLead: {
    fr: "Faites défiler pour tourner dans la salle : le passé d'un côté, le mur d'aujourd'hui, puis un futur qui s'efface à mesure qu'il s'éloigne. Cliquez sur une œuvre pour lire son cartel.",
    en: "Scroll to turn around the room: the past on one side, today's wall, then a future that fades the further away it is. Click a piece to read its label.",
  },
  turnHint: { fr: "Molette, glisser ou ← →", en: "Wheel, drag or ← →" },
  skipGallery: { fr: "Passer la salle ronde", en: "Skip the round room" },
  todayWall: {
    fr: "Tout ce qui précède est arrivé. Tout ce qui suit est un souvenir rapporté de l'avenir.",
    en: "Everything before this happened. Everything after is a memory brought back from the future.",
  },
  close: { fr: "Fermer", en: "Close" },
  readAloud: { fr: "Écouter le cartel", en: "Read the label aloud" },
  stopReading: { fr: "Arrêter la lecture", en: "Stop reading" },
  playMemory: { fr: "Écouter le souvenir", en: "Play the memory" },
  stopMemory: { fr: "Couper le son", en: "Stop the sound" },
  memoryClarity: { fr: "Netteté du souvenir", en: "Memory clarity" },
  dataPoint: { fr: "Le chiffre", en: "The figure" },
  testimony: { fr: "Témoignage", en: "Testimony" },
  inspiration: { fr: "Ambiance empruntée à", en: "Mood borrowed from" },
  openSheet: { fr: "Ouvrir la fiche complète", en: "Open the full page" },
  textFrom: { fr: "Texte", en: "Text" },
  zone3LeadStory: {
    fr: "Des souvenirs rapportés de 2027 à 2046, chacun né d'une réalisation réelle de cette salle.",
    en: "Memories brought back from 2027 to 2046, each grown from a real achievement in this room.",
  },
  prev: { fr: "Précédent", en: "Previous" },
  next: { fr: "Suivant", en: "Next" },
  notFound: { fr: "Cette salle n'existe pas (encore).", en: "This room doesn't exist (yet)." },
  crossRoom: { fr: "Installation entre deux salles", en: "Cross-room installation" },
  footer: {
    fr: "Projet étudiant pour la Nuit de l'Info 2026. Données : sources citées sur chaque objet. Photos sous licences libres, créditées. Images du futur générées par IA.",
    en: "Student project for La Nuit de l'Info 2026. Data: sources cited on every object. Photos under open licences, credited. Images of the future generated by AI.",
  },
  langName: { fr: "Français", en: "English" },
  switchTo: { fr: "Switch to English", en: "Passer en français" },
  dataTable: { fr: "Tableau des données", en: "Data table" },
  year: { fr: "Année", en: "Year" },
  value: { fr: "Valeur", en: "Value" },
  kind: { fr: "Type", en: "Type" },
  low: { fr: "bas", en: "low" },
  high: { fr: "haut", en: "high" },
} as const;

export type DictKey = keyof typeof dict;

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: DictKey) => string;
  /** Pick obj[field_fr] / obj[field_en] (or obj[field] as the English base) with fallback. */
  pick: (obj: object, field: string) => { text: string; fallback: boolean };
  num: (v: number, opts?: Intl.NumberFormatOptions) => string;
}

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children, initial }: { children: ReactNode; initial: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem("musee-lang") : null;
    return saved === "fr" || saved === "en" ? saved : initial;
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("musee-lang", lang);
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const value = useMemo<LangCtx>(() => {
    const t = (k: DictKey) => dict[k][lang];
    const pick = (obj: object, field: string) => {
      const o = obj as Record<string, unknown>;
      const str = (v: unknown) => (typeof v === "string" && v.trim() ? v : "");
      const fr = str(o[`${field}_fr`]);
      const en = str(o[`${field}_en`]) || str(o[field]);
      if (lang === "fr") return fr ? { text: fr, fallback: false } : { text: en, fallback: !!en };
      return en ? { text: en, fallback: false } : { text: fr, fallback: !!fr };
    };
    const num = (v: number, opts?: Intl.NumberFormatOptions) =>
      new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", opts).format(v);
    return { lang, setLang, t, pick, num };
  }, [lang, setLang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLang outside LangProvider");
  return c;
}
