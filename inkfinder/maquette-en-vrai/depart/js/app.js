

// =========================
// DONNÉES
// =========================

let tousLesTatoueurs = [];


// =========================
// ÉLÉMENTS DE LA PAGE
// =========================

const conteneur = document.querySelector("#liste-cartes");
const etat = document.querySelector("#etat");


// =========================
// CHARGEMENT DU JSON
// =========================

fetch("data.json")

  .then(function (reponse) {

    console.log("Statut :", reponse.status);

    if (!reponse.ok) {
      throw new Error("Impossible de charger data.json");
    }

    return reponse.json();

  })

  .then(function (donnees) {

    console.log(donnees);
    console.log("Nombre de tatoueurs :", donnees.length);

    tousLesTatoueurs = donnees;

    donneesChargees = true;

    appliquerFiltres();

  })

  .catch(function (erreur) {

    console.error(erreur);

    etat.textContent =
      "Impossible de charger les tatoueurs. Rechargez la page dans un moment.";

  });


// =========================
// AFFICHAGE DES TATOUEURS
// =========================

function afficherTatoueurs(liste) {

  conteneur.textContent = "";


  // ÉTAT VIDE
  if (liste.length === 0) {

    etat.textContent = "Aucun tatoueur pour le moment.";

    return;

  }


  // LES DONNÉES SONT ARRIVÉES
  etat.textContent = "";


  // UNE CARTE POUR CHAQUE FICHE
  for (const tatoueur of liste) {


    // CARTE
    const carte = document.createElement("article");

    carte.className = "carte-tatoueur";


    // IMAGE
    const image = document.createElement("img");

    image.src = tatoueur.image;

    image.alt =
      "Tatouage réalisé par " + tatoueur.nom;

    image.className = "image-tatoueur";


    // CONTENEUR DES INFORMATIONS
    const infos = document.createElement("div");

    infos.className = "infos-tatoueur";


    // NOM
    const nom = document.createElement("h3");

    nom.textContent = tatoueur.nom;


    // LOCALISATION
    const localisation = document.createElement("p");

    localisation.className = "localisation";


    const pointLocalisation = document.createElement("span");

    pointLocalisation.textContent = "●";

    pointLocalisation.setAttribute(
      "aria-hidden",
      "true"
    );


    const ville = document.createTextNode(
      " " + tatoueur.ville
    );


    localisation.append(
      pointLocalisation,
      ville
    );


    // TAGS
    const tags = document.createElement("div");

    tags.className = "tags";


    const style1 = document.createElement("span");

    style1.className = "tag";

    style1.textContent = tatoueur.style1;


    const style2 = document.createElement("span");

    style2.className = "tag";

    style2.textContent = tatoueur.style2;


    tags.append(
      style1,
      style2
    );


    // NOTE
    const note = document.createElement("p");

    note.className = "note";


    const etoile = document.createElement("span");

    etoile.className = "etoile";

    etoile.textContent = "★";

    etoile.setAttribute(
      "aria-hidden",
      "true"
    );


    const texteNote = document.createTextNode(
      " " + tatoueur.note + " "
    );


    const avis = document.createElement("span");

    avis.className = "avis";

    avis.textContent =
      "(" + tatoueur.avis + " avis)";


    note.append(
      etoile,
      texteNote,
      avis
    );


    // INFORMATIONS
    infos.append(
      nom,
      localisation,
      tags,
      note
    );


    // FLÈCHE PROFIL
    const profil = document.createElement("a");

    profil.href = "#";

    profil.className = "ouvrir-profil";

    profil.textContent = "›";

    profil.setAttribute(
      "aria-label",
      "Voir le profil de " + tatoueur.nom
    );


    // AJOUTER TOUT DANS LA CARTE
    carte.append(
      image,
      infos,
      profil
    );


    // AJOUTER LA CARTE À LA PAGE
    conteneur.append(carte);

  }

}
// =========================
// S12 - RECHERCHE ET FILTRES
// =========================

const champRecherche = document.querySelector(
  "#recherche-tatoueur"
);

const aucunResultat = document.querySelector(
  "#aucun-resultat"
);

let styleActif = "Tous";
let donneesChargees = false;


function appliquerFiltres() {

  if (!donneesChargees) {
    return;
  }

  const texte = champRecherche.value
    .trim()
    .toLowerCase();

  const resultats = tousLesTatoueurs.filter(
    function (tatoueur) {

      const correspondRecherche =
        tatoueur.nom.toLowerCase().includes(texte) ||
        tatoueur.ville.toLowerCase().includes(texte);

      const correspondStyle =
        styleActif === "Tous" ||
        tatoueur.style1 === styleActif ||
        tatoueur.style2 === styleActif;

      return correspondRecherche && correspondStyle;

    }
  );

  afficherTatoueurs(resultats);

  const rechercheSansResultat =
    resultats.length === 0 &&
    tousLesTatoueurs.length > 0;

  aucunResultat.hidden = !rechercheSansResultat;

  if (rechercheSansResultat) {
    etat.textContent = "";
  }

}


champRecherche.addEventListener(
  "input",
  appliquerFiltres
);
// =========================
// S12 - BOUTONS DE STYLES
// =========================

const boutonsStyles = document.querySelectorAll(
  ".style-bouton"
);

for (const bouton of boutonsStyles) {

  bouton.addEventListener("click", function () {

    styleActif = bouton.dataset.style;

    for (const autreBouton of boutonsStyles) {

      autreBouton.classList.remove("actif");

      autreBouton.setAttribute(
        "aria-pressed",
        "false"
      );

    }

    bouton.classList.add("actif");

    bouton.setAttribute("aria-pressed", "true");

    appliquerFiltres();

  });

}