# QCM de physique

Page de QCM pour les élèves. Fichiers statiques, aucun serveur, aucun outil de build.

## Fichiers

- `index.html` : la page (structure).
- `style.css` : l'apparence.
- `app.js` : le déroulement (choix, correction, score). En principe inutile de le modifier.
- `questions.js` : **la banque de questions**, le seul fichier à éditer pour les vrais QCM.

## Remplacer les questions de démonstration

Ouvrir `questions.js`. La structure est :

```js
window.QCM_QUESTIONS = {
  "TRONC-COMMUN": {
    1: [ { enonce: "...", choix: ["...", "...", "...", "..."], bonne: 0, explication: "..." } ],
    2: [ ... ],
    3: [ ... ]
  },
  "BAC1SF-9": { ... }
};
```

- `QCM_QUESTIONS[banque][numéro de test]` : la liste des questions du test.
- Deux banques seulement : `TRONC-COMMUN` sert aux classes **TCSF-8 et TCSF-9** (les deux groupes
  passent le même test), et `BAC1SF-9` sert à la classe BAC1SF-9. La classe de l'élève reste
  enregistrée avec son résultat, pour distinguer les deux groupes.
- Le lien entre une classe et sa banque est dans `app.js` (`BANQUE_PAR_CLASSE`).
- `bonne` est l'indice de la bonne réponse : `0` = première proposition, `1` = deuxième, etc.
- `explication` est facultative : elle s'affiche après une bonne réponse.
- Le nombre de questions est libre : le score s'affiche automatiquement sur ce total.
- Attention aux virgules entre deux questions et entre deux propositions.

Les classes proposées dans la liste déroulante sont dans `app.js`, variable `CLASSES`.

## Règle de score

Une question ne compte que si la **première** réponse était juste. Une question trouvée après
plusieurs essais est corrigée et expliquée, mais n'ajoute pas de point.

## Mise en ligne

Le site est publié par GitHub Pages depuis le dépôt `pr-labtira/pr-labtira.github.io`
(branche `main`). Le site est servi à l'adresse `https://pr-labtira.github.io/` ; ce dossier
est servi à `https://pr-labtira.github.io/qcm/`.

## Ouvrir le QCM depuis une page du site

La classe peut être passée dans l'adresse :

- `/qcm/?classe=TCSF-8` (aussi accepté : `TCSF8`, `tcsf9`, `BAC1SF9`...) : la classe est fixée,
  la liste déroulante est remplacée par la ligne « Ta classe ».
- `/qcm/?niveau=tronc-commun` : la liste déroulante ne propose que TCSF-8 et TCSF-9.
- Sans paramètre : la liste propose les trois classes.

Les cartes « Les tests » des pages de niveau pointent déjà vers ces adresses (variable
`testsLinks` dans `index.html`).

## Résultats des élèves

Chaque test terminé est envoyé à une feuille Google (compte de M. Labtira) par une
application web Apps Script. La page du professeur est :

- `/qcm/resultats/` : liste des résultats, filtres par classe et par test, export CSV,
  suppression d'un résultat ou de toute la sélection.

Elle est protégée par un code choisi par M. Labtira à la première ouverture. Le script
n'enregistre qu'une empreinte du code, jamais le code lui-même.

Où se trouve quoi :

- Feuille de calcul : compte Google de M. Labtira, fichier « QCM physique - resultats »,
  onglet « Résultats ».
- Script : projet Apps Script « QCM physique - resultats »
  (`https://script.google.com/home/projects/15bQFj7cfJzyNO-qO5QLb10Or8G8-rCox0s8Lks7tIV4LvCzUIOi4TKw8/edit`).
  L'adresse de l'application web est dans `app.js` (`ENREGISTREMENT.action`) et dans
  `resultats/index.html` (`ACTION`).
- Clé de secours : variable `CLE_SECOURS` en haut du script. Elle permet d'ouvrir la page
  des résultats sans le code, en ajoutant `?k=<clé>` à l'adresse de la page. Pour la
  changer : modifier la valeur, puis Déployer → Gérer les déploiements → Modifier →
  Nouvelle version → Déployer.
- Si le code d'accès est oublié et que la clé de secours est perdue : supprimer la
  propriété de script `codeHash` (Paramètres du projet → Propriétés du script) remet la
  page en « première utilisation » et permet d'en choisir un nouveau.
