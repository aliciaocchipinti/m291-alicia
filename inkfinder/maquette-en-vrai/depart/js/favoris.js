// =========================
// S15 - PAGE FAVORIS
// =========================

const conteneur = document.querySelector(
  "#liste-favoris"
);

const etat = document.querySelector(
  "#etat-favoris"
);


// AFFICHER LES FAVORIS

function afficherFavoris() {

  const favoris = lireFavoris();

  conteneur.textContent = "";


  // SI AUCUN FAVORI

  if (favoris.length === 0) {

    etat.textContent =
      "Aucun tatoueur enregistré pour le moment.";

    return;

  }


  // NOMBRE DE FAVORIS

  if (favoris.length === 1) {

    etat.textContent =
      "1 tatoueur enregistré";

  } else {

    etat.textContent =
      favoris.length + " tatoueurs enregistrés";

  }


  // CRÉER LES CARTES

  for (const tatoueur of favoris) {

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


    // VILLE

    const localisation = document.createElement("p");

    localisation.className = "localisation";

    localisation.textContent = "● " + tatoueur.ville;


    // STYLES

    const tags = document.createElement("div");

    tags.className = "tags";

    const style1 = document.createElement("span");

    style1.className = "tag";

    style1.textContent = tatoueur.style1;

    const style2 = document.createElement("span");

    style2.className = "tag";

    style2.textContent = tatoueur.style2;

    tags.append(style1, style2);


    // NOTE

    const note = document.createElement("p");

    note.className = "note";

    if (tatoueur.avis > 0) {

      note.textContent =
        "★ " + tatoueur.note +
        " (" + tatoueur.avis + " avis)";

    } else {

      note.textContent = "Aucun avis";

    }


    // BOUTON SUPPRIMER

    const supprimer = document.createElement("button");

    supprimer.type = "button";

    supprimer.className = "bouton-supprimer-favori";

    supprimer.textContent = "Retirer des favoris";

    supprimer.setAttribute(
      "aria-label",
      "Retirer " + tatoueur.nom + " des favoris"
    );

    supprimer.addEventListener("click", function () {

      try {

        retirerFavori(tatoueur.id);

        afficherFavoris();

        etat.setAttribute("tabindex", "-1");

        etat.focus();

      } catch (erreur) {

        console.error(erreur);

        etat.textContent =
          "Impossible de retirer ce tatoueur.";

      }

    });


    // FLÈCHE VERS LA FICHE

    const profil = document.createElement("a");

    profil.href =
      "resultats.html?id=" + tatoueur.id;

    profil.className = "ouvrir-profil";

    profil.textContent = "›";

    profil.setAttribute(
      "aria-label",
      "Voir le profil de " + tatoueur.nom
    );


    // ASSEMBLER LA CARTE

    infos.append(
      nom,
      localisation,
      tags,
      note,
      supprimer
    );

    carte.append(image, infos, profil);

    conteneur.append(carte);

  }

}


// AFFICHAGE AU CHARGEMENT

afficherFavoris();


// ACTUALISATION LORS DU RETOUR SUR LA PAGE

window.addEventListener("pageshow", afficherFavoris);