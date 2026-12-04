# m291-alicia
Module M291 - interfaces web
# page profil
https://aliciaocchipinti.github.io/m291-alicia/
# InkFinder — Module ICT 291

InkFinder est une application destinée à des personnes
comme Maria, 24 ans, qui souhaitent trouver rapidement
un tatoueur correspondant à leur style de tatouage
et à leur localisation.

## Liens

- [Application InkFinder](https://aliciaocchipinti.github.io/m291-alicia/inkfinder/maquette-en-vrai/depart/)
- [Voir le dossier design](./design)

## Formulaire

Les tatoueurs ajoutés sont conservés temporairement
dans sessionStorage. Ils restent accessibles pendant
la navigation et le rechargement des pages dans
le même onglet.

Le fichier data.json d'origine n'est pas modifié.
## Micro-interactions

### 1. Réaction des boutons
Les boutons changent progressivement de couleur
et présentent un halo au survol et au clic.
Il dit : « Votre action est prise en compte. »

### 2. Apparition des cartes
Les cartes apparaissent en fondu au chargement
et après une recherche ou un filtrage.

Il dit : « La liste a été actualisée. »

### 3. Apparition des erreurs
Les messages d'erreur du formulaire apparaissent
en fondu lorsqu'une erreur est détectée.

Il dit : « Une information doit être corrigée. »

### Accessibilité
Les animations sont désactivées lorsque
l'utilisateur active la réduction des mouvements
sur son appareil, grâce à prefers-reduced-motion.

Les fonctionnalités restent accessibles et
utilisables sans animation.

## État du projet (semaine 14)

| Ligne de la grille | Où j'en suis | Ce qui manque | Semaine prévue |
| --- | --- | --- | --- |
| Recevabilité : Pages en navigation privée | Fait | — | — |
| Recevabilité : data.json chargé par fetch | Fait | — | — |
| Recevabilité : HTML, CSS, JS seuls | Fait | — | — |
| 1. Pages, data.json (30 fiches), fetch | Fait | — | — |
| 2. Recherche ou filtre, formulaire #erreurs | Fait | — | — |
| 3. 3 micro-interactions, responsive, SVG | Fait | - | - |
| 4. Commits réguliers et parlants | À moitié | Vérifier les commits sur GitHub | 14 |
| 5. README et journal IA | À moitié | Compléter les écarts et le journal IA | 14 |

## Écarts avec la maquette

### Ajout d'un formulaire

- **Maquette :** aucun formulaire d'ajout de tatoueur.
- **Code :** un formulaire permet de proposer un
  tatoueur en renseignant son nom et sa ville.
- **Pourquoi :** respecter le cahier des charges
  et permettre de compléter la liste des tatoueurs.

### Ajout de styles

- **Maquette :** six boutons de filtrage.
- **Code :** neuf boutons de filtrage, dont Floral,
  Blackwork et Fine line.
- **Pourquoi :** permettre à l'utilisateur de filtrer
  tous les styles présents dans la base de données.

  ## Journal IA

### 1. Chargement des données (S11)

**Outil et date :** ChatGPT, 19.11.2026

**Ce que j'ai demandé :**
Je souhaitais charger les données de mon fichier JSON
avec fetch et générer automatiquement les cartes
des tatoueurs en JavaScript.

**Ce que l'IA a rendu de faux ou d'inutile :**
Le chemin d'accès au fichier JavaScript ne correspondait
pas à l'organisation de mes dossiers. Cela provoquait
une erreur 404 dans la console du navigateur.

**Ce que j'ai corrigé à la main :**
J'ai vérifié mon arborescence et corrigé le chemin
d'accès au fichier app.js dans index.html.
J'ai ensuite vérifié dans la console que les
30 tatoueurs étaient correctement chargés.

**Fichier concerné :** index.html


### 2. Barre de recherche (S12)

**Outil et date :** ChatGPT, 04.12.2026

**Ce que j'ai demandé :**
Je souhaitais rendre ma barre de recherche
fonctionnelle afin de pouvoir rechercher un
tatoueur par son nom ou sa ville.

**Ce que l'IA a rendu de faux ou d'inutile :**
Les indications concernant l'intégration du nouveau
champ de recherche n'étaient pas assez précises.
Je me suis retrouvée avec deux champs de recherche,
dont un qui ne respectait pas ma mise en page.

**Ce que j'ai corrigé à la main :**
J'ai supprimé le champ supplémentaire et conservé
un seul champ de recherche à l'intérieur du
conteneur champ-recherche. J'ai également vérifié
que son identifiant était unique.

**Fichier concerné :** index.html


### 3. Accessibilité des images (S11-S12)

**Outil et date :** ChatGPT, 04.12.2026

**Ce que j'ai demandé :**
Je souhaitais générer automatiquement les cartes
des tatoueurs, en prenant également en compte
l'accessibilité des images.

**Ce que l'IA a rendu de faux ou d'inutile :**
Le texte alternatif généré indiquait que chaque
tatouage avait été réalisé par le tatoueur présenté
sur la carte. Or, les tatoueurs sont fictifs et les
photographies sont uniquement illustratives.

**Ce que j'ai corrigé à la main :**
J'ai remplacé le texte alternatif initial par
« Illustration de tatouage » afin de ne pas
attribuer incorrectement les photographies
aux tatoueurs fictifs.

**Fichier concerné :** js/app.js


## Sources des icônes

Icônes issues de Lucide Icons.

- Loupe : https://lucide.dev/icons/search
- Liste : https://lucide.dev/icons/list
- Résultats : https://lucide.dev/icons/list-filter
- Favoris : https://lucide.dev/icons/heart
- Encre Favicon : https://lucide.dev/icons/droplet

Licences : ISC et MIT (icônes dérivées de Feather).
Les textes officiels des licences sont disponibles
dans le fichier LICENSE.txt du dossier icones.
https://lucide.dev/license

## Gestion des favoris

L'utilisateur peut enregistrer ou retirer un tatoueur
depuis sa fiche détaillée.

Les favoris sont conservés dans localStorage afin de
rester accessibles après le rechargement des pages
et la fermeture du navigateur.

La page Favoris affiche dynamiquement les tatoueurs
enregistrés et permet de consulter leur fiche ou
de les retirer de la liste.

Les données sont enregistrées localement dans le
navigateur, sans serveur ni compte utilisateur.