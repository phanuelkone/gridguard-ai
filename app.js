const sites = {
  "T-12": {
    title: "Poste Quartier Nord", location: "Dakar · Secteur N-04", status: "RISQUE ÉLEVÉ",
    level: "critical", risk: 78, prediction: "Défaillance probable sous 15 à 21 jours",
    cause: "Cause probable : échauffement du bobinage", temp: "86°C", vibration: "7,8 mm/s", load: "82 %", confidence: "94 %"
  },
  "T-47": {
    title: "Poste Zone industrielle", location: "Thiès · Parc industriel", status: "À SURVEILLER",
    level: "warning", risk: 54, prediction: "Défaillance possible sous 3 à 5 semaines",
    cause: "Cause probable : désalignement mécanique", temp: "71°C", vibration: "6,2 mm/s", load: "74 %", confidence: "89 %"
  },
  "T-55": {
    title: "Poste Centre logistique", location: "Dakar · Zone portuaire", status: "VIGILANCE",
    level: "warning", risk: 48, prediction: "Contrôle recommandé sous 7 jours",
    cause: "Signal observé : température supérieure à la moyenne", temp: "68°C", vibration: "4,1 mm/s", load: "77 %", confidence: "86 %"
  },
  "T-08": { title: "Poste Université", location: "Dakar · Campus Est", status: "NORMAL", level: "normal", risk: 12, prediction: "Aucune anomalie détectée", cause: "Fonctionnement conforme à la signature nominale", temp: "52°C", vibration: "2,2 mm/s", load: "61 %", confidence: "96 %" },
  "T-31": { title: "Poste Hôpital central", location: "Dakar · Plateau", status: "NORMAL", level: "normal", risk: 9, prediction: "Aucune anomalie détectée", cause: "Fonctionnement conforme à la signature nominale", temp: "49°C", vibration: "1,9 mm/s", load: "66 %", confidence: "97 %" },
  "T-22": { title: "Poste Marché Sud", location: "Dakar · Médina", status: "NORMAL", level: "normal", risk: 18, prediction: "Aucune anomalie critique", cause: "Légère variation de charge sans dérive", temp: "56°C", vibration: "2,8 mm/s", load: "69 %", confidence: "93 %" },
  "T-64": { title: "Poste Lycée technique", location: "Rufisque · Centre", status: "NORMAL", level: "normal", risk: 15, prediction: "Aucune anomalie détectée", cause: "Fonctionnement conforme à la signature nominale", temp: "54°C", vibration: "2,4 mm/s", load: "58 %", confidence: "95 %" }
};

const views = {
  fleet: {
    eyebrow: "GESTION DU PARC", title: "128 équipements sous surveillance",
    subtitle: "Suivez l'état, la charge et la santé prédictive de chaque poste.",
    content: () => `
      <div class="filter-row"><button class="filter-chip active">Tous · 128</button><button class="filter-chip">Risque élevé · 6</button><button class="filter-chip">À surveiller · 10</button><button class="filter-chip">Normal · 112</button></div>
      <div class="asset-table">
        <div class="table-row header"><span>Équipement</span><span>Localisation</span><span>Risque</span><span>Charge</span><span>Dernière donnée</span><span>État</span></div>
        ${fleetRows()}
      </div>`
  },
  alerts: {
    eyebrow: "CENTRE D'ALERTES", title: "6 alertes actives",
    subtitle: "Les événements sont classés par criticité et horizon de défaillance.",
    content: () => `
      <div class="view-grid">
        <article class="info-card"><span class="eyebrow">CRITIQUE</span><h3>2 interventions prioritaires</h3><p>T-12 présente une hausse simultanée de température et de vibrations. Une inspection est recommandée cette semaine.</p><button class="primary-button" data-site="T-12">Examiner T-12</button></article>
        <article class="info-card"><span class="eyebrow">VIGILANCE</span><h3>4 dérives détectées</h3><p>Les signaux restent sous le seuil critique mais nécessitent un suivi renforcé sur les sept prochains jours.</p></article>
        <article class="info-card"><span class="eyebrow">PERFORMANCE</span><h3>12 pannes évitées</h3><p>Les alertes GridGuard ont permis de planifier les interventions avant interruption de service au cours des 12 derniers mois.</p></article>
      </div>
      <div class="asset-table" style="margin-top:14px">
        <div class="table-row header"><span>Équipement</span><span>Localisation</span><span>Risque</span><span>Signal</span><span>Horizon</span><span>Action</span></div>
        ${fleetRows(true)}
      </div>`
  },
  analytics: {
    eyebrow: "ANALYSES PRÉDICTIVES", title: "Comprendre les signaux avant la panne",
    subtitle: "Des indicateurs explicables pour décider avec confiance.",
    content: () => `<div class="view-grid">
      <article class="info-card"><span class="eyebrow">MODÈLE IA</span><h3>94 % de confiance moyenne</h3><p>Les scores combinent température, vibrations, charge, bruit électromagnétique et historique de maintenance.</p></article>
      <article class="info-card"><span class="eyebrow">SIGNAUX</span><h3>2,4 millions analysés aujourd'hui</h3><p>La plateforme recalcule la signature normale de chaque équipement à chaque cycle de données.</p></article>
      <article class="info-card"><span class="eyebrow">ANTICIPATION</span><h3>21 jours en moyenne</h3><p>Un délai suffisant pour commander la pièce, choisir un créneau et éviter une intervention d'urgence.</p></article>
      <article class="panel risk-panel" style="grid-column:1/-1">${document.querySelector(".risk-panel").innerHTML}</article>
    </div>`
  },
  maintenance: {
    eyebrow: "INTERVENTIONS", title: "Maintenance planifiée",
    subtitle: "Passez de l'alerte à l'action sans perdre le contexte technique.",
    content: () => `<div class="view-grid">
      <article class="info-card"><span class="eyebrow">JEUDI · 09:30</span><h3>T-12 · Inspection thermique</h3><p>Équipe : Moussa D. + Fatou K.<br>Pièce recommandée : kit de refroidissement<br>Durée estimée : 2 h</p><button class="primary-button" data-site="T-12">Voir le dossier</button></article>
      <article class="info-card"><span class="eyebrow">LUNDI · 14:00</span><h3>T-47 · Analyse vibratoire</h3><p>Équipe : Ibrahima S.<br>Contrôle de l'alignement et des fixations.<br>Durée estimée : 1 h 30</p><button class="outline-button full" data-site="T-47">Voir le dossier</button></article>
      <article class="info-card"><span class="eyebrow">BILAN 30 JOURS</span><h3>96 % réalisées à temps</h3><p>8 interventions préventives terminées, 3 reports et aucune interruption non planifiée sur les sites traités.</p></article>
    </div>`
  },
  settings: {
    eyebrow: "CONFIGURATION", title: "Paramètres de la plateforme",
    subtitle: "Adaptez les alertes et les accès à votre organisation.",
    content: () => `<div class="view-grid">
      <article class="info-card"><span class="eyebrow">NOTIFICATIONS</span><h3>WhatsApp, SMS et e-mail</h3><p>Les alertes critiques sont envoyées immédiatement à l'équipe d'astreinte et au responsable exploitation.</p></article>
      <article class="info-card"><span class="eyebrow">SEUILS IA</span><h3>Mode équilibré</h3><p>Le seuil privilégie une détection précoce tout en limitant les faux positifs.</p></article>
      <article class="info-card"><span class="eyebrow">SÉCURITÉ</span><h3>Chiffrement actif</h3><p>Authentification forte, flux chiffrés de bout en bout et journalisation des actions sensibles.</p></article>
    </div>`
  }
};

function fleetRows(alertOnly = false) {
  const order = alertOnly ? ["T-12", "T-47", "T-55"] : ["T-12", "T-47", "T-55", "T-08", "T-31", "T-22", "T-64"];
  return order.map(id => {
    const site = sites[id];
    const signal = site.level === "critical" ? "Échauffement" : site.level === "warning" ? "Dérive capteur" : "Nominal";
    const horizon = site.level === "critical" ? "15–21 jours" : site.level === "warning" ? "À contrôler" : "Aucun";
    return `<div class="table-row" data-site="${id}">
      <span class="asset-name"><i class="${site.level === "critical" ? "danger" : site.level}"></i><span><strong>${id}</strong><small>${site.title.replace("Poste ", "")}</small></span></span>
      <span>${site.location}</span><span class="risk-pill ${site.level === "critical" ? "danger" : site.level}">${site.risk} %</span>
      <span>${site.load}</span><span>${alertOnly ? signal : "Il y a 2 min"}</span><span>${alertOnly ? horizon : site.status}</span>
    </div>`;
  }).join("");
}

const dashboardView = document.getElementById("dashboardView");
const secondaryView = document.getElementById("secondaryView");
const drawer = document.getElementById("assetDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const modal = document.getElementById("modalBackdrop");
const toast = document.getElementById("toast");

function showView(viewName) {
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === viewName));
  if (viewName === "dashboard") {
    dashboardView.classList.remove("hidden");
    secondaryView.classList.add("hidden");
  } else {
    const view = views[viewName] || views.fleet;
    dashboardView.classList.add("hidden");
    secondaryView.innerHTML = `<div class="view-header"><div><span class="eyebrow">${view.eyebrow}</span><h2>${view.title}</h2><p>${view.subtitle}</p></div></div>${view.content()}`;
    secondaryView.classList.remove("hidden");
    bindDynamicInteractions();
  }
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSite(id) {
  const site = sites[id] || sites["T-12"];
  document.getElementById("drawerStatus").textContent = site.status;
  document.getElementById("drawerStatus").className = `asset-status ${site.level}`;
  document.getElementById("drawerId").textContent = id;
  document.getElementById("drawerTitle").textContent = site.title;
  document.getElementById("drawerLocation").textContent = site.location;
  document.getElementById("drawerRisk").textContent = `${site.risk}%`;
  document.getElementById("drawerPrediction").textContent = site.prediction;
  document.getElementById("drawerCause").textContent = site.cause;
  document.getElementById("tempValue").textContent = site.temp;
  document.getElementById("vibrationValue").textContent = site.vibration;
  document.getElementById("loadValue").textContent = site.load;
  document.getElementById("confidenceValue").textContent = site.confidence;
  const gauge = document.getElementById("gaugeValue");
  gauge.style.strokeDashoffset = `${220 - (site.risk / 100) * 220}`;
  gauge.style.stroke = site.level === "critical" ? "#f45d55" : site.level === "warning" ? "#ffac28" : "#18c7ad";
  drawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function showToast(title, message) {
  toast.querySelector("strong").textContent = title;
  toast.querySelector("small").textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}

function runDiagnostic() {
  modal.classList.add("open");
  let progress = 0;
  const progressEl = document.getElementById("scanProgress");
  const percentEl = document.getElementById("scanPercent");
  const assetsEl = document.getElementById("scanAssets");
  const titleEl = document.getElementById("scanTitle");
  const textEl = document.getElementById("scanText");
  progressEl.style.width = "0";
  titleEl.textContent = "Analyse des signaux en cours...";
  textEl.textContent = "Comparaison des données capteurs avec 14 820 signatures de défaillance.";
  const timer = setInterval(() => {
    progress = Math.min(100, progress + Math.ceil(Math.random() * 8));
    progressEl.style.width = `${progress}%`;
    percentEl.textContent = `${progress} %`;
    assetsEl.textContent = Math.round(progress * 1.28);
    if (progress >= 100) {
      clearInterval(timer);
      titleEl.textContent = "Diagnostic terminé";
      textEl.textContent = "128 postes analysés. Aucune nouvelle anomalie critique détectée.";
      setTimeout(() => {
        modal.classList.remove("open");
        showToast("Diagnostic terminé", "Le parc est stable. 2 alertes restent prioritaires.");
      }, 1200);
    }
  }, 110);
}

function bindDynamicInteractions() {
  document.querySelectorAll("[data-site]").forEach(el => el.addEventListener("click", () => openSite(el.dataset.site)));
  document.querySelectorAll(".filter-chip").forEach(chip => chip.addEventListener("click", () => {
    chip.parentElement.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
  }));
}

document.querySelectorAll("[data-view]").forEach(el => el.addEventListener("click", () => showView(el.dataset.view)));
bindDynamicInteractions();
document.getElementById("drawerClose").addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.getElementById("scanButton").addEventListener("click", runDiagnostic);
document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("open"));
document.getElementById("mobileMenu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("planIntervention").addEventListener("click", () => {
  closeDrawer();
  showToast("Intervention planifiée", "L'équipe terrain a été notifiée pour jeudi à 09:30.");
});
document.getElementById("markReviewed").addEventListener("click", () => {
  closeDrawer();
  showToast("Alerte examinée", "Le suivi reste actif jusqu'à la prochaine mesure.");
});
document.getElementById("aiDetails").addEventListener("click", () => showView("analytics"));
document.getElementById("notificationButton").addEventListener("click", () => showView("alerts"));
document.getElementById("globalSearch").addEventListener("input", event => {
  const query = event.target.value.trim().toUpperCase();
  const match = Object.keys(sites).find(id => id.includes(query)) || Object.entries(sites).find(([, site]) => site.title.toUpperCase().includes(query))?.[0];
  if (query.length >= 2 && match) openSite(match);
});
document.querySelectorAll(".period-switch button").forEach(button => button.addEventListener("click", () => {
  button.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  document.querySelector(".chart-summary > strong").firstChild.textContent = button.textContent === "7J" ? "16,2 " : button.textContent === "90J" ? "22,8 " : "18,6 ";
}));
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("globalSearch").focus();
  }
  if (event.key === "Escape") {
    closeDrawer();
    modal.classList.remove("open");
  }
});
