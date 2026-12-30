/* ============================================================
   PROGRAMMES — Total Hybrid Training
   ------------------------------------------------------------
   Chaque programme référence des séances EXISTANTES du tableau
   `workouts` (défini dans script.js), par TITRE EXACT.

   Pour ajouter un programme : ajouter un objet dans le tableau.
   Pour ajouter une séance à un programme : ajouter son titre
   dans la liste `seances` (le titre doit être identique à celui
   déclaré dans workouts, emoji inclus).

   Une séance référencée reste jouable de façon isolée depuis
   la grille : le programme ne fait que la référencer.
   ============================================================ */

var programmes = [

    {
        nom: "🌱 Premiers Pas — Remise en forme en douceur",
        description: "1 séance par jour pendant 5 jours: du lundi au vendredi. Sans impact pour reprendre l'entraînement sans se blesser. Fais chaque séance à ton rythme.",
        seances: [
            "🌱 Premiers Pas - Mobilité & Réveil Musculaire",
            "🌱 Premiers Pas - Corps Complet",
            "🌱 Premiers Pas - Bas du Corps en Douceur",
            "🌱 Premiers Pas - Gainage Initiation",
            "🌱 Premiers Pas - Cardio Léger Sans Impact"
        ]
    },

    {
        nom: "🔰 Débutant — Bases du Renforcement",
        description: "1 séance par jour pendant 4 jours: lundi, mardi, jeudi, vendredi. Séances pour construire des bases solides : Bas du corps, Abdos, Haut du corps, Cardio.",
        seances: [
            "🔰 Débutant - Bas du Corps Bases",
            "🔰 Débutant - Abdos Initiation",
            "🔰 Débutant - Haut du Corps Bases",
            "🔰 Débutant - Cardio Doux Progressif"
        ]
    },

    {
        nom: "🚀 Programme débutant 10 min/jour",
        description: "3 séances courtes à alterner sur 5 jours : Haut du corps (lundi/jeudi), Bas du corps (mardi/vendredi), Abdos (mercredi). 10 minutes par jour suffisent.",
        seances: [
            "🚀WOD TABATA 20/10 HAUT DU CORPS J1 - J4",
            "🚀WOD TABATA 20/10 BAS DU CORPS J2 - J5",
            "🚀WOD TABATA 20/10 Abdos J3"
        ]
    },

    {
        nom: "🪢 Full Body Density — Progression en 3 étapes",
        description: "La trilogie Density à enchaîner. Lundi:EMOM de 45 min | Mercredi:FOR TIME | Vendredi:AMRAP. Uniquement si tu es à l'aise avec les formats intensifs.",
        seances: [
            "🪢-I : Full-Body Density (EMOM)",
            "🪢-II : Full Body Density (FOR TIME)",
            "🪢-III : Full Body Density (AMRAP)"
        ]
    },

    {
        nom: "⚡ Split Muscu 5 jours",
        description: "Split de renforcement sur 5 jours. Lundi:Push | Mardi:Pull | Mercredi:Épaules | Jeudi:Jambes | Vendredi:Bras & Abdos. Complète par du cardio léger les jours restants.",
        seances: [
            "⚡SPLIT 5J — Jour 1 : Pectoraux / Triceps (Push Day)",
            "⚡SPLIT 5J — Jour 2 : Dos / Biceps (Pull Day)",
            "⚡SPLIT 5J — Jour 3 : Épaules (Shoulder Day)",
            "⚡SPLIT 5J — Jour 4 : Jambes (Leg Day)",
            "⚡SPLIT 5J — Jour 5 : Bras / Abdominaux (Arms & Core Day)"
        ]
    },

    {
        nom: "🔀PLAN 4J — Full Body Équilibré 4 jours",
        description: "4 séances réparties sur la semaine. Lundi:Poussée haut | Mardi:Quadriceps | Jeudi:Tirée haut | Vendredi:Ischio/Fessiers. Idéal pour progresser en renforcement en gardant des jours de récupération.",
        seances: [
            "🔀PLAN 4J — Jour 1 : Haut du corps Poussée (Upper Push)",
            "🔀PLAN 4J — Jour 2 : Bas du corps Quadriceps (Lower Quad)",
            "🔀PLAN 4J — Jour 3 : Haut du corps Tirée (Upper Pull)",
            "🔀PLAN 4J — Jour 4 : Bas du corps Ischio / Fessiers (Lower Posterior)"
        ]
    },

    {
        nom: "🔱PLAN 3J — Full Body 3 jours",
        description: "3 séances de corps complet à espacer d'un jour de repos. Le format le plus simple pour entretenir sa condition avec 3 entraînements par semaine.",
        seances: [
            "🔱PLAN 3J — Jour 1 : Corps complet A (Full Body A)",
            "🔱PLAN 3J — Jour 2 : Corps complet B (Full Body B)",
            "🔱PLAN 3J — Jour 3 : Corps complet C (Full Body C)"
        ]
    },

    {
        nom: "⚖️PLAN 2J — Full Body 2 jours",
        description: "2 séances complémentaires : Poussée + Bas, puis Tirée + Postérieur. Pour les semaines chargées : 2 entraînements suffisent à tout couvrir.",
        seances: [
            "⚖️PLAN 2J — Jour 1 : Corps complet Poussée / Bas (Full Body Push + Legs)",
            "⚖️PLAN 2J — Jour 2 : Corps complet Tirée / Postérieur (Full Body Pull + Posterior)"
        ]
    }

];

/* ============================================================
   RENDU ET INTERACTIONS
   (aucune modification à faire ci-dessous pour ajouter
    un programme : tout est piloté par le tableau ci-dessus)
   ============================================================ */

(function() {

    function escHtml(str) {
        return String(str || '').replace(/&/g, '&amp;')
                                .replace(/</g, '&lt;')
                                .replace(/>/g, '&gt;')
                                .replace(/"/g, '&quot;');
    }

    function trouverSeance(titre) {
        if (typeof workouts === 'undefined' || !workouts) return null;
        for (var i = 0; i < workouts.length; i++) {
            if (workouts[i].title === titre) return { w: workouts[i], index: i };
        }
        return null;
    }

    // Vérification : avertit dans la console si un titre ne correspond à aucune séance
    function verifierProgrammes() {
        programmes.forEach(function(prog, pi) {
            prog.seances.forEach(function(titre) {
                if (!trouverSeance(titre)) {
                    console.warn('[Programmes] "' + titre + '" (programme ' + (pi + 1) + ' : ' + prog.nom + ') est introuvable dans workouts. Vérifie le titre exact.');
                }
            });
        });
    }

    function togglePanel() {
        var panel = document.getElementById('programmes-panel');
        var btn = document.getElementById('btn-toggle-programmes');
        if (!panel) return;
        var isOpen = panel.classList.toggle('open');
        if (btn) btn.classList.toggle('active', isOpen);
    }

    // Niveau affiché dans l'en-tête du programme :
    // déduit automatiquement des séances (si elles partagent le même niveau),
    // sinon plage "Facile → Intense". Forçable via un champ `niveau` optionnel.
    function niveauProgramme(prog) {
        if (prog.niveau) return { label: prog.niveau, cls: 'prog-level-mixte' };
        var niveaux = [];
        prog.seances.forEach(function(titre) {
            var found = trouverSeance(titre);
            if (found && niveaux.indexOf(found.w.level) === -1) niveaux.push(found.w.level);
        });
        if (niveaux.length === 0) return null;
        var cls = { 'Facile': 'prog-level-facile', 'Moyen': 'prog-level-moyen', 'Intense': 'prog-level-intense' };
        if (niveaux.length === 1) return { label: niveaux[0], cls: cls[niveaux[0]] || 'prog-level-mixte' };
        var ordre = ['Facile', 'Moyen', 'Intense'];
        niveaux.sort(function(a, b) { return ordre.indexOf(a) - ordre.indexOf(b); });
        return { label: niveaux[0] + ' → ' + niveaux[niveaux.length - 1], cls: 'prog-level-mixte' };
    }

    function construireBadge(texte, cls) {
        return '<span class="tag ' + cls + '">' + escHtml(texte) + '</span>';
    }

    function ligneSeance(titre, numero) {
        var found = trouverSeance(titre);
        if (!found) {
            return '<div class="prog-item prog-item-ko" title="Titre introuvable dans workouts (voir console)">' +
                     '<span class="prog-num">' + numero + '</span>' +
                     '<span class="prog-item-title">' + escHtml(titre) + ' ⚠️</span>' +
                   '</div>';
        }
        var w = found.w;
        var durationText = w.duration === 0 ? "Temps libre" : w.duration + " min";
        // Seule la durée reste sur la ligne : le niveau est dans l'en-tête du
        // programme, le type n'est plus affiché (visible dans la fiche modale).
        var badges = construireBadge(durationText, 'tag-time');

        var chargeable = w.details && w.details.chargeable && w.details.chargement;

        return '<div class="prog-item" data-prog-index="' + found.index + '">' +
                   '<span class="prog-num">' + numero + '</span>' +
                   '<span class="prog-item-title">' + escHtml(w.title) + '</span>' +
                   '<span class="prog-item-badges">' + badges + '</span>' +
                   (chargeable
                       ? '<button class="prog-btn-go" data-prog-index="' + found.index + '" title="Lancer directement la séance">⚡ GO</button>'
                       : '') +
               '</div>';
    }

    function renderProgrammes() {
        var list = document.getElementById('programmes-list');
        if (!list) return;

        var html = '';
        programmes.forEach(function(prog) {
            var niv = niveauProgramme(prog);
            var nivBadge = niv ? '<span class="prog-card-level ' + niv.cls + '" title="Niveau des séances du programme">' + escHtml(niv.label) + '</span>' : '';
            html += '<div class="prog-card">' +
                        '<div class="prog-card-header">' +
                            '<h4 class="prog-card-nom">' + escHtml(prog.nom) + '</h4>' +
                            '<span class="prog-card-meta">' +
                                nivBadge +
                                '<span class="prog-card-count">' + prog.seances.length + ' séances</span>' +
                            '</span>' +
                        '</div>' +
                        '<div class="prog-card-desc">' + escHtml(prog.description) + '</div>' +
                        '<div class="prog-card-list">';
            prog.seances.forEach(function(titre, i) {
                html += ligneSeance(titre, i + 1);
            });
            html += '</div></div>';
        });
        list.innerHTML = html;
    }

    // Interactions (délégation d'événements, pas de onclick inline)
    function initInteractions() {
        var list = document.getElementById('programmes-list');
        if (!list) return;

        list.addEventListener('click', function(e) {
            var btnGo = e.target.closest ? e.target.closest('.prog-btn-go') : null;
            if (btnGo) {
                var w = workouts[parseInt(btnGo.getAttribute('data-prog-index'), 10)];
                if (w && w.details && w.details.chargement) chargerSeance(w.details.chargement, true);
                return;
            }
            var item = e.target.closest ? e.target.closest('.prog-item[data-prog-index]') : null;
            if (item) {
                var index = parseInt(item.getAttribute('data-prog-index'), 10);
                if (typeof openModal === 'function') openModal(index);
            }
        });

        var btn = document.getElementById('btn-toggle-programmes');
        if (btn) btn.addEventListener('click', togglePanel);
    }

    function init() {
        verifierProgrammes();
        renderProgrammes();
        initInteractions();

        // Compteur de programmes sur le bouton
        var btn = document.getElementById('btn-toggle-programmes');
        if (btn) {
            var span = btn.querySelector('.prog-btn-count');
            if (span) span.textContent = programmes.length;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
