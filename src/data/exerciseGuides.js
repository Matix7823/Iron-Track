// Guides techniques en français : points clés + erreur fréquente.
// La recherche se fait par mots-clés dans le nom de l'exercice, ce qui couvre
// les séances prédéfinies, les séances perso et la bibliothèque complète.

const normalize = (str = "") =>
  String(str).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// Ordre important : les règles les plus spécifiques d'abord.
const GUIDES = [
  {
    keys: ["pont fessier", "glute bridge"],
    cues: ["Allongé sur le dos, pieds à plat près des fesses", "Pousse dans les talons et monte le bassin", "Serre fort les fessiers 1-2 s en haut"],
    mistake: "Cambrer le bas du dos au lieu de monter avec les fessiers.",
  },
  {
    keys: ["kickback poulie", "cable kickbacks", "glute kickback"],
    cues: ["Buste légèrement penché, appuis stables", "Pousse la jambe vers l'arrière avec le fessier", "Ne cambre pas le bas du dos"],
    mistake: "Balancer la jambe sans contrôle.",
  },
  {
    keys: ["australienne", "inverted row"],
    cues: ["Corps gainé comme une planche", "Tire la poitrine vers la barre", "Serre les omoplates 1 s en haut"],
    mistake: "Laisser le bassin tomber vers le sol.",
  },
  {
    keys: ["oiseau", "reverse fly", "reverse flyes", "arriere d'epaule"],
    cues: ["Buste penché, dos plat", "Ouvre les bras sur les côtés, pouces vers le bas", "Petite charge, mouvement lent"],
    mistake: "Serrer les omoplates : c'est l'arrière d'épaule qui doit travailler.",
  },
  {
    keys: ["extensions au banc", "back extension", "hyperextension", "lombaire"],
    cues: ["Bassin au bord du coussin", "Descends dos plat, remonte jusqu'à l'alignement", "Serre les fessiers en haut"],
    mistake: "Monter trop haut en hyper-cambrant.",
  },
  {
    keys: ["russian twist", "torsion", "woodchopper", "bucheron", "pallof", "flexion laterale", "side bend"],
    cues: ["Le mouvement vient du buste, pas des bras", "Bassin stable", "Contrôle chaque répétition"],
    mistake: "Aller trop vite et perdre la tension.",
  },
  {
    keys: ["box jump", "saut sur box", "squat saute", "jump squat"],
    cues: ["Pars en demi-squat, élan des bras", "Atterris en douceur, genoux fléchis", "Redescends en marchant, pas en sautant"],
    mistake: "Choisir une box trop haute.",
  },
  {
    keys: ["marche inclinee", "tapis", "rameur", "assault bike", "velo d'assaut", "spinning", "corde a sauter", "jumping", "escalier", "stairmaster", "elliptique"],
    cues: ["Rythme où tu peux encore parler (zone 2) sauf en fractionné", "Ne te tiens pas aux barres du tapis", "Hydrate-toi"],
    mistake: "Démarrer trop fort et abandonner avant la fin.",
  },
  {
    keys: ["hip thrust"],
    cues: ["Haut du dos calé sur le banc, pieds à plat sous les genoux", "Pousse dans les talons et serre les fessiers en haut", "Menton rentré, bassin en rétroversion en haut du mouvement"],
    mistake: "Cambrer le bas du dos au lieu de monter avec les fessiers.",
  },
  {
    keys: ["souleve de terre roumain", "romanian", "rdl", "jambes tendues", "stiff"],
    cues: ["Genoux légèrement fléchis et fixes", "Recule les hanches comme pour fermer une porte avec les fesses", "Barre collée aux cuisses, dos plat tout du long"],
    mistake: "Arrondir le dos ou transformer le mouvement en squat.",
  },
  {
    keys: ["souleve de terre", "deadlift"],
    cues: ["Barre au-dessus du milieu du pied, tibias proches", "Gaine les abdos et pousse le sol avec les jambes", "Dos neutre, la barre reste collée au corps"],
    mistake: "Tirer avec le dos rond en début de mouvement.",
  },
  {
    keys: ["bulgare", "bulgarian", "split squat"],
    cues: ["Pied arrière posé sur le banc, pied avant bien en avant", "Descends à la verticale jusqu'à ce que le genou arrière frôle le sol", "Buste légèrement penché pour plus de fessiers"],
    mistake: "Pied avant trop proche du banc : le talon décolle.",
  },
  {
    keys: ["fente", "lunge"],
    cues: ["Grand pas, buste droit", "Genou arrière vers le sol, genou avant dans l'axe du pied", "Pousse dans le talon avant pour remonter"],
    mistake: "Laisser le genou avant rentrer vers l'intérieur.",
  },
  {
    keys: ["presse", "leg press", "hack squat", "pendulum"],
    cues: ["Bas du dos plaqué contre le dossier", "Descends tant que le bassin ne décolle pas", "Ne verrouille pas complètement les genoux en haut"],
    mistake: "Descendre trop bas : le bassin s'enroule et le dos décolle.",
  },
  {
    keys: ["squat gobelet", "goblet"],
    cues: ["Haltère collé contre la poitrine, coudes vers le bas", "Pieds largeur d'épaules, pointes légèrement ouvertes", "Descends entre tes jambes, buste fier"],
    mistake: "Laisser les talons décoller du sol.",
  },
  {
    keys: ["squat"],
    cues: ["Pieds largeur d'épaules, pointes légèrement ouvertes", "Inspire, gaine, puis assieds-toi entre tes talons", "Genoux dans l'axe des pieds, dos neutre"],
    mistake: "Genoux qui rentrent vers l'intérieur à la remontée.",
  },
  {
    keys: ["leg extension", "extension des jambes"],
    cues: ["Genoux alignés avec l'axe de la machine", "Marque 1 s de contraction en haut", "Descente lente et contrôlée"],
    mistake: "Donner un élan avec le bassin.",
  },
  {
    keys: ["leg curl", "nordic", "flexion ischio"],
    cues: ["Hanches bien plaquées sur le banc", "Ramène les talons vers les fesses", "Descente lente : c'est là que l'ischio travaille le plus"],
    mistake: "Décoller les hanches pour tricher.",
  },
  {
    keys: ["mollet", "calf"],
    cues: ["Amplitude complète : étire bien en bas", "Pause 1 s en haut sur la pointe des pieds", "Genoux fixes, pas de rebond"],
    mistake: "Faire des petits rebonds rapides sans amplitude.",
  },
  {
    keys: ["adduct", "abduct"],
    cues: ["Dos calé contre le dossier", "Mouvement lent, pas d'à-coups", "Garde 1 s la position fermée/ouverte"],
    mistake: "Laisser les poids claquer entre chaque répétition.",
  },
  {
    keys: ["developpe couche", "bench press", "developpe incline", "developpe decline", "chest press", "incline dumbbell press", "developpe assis convergence"],
    cues: ["Omoplates serrées et basses, petite cambrure naturelle", "Pieds ancrés au sol", "Descends vers le bas des pecs, coudes à ~45° du corps"],
    mistake: "Coudes à 90° et épaules qui remontent : risque pour l'épaule.",
  },
  {
    keys: ["ecarte", "fly", "crossover", "pec deck", "butterfly"],
    cues: ["Coudes légèrement fléchis et fixes", "Ouvre jusqu'à sentir l'étirement des pecs", "Ramène comme si tu enlaçais un arbre"],
    mistake: "Plier les bras : l'exercice devient un développé.",
  },
  {
    keys: ["dips"],
    cues: ["Buste penché en avant = pecs, buste droit = triceps", "Descends jusqu'à ce que les épaules soient au niveau des coudes", "Épaules basses, loin des oreilles"],
    mistake: "Descendre trop bas avec les épaules qui remontent.",
  },
  {
    keys: ["pompe", "push-up", "push up"],
    cues: ["Corps gainé, aligné de la tête aux talons", "Mains un peu plus larges que les épaules", "Poitrine jusqu'au sol, coudes à ~45°"],
    mistake: "Laisser le bassin s'affaisser.",
  },
  {
    keys: ["traction", "pull-up", "pull up", "chin-up", "chin up"],
    cues: ["Démarre bras tendus, épaules abaissées", "Tire les coudes vers les hanches", "Menton au-dessus de la barre, descente contrôlée"],
    mistake: "Se balancer ou faire des demi-répétitions.",
  },
  {
    keys: ["tirage vertical", "lat pulldown", "pulldown"],
    cues: ["Cuisses bloquées sous les boudins", "Tire la barre vers le haut de la poitrine", "Poitrine sortie, coudes vers le bas"],
    mistake: "Tirer derrière la nuque ou se pencher trop en arrière.",
  },
  {
    keys: ["tirage horizontal", "seated cable row", "rowing assis"],
    cues: ["Dos droit, léger appui sur les pieds", "Tire vers le nombril en serrant les omoplates", "Laisse les épaules s'étirer vers l'avant en fin de retour"],
    mistake: "Balancer le buste d'avant en arrière.",
  },
  {
    keys: ["rowing", "row"],
    cues: ["Dos plat, buste incliné et stable", "Tire avec les coudes, pas avec les mains", "Serre les omoplates en fin de mouvement"],
    mistake: "Arrondir le dos ou se relever pour tricher.",
  },
  {
    keys: ["pull-over", "pullover"],
    cues: ["Bras quasi tendus", "Pense à pousser la barre vers les cuisses avec les dorsaux", "Contrôle la remontée pour bien étirer"],
    mistake: "Plier les coudes et faire travailler les triceps.",
  },
  {
    keys: ["face pull"],
    cues: ["Corde à hauteur du visage", "Tire vers le front en écartant les mains", "Termine en rotation externe, pouces vers l'arrière"],
    mistake: "Charger trop lourd et tirer avec le dos.",
  },
  {
    keys: ["elevation laterale", "elevations laterales", "lateral raise"],
    cues: ["Légère flexion des coudes", "Monte jusqu'à hauteur d'épaules, pas plus", "Mène avec les coudes, descente lente"],
    mistake: "Prendre de l'élan avec le corps.",
  },
  {
    keys: ["developpe militaire", "military", "overhead press", "developpe halteres assis", "shoulder press", "developpe epaules", "seated dumbbell press"],
    cues: ["Abdos et fessiers serrés, pas de cambrure", "Pousse au-dessus de la tête, la tête passe sous la barre", "Coudes légèrement devant le corps"],
    mistake: "Cambrer fortement le bas du dos pour pousser.",
  },
  {
    keys: ["shrug", "haussement"],
    cues: ["Bras tendus, monte les épaules vers les oreilles", "Pause 1 s en haut", "Ne roule pas les épaules"],
    mistake: "Plier les bras pendant le mouvement.",
  },
  {
    keys: ["fermier", "farmer"],
    cues: ["Charges lourdes, bras tendus", "Marche à petits pas, buste droit", "Épaules basses et gainage permanent"],
    mistake: "Se pencher d'un côté en marchant.",
  },
  {
    keys: ["curl marteau", "hammer"],
    cues: ["Prise neutre, pouces vers le haut", "Coudes collés au corps", "Monte sans balancer"],
    mistake: "Balancer le buste pour monter la charge.",
  },
  {
    keys: ["curl"],
    cues: ["Coudes fixes le long du corps", "Monte en contractant, descends lentement (2-3 s)", "Amplitude complète, bras presque tendus en bas"],
    mistake: "Utiliser le dos et les épaules pour tricher.",
  },
  {
    keys: ["extension", "triceps", "barre au front", "skull", "kickback", "jm press"],
    cues: ["Coudes fixes : seul l'avant-bras bouge", "Tends complètement le bras en serrant le triceps", "Descente contrôlée"],
    mistake: "Écarter les coudes vers l'extérieur.",
  },
  {
    keys: ["crunch", "machine abdos"],
    cues: ["Enroule la colonne vertèbre par vertèbre", "Expire fort en contractant", "Ne tire pas sur la nuque"],
    mistake: "Tirer avec les bras ou les hanches.",
  },
  {
    keys: ["releve de jambes", "leg raise", "toes to bar", "orteils"],
    cues: ["Pas de balancement", "Enroule le bassin vers le haut à la fin", "Descente lente et contrôlée"],
    mistake: "Monter seulement les jambes sans enrouler le bassin.",
  },
  {
    keys: ["planche", "plank", "gainage", "hollow"],
    cues: ["Corps aligné, fessiers et abdos serrés", "Respire calmement, ne bloque pas", "Arrête quand la position se dégrade"],
    mistake: "Bassin trop haut ou dos creusé.",
  },
  {
    keys: ["roue", "ab wheel"],
    cues: ["Démarre à genoux, dos légèrement arrondi", "Avance tant que le dos ne se creuse pas", "Reviens en contractant les abdos"],
    mistake: "Aller trop loin et creuser le bas du dos.",
  },
  {
    keys: ["vacuum", "aspiration"],
    cues: ["Expire tout l'air", "Rentre le nombril vers la colonne", "Tiens en respirant légèrement par le haut du thorax"],
    mistake: "Bloquer complètement la respiration.",
  },
  {
    keys: ["swing", "kettlebell"],
    cues: ["C'est une charnière de hanche, pas un squat", "Projette les hanches vers l'avant de façon explosive", "Bras détendus : ce sont les hanches qui lancent"],
    mistake: "Lever la kettlebell avec les bras ou les épaules.",
  },
  {
    keys: ["burpee"],
    cues: ["Mains au sol, pieds en arrière, poitrine au sol", "Ramène les pieds et saute bras en l'air", "Garde un rythme régulier"],
    mistake: "Partir trop vite et s'épuiser en 20 secondes.",
  },
  {
    keys: ["mountain"],
    cues: ["Position de pompe, épaules au-dessus des mains", "Ramène les genoux vers la poitrine en alternance", "Bassin bas et stable"],
    mistake: "Lever les fesses trop haut.",
  },
  {
    keys: ["traineau", "sled"],
    cues: ["Bras tendus ou semi-fléchis sur les poignées", "Corps incliné à ~45°", "Petits pas rapides et puissants"],
    mistake: "Se redresser et pousser avec les bras.",
  },
];

/** Renvoie { cues, mistake } pour un exercice, ou null si aucun guide ne correspond. */
export const getExerciseGuide = (exo) => {
  if (!exo) return null;
  if (Array.isArray(exo.cues) && exo.cues.length) {
    return { cues: exo.cues, mistake: exo.mistake || null };
  }
  const name = normalize(exo.name);
  const guide = GUIDES.find((g) => g.keys.some((k) => name.includes(normalize(k))));
  return guide ? { cues: guide.cues, mistake: guide.mistake } : null;
};

/** "3-0-1-0" -> explication lisible du tempo. */
export const describeTempo = (tempo) => {
  if (!tempo || typeof tempo !== "string") return null;
  const parts = tempo.split("-").map((p) => p.trim());
  if (parts.length !== 4 || parts.some((p) => !/^(\d+|x|X)$/.test(p))) return null;
  const fmt = (p) => (p.toLowerCase() === "x" ? "explosif" : `${p}s`);
  const [down, bottom, up, top] = parts;
  const chunks = [`${fmt(down)} descente`];
  if (bottom !== "0") chunks.push(`${fmt(bottom)} pause en bas`);
  chunks.push(up === "1" ? "montée dynamique" : `${fmt(up)} montée`);
  if (top !== "0") chunks.push(`${fmt(top)} contraction`);
  return chunks.join(" · ");
};

/** 90 -> "1 min 30", 45 -> "45 s" */
export const formatRest = (sec) => {
  const s = parseInt(sec) || 0;
  if (s <= 0) return null;
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r ? `${m} min ${String(r).padStart(2, "0")}` : `${m} min`;
};

const parseTopReps = (reps) => {
  if (reps == null) return 10;
  const str = String(reps);
  if (/max/i.test(str)) return 12;
  const nums = str.match(/\d+/g);
  return nums ? parseInt(nums[nums.length - 1]) : 10;
};

/** Estimation de la durée d'une séance (min), échauffement compris. */
export const estimateSessionMinutes = (session) => {
  const exercises = Array.isArray(session?.exercises) ? session.exercises : [];
  if (!exercises.length) return 0;
  let seconds = 5 * 60; // échauffement général
  exercises.forEach((exo) => {
    const sets = parseInt(exo.sets) || 1;
    const rest = parseInt(exo.rest) || 0;
    let work;
    if (exo.unit === "minutes") work = parseTopReps(exo.reps) * 60;
    else if (exo.unit === "seconds") work = parseTopReps(exo.reps);
    else work = parseTopReps(exo.reps) * 4; // ~4 s par répétition
    seconds += sets * work + Math.max(0, sets - 1) * rest + 60; // +1 min d'installation
  });
  return Math.round(seconds / 60 / 5) * 5;
};

export const countSessionSets = (session) =>
  (session?.exercises || []).reduce((acc, e) => acc + (parseInt(e.sets) || 0), 0);

export const LEVEL_STYLES = {
  "Débutant": "badge-green",
  "Intermédiaire": "badge-blue",
  "Avancé": "badge-red",
};
