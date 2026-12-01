// Boutique : les bordures de cartes (bordures.js), une colonne par rang (A, S, SR, SSR/Z), chacune montrée sur la
// même carte du jeu. L'achat ouvrira quand le prix et l'application aux cartes seront décidés.

const carteVitrine = CARTES.find(carte => carte.rang === 4 && carte.illustration) || CARTES[0];
const vitrine = document.querySelector("[data-bordures]");
const ANIMATIONS = { fixe: "Non animés", petite: "Petite animation", classique: "Animation classique", grosse: "Grosse animation" };

function creerArticleBordure(bordure) {
  const article = element("article", "article-bordure");
  const carte = creerCarte(carteVitrine);
  carte.classList.add(`bordure--${bordure.id}`);
  article.append(carte, element("h3", "article-bordure__nom", bordure.nom),
    element("p", "article-bordure__description", bordure.description));
  return article;
}

vitrine.replaceChildren(...CATEGORIES_BORDURES.map(categorie => {
  const colonne = element("section", "colonne-bordures");
  colonne.dataset.rang = categorie.rang;
  const entete = element("header", "colonne-bordures__entete");
  entete.append(element("h3", "colonne-bordures__titre", categorie.nom), element("span", "colonne-bordures__sous-titre", ANIMATIONS[categorie.id]));
  const liste = element("div", "colonne-bordures__liste");
  liste.append(...BORDURES.filter(bordure => bordure.categorie === categorie.id).map(creerArticleBordure));
  colonne.append(entete, liste);
  return colonne;
}));

document.fonts.ready.then(() => ajusterProprietes(vitrine));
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
