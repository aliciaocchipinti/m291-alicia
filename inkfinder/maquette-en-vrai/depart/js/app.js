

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

    // RESTAURER LES TATOUEURS AJOUTÉS

    const ajouts = JSON.parse(
      sessionStorage.getItem("inkfinder-ajouts") || "[]"
    );

    tousLesTatoueurs = [...ajouts, ...donnees];


    // RESTAURER LA RECHERCHE

    champRecherche.value =
      sessionStorage.getItem("inkfinder-recherche") || "";

    styleActif =
      sessionStorage.getItem("inkfinder-style") || "Tous";


    // RESTAURER LE BOUTON DE STYLE ACTIF

    for (const bouton of boutonsStyles) {

      const actif = bouton.dataset.style === styleActif;

      bouton.classList.toggle("actif", actif);

      bouton.setAttribute(
        "aria-pressed",
        String(actif)
      );

    }


    // AFFICHER LES RÉSULTATS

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

    image.alt = "Illustration de tatouage";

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

    profil.href = "resultats.html?id=" + tatoueur.id;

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
  // MÉMORISER LA RECHERCHE

  sessionStorage.setItem(
    "inkfinder-recherche",
    champRecherche.value
  );

  sessionStorage.setItem(
    "inkfinder-style",
    styleActif
  );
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
// =========================
// S12 - FORMULAIRE
// =========================

const formulaire = document.querySelector(
  "#formulaire-ajout"
);

const zoneErreurs = document.querySelector(
  "#erreurs"
);

const confirmation = document.querySelector(
  "#confirmation"
);


formulaire.addEventListener("submit", function (event) {

  event.preventDefault();

  confirmation.textContent = "";

  const donnees = new FormData(formulaire);

  const nom = donnees.get("nom").trim();

  const ville = donnees.get("ville").trim();

  const erreurs = [];


  // RÈGLE 1 : VÉRIFIER LE NOM

  if (nom.length < 2) {

    erreurs.push(
      "Erreur : le nom doit contenir au moins 2 caractères."
    );

  }


  // RÈGLE 2 : VÉRIFIER LA VILLE

  if (ville.length < 2) {

    erreurs.push(
      "Erreur : la ville doit contenir au moins 2 caractères."
    );

  }


  // AFFICHER LES ERREURS

  if (erreurs.length > 0) {

    zoneErreurs.textContent = erreurs.join("\n");

    return;

  }

  if (!donneesChargees) {

    zoneErreurs.textContent =
      "Erreur : les données ne sont pas disponibles.";

    return;

  }

  zoneErreurs.textContent = "";


  // CRÉER LA NOUVELLE FICHE

  const nouveauTatoueur = {

    id: Date.now(),
    nom: nom,
    ville: ville,
    style1: "Non renseigné",
    style2: "Non renseigné",
    note: 0,
    avis: 0,
    disponible: false,
    image: "images/studio-noir.jpg"

  };


  // AJOUTER LE TATOUEUR AU DÉBUT DE LA LISTE

  tousLesTatoueurs.unshift(nouveauTatoueur);
  // CONSERVER LES AJOUTS ENTRE LES PAGES

  const ajouts = JSON.parse(
    sessionStorage.getItem("inkfinder-ajouts") || "[]"
  );

  ajouts.unshift(nouveauTatoueur);

  sessionStorage.setItem(
    "inkfinder-ajouts",
    JSON.stringify(ajouts)
  );

  // RÉINITIALISER LA RECHERCHE

  champRecherche.value = "";

  styleActif = "Tous";

  for (const bouton of boutonsStyles) {

    const actif = bouton.dataset.style === "Tous";

    bouton.classList.toggle("actif", actif);

    bouton.setAttribute(
      "aria-pressed",
      String(actif)
    );

  }


  // ACTUALISER LA LISTE

  appliquerFiltres();

  formulaire.reset();

  confirmation.textContent =
    "Le tatoueur a bien été ajouté à la liste.";

});