// Boutique : les bordures de cartes (bordures.js), une colonne par rang (A, S, SR, SSR/Z), chacune montrée sur la
// même carte du jeu. Des pastilles de rang mènent à chaque colonne (et suivent le défilement). Toucher un cadre
// l'ouvre en grand : on passe d'un cadre à l'autre de son rang (flèches ou glissement) et on peut l'essayer sur ses
// propres cartes. L'achat ouvrira quand le prix et l'application aux cartes seront décidés.

const carteVitrine = CARTES.find(carte => carte.rang === 4 && carte.illustration) || CARTES[0];
const vitrine = document.querySelector("[data-bordures]");
const pastillesRangs = document.querySelector("[data-rangs-bordures]");
const ANIMATIONS = { fixe: "Non animés", petite: "Petite animation", classique: "Animation classique", grosse: "Grosse animation" };
const categorieDe = bordure => CATEGORIES_BORDURES.find(categorie => categorie.id === bordure.categorie);
const cadresDuRang = categorie => BORDURES.filter(bordure => bordure.categorie === categorie.id);

function creerArticleBordure(bordure) {
  const article = element("button", "article-bordure");
  article.type = "button";
  article.setAttribute("aria-label", `Voir le cadre ${bordure.nom} en grand`);
  const carte = creerCarte(carteVitrine);
  carte.classList.add(`bordure--${bordure.id}`);
  article.append(carte, element("span", "article-bordure__nom", bordure.nom),
    element("span", "article-bordure__description", bordure.description));
  article.addEventListener("click", () => ouvrirApercu(bordure));
  return article;
}

vitrine.replaceChildren(...CATEGORIES_BORDURES.map(categorie => {
  const colonne = element("section", "colonne-bordures");
  colonne.dataset.rang = categorie.rang;
  const entete = element("header", "colonne-bordures__entete");
  entete.append(element("span", "pastille-rang", categorie.rang === "SSR" ? "SSR/Z" : categorie.rang),
    element("h3", "colonne-bordures__titre", categorie.nom), element("span", "colonne-bordures__sous-titre", ANIMATIONS[categorie.id]));
  const liste = element("div", "colonne-bordures__liste");
  liste.append(...cadresDuRang(categorie).map(creerArticleBordure));
  colonne.append(entete, liste);
  return colonne;
}));

document.fonts.ready.then(() => ajusterProprietes(vitrine));

// ── Pastilles de rang : toucher une pastille amène sa colonne ; la pastille de la colonne visible s'allume ──

const colonnes = [...vitrine.querySelectorAll(".colonne-bordures")];
pastillesRangs.replaceChildren(...CATEGORIES_BORDURES.map((categorie, rang) => {
  const pastille = element("button", "pastille-rang pastille-rang--bouton", categorie.rang === "SSR" ? "SSR/Z" : categorie.rang);
  pastille.type = "button";
  pastille.dataset.rang = categorie.rang;
  pastille.setAttribute("aria-label", categorie.nom);
  pastille.addEventListener("click", () => {
    vitrine.scrollTo({ left: colonnes[rang].offsetLeft - vitrine.offsetLeft - 14, behavior: "smooth" });
  });
  return pastille;
}));

function allumerPastille() {
  const proche = colonnes.reduce((meilleure, colonne, rang) => {
    const ecart = Math.abs(colonne.offsetLeft - vitrine.offsetLeft - 14 - vitrine.scrollLeft);
    return ecart < meilleure.ecart ? { rang, ecart } : meilleure;
  }, { rang: 0, ecart: Infinity }).rang;
  pastillesRangs.querySelectorAll("button").forEach((pastille, rang) => pastille.classList.toggle("pastille-rang--active", rang === proche));
}

vitrine.addEventListener("scroll", allumerPastille, { passive: true });
allumerPastille();

// ── Aperçu d'un cadre en grand ──

const apercu = document.querySelector("[data-apercu-cadre]");
const apercuCarte = apercu.querySelector("[data-apercu-carte]");
let apercuEnCours = null; // { bordure, carte }

// Cartes pour essayer le cadre : celles du joueur (illustrées), sinon la carte de la vitrine
function cartesEssai() {
  const possedees = lireCollection();
  const miennes = CARTES.filter(carte => possedees[carte.id] && carte.illustration);
  return miennes.length ? miennes : [carteVitrine];
}

function afficherApercu(sens = 0) {
  const { bordure, carte } = apercuEnCours;
  const categorie = categorieDe(bordure);
  const cadres = cadresDuRang(categorie);
  const rendu = creerCarte(carte);
  rendu.classList.add(`bordure--${bordure.id}`);
  apercuCarte.replaceChildren(rendu);
  ajusterProprietes(apercuCarte);
  if (sens) rendu.animate([{ opacity: 0, translate: `${sens * 40}px 0` }, { opacity: 1, translate: "0 0" }], { duration: 260, easing: "ease-out" });

  apercu.dataset.rang = categorie.rang;
  apercu.querySelector("[data-apercu-rang]").textContent = categorie.rang === "SSR" ? "SSR/Z" : categorie.rang;
  apercu.querySelector("[data-apercu-nom]").textContent = bordure.nom;
  apercu.querySelector("[data-apercu-type]").textContent = `${categorie.nom} · ${ANIMATIONS[categorie.id]}`;
  apercu.querySelector("[data-apercu-description]").textContent = bordure.description;
  apercu.querySelector("[data-apercu-position]").textContent = `${cadres.indexOf(bordure) + 1} / ${cadres.length}`;
  apercu.querySelector("[data-apercu-essai]").hidden = cartesEssai().length < 2;
}

function ouvrirApercu(bordure) {
  apercuEnCours = { bordure, carte: carteVitrine };
  apercu.hidden = false;
  document.body.classList.add("apercu-ouvert");
  afficherApercu();
  apercu.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
  apercuCarte.animate([{ scale: "0.85" }, { scale: "1" }], { duration: 300, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" });
}

function fermerApercu() {
  apercu.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-in" }).finished.then(() => {
    apercu.hidden = true;
    apercuCarte.replaceChildren();
    document.body.classList.remove("apercu-ouvert");
  });
}

// Cadre précédent ou suivant du même rang (en boucle)
function changerCadre(sens) {
  const cadres = cadresDuRang(categorieDe(apercuEnCours.bordure));
  const rang = (cadres.indexOf(apercuEnCours.bordure) + sens + cadres.length) % cadres.length;
  apercuEnCours.bordure = cadres[rang];
  afficherApercu(sens);
}

// Une autre de ses cartes, au hasard, pour essayer le cadre
function changerCarteEssai() {
  const cartes = cartesEssai().filter(carte => carte !== apercuEnCours.carte);
  if (!cartes.length) return;
  apercuEnCours.carte = cartes[Math.floor(Math.random() * cartes.length)];
  afficherApercu();
}

apercu.querySelector("[data-apercu-fermer]").addEventListener("click", fermerApercu);
apercu.querySelector("[data-apercu-precedent]").addEventListener("click", () => changerCadre(-1));
apercu.querySelector("[data-apercu-suivant]").addEventListener("click", () => changerCadre(1));
apercu.querySelector("[data-apercu-essai]").addEventListener("click", changerCarteEssai);
apercu.addEventListener("click", evenement => {
  if (evenement.target === apercu) fermerApercu();
});
document.addEventListener("keydown", evenement => {
  if (apercu.hidden) return;
  if (evenement.key === "Escape") fermerApercu();
  if (evenement.key === "ArrowLeft") changerCadre(-1);
  if (evenement.key === "ArrowRight") changerCadre(1);
});

// Glisser la carte vers la gauche ou la droite change de cadre
let departGlisse = null;
apercuCarte.addEventListener("pointerdown", evenement => { departGlisse = evenement.clientX; });
apercuCarte.addEventListener("pointerup", evenement => {
  if (departGlisse === null) return;
  const dx = evenement.clientX - departGlisse;
  departGlisse = null;
  if (Math.abs(dx) > 40) changerCadre(dx < 0 ? 1 : -1);
});
// ── Onglets : la monnaie en haut (Animas, Tokens), le rayon en bas (Décorations, Événements) ──
// Chaque rayon a son panneau data-rayon="<monnaie>-<rayon>" ; sans panneau, le rayon affiche « Bientôt ».

const choixBoutique = { monnaie: "animas", rayon: "decorations" };

function afficherRayon() {
  for (const bouton of document.querySelectorAll("[data-monnaie]")) {
    bouton.setAttribute("aria-selected", String(bouton.dataset.monnaie === choixBoutique.monnaie));
  }
  for (const bouton of document.querySelectorAll("[data-rayon-onglet]")) {
    bouton.setAttribute("aria-selected", String(bouton.dataset.rayonOnglet === choixBoutique.rayon));
  }
  const cle = `${choixBoutique.monnaie}-${choixBoutique.rayon}`;
  let trouve = false;
  for (const panneau of document.querySelectorAll("[data-rayon]")) {
    panneau.hidden = panneau.dataset.rayon !== cle;
    trouve ||= !panneau.hidden;
  }
  document.querySelector("[data-rayon-vide]").hidden = trouve;
  window.scrollTo(0, 0);
}

for (const bouton of document.querySelectorAll("[data-monnaie]")) {
  bouton.addEventListener("click", () => {
    choixBoutique.monnaie = bouton.dataset.monnaie;
    afficherRayon();
  });
}
for (const bouton of document.querySelectorAll("[data-rayon-onglet]")) {
  bouton.addEventListener("click", () => {
    choixBoutique.rayon = bouton.dataset.rayonOnglet;
    afficherRayon();
  });
}
afficherRayon();
