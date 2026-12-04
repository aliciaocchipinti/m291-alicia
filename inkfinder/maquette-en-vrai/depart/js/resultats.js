// =========================
// S15 - FICHE TATOUEUR
// =========================


// ÉLÉMENTS DE LA PAGE

const fiche = document.querySelector("#fiche-tatoueur");

const etat = document.querySelector("#etat-fiche");


// RÉCUPÉRER L'IDENTIFIANT DANS L'URL

const parametres = new URLSearchParams(
  window.location.search
);

const id = parametres.get("id");


// CHARGEMENT DES DONNÉES

if (id === null) {

  etat.textContent =
    "Sélectionnez un tatoueur dans la liste pour consulter sa fiche.";

} else {

  fetch("data.json")

    .then(function (reponse) {

      if (!reponse.ok) {

        throw new Error("Impossible de charger les données.");

      }

      return reponse.json();

    })

    .then(function (donnees) {

      // RÉCUPÉRER LES TATOUEURS AJOUTÉS

      const ajouts = JSON.parse(
        sessionStorage.getItem("inkfinder-ajouts") || "[]"
      );

      const tousLesTatoueurs = [...ajouts, ...donnees];


      // TROUVER LE TATOUEUR CORRESPONDANT

      const tatoueur = tousLesTatoueurs.find(
        function (element) {

          return String(element.id) === id;

        }
      );

      if (!tatoueur) {

        etat.textContent =
          "Ce tatoueur est introuvable.";

        return;

      }

      afficherFiche(tatoueur);

    })

    .catch(function (erreur) {

      console.error(erreur);

      etat.textContent =
        "Impossible de charger la fiche du tatoueur.";

    });

}


// =========================
// AFFICHER LA FICHE
// =========================

function afficherFiche(tatoueur) {

  // TITRE DE L'ONGLET

  document.title = tatoueur.nom + " — InkFinder";


  // IMAGE

  document.querySelector("#fiche-image").src =
    tatoueur.image;


  // NOM ET VILLE

  document.querySelector("#fiche-nom").textContent =
    tatoueur.nom;

  document.querySelector("#fiche-ville").textContent =
    "● " + tatoueur.ville;


  // NOTE ET AVIS

  if (tatoueur.avis > 0) {

    document.querySelector("#fiche-note").textContent =
      "★ " + tatoueur.note + " / 5 (" +
      tatoueur.avis + " avis)";

  } else {

    document.querySelector("#fiche-note").textContent =
      "Aucun avis pour le moment.";

  }


  // STYLES

  document.querySelector("#fiche-style1").textContent =
    tatoueur.style1;

  document.querySelector("#fiche-style2").textContent =
    tatoueur.style2;


  // DESCRIPTION

  if (tatoueur.style1 === "Non renseigné") {

    document.querySelector("#fiche-description").textContent =
      tatoueur.nom + " est situé à " + tatoueur.ville +
      ". Ses spécialités restent à renseigner.";

  } else {

    document.querySelector("#fiche-description").textContent =
      tatoueur.nom + " est situé à " + tatoueur.ville +
      " et propose les styles " +
      tatoueur.style1 + " et " +
      tatoueur.style2 + ".";

  }


  // DISPONIBILITÉ

  if (tatoueur.style1 === "Non renseigné") {

    document.querySelector("#fiche-disponibilite").textContent =
      "Disponibilité non renseignée.";

  } else if (tatoueur.disponible) {

    document.querySelector("#fiche-disponibilite").textContent =
      "Disponible pour de nouveaux projets.";

  } else {

    document.querySelector("#fiche-disponibilite").textContent =
      "Indisponible actuellement.";

  }


  // AFFICHER LA FICHE

  etat.textContent = "";

  fiche.hidden = false;

}