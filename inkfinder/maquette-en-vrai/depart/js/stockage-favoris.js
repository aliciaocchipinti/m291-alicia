// =========================
// S15 - STOCKAGE DES FAVORIS
// =========================


// RÉCUPÉRER LES FAVORIS

function lireFavoris() {

  try {

    const favoris = JSON.parse(
      localStorage.getItem("inkfinder-favoris") || "[]"
    );

    return Array.isArray(favoris) ? favoris : [];

  } catch (erreur) {

    console.error(erreur);

    return [];

  }

}


// ENREGISTRER LES FAVORIS

function enregistrerFavoris(favoris) {

  localStorage.setItem(
    "inkfinder-favoris",
    JSON.stringify(favoris)
  );

}


// VÉRIFIER SI UN TATOUEUR EST EN FAVORI

function estFavori(id) {

  return lireFavoris().some(function (tatoueur) {

    return String(tatoueur.id) === String(id);

  });

}


// AJOUTER UN FAVORI

function ajouterFavori(tatoueur) {

  const favoris = lireFavoris();

  if (!estFavori(tatoueur.id)) {

    favoris.push(tatoueur);

    enregistrerFavoris(favoris);

  }

}


// RETIRER UN FAVORI

function retirerFavori(id) {

  const favoris = lireFavoris().filter(
    function (tatoueur) {

      return String(tatoueur.id) !== String(id);

    }
  );

  enregistrerFavoris(favoris);

}