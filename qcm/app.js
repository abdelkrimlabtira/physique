(function () {
  'use strict';

  /* Classes proposées dans la liste déroulante. */
  var CLASSES = ['TCSF-8', 'TCSF-9', 'BAC1SF-9'];

  /* Orthographes acceptées dans l'adresse (?classe=...). */
  var ALIASES = {
    'TCSF8': 'TCSF-8',
    'TCSF08': 'TCSF-8',
    'TCSF9': 'TCSF-9',
    'TCSF09': 'TCSF-9',
    'BAC1SF': 'BAC1SF-9',
    'BAC1SF9': 'BAC1SF-9',
    'BAC1SF09': 'BAC1SF-9',
    '1BACSF9': 'BAC1SF-9',
    '1BAC1SF9': 'BAC1SF-9'
  };

  /* Banque de questions utilisée par chaque classe.
     TCSF-8 et TCSF-9 font le même test : une seule banque pour le tronc commun. */
  var BANQUE_PAR_CLASSE = {
    'TCSF-8': 'TRONC-COMMUN',
    'TCSF-9': 'TRONC-COMMUN',
    'BAC1SF-9': 'BAC1SF-9'
  };

  var LETTRES = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* Enregistrement des résultats dans la feuille Google de M. Labtira,
     via l'application web Apps Script. Écriture seule : cette page ne peut
     pas lire les réponses des élèves. Laisser action vide pour désactiver. */
  var ENREGISTREMENT = {
    action: 'https://script.google.com/macros/s/AKfycbxczalei6bLD8wb7X4S_ODhcqgG88Y0nWlAT83N9vYvpwIHHF3oONoLdDuQh3xBN9PJ/exec',
    champs: {
      nom: 'nom',
      classe: 'classe',
      test: 'test',
      numero: 'numero',
      score: 'score',
      detail: 'detail'
    }
  };

  var app = document.getElementById('app');

  var state = {
    test: '',
    classe: '',
    classeFixe: '',
    classesDispo: CLASSES.slice(),
    nom: '',
    numero: '',
    questions: [],
    index: 0,
    essais: 0,
    juste: false,
    resultats: [],
    premierCoup: 0
  };

  function esc(txt) {
    return String(txt)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normaliser(v) {
    return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  /* Lit ?classe=... ou ?niveau=... dans l'adresse.
     ?classe=TCSF9 (ou TCSF-9, tcsf 9...) fixe la classe.
     ?niveau=tronc-commun propose seulement les classes du Tronc commun. */
  function appliquerParams() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      return;
    }

    var classes = CLASSES.slice();
    var niveau = normaliser(params.get('niveau'));
    if (niveau === 'TRONCCOMMUN' || niveau === 'TC' || niveau === 'TCSF') {
      classes = ['TCSF-8', 'TCSF-9'];
    } else if (niveau === 'PREMIEREBAC' || niveau === '1BAC' || niveau === 'BAC1SF') {
      classes = ['BAC1SF-9'];
    }

    var classe = ALIASES[normaliser(params.get('classe'))] || '';
    if (classe) {
      state.classeFixe = classe;
      state.classe = classe;
      state.classesDispo = CLASSES.slice();
      return;
    }

    state.classesDispo = classes;
    if (classes.length === 1) {
      state.classeFixe = classes[0];
      state.classe = classes[0];
      state.classesDispo = CLASSES.slice();
    }
  }

  function banque(classe, test) {
    var data = window.QCM_QUESTIONS || {};
    var cle = BANQUE_PAR_CLASSE[classe] || classe;
    var parBanque = data[cle];
    if (!parBanque) return [];
    var liste = parBanque[test] || parBanque[String(test)];
    return Array.isArray(liste) ? liste : [];
  }

  /* ---------------- écran 1 : préparation ---------------- */

  function renderSetup() {
    var chips = [1, 2, 3].map(function (n) {
      var checked = String(state.test) === String(n) ? ' checked' : '';
      return '<label class="chip">' +
        '<input type="radio" name="test" value="' + n + '"' + checked + '>' +
        '<span>Test ' + n + '</span>' +
        '</label>';
    }).join('');

    var options = state.classesDispo.map(function (c) {
      var sel = state.classe === c ? ' selected' : '';
      return '<option value="' + esc(c) + '"' + sel + '>' + esc(c) + '</option>';
    }).join('');

    var num = 1;
    var html = '';

    if (state.classeFixe) {
      html += '<div class="classe-fixe">' +
        '<span class="classe-fixe-label">Votre classe</span>' +
        '<strong>' + esc(state.classeFixe) + '</strong>' +
        '<button type="button" class="lien" id="changer-classe">Changer</button>' +
        '</div>';
    }

    html += '<fieldset class="step">' +
        '<legend><span class="num">' + (num++) + '</span>Numéro du test</legend>' +
        '<div class="chips">' + chips + '</div>' +
      '</fieldset>';

    if (!state.classeFixe) {
      var libelle = state.classesDispo.length < CLASSES.length
        ? 'Votre classe (votre groupe)'
        : 'Votre classe';
      html += '<div class="step">' +
          '<label class="lbl" for="classe"><span class="num">' + (num++) + '</span>' + libelle + '</label>' +
          '<select id="classe" name="classe">' +
            '<option value="">Choisissez votre classe</option>' + options +
          '</select>' +
        '</div>';
    }

    html += '<div class="step">' +
        '<label class="lbl" for="nom"><span class="num">' + (num++) + '</span>Votre nom complet</label>' +
        '<input id="nom" name="nom" type="text" autocomplete="name" autocapitalize="words" ' +
          'spellcheck="false" placeholder="Prénom et nom" value="' + esc(state.nom) + '">' +
      '</div>' +
      '<div class="step">' +
        '<label class="lbl" for="numero"><span class="num">' + (num++) + '</span>Votre numéro d\'étudiant</label>' +
        '<input id="numero" name="numero" type="text" inputmode="numeric" autocomplete="off" ' +
          'placeholder="Numéro d\'étudiant" value="' + esc(state.numero) + '">' +
      '</div>' +
      '<p class="error" id="setup-error" role="alert" hidden></p>' +
      '<button class="btn primary" type="submit">Commencer le QCM</button>';

    app.innerHTML = '<form class="card" id="setup" novalidate>' + html + '</form>';

    var form = document.getElementById('setup');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      demarrer();
    });

    var changer = document.getElementById('changer-classe');
    if (changer) {
      changer.addEventListener('click', function () {
        state.classeFixe = '';
        state.classe = '';
        state.classesDispo = CLASSES.slice();
        renderSetup();
      });
    }
  }

  function demarrer() {
    var erreur = document.getElementById('setup-error');

    var choixTest = document.querySelector('input[name="test"]:checked');
    var champClasse = document.getElementById('classe');
    var classe = state.classeFixe || (champClasse ? champClasse.value : '');
    var nom = document.getElementById('nom').value.trim().replace(/\s+/g, ' ');
    var numero = document.getElementById('numero').value.trim();

    state.test = choixTest ? choixTest.value : '';
    state.classe = classe;
    state.nom = nom;
    state.numero = numero;

    var message = '';
    if (!state.test) {
      message = 'Choisissez un numéro de test.';
    } else if (!state.classe) {
      message = 'Choisissez votre classe.';
    } else if (nom.length < 2) {
      message = 'Écrivez votre nom complet.';
    } else if (!numero) {
      message = 'Écrivez votre numéro d\'étudiant.';
    }

    if (!message) {
      state.questions = banque(state.classe, state.test);
      if (!state.questions.length) {
        message = 'Ce QCM n\'est pas encore disponible pour cette classe.';
      }
    }

    if (message) {
      erreur.textContent = message;
      erreur.hidden = false;
      return;
    }

    if (ENREGISTREMENT.action) {
      erreur.hidden = true;
      var bouton = document.querySelector('#setup button[type="submit"]');
      if (bouton) {
        bouton.disabled = true;
        bouton.textContent = 'Vérification...';
      }
      verifierDeja(function (deja) {
        if (bouton) {
          bouton.disabled = false;
          bouton.textContent = 'Commencer le QCM';
        }
        if (deja) {
          erreur.textContent = 'Vous avez déjà passé ce test (' + state.classe +
            ', test ' + state.test + '). Un seul passage est enregistré. ' +
            'Si ce n\'est pas vous, parlez-en à votre professeur.';
          erreur.hidden = false;
          window.scrollTo(0, 0);
          return;
        }
        lancer();
      });
      return;
    }

    lancer();
  }

  // Vérifie sur la feuille du professeur si ce test a déjà été passé.
  // En cas de panne réseau on laisse démarrer : l'élève ne doit pas être bloqué.
  function verifierDeja(cb) {
    var params = {
      action: 'verifie',
      classe: state.classe,
      test: String(state.test),
      nom: state.nom,
      numero: state.numero
    };
    var q = [];
    Object.keys(params).forEach(function (k) {
      q.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k]));
    });

    fetch(ENREGISTREMENT.action + '?' + q.join('&'), { cache: 'no-store' })
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var i = t.indexOf('{');
        var d = JSON.parse(t.slice(i, t.lastIndexOf('}') + 1));
        cb(!!(d && d.deja));
      })
      .catch(function () { cb(false); });
  }

  function lancer() {
    state.index = 0;
    state.essais = 0;
    state.juste = false;
    state.resultats = [];
    state.premierCoup = 0;
    renderQuestion();
    window.scrollTo(0, 0);
  }

  /* ---------------- écran 2 : questions ---------------- */

  function renderQuestion() {
    var q = state.questions[state.index];
    var total = state.questions.length;
    var dernier = state.index === total - 1;
    var pct = Math.round((state.index / total) * 100);

    var choix = q.choix.map(function (texte, i) {
      return '<button type="button" class="choice" data-i="' + i + '">' +
        '<span class="letter">' + (LETTRES[i] || i + 1) + '</span>' +
        '<span class="ctext">' + esc(texte) + '</span>' +
        '</button>';
    }).join('');

    state.essais = 0;
    state.juste = false;

    app.innerHTML =
      '<div class="card quiz">' +
        '<div class="quiz-top">' +
          '<span class="tag">Test ' + esc(state.test) + ' · ' + esc(state.classe) + '</span>' +
          '<span class="progress-label">Question ' + (state.index + 1) + ' sur ' + total + '</span>' +
        '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="enonce">' + esc(q.enonce) + '</p>' +
        '<div class="choices" id="choices">' + choix + '</div>' +
        '<p class="feedback" id="feedback" role="status" aria-live="polite"></p>' +
        '<button class="btn primary" id="next" hidden>' +
          (dernier ? 'Voir mon résultat' : 'Question suivante') +
        '</button>' +
      '</div>';

    var choixEl = document.getElementById('choices');
    choixEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.choice');
      if (!btn || state.juste || btn.disabled) return;
      repondre(btn, parseInt(btn.getAttribute('data-i'), 10));
    });

    document.getElementById('next').addEventListener('click', function () {
      if (state.index + 1 >= state.questions.length) {
        renderResult();
      } else {
        state.index += 1;
        renderQuestion();
        window.scrollTo(0, 0);
      }
    });
  }

  function repondre(btn, i) {
    var q = state.questions[state.index];
    var feedback = document.getElementById('feedback');
    state.essais += 1;

    if (i === q.bonne) {
      state.juste = true;
      btn.classList.add('correct');
      Array.prototype.forEach.call(document.querySelectorAll('.choice'), function (b) {
        b.disabled = true;
      });
      feedback.className = 'feedback ok';
      feedback.innerHTML = 'Bonne réponse.' +
        (q.explication ? '<span class="expl">' + esc(q.explication) + '</span>' : '');

      var duPremierCoup = state.essais === 1;
      if (duPremierCoup) state.premierCoup += 1;
      state.resultats.push({ essais: state.essais, duPremierCoup: duPremierCoup });
      document.getElementById('next').hidden = false;
      document.getElementById('next').focus();
    } else {
      btn.classList.add('wrong');
      btn.disabled = true;
      feedback.className = 'feedback ko';
      feedback.textContent = 'Ce n\'est pas la bonne réponse. Réessayez.';
    }
  }

  /* ---------------- écran 3 : résultat ---------------- */

  function messageScore(score, total) {
    if (score === total) return 'Toutes les réponses justes du premier coup.';
    if (score >= total * 0.7) return 'Bon travail. Regardez les questions à retravailler.';
    if (score >= total * 0.5) return 'Résultat moyen : plusieurs questions sont à revoir.';
    return 'Le résultat est faible : reprenez le cours avant de refaire ce test.';
  }

  function detailCompact() {
    return state.resultats.map(function (r, i) {
      return 'Q' + (i + 1) + ':' + (r.duPremierCoup ? '1er' : r.essais + ' essais');
    }).join('; ');
  }

  function envoyerResultat() {
    var avis = document.getElementById('envoi');
    if (!avis) return;

    if (!ENREGISTREMENT.action) {
      avis.hidden = true;
      return;
    }

    var corps = new URLSearchParams();
    corps.append(ENREGISTREMENT.champs.nom, state.nom);
    corps.append(ENREGISTREMENT.champs.classe, state.classe);
    corps.append(ENREGISTREMENT.champs.test, String(state.test));
    corps.append(ENREGISTREMENT.champs.numero, state.numero);
    corps.append(ENREGISTREMENT.champs.score, state.premierCoup + ' / ' + state.questions.length);
    corps.append(ENREGISTREMENT.champs.detail, detailCompact());

    avis.textContent = 'Envoi du résultat...';
    avis.className = 'envoi';

    fetch(ENREGISTREMENT.action, { method: 'POST', mode: 'no-cors', body: corps })
      .then(function () {
        avis.textContent = 'Résultat envoyé à M. Labtira.';
        avis.className = 'envoi ok';
      })
      .catch(function () {
        avis.textContent = 'Le résultat n\'a pas pu être envoyé. Montrez cet écran à votre professeur.';
        avis.className = 'envoi ko';
      });
  }

  function renderResult() {
    var total = state.questions.length;
    var score = state.premierCoup;

    var details = state.resultats.map(function (r, i) {
      var texte = r.duPremierCoup
        ? 'juste du premier coup'
        : 'juste après ' + r.essais + ' essais';
      return '<li>' +
        '<span class="mark ' + (r.duPremierCoup ? 'ok' : 'ko') + '">' +
          (r.duPremierCoup ? '✓' : '•') +
        '</span>' +
        '<span><strong>Question ' + (i + 1) + '</strong> <span class="qt">' + texte + '</span></span>' +
        '</li>';
    }).join('');

    app.innerHTML =
      '<div class="card">' +
        '<div class="result-head">' +
          '<p class="who">' + esc(state.nom) + ' · ' + esc(state.classe) +
            ' · Test ' + esc(state.test) + ' · N° ' + esc(state.numero) + '</p>' +
          '<p class="score">' + score + '<small> / ' + total + '</small></p>' +
          '<p class="score-note">' + messageScore(score, total) + '</p>' +
          '<p class="score-note">Une question ne compte que si la première réponse était juste.</p>' +
          (ENREGISTREMENT.action ? '<p class="envoi" id="envoi">Envoi du résultat...</p>' : '') +
        '</div>' +
        '<h2 class="detail-title">Détail</h2>' +
        '<ul class="detail">' + details + '</ul>' +
        '<div class="actions">' +
          '<button class="btn primary" id="copier" type="button">Copier le résultat</button>' +
        '</div>' +
        '<p class="copied" id="copied" role="status" hidden>Résultat copié.</p>' +
      '</div>';


    document.getElementById('copier').addEventListener('click', function () {
      copier(texteResultat());
    });

    envoyerResultat();
    window.scrollTo(0, 0);
  }

  function texteResultat() {
    var total = state.questions.length;
    var lignes = [
      'QCM de physique - Test ' + state.test + ' - ' + state.classe,
      'Nom : ' + state.nom,
      'Numéro d\'étudiant : ' + state.numero,
      'Score : ' + state.premierCoup + ' / ' + total + ' (réponses justes du premier coup)',
      ''
    ];
    state.resultats.forEach(function (r, i) {
      lignes.push('Question ' + (i + 1) + ' : ' +
        (r.duPremierCoup ? 'juste du premier coup' : 'fausse au premier essai, juste après ' + r.essais + ' essais'));
    });
    return lignes.join('\n');
  }

  function copier(texte) {
    var avis = document.getElementById('copied');
    function ok() {
      avis.textContent = 'Résultat copié.';
      avis.hidden = false;
    }
    function echec() {
      avis.textContent = 'Copie impossible : sélectionnez le texte du résultat à la main.';
      avis.hidden = false;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texte).then(ok, function () { repli(); });
    } else {
      repli();
    }
    function repli() {
      try {
        var zone = document.createElement('textarea');
        zone.value = texte;
        zone.setAttribute('readonly', '');
        zone.style.position = 'fixed';
        zone.style.opacity = '0';
        document.body.appendChild(zone);
        zone.select();
        var fait = document.execCommand('copy');
        document.body.removeChild(zone);
        if (fait) { ok(); } else { echec(); }
      } catch (err) {
        echec();
      }
    }
  }

  appliquerParams();
  renderSetup();
})();
