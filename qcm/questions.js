/* ============================================================
   Banque de questions du QCM de physique
   ------------------------------------------------------------
   Ce fichier est le seul à modifier pour mettre les vrais QCM en place.

   Structure :
     QCM_QUESTIONS[classe][numéro de test] = [ questions... ]

   - Les classes disponibles sont listées dans CLASSES (voir app.js).
   - Les numéros de test vont de 1 à 3.
   - Chaque question est un objet :
       {
         enonce: "Le texte de la question",
         choix:  ["Première proposition", "Deuxième", "Troisième", "Quatrième"],
         bonne:  0,            // indice de la bonne réponse : 0 = première, 1 = deuxième, ...
         explication: "..."    // facultatif, affiché après une bonne réponse
       }

   Pour ajouter une question, copier un bloc { ... }, le coller et le modifier.
   Attention à la virgule entre deux questions.

   Version actuelle : démonstration (questions d'exemple).
   ============================================================ */

window.QCM_QUESTIONS = {

  "TCSF-8": {

    1: [
      {
        enonce: "Un cycliste parcourt 300 m en 30 s. Quelle est sa vitesse moyenne ?",
        choix: ["5 m/s", "10 m/s", "30 m/s", "90 m/s"],
        bonne: 1,
        explication: "v = d / t = 300 / 30 = 10 m/s."
      },
      {
        enonce: "Dans le système international, la vitesse s'exprime en :",
        choix: ["mètre (m)", "seconde (s)", "mètre par seconde (m/s)", "newton (N)"],
        bonne: 2,
        explication: "La vitesse est une longueur divisée par une durée."
      },
      {
        enonce: "Un passager est assis dans un bus qui roule. Par rapport au sol, ce passager est :",
        choix: ["immobile", "en mouvement", "en chute libre", "au repos"],
        bonne: 1,
        explication: "Sa position par rapport au sol change au cours du temps."
      },
      {
        enonce: "Le mouvement d'un mobile est uniforme lorsque :",
        choix: [
          "sa trajectoire est une droite",
          "il parcourt des distances égales pendant des durées égales",
          "il s'arrête souvent",
          "sa trajectoire est un cercle"
        ],
        bonne: 1,
        explication: "Uniforme veut dire vitesse constante, quelle que soit la forme de la trajectoire."
      }
    ],

    2: [
      {
        enonce: "Dans le système international, l'intensité d'une force s'exprime en :",
        choix: ["joule (J)", "newton (N)", "watt (W)", "kilogramme (kg)"],
        bonne: 1,
        explication: "Le newton est l'unité de force."
      },
      {
        enonce: "Un livre est posé sur une table et ne bouge pas. Les forces qui s'exercent sur lui :",
        choix: ["se compensent", "s'additionnent", "disparaissent", "n'existent pas"],
        bonne: 0,
        explication: "Un corps immobile est soumis à des forces dont la somme est nulle."
      },
      {
        enonce: "Le poids d'un objet est une force :",
        choix: [
          "horizontale",
          "verticale, dirigée vers le bas",
          "verticale, dirigée vers le haut",
          "qui dépend de la vitesse de l'objet"
        ],
        bonne: 1,
        explication: "Le poids est vertical et dirigé vers le centre de la Terre."
      },
      {
        enonce: "Deux forces de 3 N et 4 N, perpendiculaires et appliquées au même point, ont une résultante de :",
        choix: ["1 N", "5 N", "7 N", "12 N"],
        bonne: 1,
        explication: "Théorème de Pythagore : racine de (3² + 4²) = 5 N."
      }
    ],

    3: [
      {
        enonce: "La loi d'Ohm s'écrit :",
        choix: ["U = R × I", "U = R / I", "R = U × I", "I = R × U"],
        bonne: 0,
        explication: "La tension aux bornes d'un résistor est le produit de sa résistance par l'intensité."
      },
      {
        enonce: "Dans un circuit en série, l'intensité du courant :",
        choix: [
          "est la même partout",
          "diminue après chaque dipôle",
          "augmente après chaque dipôle",
          "dépend de la longueur du fil"
        ],
        bonne: 0,
        explication: "En série, le courant n'a qu'un seul chemin : même intensité partout."
      },
      {
        enonce: "L'unité de la résistance électrique est :",
        choix: ["le volt (V)", "l'ampère (A)", "l'ohm (Ω)", "le coulomb (C)"],
        bonne: 2
      },
      {
        enonce: "Un résistor de 20 Ω est traversé par un courant de 0,5 A. La tension à ses bornes est :",
        choix: ["10 V", "40 V", "0,025 V", "20,5 V"],
        bonne: 0,
        explication: "U = R × I = 20 × 0,5 = 10 V."
      }
    ]
  },

  "TCSF-9": {

    1: [
      {
        enonce: "Un coureur parcourt 400 m en 50 s. Sa vitesse moyenne est :",
        choix: ["4 m/s", "8 m/s", "50 m/s", "200 m/s"],
        bonne: 1,
        explication: "v = 400 / 50 = 8 m/s."
      },
      {
        enonce: "Un mouvement est dit uniforme si :",
        choix: [
          "la vitesse reste constante",
          "la vitesse augmente régulièrement",
          "la trajectoire est un cercle",
          "la vitesse diminue"
        ],
        bonne: 0
      },
      {
        enonce: "Une voiture roule à 72 km/h. Cette vitesse vaut, en m/s :",
        choix: ["72 m/s", "36 m/s", "20 m/s", "7,2 m/s"],
        bonne: 2,
        explication: "On divise par 3,6 : 72 / 3,6 = 20 m/s."
      },
      {
        enonce: "Un référentiel est :",
        choix: [
          "un appareil de mesure",
          "un objet par rapport auquel on étudie le mouvement",
          "une unité de longueur",
          "une force particulière"
        ],
        bonne: 1
      }
    ],

    2: [
      {
        enonce: "Le poids d'un objet de masse 2 kg vaut (on prend g = 10 N/kg) :",
        choix: ["0,2 N", "2 N", "10 N", "20 N"],
        bonne: 3,
        explication: "P = m × g = 2 × 10 = 20 N."
      },
      {
        enonce: "Un objet est en équilibre. La somme des forces qui s'exercent sur lui est :",
        choix: ["nulle", "égale à son poids", "maximale", "inconnue"],
        bonne: 0
      },
      {
        enonce: "La réaction d'un support horizontal sur un objet posé dessus est :",
        choix: ["horizontale", "verticale, vers le haut", "verticale, vers le bas", "inclinée"],
        bonne: 1
      },
      {
        enonce: "Une force est caractérisée par :",
        choix: [
          "son point d'application, sa direction, son sens et sa valeur",
          "sa masse et son volume",
          "sa couleur",
          "sa température"
        ],
        bonne: 0
      }
    ],

    3: [
      {
        enonce: "Dans un circuit en dérivation (en parallèle), la tension aux bornes de chaque branche :",
        choix: ["est la même", "est nulle", "est divisée par deux", "double"],
        bonne: 0,
        explication: "Les branches sont soumises à la même tension."
      },
      {
        enonce: "Un résistor de 10 Ω est soumis à une tension de 5 V. L'intensité qui le traverse est :",
        choix: ["0,5 A", "2 A", "50 A", "5 A"],
        bonne: 0,
        explication: "I = U / R = 5 / 10 = 0,5 A."
      },
      {
        enonce: "Dans un fil métallique, le courant électrique correspond à un déplacement :",
        choix: ["d'électrons", "de protons", "d'atomes", "de molécules"],
        bonne: 0
      },
      {
        enonce: "Un multimètre utilisé en voltmètre se branche :",
        choix: [
          "en série dans le circuit",
          "en dérivation aux bornes du dipôle",
          "en court-circuit",
          "dans n'importe quel sens"
        ],
        bonne: 1
      }
    ]
  },

  "BAC1SF-9": {

    1: [
      {
        enonce: "Le travail d'une force constante est nul lorsque :",
        choix: [
          "la force est parallèle au déplacement",
          "la force est perpendiculaire au déplacement",
          "le déplacement est très grand",
          "la force est très grande"
        ],
        bonne: 1,
        explication: "W = F × d × cos(α) et cos(90°) = 0."
      },
      {
        enonce: "L'unité d'énergie du système international est :",
        choix: ["le newton (N)", "le watt (W)", "le joule (J)", "le pascal (Pa)"],
        bonne: 2
      },
      {
        enonce: "L'énergie cinétique d'un mobile de masse m et de vitesse v s'écrit :",
        choix: ["Ec = m × v", "Ec = 1/2 × m × v²", "Ec = m × g × h", "Ec = m × v²"],
        bonne: 1
      },
      {
        enonce: "Un objet de masse 2 kg tombe de 5 m. La diminution de son énergie potentielle de pesanteur est (g = 10 N/kg) :",
        choix: ["10 J", "50 J", "100 J", "200 J"],
        bonne: 2,
        explication: "Ep = m × g × h = 2 × 10 × 5 = 100 J."
      }
    ],

    2: [
      {
        enonce: "La force d'attraction gravitationnelle entre deux masses est :",
        choix: [
          "proportionnelle au carré de la distance",
          "inversement proportionnelle au carré de la distance",
          "indépendante de la distance",
          "proportionnelle à la distance"
        ],
        bonne: 1
      },
      {
        enonce: "La pression se mesure en :",
        choix: ["newton (N)", "pascal (Pa)", "joule (J)", "watt (W)"],
        bonne: 1
      },
      {
        enonce: "Une pression de 200 Pa s'exerce sur une surface de 0,5 m². La force pressante correspondante est :",
        choix: ["100 N", "400 N", "0,0025 N", "200 N"],
        bonne: 0,
        explication: "F = p × S = 200 × 0,5 = 100 N."
      },
      {
        enonce: "Dans un liquide au repos, la pression :",
        choix: [
          "augmente avec la profondeur",
          "diminue avec la profondeur",
          "est la même partout",
          "dépend de la forme du récipient"
        ],
        bonne: 0
      }
    ],

    3: [
      {
        enonce: "La vitesse de la lumière dans le vide est d'environ :",
        choix: ["3 × 10⁵ m/s", "3 × 10⁸ m/s", "340 m/s", "1,5 × 10¹¹ m/s"],
        bonne: 1
      },
      {
        enonce: "Le son ne se propage pas dans le vide parce que :",
        choix: [
          "il est trop rapide",
          "il a besoin d'un milieu matériel",
          "il est trop faible",
          "il est invisible"
        ],
        bonne: 1
      },
      {
        enonce: "La période d'un signal de fréquence 50 Hz est :",
        choix: ["0,02 s", "0,2 s", "50 s", "20 s"],
        bonne: 0,
        explication: "T = 1 / f = 1 / 50 = 0,02 s."
      },
      {
        enonce: "La lumière blanche est :",
        choix: [
          "une lumière monochromatique",
          "la superposition de lumières colorées",
          "une lumière invisible",
          "une onde sonore"
        ],
        bonne: 1
      }
    ]
  }
};
