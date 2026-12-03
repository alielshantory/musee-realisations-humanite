// @ts-check
/**
 * Musique de souvenir, générée en direct dans le navigateur (Web Audio API, aucun fichier audio).
 *
 * Un petit synthé lit le prompt_musique d'une invention (BPM, ambiance, instruments)
 * et joue une boucle de 30 s qui lui ressemble. Plus le niveau_souvenir est bas,
 * plus la musique s'efface : son étouffé, bande qui pleure, souffle, notes qui manquent.
 *
 * Utilisation (navigateur, après un clic de l'utilisateur) :
 *   import { jouerSouvenir } from "/musique-souvenir.js";
 *   const lecture = jouerSouvenir({ prompt: inv.prompt_musique, graine: inv.id, niveau: inv.niveau_souvenir });
 *   lecture.arreter();
 *
 * Aucune dépendance, ~0 Ko de média : bon pour GreenSkill.
 */

const DUREE = 30; // secondes

// ─── 1. Lire le prompt ───
const INSTRUMENTS = {
  pad: /pad|synth(?!-?funk)|string|violin|cello|choir|drone|ambient|orchestr|swell|horn/i,
  piano: /piano|rhodes|keys|electric piano/i,
  cloche: /marimba|vibraphone|chime|bell|glass|xylophone|kalimba|harp|music box|celesta/i,
  pincee: /guitar|ukulele|kora|pizzicato|banjo|mandolin|harp|nylon/i,
  basse: /bass|sub/i,
  batterie: /drum|beat|percussion|kick|snare|techno|cajon|shaker|clap|timpani|funk|house|four-on-the-floor/i,
  souffle: /flute|horn|trumpet|whistle|sax|clarinet|lead|french horn/i,
};
const TRISTE = /melanchol|sad|nostalg|dark|minor|lullaby|nocturn|introspect|mysterious|drone|ancestral|dreamy/i;
const JOYEUX = /happy|cheer|joy|uplift|bright|sunny|playful|festive|euphor|hopeful|welcom|fun|energetic|lively|proud/i;

/**
 * @param {string} prompt
 * @returns {{bpm:number, mode:"majeur"|"mineur", instruments:Set<string>, energie:number}}
 */
export function analyserPrompt(prompt = "") {
  const bpmTrouve = prompt.match(/(\d{2,3})\s*bpm/i);
  const bpm = Math.min(160, Math.max(55, bpmTrouve ? Number(bpmTrouve[1]) : 90));
  const instruments = new Set();
  for (const [nom, re] of Object.entries(INSTRUMENTS)) if (re.test(prompt)) instruments.add(nom);
  if (!instruments.size) ["pad", "piano"].forEach((i) => instruments.add(i));
  instruments.add("basse"); // toujours un socle
  const mode = TRISTE.test(prompt) && !JOYEUX.test(prompt) ? "mineur" : "majeur";
  const energie = Math.min(1, Math.max(0, (bpm - 60) / 80 + (instruments.has("batterie") ? 0.2 : 0)));
  return { bpm, mode, instruments, energie };
}

// ─── 2. Hasard reproductible (même invention = même musique) ───
function creerHasard(graine = "souvenir") {
  let h = 2166136261;
  for (const c of String(graine)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = Math.imul(h ^ (h >>> 15), h | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ─── 3. Harmonie ───
const GAMMES = { majeur: [0, 2, 4, 5, 7, 9, 11], mineur: [0, 2, 3, 5, 7, 8, 10] };
const PROGRESSIONS = {
  majeur: [[0, 4, 5, 3], [0, 5, 3, 4], [3, 4, 0, 0], [0, 3, 0, 4]],
  mineur: [[0, 5, 2, 6], [0, 3, 4, 0], [0, 6, 5, 4], [0, 5, 3, 4]],
};
const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

/**
 * Prépare la musique sur un AudioContext (ou OfflineAudioContext pour les tests).
 * @param {BaseAudioContext} ctx
 * @param {{prompt?:string, graine?:string, niveau?:number, sortie?:AudioNode}} opts
 */
export function creerSouvenir(ctx, { prompt = "", graine = "souvenir", niveau = 100, sortie } = {}) {
  const { bpm, mode, instruments, energie } = analyserPrompt(prompt);
  const hasard = creerHasard(graine);
  const oubli = 1 - Math.min(100, Math.max(0, niveau)) / 100; // 0 = net, 1 = presque effacé

  const gamme = GAMMES[mode];
  const progression = PROGRESSIONS[mode][Math.floor(hasard() * 4)];
  const tonique = 45 + Math.floor(hasard() * 10); // La1 à Fa#2
  const temps = 60 / bpm;
  const mesure = temps * 4;

  // ─── Chaîne de sortie : effets d'oubli ───
  const maitre = ctx.createGain();
  maitre.gain.value = 0;
  const etouffe = ctx.createBiquadFilter(); // le souvenir perd ses aigus
  etouffe.type = "lowpass";
  etouffe.frequency.value = 16000 * Math.pow(0.07, oubli);
  etouffe.Q.value = 0.7;
  const compresseur = ctx.createDynamicsCompressor();
  maitre.connect(etouffe).connect(compresseur).connect(sortie ?? ctx.destination);

  // Bande qui pleure : une LFO lente fait légèrement varier la hauteur de toutes les notes
  const pleurage = ctx.createOscillator();
  pleurage.frequency.value = 0.4 + hasard() * 0.5;
  const profondeur = ctx.createGain();
  profondeur.gain.value = 4 + oubli * 35; // en cents
  pleurage.connect(profondeur);

  // Bruit blanc (souffle de bande, caisse claire, charleston)
  const bruit = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = bruit.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  /** @type {AudioScheduledSourceNode[]} */
  const sources = [pleurage];
  const fond = ctx.createBufferSource();
  fond.buffer = bruit;
  fond.loop = true;
  const fondGain = ctx.createGain();
  fondGain.gain.value = 0.004 + oubli * 0.03;
  fond.connect(fondGain).connect(maitre);
  sources.push(fond);

  // ─── Instruments ───
  /** une note d'oscillateur avec enveloppe */
  function note(t, midi, duree, { type = "sine", volume = 0.2, attaque = 0.01, relache = 0.3, filtre = 0, desaccord = 0 } = {}) {
    if (hasard() < oubli * 0.35) return; // notes oubliées
    const osc = ctx.createOscillator();
    osc.type = /** @type {OscillatorType} */ (type);
    osc.frequency.value = freq(midi);
    osc.detune.value = desaccord;
    profondeur.connect(osc.detune);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume, t + attaque);
    g.gain.setTargetAtTime(0, t + Math.max(attaque, duree - relache), relache / 3);
    let dernier = /** @type {AudioNode} */ (g);
    if (filtre) {
      const f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(filtre, t);
      f.frequency.exponentialRampToValueAtTime(Math.max(200, filtre / 6), t + duree);
      g.connect(f);
      dernier = f;
    }
    osc.connect(g);
    dernier.connect(maitre);
    osc.start(t);
    osc.stop(t + duree + relache + 0.1);
  }

  function percu(t, sorte, volume) {
    if (hasard() < oubli * 0.3) return;
    if (sorte === "grosse") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(45, t + 0.15);
      g.gain.setValueAtTime(volume, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(g).connect(maitre);
      osc.start(t);
      osc.stop(t + 0.35);
      return;
    }
    const src = ctx.createBufferSource();
    src.buffer = bruit;
    const f = ctx.createBiquadFilter();
    f.type = sorte === "claire" ? "bandpass" : "highpass";
    f.frequency.value = sorte === "claire" ? 1800 : 7000;
    const g = ctx.createGain();
    const duree = sorte === "claire" ? 0.18 : 0.05;
    g.gain.setValueAtTime(volume, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duree);
    src.connect(f).connect(g).connect(maitre);
    src.start(t, hasard());
    src.stop(t + duree + 0.02);
  }

  // Mélodie : marche aléatoire sur la gamme, rythme selon l'énergie
  let degre = 7 + Math.floor(hasard() * 3);
  const motif = Array.from({ length: 8 }, () => (hasard() < 0.35 + energie * 0.4 ? 1 : 0));

  /** Planifie une mesure entière à partir du temps t */
  function jouerMesure(t, n) {
    const accord = progression[n % progression.length];
    const notesAccord = [0, 2, 4].map((k) => {
      const deg = accord + k;
      return tonique + 12 + gamme[deg % 7] + 12 * Math.floor(deg / 7);
    });

    if (instruments.has("pad"))
      notesAccord.forEach((m, i) =>
        note(t, m, mesure, { type: "sawtooth", volume: 0.045, attaque: mesure * 0.3, relache: mesure * 0.4, filtre: 1400, desaccord: i * 6 - 6 }),
      );
    if (instruments.has("piano"))
      notesAccord.forEach((m, i) => note(t + i * 0.02, m, temps * 2, { type: "triangle", volume: 0.08, relache: temps * 1.5, filtre: 3000 }));
    if (instruments.has("basse")) {
      const racine = tonique + gamme[accord % 7] - 12 + (accord >= 7 ? 12 : 0);
      note(t, racine, temps * 1.8, { type: "triangle", volume: 0.18, relache: 0.2 });
      note(t + temps * 2, racine, temps * 1.8, { type: "triangle", volume: 0.14, relache: 0.2 });
    }
    if (instruments.has("pincee"))
      for (let i = 0; i < 8; i++)
        note(t + (i * temps) / 2, notesAccord[i % 3] + (i >= 4 ? 12 : 0), temps * 0.6, { type: "sawtooth", volume: 0.035, attaque: 0.003, relache: 0.15, filtre: 2600 });
    if (instruments.has("batterie")) {
      for (let b = 0; b < 4; b++) {
        if (b === 0 || energie > 0.5 || b === 2) percu(t + b * temps, "grosse", 0.5);
        if (b % 2 === 1) percu(t + b * temps, "claire", 0.12);
        percu(t + b * temps + temps / 2, "charley", 0.05);
      }
    }
    // Mélodie (cloches, flûte… ou piano par défaut)
    const timbre = instruments.has("cloche") ? "sine" : instruments.has("souffle") ? "triangle" : instruments.has("piano") ? "triangle" : null;
    if (timbre)
      for (let i = 0; i < 8; i++) {
        if (!motif[(i + n) % 8]) continue;
        degre = Math.max(4, Math.min(14, degre + Math.round((hasard() - 0.5) * 4)));
        const m = tonique + 24 + gamme[degre % 7] + 12 * Math.floor(degre / 7) - 12;
        const cloche = instruments.has("cloche");
        note(t + (i * temps) / 2, m, cloche ? temps * 1.5 : temps * 0.9, {
          type: timbre,
          volume: cloche ? 0.07 : 0.06,
          attaque: cloche ? 0.002 : 0.05,
          relache: cloche ? temps * 1.2 : 0.2,
        });
      }
  }

  let demarre = 0;
  let prochaine = 0;
  let numero = 0;
  /** @type {any} */
  let minuterie = null;

  return {
    analyse: { bpm, mode, instruments: [...instruments], oubli },
    duree: DUREE,
    /** Démarre. En temps réel, planifie au fil de l'eau ; en hors-ligne, tout d'un coup. */
    demarrer(enDirect = true) {
      demarre = ctx.currentTime + 0.05;
      prochaine = demarre;
      maitre.gain.setValueAtTime(0, demarre);
      maitre.gain.linearRampToValueAtTime(0.9, demarre + 1.5);
      maitre.gain.setValueAtTime(0.9, demarre + DUREE - 3);
      maitre.gain.linearRampToValueAtTime(0, demarre + DUREE);
      pleurage.start(demarre);
      fond.start(demarre);
      pleurage.stop(demarre + DUREE + 0.5);
      fond.stop(demarre + DUREE + 0.5);
      const planifier = (horizon) => {
        while (prochaine < horizon && prochaine < demarre + DUREE) jouerMesure(prochaine, numero++), (prochaine += mesure);
      };
      if (!enDirect) return planifier(demarre + DUREE);
      planifier(ctx.currentTime + 0.5);
      minuterie = setInterval(() => {
        planifier(ctx.currentTime + 0.5);
        if (ctx.currentTime > demarre + DUREE) clearInterval(minuterie);
      }, 200);
    },
    arreter() {
      clearInterval(minuterie);
      const t = ctx.currentTime;
      maitre.gain.cancelScheduledValues(t);
      maitre.gain.setValueAtTime(maitre.gain.value, t);
      maitre.gain.linearRampToValueAtTime(0, t + 0.3);
      setTimeout(() => maitre.disconnect(), 400);
    },
  };
}

/** @type {AudioContext | null} */
let contexte = null;

/**
 * Raccourci pour le site : joue un souvenir (à appeler après un clic, à cause de l'autoplay).
 * @param {{prompt?:string, graine?:string, niveau?:number}} opts
 */
export function jouerSouvenir(opts) {
  contexte ??= new AudioContext();
  if (contexte.state === "suspended") contexte.resume();
  const s = creerSouvenir(contexte, opts);
  s.demarrer(true);
  return s;
}
