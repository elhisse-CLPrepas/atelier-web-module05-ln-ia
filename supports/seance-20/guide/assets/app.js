"use strict";

(() => {
  const STORAGE = "lnia-guide-seance20-v1";
  const FORM_STORAGE = `${STORAGE}-fiche`;
  const TEST_STORAGE = `${STORAGE}-tests`;
  const SCORE_STORAGE = `${STORAGE}-scores`;
  const form = document.getElementById("projectForm");
  const promptList = document.getElementById("promptList");
  const formStatus = document.getElementById("formStatus");

  const demoData = {
    appName: "Atelier LN-IA — Module 05",
    shortName: "S20-M5",
    subject: "Parcours pédagogique interactif du Module 05",
    audience: "Candidats du Challenge 100 jours — Formation IA pratique",
    problem: "Réunir dans une application claire les séances, projets, prompts, ressources et preuves du Module 05.",
    objective: "Transformer le mini-site V1 des séances 17 et 18 et la version V2/JSON de la séance 19 en une PWA statique démontrable, contrôlée et documentée.",
    action: "Explorer le parcours, consulter les ressources et suivre localement sa progression.",
    interaction: "Filtrer les prompts, copier un prompt, naviguer entre les rubriques et enregistrer la progression locale.",
    jsonData: "Module, séances 17 à 20, projets fictifs, prompts candidats, ressources publiques et checklist de progression.",
    offlineResources: "index.html, offline.html, manifeste, styles, scripts, six fichiers JSON, logo, affiche et icônes PWA.",
    themeColor: "#071a2f",
    backgroundColor: "#071a2f",
    cachePrefix: "lnia-module05-",
    cacheVersion: "v1",
    targetUrl: "À confirmer — aucune URL de séance 20 n’est encore validée",
    cpanelFolder: "À confirmer — proposition : s20-m5",
    excluded: "Mots de passe, clés API, tokens, fichiers .env, données personnelles, listes nominatives, sauvegardes et rapports internes.",
    validator: "Prof. Abderrahman El Hisse",
    projectPath: "C:\\DEV\\CHALLENGE-01-Juin-2026\\05-PROGRAMME-PEDAGOGIQUE\\MODULE-05\\SORTIES\\APP-MODULE-05-PWA-V1-A-VALIDER\\app-module-05"
  };

  const steps = [
    ["Préserver la version précédente", "Dupliquer le dossier sans écraser la seule version fonctionnelle.", "Une sauvegarde s’ouvre encore et le dossier mini-site-pwa-v2 existe."],
    ["Auditer les contenus", "Contrôler textes, images, liens, chemins privés, secrets et données JSON.", "Aucun contenu non autorisé ni secret n’est présent."],
    ["Valider data.json", "Tester guillemets doubles, schéma cohérent, identifiants uniques et absence de données sensibles.", "Succès, tableau vide, fichier absent et schéma invalide sont prévus."],
    ["Vérifier fetch()", "Contrôler response.ok et les états chargement, succès, vide et erreur.", "Un bouton Réessayer est disponible."],
    ["Vérifier l’interaction", "Tester l’action utile avec souris, Tabulation, Entrée et Espace.", "La fonction est compréhensible et accessible au clavier."],
    ["Personnaliser le manifeste", "Valider name, short_name, id, start_url, scope, couleurs et display.", "Les chemins relatifs sont compatibles avec le sous-dossier."],
    ["Préparer les icônes", "Contrôler PNG 192 × 192 et 512 × 512, centrage et zone de sécurité.", "Les icônes restent lisibles sur fond clair et sombre."],
    ["Adapter le service worker", "Utiliser un préfixe unique, une version et seulement des ressources existantes.", "La suppression vise uniquement les anciens caches du projet."],
    ["Enregistrer le service worker", "Enregistrer ./service-worker.js depuis app.js.", "Le scope reste limité au dossier de l’application."],
    ["Lancer le serveur local", "Exécuter python -m http.server 8080 depuis la racine du projet.", "L’application s’ouvre via http://localhost:8080/."],
    ["Inspecter dans le navigateur", "Vérifier Console, Network, Manifest, Service Workers et Cache Storage.", "Aucune erreur critique n’est masquée par un score global."],
    ["Tester hors connexion", "Première visite en ligne, activation, Offline, rechargement, puis retour en ligne.", "Seules les ressources réellement observées sont déclarées disponibles."],
    ["Contrôler l’accessibilité", "Tester langue, titres, contraste, focus, clavier, 320 px, zoom 200 % et animations réduites.", "Le contenu reste utilisable sans souris."],
    ["Rédiger le README", "Expliquer objectif, fichiers, lancement, JSON, interaction, cache, tests, limites et mise à jour.", "Une autre personne peut lancer et comprendre le projet."],
    ["Compléter la preuve 20", "Documenter une difficulté réelle, sa correction et les statuts des tests.", "Aucun résultat, capture ou URL n’est inventé."],
    ["Préparer le paquet", "Placer index.html à la racine du paquet et exclure les fichiers privés ou inutiles.", "Le paquet est prêt, mais non publié."],
    ["Déployer après autorisation", "Confirmer URL et sous-dossier avec le formateur avant tout transfert cPanel.", "Aucun mot de passe n’est saisi dans un prompt ou une capture."],
    ["Contrôler l’adresse publique", "En fenêtre privée, vérifier HTTPS, JSON, manifeste, scope, cache, mobile et offline.", "L’URL n’est déclarée valide qu’après observation."]
  ];

  const tests = [
    ["HTML", "Page structurée depuis un serveur local"], ["Console", "Aucune erreur critique"], ["JSON valide", "Données affichées"], ["Tableau vide", "Message aucun résultat"], ["Erreur 404", "Message utile et bouton Réessayer"], ["Schéma invalide", "Entrée refusée ou erreur claire"], ["Lien dangereux", "Protocole dangereux refusé"], ["Interaction", "Même fonction à la souris et au clavier"], ["Focus", "Indicateur visible"], ["Noms accessibles", "Libellés compréhensibles"], ["Animations réduites", "Transitions réduites"], ["Mobile 320 px", "Aucun bloc coupé"], ["Tablette", "Mise en page lisible"], ["Écran large", "Largeur maîtrisée"], ["Zoom 200 %", "Contenu utilisable"], ["Manifeste", "Aucune erreur bloquante"], ["Icônes", "PNG 192 et 512"], ["Service worker", "Activé et contrôlant"], ["Périmètre", "Scope limité au dossier"], ["Cache", "Nom et version corrects"], ["Hors connexion", "Enveloppe disponible"], ["Retour en ligne", "Données actualisées"], ["MIME JSON", "application/json"], ["MIME manifeste", "Type reconnu"], ["HTTPS", "Connexion sécurisée"], ["Secrets", "Aucun secret"], ["URL publique", "Page accessible en fenêtre privée"]
  ];

  const scoreDomains = [["Compréhension HTML, CSS et JavaScript",15],["Structure des fichiers",10],["Clarté du contenu",10],["Qualité visuelle et responsive",10],["Interaction JavaScript",10],["Utilisation de JSON",10],["Qualité technique de la PWA",10],["Déploiement ou paquet prêt",10],["Tests et sécurité",10],["Documentation et présentation",5]];

  const field = (data, name, fallback = "À COMPLÉTER") => (data[name] || "").trim() || fallback;
  const common = data => `\n\nCONTEXTE VALIDÉ\n- Projet : ${field(data,"subject")}\n- Nom : ${field(data,"appName")}\n- Public : ${field(data,"audience")}\n- Objectif : ${field(data,"objective")}\n- Chemin : ${field(data,"projectPath")}\n- Informations à exclure : ${field(data,"excluded")}\n\nRÈGLES LN-IA\nNe supprime aucun fichier. N’écrase rien sans sauvegarde et validation. N’invente aucun contenu ni résultat. Termine par un rapport clair.`;

  const promptBuilders = [
    ["20-A — Cadrer et préserver", data => `Tu es architecte pédagogique et développeur Web LN-IA. Examine mon mini-site en lecture seule. Inventorie les fichiers, explique leur rôle, identifie la version à sauvegarder, repère les éléments PWA manquants, les chemins privés et les secrets sans les reproduire. Propose l’arborescence cible et un plan réversible. N’applique aucun changement. Termine par STOP — VALIDATION HUMAINE.${common(data)}`],
    ["20-B — Auditer le socle", data => `Audite HTML, CSS, JavaScript et JSON avant transformation PWA. Vérifie HTML sémantique, langue, titres, viewport, description, manifeste, responsive 320 px, focus, contraste, animations réduites, interaction clavier, fetch(), response.ok, schéma JSON, états chargement/succès/vide/erreur et bouton Réessayer. Classe les anomalies et propose les corrections fichier par fichier sans réécriture inutile.${common(data)}`],
    ["20-C — Créer ou corriger le manifeste", data => `Crée ou corrige manifest.webmanifest avec : name=${field(data,"appName")}, short_name=${field(data,"shortName")}, langue=fr, theme_color=${field(data,"themeColor")}, background_color=${field(data,"backgroundColor")}, id/start_url/scope=./, display=standalone, icônes ./assets/icons/icon-192.png et icon-512.png. Fournis le fichier complet, explique chaque membre et donne les tests Application > Manifest.${common(data)}`],
    ["20-D — Produire et contrôler les icônes", data => `À partir du logo autorisé, prépare assets/icons/icon-192.png et icon-512.png. Contrôle dimensions exactes, PNG, centrage, zone de sécurité, lisibilité sur fond clair et sombre, cohérence avec le manifeste et absence d’étirement. Si la source est absente ou insuffisante, arrête-toi et demande le bon fichier.${common(data)}`],
    ["20-E — Créer ou corriger le service worker", data => `Crée ou corrige service-worker.js pour une PWA statique dans son propre sous-dossier. Préfixe=${field(data,"cachePrefix")}, version=${field(data,"cacheVersion")}, ressources obligatoires=${field(data,"offlineResources")}. Inclure install, activate et fetch, enveloppe applicative, vérification des ressources, stratégie réseau puis cache, offline.html, GET réussis de même origine, suppression limitée au préfixe exact et chemins relatifs. Explique limites, tests et retour arrière.${common(data)}`],
    ["20-F — Auditer installation et hors connexion", data => `Prépare un protocole manuel Chrome ou Edge : localhost/HTTPS, manifeste, icônes, service worker actif, scope limité, cache versionné, première visite, rechargement offline, offline.html, retour en ligne, mise à jour de cache et absence d’impact sur une autre application. Utilise seulement RÉUSSI, ÉCHEC, NON TESTÉ et NON APPLICABLE.${common(data)}`],
    ["20-G — Préparer le déploiement cPanel", data => `Prépare sans transférer. URL cible=${field(data,"targetUrl","À CONFIRMER")}. Sous-dossier=public_html/${field(data,"cpanelFolder","À CONFIRMER")}/. Vérifie racine de l’archive, chemins relatifs, manifeste, start_url, scope, APP_SHELL, MIME JSON/webmanifest, fichiers privés, .htaccess seulement si nécessaire, checklist avant/après et retour arrière. Ne demande aucun mot de passe. Termine par STOP — AUTORISATION HUMAINE REQUISE.${common(data)}`],
    ["20-H — Finaliser README, preuves et oral", data => `À partir des résultats réels, prépare README.md, preuve-20-deploiement.md, l’entrée preuves-module-05.md et un oral de trois minutes. Distingue contrôles réussis, échoués, non testés, corrections, URL locale et URL publique seulement si vérifiée. Marque toute information absente [À COMPLÉTER]. Termine par : Je peux expliquer le rôle de chaque fichier.${common(data)}`]
  ];

  function readForm() { return Object.fromEntries(new FormData(form).entries()); }
  function setForm(data) { [...form.elements].forEach(el => { if (el.name && data[el.name] !== undefined) el.value = data[el.name]; }); }
  function saveForm() { try { localStorage.setItem(FORM_STORAGE, JSON.stringify(readForm())); } catch (_) {} }
  function announce(message) { formStatus.textContent = message; }

  async function copyText(text, statusNode) {
    try {
      await navigator.clipboard.writeText(text);
      statusNode.textContent = "Copié.";
    } catch (_) {
      const helper = document.createElement("textarea"); helper.value = text; helper.setAttribute("readonly", ""); helper.style.position = "fixed"; helper.style.opacity = "0"; document.body.append(helper); helper.select();
      const ok = document.execCommand("copy"); helper.remove(); statusNode.textContent = ok ? "Copié." : "Copie impossible : sélectionnez le texte.";
    }
  }

  function renderPrompts(data = {}) {
    promptList.replaceChildren();
    promptBuilders.forEach(([title, build], index) => {
      const details = document.createElement("details"); details.className = "prompt-card"; if (index === 0) details.open = true;
      const summary = document.createElement("summary"); summary.textContent = title;
      const body = document.createElement("div"); body.className = "prompt-body";
      const output = document.createElement("textarea"); output.className = "prompt-output"; output.readOnly = true; output.value = build(data); output.setAttribute("aria-label", title);
      const row = document.createElement("div"); row.className = "copy-row";
      const button = document.createElement("button"); button.type = "button"; button.className = "primary"; button.textContent = `Copier ${title.slice(0,4)}`;
      const status = document.createElement("span"); status.className = "live"; status.setAttribute("aria-live", "polite");
      button.addEventListener("click", () => copyText(output.value, status));
      row.append(button, status); body.append(output, row); details.append(summary, body); promptList.append(details);
    });
  }

  function renderSteps() {
    const host = document.getElementById("steps");
    steps.forEach((item, index) => {
      const article = document.createElement("article"); article.className = "step";
      const heading = document.createElement("h3"); heading.textContent = `Étape ${index + 1} — ${item[0]}`;
      const action = document.createElement("p"); action.textContent = item[1];
      const label = document.createElement("label"); const check = document.createElement("input"); check.type = "checkbox"; check.dataset.track = `step-${index + 1}`;
      label.append(check, document.createTextNode(` ${item[2]}`)); article.append(heading, action, label); host.append(article);
    });
  }

  function renderTests(saved = {}) {
    const host = document.getElementById("testRows");
    tests.forEach(([name, expected], index) => {
      const row = document.createElement("tr");
      const nameCell = document.createElement("td"); nameCell.textContent = name;
      const expectedCell = document.createElement("td"); expectedCell.textContent = expected;
      const statusCell = document.createElement("td"); const select = document.createElement("select"); select.className = "test-status"; select.setAttribute("aria-label", `Statut du test ${name}`);
      ["NON TESTÉ","RÉUSSI","ÉCHEC","NON APPLICABLE"].forEach(value => { const option = document.createElement("option"); option.value = value; option.textContent = value; select.append(option); }); select.value = saved[index]?.status || "NON TESTÉ";
      const noteCell = document.createElement("td"); const note = document.createElement("textarea"); note.setAttribute("aria-label", `Observation du test ${name}`); note.value = saved[index]?.note || "";
      const save = () => saveTests(); select.addEventListener("change", save); note.addEventListener("input", save);
      statusCell.append(select); noteCell.append(note); row.append(nameCell, expectedCell, statusCell, noteCell); host.append(row);
    });
  }
  function saveTests() { const state = [...document.querySelectorAll("#testRows tr")].map(row => ({status:row.querySelector("select").value,note:row.querySelector("textarea").value})); try { localStorage.setItem(TEST_STORAGE, JSON.stringify(state)); } catch (_) {} }

  function renderScores(saved = []) {
    const host = document.getElementById("scoreRows");
    scoreDomains.forEach(([name, max], index) => { const row=document.createElement("tr"); const a=document.createElement("td");a.textContent=name;const b=document.createElement("td");b.textContent=max;const c=document.createElement("td");const input=document.createElement("input");input.type="number";input.min="0";input.max=String(max);input.step="1";input.value=saved[index] ?? "";input.setAttribute("aria-label",`Points pour ${name}, maximum ${max}`);input.addEventListener("input",updateScore);c.append(input);row.append(a,b,c);host.append(row); }); updateScore();
  }
  function updateScore() { const inputs=[...document.querySelectorAll("#scoreRows input")]; inputs.forEach((input,index)=>{const max=scoreDomains[index][1];if(Number(input.value)>max)input.value=String(max);if(Number(input.value)<0)input.value="0";}); const values=inputs.map(input=>Number(input.value)||0);const total=values.reduce((a,b)=>a+b,0);document.getElementById("scoreTotal").textContent=String(total);document.getElementById("scoreStatus").textContent=`Statut indicatif : ${total>=80?"VALIDÉ — sous réserve du formateur":total>=60?"À AMÉLIORER":"À REPRENDRE"}`;try{localStorage.setItem(SCORE_STORAGE,JSON.stringify(values));}catch(_){} }

  function loadJson(key, fallback) { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch (_) { return fallback; } }
  function trackedChecks() { return [...document.querySelectorAll("input[data-track]")]; }
  function saveProgress() { const state=Object.fromEntries(trackedChecks().map(c=>[c.dataset.track,c.checked]));try{localStorage.setItem(STORAGE,JSON.stringify(state));}catch(_){} updateProgress(); }
  function loadProgress() { const state=loadJson(STORAGE,{});trackedChecks().forEach(c=>{c.checked=Boolean(state[c.dataset.track]);c.addEventListener("change",saveProgress);});updateProgress(); }
  function updateProgress() { const checks=trackedChecks(),done=checks.filter(c=>c.checked).length,percent=checks.length?Math.round(done/checks.length*100):0;document.getElementById("progressText").textContent=`${percent} % · ${done}/${checks.length}`;document.getElementById("progressFill").style.width=`${percent}%`;const bar=document.querySelector('[role="progressbar"]');bar.setAttribute("aria-valuenow",String(percent)); }

  renderSteps(); renderTests(loadJson(TEST_STORAGE,{})); renderScores(loadJson(SCORE_STORAGE,[])); const savedForm=loadJson(FORM_STORAGE,{}); setForm(savedForm); renderPrompts(savedForm); loadProgress();
  form.addEventListener("input", saveForm);
  document.getElementById("loadDemoButton").addEventListener("click",()=>{const current=readForm();const hasContent=Object.values(current).some(value=>String(value).trim()&&!['#081a33','#ffffff','v1'].includes(String(value).trim()));if(hasContent&&!confirm("Remplacer la fiche actuelle par les informations contrôlées du démonstrateur S20-M5 ?"))return;setForm(demoData);saveForm();renderPrompts(demoData);announce("Fiche S20-M5 chargée. Contrôlez les champs URL cible et sous-dossier avant toute publication.");});
  document.getElementById("generateButton").addEventListener("click",()=>{saveForm();renderPrompts(readForm());announce("Les huit prompts ont été personnalisés. Contrôlez-les avant exécution.");});
  document.getElementById("copySheetButton").addEventListener("click",()=>{const data=readForm();const text=Object.entries(data).map(([key,value])=>`${key} : ${value||"À COMPLÉTER"}`).join("\n");copyText(text,formStatus);});
  document.getElementById("clearFormButton").addEventListener("click",()=>{if(confirm("Effacer la fiche d’entrée enregistrée sur cet appareil ?")){form.reset();try{localStorage.removeItem(FORM_STORAGE);}catch(_){}renderPrompts({});announce("Fiche effacée.");}});
  document.getElementById("printButton").addEventListener("click",()=>window.print());
  document.getElementById("resetButton").addEventListener("click",()=>{if(confirm("Réinitialiser la progression, les tests et le score ? La fiche d’entrée sera conservée.")){trackedChecks().forEach(c=>c.checked=false);document.querySelectorAll("#testRows select").forEach(s=>s.value="NON TESTÉ");document.querySelectorAll("#testRows textarea").forEach(t=>t.value="");document.querySelectorAll("#scoreRows input").forEach(i=>i.value="");[STORAGE,TEST_STORAGE,SCORE_STORAGE].forEach(k=>{try{localStorage.removeItem(k);}catch(_){}});updateProgress();updateScore();}});
  const menu = document.getElementById("menuButton");
  const sidebar = document.getElementById("sidebar");
  const closeMenuButton = document.getElementById("closeMenuButton");
  const navBackdrop = document.getElementById("navBackdrop");
  const navLinks = [...sidebar.querySelectorAll('nav a[href^="#"]')];

  function setMenu(open, returnFocus = false) {
    const mobile = window.matchMedia("(max-width: 900px)").matches;
    const shouldOpen = mobile && open;
    sidebar.classList.toggle("open", shouldOpen);
    navBackdrop.classList.toggle("open", shouldOpen);
    document.body.classList.toggle("menu-open", shouldOpen);
    menu.setAttribute("aria-expanded", String(shouldOpen));
    if (shouldOpen) closeMenuButton.focus();
    else if (returnFocus) menu.focus();
  }

  menu.addEventListener("click", () => setMenu(!sidebar.classList.contains("open")));
  closeMenuButton.addEventListener("click", () => setMenu(false, true));
  navBackdrop.addEventListener("click", () => setMenu(false, true));
  navLinks.forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && sidebar.classList.contains("open")) setMenu(false, true);
  });
  window.addEventListener("resize", () => {
    if (!window.matchMedia("(max-width: 900px)").matches) setMenu(false);
  });

  if ("IntersectionObserver" in window) {
    const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!current) return;
      navLinks.forEach(link => {
        const active = link.getAttribute("href") === `#${current.target.id}`;
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.15, 0.5] });
    sections.forEach(section => observer.observe(section));
  }
})();
