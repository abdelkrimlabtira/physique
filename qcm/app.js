(function () {
  'use strict';

  /* Classes proposées dans la liste déroulante. */
  var CLASSES = ['TCSF-8', 'TCSF-9', 'BAC1SF-9'];

  var LETTRES = ['A', 'B', 'C', 'D', 'E', 'F'];

  var app = document.getElementById('app');

  var state = {
    test: '',
    classe: '',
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

  function banque(classe, test) {
    var data = window.QCM_QUESTIONS || {};
    var parClasse = data[classe];
    if (!parClasse) return [];
    var liste = parClasse[test] || parClasse[String(test)];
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

    var options = CLASSES.map(function (c) {
      var sel = state.classe === c ? ' selected' : '';
      return '<option value="' + esc(c) + '"' + sel + '>' + esc(c) + '</option>';
    }).join('');

    app.innerHTML =
      '<form class="card" id="setup" novalidate>' +
        '<fieldset class="step">' +
          '<legend><span class="num">1</span>Numéro du test</legend>' +
          '<div class="chips">' + chips + '</div>' +
        '</fieldset>' +
        '<div class="step">' +
          '<label class="lbl" for="classe"><span class="num">2</span>Ta classe</label>' +
          '<select id="classe" name="classe">' +
            '<option value="">Choisir une classe</option>' + options +
          '</select>' +
        '</div>' +
        '<div class="step">' +
          '<label class="lbl" for="nom"><span class="num">3</span>Ton nom complet</label>' +
          '<input id="nom" name="nom" type="text" autocomplete="name" autocapitalize="words" ' +
            'spellcheck="false" placeholder="Prénom et nom" value="' + esc(state.nom) + '">' +
        '</div>' +
        '<div class="step">' +
          '<label class="lbl" for="numero"><span class="num">4</span>Ton numéro d\'étudiant</label>' +
          '<input id="numero" name="numero" type="text" inputmode="numeric" autocomplete="off" ' +
            'placeholder="Numéro d\'étudiant" value="' + esc(state.numero) + '">' +
        '</div>' +
        '<p class="error" id="setup-error" role="alert" hidden></p>' +
        '<button class="btn primary" type="submit">Commencer le QCM</button>' +
      '</form>';

    var form = document.getElementById('setup');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      demarrer();
    });
  }

  function demarrer() {
    var erreur = document.getElementById('setup-error');

    var choixTest = document.querySelector('input[name="test"]:checked');
    var classe = document.getElementById('classe').value;
    var nom = document.getElementById('nom').value.trim().replace(/\s+/g, ' ');
    var numero = document.getElementById('numero').value.trim();

    state.test = choixTest ? choixTest.value : '';
    state.classe = classe;
    state.nom = nom;
    state.numero = numero;

    var message = '';
    if (!state.test) {
      message = 'Choisis un numéro de test.';
    } else if (!state.classe) {
      message = 'Choisis ta classe.';
    } else if (nom.length < 2) {
      message = 'Écris ton nom complet.';
    } else if (!numero) {
      message = 'Écris ton numéro d\'étudiant.';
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
      feedback.textContent = 'Ce n\'est pas la bonne réponse. Essaie encore.';
    }
  }

  /* ---------------- écran 3 : résultat ---------------- */

  function messageScore(score, total) {
    if (score === total) return 'Toutes les réponses justes du premier coup.';
    if (score >= total * 0.7) return 'Bon travail. Regarde les questions à retravailler.';
    if (score >= total * 0.5) return 'Résultat moyen : plusieurs questions sont à revoir.';
    return 'Le résultat est faible : reprends le cours avant de refaire ce test.';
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
        '</div>' +
        '<h2 class="detail-title">Détail</h2>' +
        '<ul class="detail">' + details + '</ul>' +
        '<div class="actions">' +
          '<button class="btn primary" id="copier" type="button">Copier le résultat</button>' +
          '<button class="btn ghost" id="recommencer" type="button">Recommencer</button>' +
        '</div>' +
        '<p class="copied" id="copied" role="status" hidden>Résultat copié.</p>' +
      '</div>';

    document.getElementById('recommencer').addEventListener('click', function () {
      state.test = '';
      state.questions = [];
      state.resultats = [];
      state.premierCoup = 0;
      renderSetup();
      window.scrollTo(0, 0);
    });

    document.getElementById('copier').addEventListener('click', function () {
      copier(texteResultat());
    });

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
      avis.textContent = 'Copie impossible : sélectionne le texte du résultat à la main.';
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

  renderSetup();
})();
