// Bordures de cartes vendues dans la Boutique (styles : bordures.css, classe « bordure--<id> »), rangées par
// catégorie selon leur animation. Le prix et la façon de les appliquer aux cartes restent à définir.

// Chaque catégorie correspond à un rang : non animés (A), petite animation (S), animation classique (SR),
// grosse animation (SSR/Z)
const CATEGORIES_BORDURES = [
  { id: "fixe", rang: "A", nom: "Cadres Rang A" },
  { id: "petite", rang: "S", nom: "Cadres Rang S" },
  { id: "classique", rang: "SR", nom: "Cadres Rang SR" },
  { id: "grosse", rang: "SSR", nom: "Cadres Rang SSR/Z" },
];

const BORDURES = [
  // Non animées
  { id: "ame", categorie: "fixe", nom: "Âme", description: "Notre symbole 魂 en motif, filet prisma." },
  { id: "toxique", categorie: "fixe", nom: "Toxique", description: "Noir et vert acide lumineux." },
  { id: "amethyste", categorie: "fixe", nom: "Améthyste", description: "Violet taillé en facettes." },
  { id: "rubis", categorie: "fixe", nom: "Rubis", description: "Rouge taillé en facettes." },
  { id: "origami", categorie: "fixe", nom: "Origami", description: "Papier blanc plié, filet noir." },
  // Petite animation : mouvement lent ou discret
  { id: "aurore", categorie: "petite", nom: "Aurore boréale", description: "Des voiles verts et violets qui glissent." },
  { id: "cosmos", categorie: "petite", nom: "Cosmos", description: "Nébuleuse et étoiles qui scintillent." },
  { id: "sakura", categorie: "petite", nom: "Sakura", description: "Pétales qui tombent en biais." },
  { id: "poussiere-or", categorie: "petite", nom: "Poussière d'or", description: "Paillettes d'or qui scintillent sur du noir." },
  { id: "plumes", categorie: "petite", nom: "Plumes", description: "Plumes blanches qui descendent en planant." },
  // Animation classique : tout le cadre est en mouvement
  { id: "prisma-vivant", categorie: "classique", nom: "Prisma vivant", description: "L'arc-en-ciel défile autour de la carte." },
  { id: "celeste", categorie: "classique", nom: "Céleste", description: "De l'or en mouvement." },
  { id: "ocean", categorie: "classique", nom: "Océan", description: "Vagues japonaises qui défilent." },
  { id: "cristal", categorie: "classique", nom: "Cristal Anima", description: "Facettes noires, filet prisma, éclat qui traverse." },
  { id: "damas", categorie: "classique", nom: "Damas doré", description: "Motif d'or sur noir, reflet qui passe." },
  // Grosse animation : mouvement rapide et lueur qui pulse
  { id: "flammes", categorie: "grosse", nom: "Flammes", description: "Un feu qui ondule vers le haut." },
  { id: "flamme-ame", categorie: "grosse", nom: "Flamme d'âme", description: "Un feu violet qui monte." },
  { id: "magma", categorie: "grosse", nom: "Magma", description: "Lave qui coule vite, lueur qui gronde." },
  { id: "trou-noir", categorie: "grosse", nom: "Trou noir", description: "Spirale qui aspire, halo violet." },
  { id: "glitch", categorie: "grosse", nom: "Glitch", description: "Le cadre se brouille par à-coups." },
];
