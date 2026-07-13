"use strict";

const serviceCatalog = Array.isArray(window.CAMIGUIN_SERVICE_CATALOG)
  ? window.CAMIGUIN_SERVICE_CATALOG
  : [];

if (!serviceCatalog.length) {
  throw new Error("The Citizens' Charter service catalog failed to load.");
}

const departmentMeta = Object.freeze(Object.fromEntries(serviceCatalog.map((department) => [department.id, {
  code: department.code,
  category: department.category,
  categoryLabel: department.categoryLabel,
  audience: department.audience,
  accent: department.accent
}])));

const categoryDefinitions = [
  { id: "all", label: "All offices", labelFil: "Lahat ng tanggapan" },
  { id: "health", label: "Health", labelFil: "Kalusugan" },
  { id: "administration", label: "Administration", labelFil: "Administrasyon" },
  { id: "emergency", label: "Disaster & Emergency", labelFil: "Sakuna at Emergency" },
  { id: "environment", label: "Agriculture & Environment", labelFil: "Agrikultura at Kapaligiran" },
  { id: "infrastructure", label: "Infrastructure", labelFil: "Imprastraktura" },
  { id: "social", label: "Social Services", labelFil: "Serbisyong Panlipunan" },
  { id: "tourism", label: "Tourism", labelFil: "Turismo" },
  { id: "revenue", label: "Revenue & Permits", labelFil: "Kita at mga Permit" },
  { id: "employment", label: "Employment", labelFil: "Trabaho" }
];

const charterPdfPath = "./PROVINCIAL GOVERNMENT OF CAMIGUIN CITIZENS CHARTER 2026 1ST EDITION.pdf";

const uiCopy = {
  en: {
    welcomeTitle: "Welcome!",
    welcomeBody: "This kiosk provides information to help you easily access government services and explore the Province of Camiguin.",
    quickStart: "Quick Start",
    businessPermit: "Business Permit",
    cedula: "Cedula / Community Tax",
    barangayClearance: "Barangay Clearance",
    buildingPermit: "Building Permit",
    trafficServices: "Traffic / MV Services",
    homeHeading: "LGU Information & Visitor Experience Kiosk",
    homeSubheading: "Your guide to government services and everything Camiguin.",
    smartSearch: "Smart Search",
    searchHelp: "Ask a question or type what you need.",
    searchPlaceholder: "e.g. I need a business permit",
    charterTitle: "Citizens’ Charter",
    charterDesc: "View services, requirements, processing time, fees and downloadable forms.",
    buildingDirectory: "Building Directory",
    buildingDirectoryDesc: "Find offices and locate your way around the Capitol Building.",
    mapTitle: "Map of Camiguin",
    mapDesc: "Explore Camiguin. Find places, attractions and important locations.",
    governmentDirectory: "Government Directory",
    governmentDirectoryDesc: "Know your leaders and the offices that serve you.",
    newsTitle: "News & Announcements",
    newsDesc: "Stay updated with the latest advisories, programs and public notices.",
    downloadCenter: "Download Center",
    downloadDesc: "Scan to download forms, permitting templates and brochures.",
    faqTitle: "FAQ",
    faqDesc: "Find answers to common questions about our services and procedures.",
    tourismTitle: "Tourism Information",
    tourismDesc: "Discover attractions, hotels, festivals, restaurants and travel guides.",
    emergencyTitle: "Emergency Contacts",
    emergencyDesc: "Important hotline numbers for emergencies and assistance.",
    eventsTitle: "Events Calendar",
    eventsDesc: "See upcoming events, activities and important schedules.",
    helpTitle: "I Need Help With…",
    helpDesc: "Tell us what you need and we’ll guide you to the right office and services.",
    quickAccess: "Quick Access",
    officeHours: "Office Hours",
    contactUs: "Contact Us",
    feedback: "Feedback",
    home: "Home",
    tapExplore: "Tap Anywhere to Explore",
    largeText: "Large Text",
    accessibility: "Accessibility",
    charterHeading: "Citizens’ Charter",
    overview: "Overview",
    charterIntro: "Your guide to government services in Camiguin. Explore services, requirements, processing time, and fees all in one place.",
    summaryDocument: "Complete Citizens’ Charter",
    browseBy: "Browse By Department / Category",
    browseDesc: "Browse official services, published fees, processing time, and source pages.",
    scanQr: "Scan QR to Open the Document",
    scanQrDesc: "Scan the QR code to view or download the complete 2026 Citizens’ Charter.",
    scanHere: "Scan Here",
    coreTopics: "Core Charter Topics",
    mandate: "Mandate",
    vision: "Vision",
    mission: "Mission",
    servicePledge: "Service Pledge",
    referenceTitle: "For Reference and Information Only",
    referenceBody: "The Citizens’ Charter provides detailed information on our services, policies, and commitments to the public.",
    backToOverview: "Back to Citizens’ Charter Overview",
    serviceDirectory: "Service Directory",
    departmentsHeading: "Browse by Department",
    departmentsCategory: "/ Category",
    departmentsIntro: "Choose an office to view official services, published fees, total times, and source pages.",
    searchServices: "Search departments and services",
    searchServicesPlaceholder: "Search a department or service…",
    filterCategory: "Filter by category",
    provincialOffices: "Provincial Offices",
    departmentsLabel: "Departments",
    noDepartmentMatch: "No matching department",
    tryAnotherSearch: "Try another search term or select a different category.",
    backToCharter: "Back to Citizens’ Charter"
  },
  fil: {
    welcomeTitle: "Maligayang pagdating!",
    welcomeBody: "Nagbibigay ang kiosk na ito ng impormasyon upang madaling ma-access ang mga serbisyo ng pamahalaan at makilala ang Lalawigan ng Camiguin.",
    quickStart: "Mabilisang Simula",
    businessPermit: "Permit sa Negosyo",
    cedula: "Sedula / Community Tax",
    barangayClearance: "Barangay Clearance",
    buildingPermit: "Permit sa Gusali",
    trafficServices: "Trapiko / Serbisyo sa Sasakyan",
    homeHeading: "Impormasyon ng LGU at Kiosk para sa Bisita",
    homeSubheading: "Gabay mo sa mga serbisyo ng pamahalaan at sa buong Camiguin.",
    smartSearch: "Matalinong Paghahanap",
    searchHelp: "Magtanong o i-type ang iyong kailangan.",
    searchPlaceholder: "hal. Kailangan ko ng permit sa negosyo",
    charterTitle: "Citizens’ Charter",
    charterDesc: "Tingnan ang mga serbisyo, kinakailangan, oras ng proseso, bayarin at mga form.",
    buildingDirectory: "Direktoryo ng Gusali",
    buildingDirectoryDesc: "Hanapin ang mga tanggapan sa Capitol Building.",
    mapTitle: "Mapa ng Camiguin",
    mapDesc: "Tuklasin ang mga lugar, atraksyon at mahahalagang lokasyon.",
    governmentDirectory: "Direktoryo ng Pamahalaan",
    governmentDirectoryDesc: "Kilalanin ang mga pinuno at tanggapang naglilingkod sa iyo.",
    newsTitle: "Balita at Anunsyo",
    newsDesc: "Alamin ang pinakabagong abiso, programa at pampublikong paunawa.",
    downloadCenter: "Sentro ng Download",
    downloadDesc: "I-download ang mga form, template ng permit at brochure.",
    faqTitle: "Madalas Itanong",
    faqDesc: "Hanapin ang sagot sa karaniwang tanong tungkol sa mga serbisyo.",
    tourismTitle: "Impormasyon sa Turismo",
    tourismDesc: "Tuklasin ang mga atraksyon, hotel, pista, kainan at gabay sa paglalakbay.",
    emergencyTitle: "Kontak sa Emergency",
    emergencyDesc: "Mahahalagang hotline para sa emergency at tulong.",
    eventsTitle: "Kalendaryo ng Kaganapan",
    eventsDesc: "Tingnan ang mga darating na kaganapan at iskedyul.",
    helpTitle: "Kailangan Ko ng Tulong sa…",
    helpDesc: "Sabihin ang iyong kailangan at ituturo ka namin sa tamang tanggapan.",
    quickAccess: "Mabilisang Access",
    officeHours: "Oras ng Tanggapan",
    contactUs: "Makipag-ugnayan",
    feedback: "Puna",
    home: "Home",
    tapExplore: "Pindutin Upang Mag-explore",
    largeText: "Malaking Teksto",
    accessibility: "Accessibility",
    charterHeading: "Citizens’ Charter",
    overview: "Pangkalahatang-ideya",
    charterIntro: "Gabay mo sa mga serbisyo ng pamahalaan sa Camiguin. Tingnan ang mga serbisyo, kinakailangan, oras ng proseso, at bayarin sa iisang lugar.",
    summaryDocument: "Kumpletong Citizens’ Charter",
    browseBy: "Mag-browse ayon sa Tanggapan / Kategorya",
    browseDesc: "Tingnan ang opisyal na serbisyo, bayarin, oras ng proseso, at pahina ng pinagmulan.",
    scanQr: "I-scan ang QR Upang Buksan ang Dokumento",
    scanQrDesc: "I-scan ang QR code upang tingnan o i-download ang kumpletong 2026 Citizens’ Charter.",
    scanHere: "I-scan Dito",
    coreTopics: "Pangunahing Paksa",
    mandate: "Mandato",
    vision: "Bisyon",
    mission: "Misyon",
    servicePledge: "Pangako sa Serbisyo",
    referenceTitle: "Para sa Sanggunian at Impormasyon Lamang",
    referenceBody: "Nagbibigay ang Citizens’ Charter ng detalyadong impormasyon tungkol sa mga serbisyo, patakaran, at pangako sa publiko.",
    backToOverview: "Bumalik sa Pangkalahatang-ideya",
    serviceDirectory: "Direktoryo ng Serbisyo",
    departmentsHeading: "Mag-browse ayon sa Tanggapan",
    departmentsCategory: "/ Kategorya",
    departmentsIntro: "Pumili ng tanggapan upang makita ang serbisyo, bayarin, kabuuang oras, at pinagmulan.",
    searchServices: "Maghanap ng tanggapan at serbisyo",
    searchServicesPlaceholder: "Maghanap ng tanggapan o serbisyo…",
    filterCategory: "Salain ayon sa kategorya",
    provincialOffices: "Mga Tanggapang Panlalawigan",
    departmentsLabel: "Mga Tanggapan",
    noDepartmentMatch: "Walang katugmang tanggapan",
    tryAnotherSearch: "Subukan ang ibang salita o pumili ng ibang kategorya.",
    backToCharter: "Bumalik sa Citizens’ Charter"
  }
};

const panelContent = {
  "building-directory": {
    title: "Building Directory",
    body: "Use the government directory to identify the provincial office responsible for a service. Exact room and floor assignments are not listed in the 2026 Charter.",
    note: "For on-site directions, proceed to the Information Desk at the Provincial Capitol, Lakas, Poblacion, Mambajao, Camiguin."
  },
  map: {
    title: "Map of Camiguin",
    body: "This two-page mockup does not include a live mapping service. The kiosk can still guide visitors to the Provincial Capitol and the departments listed in the Citizens’ Charter.",
    note: "No location data or routes have been invented beyond the information in the supplied document."
  },
  "government-directory": {
    title: "Government Directory",
    body: "Browse the provincial departments covered by the 2026 Citizens’ Charter and review the services documented for each office.",
    action: "departments"
  },
  news: {
    title: "News & Announcements",
    body: "A live news feed is outside this static mockup. Official announcements should be confirmed through the Provincial Government of Camiguin’s official channels.",
    note: "This panel intentionally avoids displaying fabricated or outdated advisories."
  },
  downloads: {
    title: "Download Center",
    body: "The complete 2026 Citizens’ Charter is available as a 370-page PDF document.",
    action: "download"
  },
  faq: {
    title: "Frequently Asked Questions",
    body: "Many citizen-facing services are free. Regulated activities, taxes, permits, veterinary products, hospital services, and document reproduction may have published fees.",
    note: "Use the department browser for the concise published fee and total processing time, then open the referenced Charter page for complete requirements and steps."
  },
  tourism: {
    title: "Tourism Information",
    body: "The Provincial Tourism Department provides basic tourism information, local accreditation, and pre-inspection services for tourism establishments.",
    action: "tourism"
  },
  emergency: {
    title: "Emergency & Assistance Contacts",
    body: "For government feedback and complaints, the supplied Charter lists the Provincial Government of Camiguin at 0975 217 5519 and the 8888 Citizens’ Complaint Center at 8888.",
    note: "For an immediate life-threatening emergency, contact the appropriate local emergency service. Verify contact numbers before relying on them."
  },
  events: {
    title: "Events Calendar",
    body: "A live events feed is outside this static mockup. Event schedules should be checked through official provincial announcements.",
    note: "No sample dates are shown so visitors are not misled by expired schedules."
  },
  help: {
    title: "How Can We Help?",
    body: "Search for a service or browse by department. The kiosk shows concise fee and processing-time summaries derived from the complete 2026 Charter.",
    action: "departments"
  },
  hours: {
    title: "Office Hours",
    body: "Office hours are not stated as a single province-wide schedule in the Charter. Confirm operating hours with the relevant office before visiting.",
    note: "The kiosk’s date and time display uses the Asia/Manila time zone."
  },
  contact: {
    title: "Contact the Provincial Government",
    body: "Email: governor@camiguin.gov.ph\nCall or text: 0975 217 5519\nAddress: Provincial Capitol, Lakas, Poblacion, Mambajao, Camiguin",
    note: "Contact information is reproduced from the complete 2026 Citizens’ Charter."
  },
  feedback: {
    title: "Feedback and Complaints",
    body: "Submit feedback through the Client Satisfaction Measurement form, email governor@camiguin.gov.ph, the Provincial Government of Camiguin Facebook page, or in writing at the Provincial Capitol Information Desk.",
    note: "Complaints should identify the person or office involved and include relevant details and supporting evidence."
  }
};

const topicContent = {
  mandate: ["Mandate", "The Provincial Government promotes equitable, sustainable, and inclusive development through efficient public service, good governance, environmental stewardship, public health and safety, infrastructure, employment, and community resilience under the Local Government Code’s General Welfare Clause."],
  vision: ["Vision", "By 2030, Camiguin aims to be a world-class Philippine ecotourism destination with inclusive and sustainable growth, a resilient citizenry, a clean and healthy environment, and effective leaders guided by good governance and stewardship."],
  mission: ["Mission", "Improve the well-being of Camiguingnons through people- and community-centered development, sustainable small-island ecosystem management, and area development zone management."],
  pledge: ["Service Pledge", "Provincial officials and employees pledge integrity, professionalism, transparency, prompt and courteous assistance, continuous improvement, environmental sustainability, economic and social support, and participatory governance."]
};

const preferenceKey = "camiguin-kiosk-preferences";
const defaultPreferences = { language: "en", largeText: false, highContrast: false, reduceMotion: false };
let preferences = loadPreferences();

const dialog = document.querySelector("#kiosk-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");

function loadPreferences() {
  try {
    return { ...defaultPreferences, ...JSON.parse(localStorage.getItem(preferenceKey) || "{}") };
  } catch {
    return { ...defaultPreferences };
  }
}

function savePreferences() {
  try { localStorage.setItem(preferenceKey, JSON.stringify(preferences)); } catch { /* storage may be unavailable */ }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;"
  })[character]);
}

function charterPageHref(sourcePage) {
  return `${charterPdfPath}#page=${Number(sourcePage) + 2}`;
}

function openDialog(title, content) {
  if (!dialog || !dialogTitle || !dialogContent) return;
  dialogTitle.textContent = title;
  dialogContent.innerHTML = content;
  if (!dialog.open) dialog.showModal();
}

function closeDialog() {
  if (dialog?.open) dialog.close();
}

function updateClock() {
  const locale = preferences.language === "fil" ? "fil-PH" : "en-US";
  const now = new Date();
  const timeZone = "Asia/Manila";
  const date = new Intl.DateTimeFormat(locale, { timeZone, month: "long", day: "numeric", year: "numeric" }).format(now);
  const day = new Intl.DateTimeFormat(locale, { timeZone, weekday: "long" }).format(now);
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).formatToParts(now);
  const value = (type) => parts.find((part) => part.type === type)?.value || "";
  document.querySelectorAll("[data-current-date]").forEach((node) => { node.textContent = date; });
  document.querySelectorAll("[data-current-day]").forEach((node) => { node.textContent = day; });
  document.querySelectorAll("[data-current-time]").forEach((node) => { node.textContent = `${value("hour")}:${value("minute")}`; });
  document.querySelectorAll("[data-current-period]").forEach((node) => { node.textContent = value("dayPeriod"); });
}

function applyPreferences() {
  const root = document.documentElement;
  root.classList.toggle("large-text", preferences.largeText);
  root.classList.toggle("high-contrast", preferences.highContrast);
  root.classList.toggle("reduce-motion", preferences.reduceMotion);
  root.lang = preferences.language === "fil" ? "fil" : "en";

  document.querySelectorAll("[data-toggle-large-text]").forEach((button) => button.setAttribute("aria-pressed", String(preferences.largeText)));
  document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === preferences.language)));

  const copy = uiCopy[preferences.language];
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const translated = copy[node.dataset.i18n];
    if (translated) node.textContent = translated;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const translated = copy[node.dataset.i18nPlaceholder];
    if (translated) node.setAttribute("placeholder", translated);
  });
  updateClock();
}

function serviceRows(department) {
  return department.services.map((service) => `
    <tr>
      <td>${escapeHtml(service.name)}</td>
      <td>${escapeHtml(service.fee)}</td>
      <td>${escapeHtml(service.processingTime)}</td>
      <td><a href="${charterPageHref(service.sourcePage)}" target="_blank" rel="noopener">p. ${service.sourcePage}</a></td>
    </tr>`).join("");
}

function servicePanelMarkup(department) {
  return `
    <div class="service-panel" data-service-panel>
      <h3>${escapeHtml(department.name)}</h3>
      <p>${escapeHtml(department.description)}</p>
      <table class="service-table">
        <thead><tr><th scope="col">Service</th><th scope="col">Published fee</th><th scope="col">Total processing time</th><th scope="col">Source</th></tr></thead>
        <tbody>${serviceRows(department)}</tbody>
      </table>
    </div>`;
}

function openDepartments(initialId = serviceCatalog[0].id) {
  const selected = serviceCatalog.find((department) => department.id === initialId) || serviceCatalog[0];
  const buttons = serviceCatalog.map((department) => `
    <button type="button" data-department-id="${department.id}" aria-pressed="${department.id === selected.id}">${escapeHtml(department.name)}</button>`).join("");
  openDialog("Browse by Department / Category", `
    <p class="dialog-lead">Select an office to view concise, source-linked fees and processing times from the complete 2026 Citizens’ Charter.</p>
    <div class="department-layout" style="margin-top:18px">
      <div class="department-list" aria-label="Departments">${buttons}</div>
      ${servicePanelMarkup(selected)}
    </div>`);

  dialogContent.querySelectorAll("[data-department-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const department = serviceCatalog.find((item) => item.id === button.dataset.departmentId);
      if (!department) return;
      dialogContent.querySelectorAll("[data-department-id]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      dialogContent.querySelector("[data-service-panel]").outerHTML = servicePanelMarkup(department);
    });
  });
}

function searchCatalog(query) {
  const normalized = query.trim().toLocaleLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const results = [];
  serviceCatalog.forEach((department) => {
    department.services.forEach((service) => {
      const haystack = `${department.name} ${department.code} ${department.categoryLabel} ${service.name} ${service.serviceType} ${service.classification} ${service.fee} ${service.processingTime} page ${service.sourcePage}`.toLocaleLowerCase();
      if (tokens.every((token) => haystack.includes(token)) || tokens.some((token) => token.length > 4 && haystack.includes(token))) {
        results.push({ department, service });
      }
    });
  });
  return results.slice(0, 24);
}

function openSearchResults(query) {
  const trimmed = query.trim();
  if (!trimmed) {
    openDialog("Smart Search", `<p class="dialog-lead">Type a service, permit, department, fee, or processing-time keyword to search the 2026 Citizens’ Charter index.</p><div class="dialog-note">Examples: hospital, veterinary, quarry permit, tourism, tax, payroll, or road.</div>`);
    return;
  }
  const results = searchCatalog(trimmed);
  if (!results.length) {
    openDialog("No exact service found", `<p class="dialog-lead">No exact match for <strong>“${escapeHtml(trimmed)}”</strong> appears in the provincial 2026 Citizens’ Charter.</p><div class="dialog-note">The service may be handled by a municipal or barangay office. Please consult the appropriate information desk.</div><div class="dialog-actions"><a class="dialog-action" href="./departments.html?query=${encodeURIComponent(trimmed)}">Browse provincial departments</a></div>`);
    return;
  }
  const cards = results.map(({ department, service }) => `
    <article class="result-card">
      <h3>${escapeHtml(service.name)}</h3>
      <p>${escapeHtml(department.name)}</p>
      <div class="result-meta"><span>Fee: ${escapeHtml(service.fee)}</span><span>Time: ${escapeHtml(service.processingTime)}</span><a href="${charterPageHref(service.sourcePage)}" target="_blank" rel="noopener">Charter p. ${service.sourcePage}</a></div>
    </article>`).join("");
  openDialog(`Search results for “${trimmed}”`, `<p class="search-summary">${results.length} matching service${results.length === 1 ? "" : "s"} found in the 2026 Charter index.</p><div class="result-list">${cards}</div>`);
}

const directoryState = { query: "", category: "all", selectedId: "cdh" };

function normalizedText(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
}

function directoryLanguageCopy() {
  return preferences.language === "fil" ? {
    services: "serbisyo",
    service: "serbisyo",
    listed: "na nakalista",
    forWhom: "Para kanino",
    source: "Pinagmulan",
    sourceValue: "Kumpletong 2026 Charter",
    typicalFee: "Nakalathalang bayarin",
    processingTime: "Kabuuang oras",
    documentedServices: "Mga nakatalang serbisyo",
    shown: "ipinapakita",
    noServiceMatch: "Walang katugmang serbisyo sa tanggapang ito",
    adjustSearch: "Baguhin ang paghahanap upang makita ang lahat ng serbisyo ng tanggapang ito.",
    download: "I-download ang PDF",
    departments: "tanggapan"
  } : {
    services: "services",
    service: "service",
    listed: "listed",
    forWhom: "For whom",
    source: "Source",
    sourceValue: "Complete 2026 Charter",
    typicalFee: "Published fee",
    processingTime: "Total processing time",
    documentedServices: "Documented services",
    shown: "shown",
    noServiceMatch: "No matching service in this office",
    adjustSearch: "Adjust your search to see all services documented for this department.",
    download: "Download full PDF",
    departments: "departments"
  };
}

function departmentText(department) {
  return normalizedText(`${department.name} ${department.description} ${department.code} ${department.categoryLabel} ${department.audience}`);
}

function departmentIdentityText(department) {
  return normalizedText(`${department.name} ${department.code} ${department.categoryLabel} ${department.audience}`);
}

function serviceText(service) {
  return normalizedText(`${service.name} ${service.serviceType} ${service.classification} ${service.fee} ${service.processingTime} page ${service.sourcePage}`);
}

function queryTokens() {
  return normalizedText(directoryState.query).split(/\s+/).filter(Boolean);
}

function containsTokens(haystack, tokens) {
  return tokens.every((token) => haystack.includes(token));
}

function matchingServices(department) {
  const tokens = queryTokens();
  if (!tokens.length || containsTokens(departmentIdentityText(department), tokens)) return department.services;
  const matches = department.services.filter((service) => containsTokens(serviceText(service), tokens));
  return matches.length || !containsTokens(departmentText(department), tokens) ? matches : department.services;
}

function visibleDepartments() {
  const tokens = queryTokens();
  return serviceCatalog.filter((department) => {
    if (directoryState.category !== "all" && department.category !== directoryState.category) return false;
    if (!tokens.length) return true;
    return containsTokens(departmentText(department), tokens) || department.services.some((service) => containsTokens(serviceText(service), tokens));
  });
}

function updateDirectoryUrl() {
  if (document.body.dataset.page !== "departments") return;
  const url = new URL(window.location.href);
  const query = directoryState.query.trim();
  if (query) url.searchParams.set("query", query); else url.searchParams.delete("query");
  if (directoryState.category !== "all") url.searchParams.set("category", directoryState.category); else url.searchParams.delete("category");
  if (directoryState.selectedId !== "cdh") url.searchParams.set("department", directoryState.selectedId); else url.searchParams.delete("department");
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
}

function renderCategoryFilters() {
  const container = document.querySelector("[data-category-filters]");
  if (!container) return;
  container.innerHTML = categoryDefinitions.map((category) => {
    const count = category.id === "all" ? serviceCatalog.length : serviceCatalog.filter((department) => department.category === category.id).length;
    const label = preferences.language === "fil" ? category.labelFil : category.label;
    return `<button type="button" class="category-filter-button" data-category-id="${category.id}" aria-pressed="${directoryState.category === category.id}">${escapeHtml(label)} <span>${count}</span></button>`;
  }).join("");
  container.querySelectorAll("[data-category-id]").forEach((button) => button.addEventListener("click", () => {
    directoryState.category = button.dataset.categoryId || "all";
    renderDepartmentExplorer();
  }));
}

function renderDepartmentList(departments) {
  const container = document.querySelector("[data-department-page-list]");
  const empty = document.querySelector("[data-department-list-empty]");
  if (!container || !empty) return;
  container.innerHTML = departments.map((department) => `
    <button type="button" class="department-page-button" data-page-department-id="${department.id}" aria-pressed="${department.id === directoryState.selectedId}" style="--department-accent:${department.accent}">
      <span class="department-code">${escapeHtml(department.code)}</span>
      <span class="department-list-copy"><strong>${escapeHtml(department.name)}</strong><small>${department.services.length} ${department.services.length === 1 ? directoryLanguageCopy().service : directoryLanguageCopy().services}</small></span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
    </button>`).join("");
  container.hidden = departments.length === 0;
  empty.hidden = departments.length !== 0;
  if (!departments.length) {
    const emptyTitle = empty.querySelector("strong");
    const emptyBody = empty.querySelector("p");
    const hasQuery = directoryState.query.trim().length > 0;
    if (emptyTitle) emptyTitle.textContent = hasQuery
      ? (preferences.language === "fil" ? "Walang eksaktong serbisyong nakita" : "No exact service found")
      : uiCopy[preferences.language].noDepartmentMatch;
    if (emptyBody) emptyBody.textContent = hasQuery
      ? (preferences.language === "fil"
        ? `Walang tugma para sa “${directoryState.query.trim()}” sa ibinigay na buod ng Charter. Maaaring munisipal o barangay ang nangangasiwa nito.`
        : `No match for “${directoryState.query.trim()}” appears in the provincial 2026 Charter. It may be handled by a municipal or barangay office.`)
      : uiCopy[preferences.language].tryAnotherSearch;
  }
  container.querySelectorAll("[data-page-department-id]").forEach((button) => button.addEventListener("click", () => {
    directoryState.selectedId = button.dataset.pageDepartmentId;
    renderDepartmentExplorer();
    if (window.matchMedia("(max-width: 820px)").matches) {
      document.querySelector("[data-department-detail]")?.scrollIntoView({ behavior: preferences.reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }));
}

function serviceCardMarkup(service, index) {
  const copy = directoryLanguageCopy();
  const classificationTag = service.classification && service.classification !== "See Charter"
    ? `<span>${escapeHtml(service.classification)}</span>`
    : "";
  return `<article class="service-entry-card">
    <div class="service-entry-header">
      <span class="service-number">${String(index + 1).padStart(2, "0")}</span>
      <div class="service-entry-title"><h4>${escapeHtml(service.name)}</h4><div class="service-entry-tags"><span>${escapeHtml(service.serviceType)}</span>${classificationTag}<a href="${charterPageHref(service.sourcePage)}" target="_blank" rel="noopener">Charter p. ${service.sourcePage}</a></div></div>
    </div>
    <div class="service-facts">
      <div class="service-fact"><span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15 8.5c-.8-.8-1.7-1.2-3-1.2-1.7 0-3 1-3 2.3 0 3.4 6 1.3 6 4.8 0 1.3-1.3 2.3-3 2.3-1.3 0-2.4-.5-3.2-1.3M12 5v14"/></svg>${copy.typicalFee}</span><strong>${escapeHtml(service.fee)}</strong></div>
      <div class="service-fact"><span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/></svg>${copy.processingTime}</span><strong>${escapeHtml(service.processingTime)}</strong></div>
    </div>
  </article>`;
}

function renderDepartmentDetail(department) {
  const container = document.querySelector("[data-department-detail]");
  if (!container) return;
  if (!department) {
    container.innerHTML = `<div class="department-detail-placeholder"><span class="placeholder-icon" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M10 52h44M16 47h32M19 25h26v22M14 25h36L32 11 14 25Zm11 5v12m7-12v12m7-12v12"/></svg></span><h2>${preferences.language === "fil" ? "Walang napiling tanggapan" : "No department selected"}</h2><p>${preferences.language === "fil" ? "Baguhin ang paghahanap o kategorya upang makita ang mga tanggapan." : "Adjust the search or category filters to see available offices."}</p></div>`;
    return;
  }
  const copy = directoryLanguageCopy();
  const services = matchingServices(department);
  const category = categoryDefinitions.find((item) => item.id === department.category);
  const categoryLabel = preferences.language === "fil" ? category?.labelFil : category?.label;
  const serviceCards = services.length ? services.map(serviceCardMarkup).join("") : `<div class="service-empty"><strong>${copy.noServiceMatch}</strong><p>${copy.adjustSearch}</p></div>`;
  container.style.setProperty("--department-accent", department.accent);
  container.innerHTML = `
    <header class="department-detail-header">
      <span class="department-detail-icon" aria-hidden="true">${escapeHtml(department.code)}</span>
      <div class="department-detail-copy"><span class="department-category">${escapeHtml(categoryLabel || department.categoryLabel)}</span><h2>${escapeHtml(department.name)}</h2><p>${escapeHtml(department.description)}</p></div>
      <a class="department-source-link" href="${charterPdfPath}" download><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7V3Zm7 0v5h5M12 11v6m-3-3 3 3 3-3"/></svg>${copy.download}</a>
    </header>
    <div class="department-service-overview">
      <div class="service-overview-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5V4Zm4 4h6M9 12h6M9 16h4"/></svg><span><strong>${department.services.length} ${department.services.length === 1 ? copy.service : copy.services}</strong><small>${copy.documentedServices}</small></span></div>
      <div class="service-overview-item"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 2-7 6-7s6 3 6 7m1-10h5m-2-2v5"/></svg><span><strong>${escapeHtml(department.audience)}</strong><small>${copy.forWhom}</small></span></div>
      <div class="service-overview-item"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v18H7V3Zm3 5h4m-4 4h4m-4 4h3"/></svg><span><strong>${copy.sourceValue}</strong><small>${copy.source}</small></span></div>
    </div>
    <section class="department-services-section" aria-labelledby="selected-services-heading">
      <div class="department-services-heading"><h3 id="selected-services-heading">${copy.documentedServices}</h3><span>${services.length} ${services.length === 1 ? copy.service : copy.services} ${copy.shown}</span></div>
      <div class="service-card-list">${serviceCards}</div>
    </section>`;
}

function renderDepartmentExplorer() {
  if (document.body.dataset.page !== "departments") return;
  const departments = visibleDepartments();
  if (!departments.some((department) => department.id === directoryState.selectedId)) directoryState.selectedId = departments[0]?.id || "";
  const selected = departments.find((department) => department.id === directoryState.selectedId);
  const copy = directoryLanguageCopy();
  const visibleServiceCount = departments.reduce((total, department) => total + matchingServices(department).length, 0);
  document.querySelector("[data-directory-total]")?.replaceChildren(document.createTextNode(`${departments.length} ${copy.departments}`));
  document.querySelector("[data-service-total]")?.replaceChildren(document.createTextNode(`${visibleServiceCount} ${copy.services} ${copy.listed}`));
  document.querySelector("[data-visible-department-count]")?.replaceChildren(document.createTextNode(String(departments.length)));
  renderCategoryFilters();
  renderDepartmentList(departments);
  renderDepartmentDetail(selected);
  updateDirectoryUrl();
}

function initDepartmentExplorer() {
  if (document.body.dataset.page !== "departments") return;
  const params = new URL(window.location.href).searchParams;
  const requestedCategory = params.get("category") || "all";
  const requestedDepartment = params.get("department") || "cdh";
  directoryState.category = categoryDefinitions.some((category) => category.id === requestedCategory) ? requestedCategory : "all";
  directoryState.selectedId = serviceCatalog.some((department) => department.id === requestedDepartment) ? requestedDepartment : "cdh";
  directoryState.query = params.get("query") || "";
  const input = document.querySelector("[data-directory-search]");
  if (input) {
    input.value = directoryState.query;
    input.addEventListener("input", () => {
      directoryState.query = input.value;
      renderDepartmentExplorer();
    });
  }
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === "k") {
      event.preventDefault();
      input?.focus();
    }
  });
  renderDepartmentExplorer();
}

function renderPanel(key) {
  const panel = panelContent[key];
  if (!panel) return;
  const paragraphs = panel.body.split("\n").map((line) => `<p class="dialog-lead">${escapeHtml(line)}</p>`).join("");
  let action = "";
  if (panel.action === "departments") action = `<div class="dialog-actions"><a class="dialog-action" href="./departments.html">Browse departments</a></div>`;
  if (panel.action === "tourism") action = `<div class="dialog-actions"><a class="dialog-action" href="./departments.html?category=tourism&department=tourism">View tourism services</a></div>`;
  if (panel.action === "download") action = `<div class="dialog-actions"><a class="dialog-action" href="${charterPdfPath}" download>Download the full Charter PDF</a></div>`;
  openDialog(panel.title, `${paragraphs}${panel.note ? `<div class="dialog-note">${escapeHtml(panel.note)}</div>` : ""}${action}`);
}

function openAccessibility() {
  openDialog("Accessibility Settings", `
    <p class="dialog-lead">Choose display preferences for this kiosk. Your settings are saved on this device.</p>
    <div class="accessibility-grid">
      <button type="button" class="accessibility-toggle" data-accessibility-setting="largeText" aria-pressed="${preferences.largeText}"><span>Large text</span><span>${preferences.largeText ? "On" : "Off"}</span></button>
      <button type="button" class="accessibility-toggle" data-accessibility-setting="highContrast" aria-pressed="${preferences.highContrast}"><span>High contrast</span><span>${preferences.highContrast ? "On" : "Off"}</span></button>
      <button type="button" class="accessibility-toggle" data-accessibility-setting="reduceMotion" aria-pressed="${preferences.reduceMotion}"><span>Reduce motion</span><span>${preferences.reduceMotion ? "On" : "Off"}</span></button>
      <button type="button" class="accessibility-toggle" data-reset-accessibility><span>Reset settings</span><span>Reset</span></button>
    </div>`);
  dialogContent.querySelectorAll("[data-accessibility-setting]").forEach((button) => {
    button.addEventListener("click", () => {
      const setting = button.dataset.accessibilitySetting;
      preferences[setting] = !preferences[setting];
      savePreferences();
      applyPreferences();
      openAccessibility();
    });
  });
  dialogContent.querySelector("[data-reset-accessibility]")?.addEventListener("click", () => {
    preferences = { ...defaultPreferences, language: preferences.language };
    savePreferences();
    applyPreferences();
    openAccessibility();
  });
}

function renderQrCode() {
  const container = document.querySelector("#qr-code");
  if (!container || typeof window.QRCode !== "function") return;
  container.innerHTML = "";
  const documentUrl = new URL(charterPdfPath, window.location.href).href;
  new window.QRCode(container, {
    text: documentUrl,
    width: 148,
    height: 148,
    colorDark: "#08111f",
    colorLight: "#ffffff",
    correctLevel: window.QRCode.CorrectLevel.M
  });
}

document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", closeDialog));
dialog?.addEventListener("click", (event) => { if (event.target === dialog) closeDialog(); });

document.querySelectorAll("[data-panel]").forEach((button) => button.addEventListener("click", () => renderPanel(button.dataset.panel)));
document.querySelectorAll("[data-open-departments]").forEach((button) => button.addEventListener("click", () => openDepartments()));
document.querySelectorAll("[data-search-term]").forEach((button) => button.addEventListener("click", () => {
  if (document.body.dataset.page === "departments") {
    const directoryInput = document.querySelector("[data-directory-search]");
    directoryState.query = button.dataset.searchTerm || "";
    directoryState.category = "all";
    if (directoryInput) directoryInput.value = directoryState.query;
    renderDepartmentExplorer();
    directoryInput?.focus();
    document.querySelector(".directory-toolbar")?.scrollIntoView({ behavior: preferences.reduceMotion ? "auto" : "smooth", block: "start" });
    return;
  }
  const input = document.querySelector("#smart-search-input");
  if (input) input.value = button.dataset.searchTerm;
  openSearchResults(button.dataset.searchTerm || "");
}));
document.querySelectorAll("[data-topic]").forEach((button) => button.addEventListener("click", () => {
  const [title, body] = topicContent[button.dataset.topic] || ["Charter Topic", "Consult the complete document for the official statement."];
  openDialog(title, `<p class="dialog-lead">${escapeHtml(body)}</p><div class="dialog-note">This is a concise overview. Consult the complete Charter PDF for the official statement and full context.</div>`);
}));

document.querySelector("[data-search-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  openSearchResults(String(data.get("query") || ""));
});
document.querySelectorAll("[data-focus-search]").forEach((button) => button.addEventListener("click", () => {
  const input = document.querySelector("#smart-search-input") || document.querySelector("[data-directory-search]");
  if (input) { input.scrollIntoView({ behavior: preferences.reduceMotion ? "auto" : "smooth", block: "center" }); input.focus(); }
  else openDepartments();
}));

document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => {
  preferences.language = button.dataset.language;
  savePreferences();
  applyPreferences();
  renderDepartmentExplorer();
}));
document.querySelectorAll("[data-toggle-large-text]").forEach((button) => button.addEventListener("click", () => {
  preferences.largeText = !preferences.largeText;
  savePreferences();
  applyPreferences();
}));
document.querySelectorAll("[data-open-accessibility]").forEach((button) => button.addEventListener("click", openAccessibility));

applyPreferences();
initDepartmentExplorer();
renderQrCode();
setInterval(updateClock, 30000);

window.CamiguinKiosk = Object.freeze({ serviceCatalog, departmentMeta, uiCopy });
