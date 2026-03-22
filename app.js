/* === GeoPlay München — App Logic === */

// ──── Sample Geodata: Munich locations ────
const SAMPLE_OBJECTS = [
    // Trees — Englischer Garten
    { id: 1, type: "tree", name: "Rotbuche", species: "Fagus sylvatica", lat: 48.1535, lon: 11.5875, planted: 1965, status: "verified", lastVerified: "2026-03-15" },
    { id: 2, type: "tree", name: "Stieleiche", species: "Quercus robur", lat: 48.1548, lon: 11.5912, planted: 1980, status: "verified", lastVerified: "2026-03-10" },
    { id: 3, type: "tree", name: "Bergahorn", species: "Acer pseudoplatanus", lat: 48.1502, lon: 11.5890, planted: 1972, status: "needs_check", lastVerified: "2025-08-20" },
    // Trees — Leopoldstraße
    { id: 4, type: "tree", name: "Winterlinde", species: "Tilia cordata", lat: 48.1565, lon: 11.5810, planted: 1990, status: "verified", lastVerified: "2026-02-28" },
    { id: 5, type: "tree", name: "Spitzahorn", species: "Acer platanoides", lat: 48.1590, lon: 11.5825, planted: 1988, status: "needs_check", lastVerified: "2025-11-15" },
    { id: 6, type: "tree", name: "Platane", species: "Platanus × acerifolia", lat: 48.1510, lon: 11.5785, planted: 2001, status: "verified", lastVerified: "2026-03-18" },
    // Trees — Marienplatz area
    { id: 7, type: "tree", name: "Kastanie", species: "Aesculus hippocastanum", lat: 48.1372, lon: 11.5755, planted: 1955, status: "outdated", lastVerified: "2024-06-01" },
    { id: 8, type: "tree", name: "Sommerlinde", species: "Tilia platyphyllos", lat: 48.1385, lon: 11.5740, planted: 1960, status: "verified", lastVerified: "2026-01-20" },
    { id: 9, type: "tree", name: "Hainbuche", species: "Carpinus betulus", lat: 48.1398, lon: 11.5780, planted: 2010, status: "needs_check", lastVerified: "2025-09-30" },
    { id: 10, type: "tree", name: "Feldahorn", species: "Acer campestre", lat: 48.1345, lon: 11.5720, planted: 2015, status: "verified", lastVerified: "2026-03-01" },
    // Benches — along Isar
    { id: 11, type: "bench", name: "Isarbank Süd", species: null, lat: 48.1280, lon: 11.5835, planted: null, status: "verified", lastVerified: "2026-03-12" },
    { id: 12, type: "bench", name: "Isarbank Reichenbachbrücke", species: null, lat: 48.1295, lon: 11.5810, planted: null, status: "needs_check", lastVerified: "2025-10-05" },
    { id: 13, type: "bench", name: "Isarbank Wehrsteg", species: null, lat: 48.1320, lon: 11.5855, planted: null, status: "outdated", lastVerified: "2024-04-15" },
    // Benches — Viktualienmarkt
    { id: 14, type: "bench", name: "Viktualienmarkt Brunnen", species: null, lat: 48.1352, lon: 11.5762, planted: null, status: "verified", lastVerified: "2026-02-14" },
    { id: 15, type: "bench", name: "Viktualienmarkt Ost", species: null, lat: 48.1348, lon: 11.5775, planted: null, status: "verified", lastVerified: "2026-03-05" },
    // Lampposts — Maximilianstraße
    { id: 16, type: "lamppost", name: "Kandelaber Maximilianstraße 1", species: null, lat: 48.1395, lon: 11.5830, planted: null, status: "verified", lastVerified: "2026-01-10" },
    { id: 17, type: "lamppost", name: "Kandelaber Maximilianstraße 2", species: null, lat: 48.1392, lon: 11.5860, planted: null, status: "needs_check", lastVerified: "2025-07-22" },
    { id: 18, type: "lamppost", name: "Kandelaber Maximilianstraße 3", species: null, lat: 48.1390, lon: 11.5895, planted: null, status: "outdated", lastVerified: "2024-09-01" },
    // Lampposts — Odeonsplatz
    { id: 19, type: "lamppost", name: "Odeonsplatz Laterne West", species: null, lat: 48.1425, lon: 11.5770, planted: null, status: "verified", lastVerified: "2026-03-08" },
    { id: 20, type: "lamppost", name: "Odeonsplatz Laterne Ost", species: null, lat: 48.1420, lon: 11.5790, planted: null, status: "verified", lastVerified: "2026-02-20" },

    // ──── BILLBOARDS — Shown in AR view ────
    { id: 21, type: "billboard", name: "📢 Digitale Plakette Heßstraße 38", species: null, lat: 48.15168, lon: 11.56690, planted: null, status: "verified", lastVerified: "2026-03-21",
      content: "Willkommen bei GeoPlay München! Entdecke deine Stadt mit Augmented Reality. Tippe hier für mehr Infos." },
    { id: 22, type: "billboard", name: "📢 Plakette Marienplatz", species: null, lat: 48.1372, lon: 11.5755, planted: null, status: "verified", lastVerified: "2026-03-20",
      content: "🏛️ Marienplatz — Herz der Stadt. Nächste Veranstaltung: Ostermarkt ab 28. März!" },
    { id: 23, type: "billboard", name: "📢 Plakette Odeonsplatz", species: null, lat: 48.1425, lon: 11.5770, planted: null, status: "verified", lastVerified: "2026-03-19",
      content: "🎵 Odeonsplatz Open Air 2026 — Klassik unter Sternen. Tickets jetzt verfügbar!" },
    { id: 24, type: "billboard", name: "📢 Plakette Viktualienmarkt", species: null, lat: 48.1352, lon: 11.5762, planted: null, status: "needs_check", lastVerified: "2026-03-18",
      content: "🥨 Viktualienmarkt — Frische Produkte direkt vom Erzeuger. Öffnungszeiten: Mo-Sa 8-20 Uhr" },
    { id: 25, type: "billboard", name: "📢 Plakette Leopoldstraße/Uni", species: null, lat: 48.1565, lon: 11.5810, planted: null, status: "verified", lastVerified: "2026-03-21",
      content: "📚 LMU & TUM Campus — Semesterstart 14. April. Willkommen zurück, Studierende!" },
    { id: 26, type: "billboard", name: "📢 Plakette Isar/Thalkirchen", species: null, lat: 48.1081, lon: 11.6234, planted: null, status: "verified", lastVerified: "2026-03-21",
      content: "Ela undi ra Praveenu!!! Em antav? 😄" },
    { id: 30, type: "billboard", name: "📢 Plakette Eisbach/Englischer Garten", species: null, lat: 48.1490, lon: 11.5807, planted: null, status: "verified", lastVerified: "2026-03-21",
      content: "🏄 Eisbach Surfer Spot — Münchens berühmteste Welle! Zeig uns dein bestes Surfvideo 🎥" },
    { id: 31, type: "billboard", name: "🎂 Happy Birthday Joel!", species: null, lat: 48.1275, lon: 11.5990, planted: null, status: "verified", lastVerified: "2026-03-22",
      content: "🎂🎉 HAPPY BIRTHDAY JOEL!!! 🎉🎂\n\nAlles Gute zum Geburtstag!\nUpload a photo of Joel here 📷👇", permanent_text: true },

    // Extra trees/benches/lampposts near Heßstraße (map-only)
    { id: 26, type: "tree", name: "Linde Heßstraße", species: "Tilia cordata", lat: 48.1519, lon: 11.5672, planted: 1995, status: "needs_check", lastVerified: "2025-12-01" },
    { id: 27, type: "bench", name: "Sitzbank Heßstraße/Arcisstraße", species: null, lat: 48.1515, lon: 11.5665, planted: null, status: "verified", lastVerified: "2026-03-10" },
    { id: 28, type: "tree", name: "Kastanie TUM Nordcampus", species: "Aesculus hippocastanum", lat: 48.1520, lon: 11.5675, planted: 1970, status: "outdated", lastVerified: "2024-05-15" },
    { id: 29, type: "lamppost", name: "Straßenlaterne Heßstraße", species: null, lat: 48.1514, lon: 11.5668, planted: null, status: "verified", lastVerified: "2026-02-28" },
];

const TYPE_ICONS = { tree: "🌳", bench: "🪑", lamppost: "🏮", billboard: "📢" };
const TYPE_LABELS = { tree: "Baum", bench: "Sitzbank", lamppost: "Straßenlaterne", billboard: "Digitale Plakette" };
const STATUS_COLORS = { verified: "#2ecc71", needs_check: "#f39c12", outdated: "#e74c3c" };
const STATUS_LABELS = { verified: "Verifiziert", needs_check: "Prüfung nötig", outdated: "Veraltet" };

// ──── State ────
let map, userMarker, selectedObject = null;
let userLat = 48.137, userLon = 11.576, userHeading = 0;
let arActive = false, arSceneEl = null;
let objects = [...SAMPLE_OBJECTS];

// Upload state
let uploadBillboard = null;
let uploadFile = null;
let uploadMediaType = null; // 'image', 'video', 'link'
let uploadLinkUrl = null;

// ──── User Stats (localStorage) ────
function loadStats() {
    const today = new Date().toDateString();
    const saved = JSON.parse(localStorage.getItem("geoplay_stats") || "{}");
    if (saved.date !== today) return { date: today, points: 0, verified: 0, newObjects: 0 };
    return saved;
}
function saveStats(stats) {
    localStorage.setItem("geoplay_stats", JSON.stringify(stats));
    updateProfileUI(stats);
}
function addPoints(amount, type) {
    const stats = loadStats();
    stats.points += amount;
    if (type === "verify") stats.verified++;
    if (type === "new") stats.newObjects++;
    saveStats(stats);
    showToast(`+${amount} Punkte! 🎉`);
}

// ──── Navigation ────
document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
});

function switchView(name) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById(`view-${name}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.view === name);
    });
    if (name === "ar") startAR();
    else stopAR();
    if (name === "map") setTimeout(() => map?.invalidateSize(), 100);
    if (name === "profile") {
        updateProfileUI(loadStats());
        loadLeaderboard();
    }
}

// ──── Map ────
function initMap() {
    map = L.map("map", { zoomControl: false }).setView([48.137, 11.576], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© OpenStreetMap',
        maxZoom: 19
    }).addTo(map);
    L.control.zoom({ position: "topright" }).addTo(map);

    objects.forEach(obj => {
        const statusClass = obj.status === "verified" ? "marker-verified" :
                           obj.status === "needs_check" ? "marker-needs-check" : "marker-outdated";
        // Billboard markers: 📷 if has media, 📢 if text only
        let iconEmoji = TYPE_ICONS[obj.type];
        if (obj.type === "billboard" && obj.media) {
            iconEmoji = "📷";
        }
        const icon = L.divIcon({
            className: `marker-icon ${statusClass}`,
            html: iconEmoji,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });
        const marker = L.marker([obj.lat, obj.lon], { icon }).addTo(map);
        marker.on("click", () => showInfoPanel(obj));
    });

    // Track user location
    if (navigator.geolocation) {
        navigator.geolocation.watchPosition(pos => {
            userLat = pos.coords.latitude;
            userLon = pos.coords.longitude;
            if (userMarker) map.removeLayer(userMarker);
            userMarker = L.circleMarker([userLat, userLon], {
                radius: 8, fillColor: "#003366", fillOpacity: 1,
                color: "white", weight: 3
            }).addTo(map);
        }, null, { enableHighAccuracy: true });
    }

    // Fetch billboard media state from server
    fetchBillboardMedia();
}

async function fetchBillboardMedia() {
    const billboards = objects.filter(o => o.type === "billboard");
    for (const bb of billboards) {
        try {
            const res = await fetch(`/api/billboard/${bb.id}`);
            if (res.ok) {
                const data = await res.json();
                if (data.media) {
                    bb.media = data.media;
                }
            }
        } catch (e) { /* ignore */ }
    }
}

function showInfoPanel(obj) {
    selectedObject = obj;
    const panel = document.getElementById("info-panel");
    const content = document.getElementById("info-content");
    const statusDot = `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${STATUS_COLORS[obj.status]};margin-right:6px;"></span>`;

    let html = `
        <span class="info-type">${TYPE_ICONS[obj.type]} ${TYPE_LABELS[obj.type]}</span>
        <h3>${obj.name}</h3>
        <div class="info-row"><span>Status</span><span>${statusDot}${STATUS_LABELS[obj.status]}</span></div>
    `;
    if (obj.species) html += `<div class="info-row"><span>Art</span><span>${obj.species}</span></div>`;
    if (obj.planted) html += `<div class="info-row"><span>Gepflanzt</span><span>${obj.planted}</span></div>`;

    // Billboard media display
    if (obj.type === "billboard" && obj.media) {
        html += renderMediaDisplay(obj.media);
    } else if (obj.content) {
        html += `<div class="info-row"><span>Inhalt</span><span>${obj.content}</span></div>`;
    }

    html += `<div class="info-row"><span>Zuletzt geprüft</span><span>${obj.lastVerified}</span></div>`;
    if (obj.type === "billboard") {
        html += `<button class="btn-claim" onclick="openUploadModal(${obj.id})">📷 Plakette beanspruchen</button>`;
        html += `<button class="btn-ar" onclick="switchView('ar')">📷 In AR ansehen</button>`;
    }
    html += `<button class="btn-verify" onclick="openVerifyFromMap(${obj.id})">✅ Jetzt verifizieren</button>`;

    content.innerHTML = html;
    panel.classList.remove("hidden");
}

function renderMediaDisplay(media) {
    let html = '';
    const timeAgo = formatTimeAgo(media.timestamp);
    const meta = `<div class="billboard-media-meta">Besetzt von ${media.uploader || 'Anonym'} vor ${timeAgo}</div>`;

    if (media.media_type === "image") {
        html += `<div class="billboard-media-container">
            <img src="${media.url}" alt="Billboard Inhalt" />
        </div>${meta}`;
    } else if (media.media_type === "video") {
        html += `<div class="billboard-media-container">
            <video src="${media.url}" controls playsinline></video>
        </div>${meta}`;
    } else if (media.media_type === "link") {
        const displayUrl = media.url.length > 50 ? media.url.substring(0, 50) + '...' : media.url;
        const embedHtml = getLinkEmbed(media.url);
        if (embedHtml) {
            html += embedHtml;
        }
        html += `<a class="billboard-media-link" href="${media.url}" target="_blank" rel="noopener">
            🔗 ${displayUrl}
        </a>${meta}`;
    }
    return html;
}

function getLinkEmbed(url) {
    // YouTube embed
    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
        return `<div class="billboard-media-container" style="background:transparent;">
            <iframe width="100%" height="200" src="https://www.youtube.com/embed/${ytMatch[1]}" 
                frameborder="0" allowfullscreen style="border-radius:10px;"></iframe>
        </div>`;
    }
    return null;
}

function formatTimeAgo(timestamp) {
    if (!timestamp) return 'unbekannt';
    const now = new Date();
    const then = new Date(timestamp);
    const diffMs = now - then;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'gerade eben';
    if (diffMin < 60) return `${diffMin} Min.`;
    const diffHrs = Math.floor(diffMin / 60);
    if (diffHrs < 24) return `${diffHrs} Std.`;
    const diffDays = Math.floor(diffHrs / 24);
    return `${diffDays} Tag${diffDays > 1 ? 'en' : ''}`;
}

document.getElementById("info-close").addEventListener("click", () => {
    document.getElementById("info-panel").classList.add("hidden");
    selectedObject = null;
});

// ──── Upload Modal ────

function openUploadModal(billboardId) {
    const obj = objects.find(o => o.id === billboardId);
    if (!obj) return;
    uploadBillboard = obj;
    uploadFile = null;
    uploadMediaType = null;
    uploadLinkUrl = null;

    document.getElementById("upload-billboard-name").textContent = obj.name.replace("📢 ", "");
    document.getElementById("upload-options").classList.remove("hidden");
    document.getElementById("upload-link-section").classList.add("hidden");
    document.getElementById("upload-preview").classList.add("hidden");
    document.getElementById("upload-progress-container").classList.add("hidden");
    document.getElementById("upload-name-section").classList.add("hidden");
    document.getElementById("upload-submit-btn").classList.add("hidden");

    // Reset previews
    document.getElementById("upload-preview-img").classList.add("hidden");
    document.getElementById("upload-preview-video").classList.add("hidden");
    document.getElementById("upload-preview-link").classList.add("hidden");
    document.getElementById("upload-link-input").value = "";
    document.getElementById("upload-name-input").value = "";

    document.getElementById("upload-modal").classList.remove("hidden");

    // Close info panels behind modal
    document.getElementById("info-panel").classList.add("hidden");
    closeARInfo();
}

function closeUploadModal() {
    document.getElementById("upload-modal").classList.add("hidden");
    uploadBillboard = null;
    uploadFile = null;
    uploadMediaType = null;
    uploadLinkUrl = null;
}

function triggerUpload(type) {
    if (type === "camera") {
        document.getElementById("file-input-camera").click();
    } else if (type === "image") {
        document.getElementById("file-input-image").click();
    } else if (type === "video") {
        document.getElementById("file-input-video").click();
    }
}

// File input handlers
document.getElementById("file-input-camera").addEventListener("change", handleFileSelect);
document.getElementById("file-input-image").addEventListener("change", handleFileSelect);
document.getElementById("file-input-video").addEventListener("change", handleFileSelect);

function handleFileSelect(evt) {
    const file = evt.target.files[0];
    if (!file) return;
    uploadFile = file;
    uploadLinkUrl = null;
    uploadMediaType = file.type.startsWith("video/") ? "video" : "image";

    // Show preview
    const previewContainer = document.getElementById("upload-preview");
    const imgPreview = document.getElementById("upload-preview-img");
    const videoPreview = document.getElementById("upload-preview-video");

    imgPreview.classList.add("hidden");
    videoPreview.classList.add("hidden");
    document.getElementById("upload-preview-link").classList.add("hidden");

    const objectUrl = URL.createObjectURL(file);
    if (uploadMediaType === "image") {
        imgPreview.src = objectUrl;
        imgPreview.classList.remove("hidden");
    } else {
        videoPreview.src = objectUrl;
        videoPreview.classList.remove("hidden");
    }

    previewContainer.classList.remove("hidden");
    document.getElementById("upload-options").classList.add("hidden");
    document.getElementById("upload-link-section").classList.add("hidden");
    document.getElementById("upload-name-section").classList.remove("hidden");
    document.getElementById("upload-submit-btn").classList.remove("hidden");

    // Reset file input so same file can be re-selected
    evt.target.value = "";
}

function showLinkInput() {
    document.getElementById("upload-options").classList.add("hidden");
    document.getElementById("upload-link-section").classList.remove("hidden");

    const linkInput = document.getElementById("upload-link-input");
    linkInput.focus();
    linkInput.addEventListener("input", handleLinkInput);
}

function hideLinkInput() {
    document.getElementById("upload-link-section").classList.add("hidden");
    document.getElementById("upload-options").classList.remove("hidden");
    document.getElementById("upload-preview").classList.add("hidden");
    document.getElementById("upload-submit-btn").classList.add("hidden");
    document.getElementById("upload-name-section").classList.add("hidden");
    uploadLinkUrl = null;
}

function handleLinkInput(evt) {
    const url = evt.target.value.trim();
    if (!url) {
        document.getElementById("upload-preview").classList.add("hidden");
        document.getElementById("upload-submit-btn").classList.add("hidden");
        document.getElementById("upload-name-section").classList.add("hidden");
        return;
    }
    uploadLinkUrl = url;
    uploadFile = null;
    uploadMediaType = "link";

    // Show link preview
    document.getElementById("upload-preview-img").classList.add("hidden");
    document.getElementById("upload-preview-video").classList.add("hidden");
    const linkPreview = document.getElementById("upload-preview-link");
    document.getElementById("upload-preview-link-url").textContent = url;
    linkPreview.classList.remove("hidden");
    document.getElementById("upload-preview").classList.remove("hidden");
    document.getElementById("upload-name-section").classList.remove("hidden");
    document.getElementById("upload-submit-btn").classList.remove("hidden");
}

async function submitMediaUpload() {
    if (!uploadBillboard) return;

    const submitBtn = document.getElementById("upload-submit-btn");
    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Wird hochgeladen...";

    const progressContainer = document.getElementById("upload-progress-container");
    const progressFill = document.getElementById("upload-progress-fill");
    const progressText = document.getElementById("upload-progress-text");
    progressContainer.classList.remove("hidden");
    progressFill.style.width = "10%";

    const uploader = document.getElementById("upload-name-input").value.trim() || "Anonym";

    try {
        const formData = new FormData();
        formData.append("uploader", uploader);

        if (uploadMediaType === "link") {
            formData.append("url", uploadLinkUrl);
        } else if (uploadFile) {
            formData.append("file", uploadFile);
        } else {
            throw new Error("Keine Datei oder URL ausgewählt");
        }

        // Simulate progress
        let progress = 10;
        const progressInterval = setInterval(() => {
            if (progress < 85) {
                progress += Math.random() * 15;
                progressFill.style.width = `${Math.min(progress, 85)}%`;
            }
        }, 200);

        const res = await fetch(`/api/billboard/${uploadBillboard.id}/media`, {
            method: "POST",
            body: formData,
        });

        clearInterval(progressInterval);

        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.detail || "Upload fehlgeschlagen");
        }

        const data = await res.json();

        // Update local state
        const obj = objects.find(o => o.id === uploadBillboard.id);
        if (obj) {
            obj.media = data.media;
        }

        progressFill.style.width = "100%";
        progressText.textContent = "✅ Erfolgreich hochgeladen!";

        addPoints(15, "new");

        // Close modal after brief delay
        setTimeout(() => {
            closeUploadModal();
            showToast("📢 Plakette beansprucht! 🎉");
            // Refresh AR if active
            if (arActive) {
                stopAR();
                startAR();
            }
        }, 800);

    } catch (err) {
        progressFill.style.width = "0%";
        progressText.textContent = `❌ Fehler: ${err.message}`;
        submitBtn.disabled = false;
        submitBtn.textContent = "🚀 Plakette beanspruchen!";
    }
}

// ──── AR — Outdoor Gate + A-Frame + AR.js Location-Based ────

let outdoorConfirmed = false;
let webxrGroundDetected = false;

function getBillboards() {
    return objects.filter(o => o.type === "billboard");
}

// Called when user taps "Ich bin draußen" or "Ich bin drinnen"
function confirmOutdoor(isOutdoor) {
    const gate = document.getElementById("ar-outdoor-gate");
    const indoorMsg = document.getElementById("ar-indoor-message");

    if (isOutdoor) {
        outdoorConfirmed = true;
        gate.classList.add("hidden");
        indoorMsg.classList.add("hidden");
        // Now actually start the AR scene
        launchARScene();
    } else {
        outdoorConfirmed = false;
        gate.classList.add("hidden");
        indoorMsg.classList.remove("hidden");
    }
}

// Try WebXR hit-test for automatic ground detection (bonus)
async function tryWebXRGroundDetection() {
    const statusEl = document.getElementById("ar-gate-webxr-status");
    if (!navigator.xr) {
        if (statusEl) statusEl.textContent = "";
        return;
    }
    try {
        const supported = await navigator.xr.isSessionSupported("immersive-ar");
        if (supported) {
            if (statusEl) statusEl.textContent = "✨ WebXR verfügbar — automatische Bodenerkennung möglich";
        } else {
            if (statusEl) statusEl.textContent = "";
        }
    } catch (e) {
        if (statusEl) statusEl.textContent = "";
    }
}

function startAR() {
    if (arActive) return;
    arActive = true;

    // Reset gate UI
    const gate = document.getElementById("ar-outdoor-gate");
    const indoorMsg = document.getElementById("ar-indoor-message");

    if (outdoorConfirmed) {
        // User already confirmed outdoor in this session — skip gate
        gate.classList.add("hidden");
        indoorMsg.classList.add("hidden");
        launchARScene();
    } else {
        // Show outdoor confirmation gate
        gate.classList.remove("hidden");
        indoorMsg.classList.add("hidden");
        // Check WebXR availability in background
        tryWebXRGroundDetection();
    }
}

let arLibsLoaded = false;
async function loadARLibs() {
    if (arLibsLoaded) return;
    const libs = [
        "https://aframe.io/releases/1.6.0/aframe.min.js",
        "https://unpkg.com/aframe-look-at-component@0.8.0/dist/aframe-look-at-component.min.js",
        "https://raw.githack.com/AR-js-org/AR.js/3.4.7/three.js/build/ar-threex-location-only.js",
        "https://raw.githack.com/AR-js-org/AR.js/3.4.7/aframe/build/aframe-ar.js"
    ];
    for (const src of libs) {
        await new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = src;
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
        });
    }
    arLibsLoaded = true;
    // Small delay for A-Frame to initialize
    await new Promise(r => setTimeout(r, 500));
}

async function launchARScene() {
    // Load AR libraries on first use
    await loadARLibs();

    const container = document.getElementById("ar-scene-container");
    // Remove old scene if any
    if (arSceneEl) {
        arSceneEl.parentNode?.removeChild(arSceneEl);
        arSceneEl = null;
    }

    // Create the A-Frame scene element
    const scene = document.createElement("a-scene");
    scene.setAttribute("vr-mode-ui", "enabled: false");
    scene.setAttribute("arjs", "sourceType: webcam; videoTexture: true; debugUIEnabled: false;");
    scene.setAttribute("renderer", "antialias: true; alpha: true");
    scene.setAttribute("embedded", "");
    scene.style.position = "absolute";
    scene.style.top = "0";
    scene.style.left = "0";
    scene.style.width = "100%";
    scene.style.height = "100%";
    scene.style.zIndex = "1";

    // Camera with GPS
    const camera = document.createElement("a-camera");
    camera.setAttribute("gps-new-camera", "gpsMinDistance: 5");
    camera.setAttribute("rotation-reader", "");
    scene.appendChild(camera);

    // Add billboard entities — only show outdoors (min 15m distance)
    const MIN_DISPLAY_DISTANCE = 3; // meters — only hide if practically on top of it
    const MAX_DISPLAY_DISTANCE = 500; // meters — too far to be useful
    const billboards = getBillboards();
    document.getElementById("ar-billboard-count").textContent = `📢 ${billboards.length} Plaketten`;

    billboards.forEach(obj => {
        // Calculate distance from user
        const dist = haversine(userLat, userLon, obj.lat, obj.lon);
        // Don't render if too close (probably indoors) or too far
        if (dist < MIN_DISPLAY_DISTANCE || dist > MAX_DISPLAY_DISTANCE) return;

        // Wrapper entity anchored to GPS coordinates
        const entity = document.createElement("a-entity");
        entity.setAttribute("gps-new-entity-place", `latitude: ${obj.lat}; longitude: ${obj.lon}`);
        entity.setAttribute("position", "0 0.1 0");
        entity.classList.add("clickable");
        entity.dataset.objectId = obj.id;

        // Check if billboard has media
        const hasMedia = obj.media && obj.media.media_type;
        const hasPermanentText = obj.permanent_text === true;

        // Permanent text header (e.g. birthday message) — always shown above media
        if (hasPermanentText) {
            const headerBg = document.createElement("a-plane");
            headerBg.setAttribute("width", "3.2");
            headerBg.setAttribute("height", "0.8");
            headerBg.setAttribute("color", "#ff1493");
            headerBg.setAttribute("opacity", "0.9");
            headerBg.setAttribute("position", "0 1.6 0");
            headerBg.setAttribute("side", "double");
            headerBg.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(headerBg);

            const headerText = document.createElement("a-text");
            headerText.setAttribute("value", "🎂 HAPPY BIRTHDAY JOEL!!! 🎂");
            headerText.setAttribute("align", "center");
            headerText.setAttribute("color", "#ffffff");
            headerText.setAttribute("width", "3.5");
            headerText.setAttribute("position", "0 1.8 0.03");
            headerText.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(headerText);

            const subText = document.createElement("a-text");
            subText.setAttribute("value", "Alles Gute zum Geburtstag!");
            subText.setAttribute("align", "center");
            subText.setAttribute("color", "#ffdd00");
            subText.setAttribute("width", "2.5");
            subText.setAttribute("position", "0 1.5 0.03");
            subText.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(subText);

            // If no photo yet, show upload prompt
            if (!hasMedia) {
                const promptText = document.createElement("a-text");
                promptText.setAttribute("value", "📷 Tippe hier um ein\nFoto hochzuladen!");
                promptText.setAttribute("align", "center");
                promptText.setAttribute("color", "#ffffff");
                promptText.setAttribute("width", "2.5");
                promptText.setAttribute("position", "0 0.5 0.03");
                promptText.setAttribute("look-at", "[gps-new-camera]");
                entity.appendChild(promptText);

                const frameBg = document.createElement("a-plane");
                frameBg.setAttribute("width", "2.5");
                frameBg.setAttribute("height", "2");
                frameBg.setAttribute("color", "#1a1a2e");
                frameBg.setAttribute("opacity", "0.7");
                frameBg.setAttribute("position", "0 0.4 0");
                frameBg.setAttribute("side", "double");
                frameBg.setAttribute("look-at", "[gps-new-camera]");
                entity.appendChild(frameBg);
            }
        }

        if (hasMedia && obj.media.media_type === "image") {
            // Show image on the billboard plane
            const imgPlane = document.createElement("a-image");
            imgPlane.setAttribute("src", obj.media.url);
            imgPlane.setAttribute("width", "3");
            imgPlane.setAttribute("height", "2");
            imgPlane.setAttribute("side", "double");
            imgPlane.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(imgPlane);

            // Glowing border
            const border = document.createElement("a-plane");
            border.setAttribute("width", "3.15");
            border.setAttribute("height", "2.15");
            border.setAttribute("color", "#00d4ff");
            border.setAttribute("opacity", "0.6");
            border.setAttribute("position", "0 0 -0.02");
            border.setAttribute("side", "double");
            border.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(border);

            // Uploader label
            const uploaderLabel = document.createElement("a-text");
            uploaderLabel.setAttribute("value", `Besetzt von ${obj.media.uploader || 'Anonym'}`);
            uploaderLabel.setAttribute("color", "#00d4ff");
            uploaderLabel.setAttribute("align", "center");
            uploaderLabel.setAttribute("width", "2.5");
            uploaderLabel.setAttribute("position", "0 -1.2 0.03");
            uploaderLabel.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(uploaderLabel);

        } else if (hasMedia && obj.media.media_type === "video") {
            // Video texture on 3D plane — plays IN the AR world
            const videoId = `vid-${obj.id}`;
            
            // Create video element in a-assets
            let assets = scene.querySelector("a-assets");
            if (!assets) {
                assets = document.createElement("a-assets");
                scene.insertBefore(assets, scene.firstChild);
            }
            const videoEl = document.createElement("video");
            videoEl.id = videoId;
            videoEl.src = obj.media.url;
            videoEl.setAttribute("loop", "true");
            videoEl.setAttribute("playsinline", "true");
            videoEl.setAttribute("webkit-playsinline", "true");
            videoEl.setAttribute("crossorigin", "anonymous");
            videoEl.setAttribute("preload", "auto");
            videoEl.muted = true; // autoplay requires muted
            assets.appendChild(videoEl);

            // Video plane — shows video as 3D texture in AR
            const plane = document.createElement("a-plane");
            plane.setAttribute("width", "3");
            plane.setAttribute("height", "2");
            // Start with dark background + play icon, switch to video on tap
            plane.setAttribute("color", "#1a1a2e");
            plane.setAttribute("opacity", "0.95");
            plane.setAttribute("side", "double");
            plane.setAttribute("look-at", "[gps-new-camera]");
            plane.classList.add("clickable");
            entity.appendChild(plane);

            // Play icon text
            const playIcon = document.createElement("a-text");
            playIcon.setAttribute("value", "▶ VIDEO");
            playIcon.setAttribute("align", "center");
            playIcon.setAttribute("color", "#ff6b6b");
            playIcon.setAttribute("width", "4");
            playIcon.setAttribute("position", "0 0 0.03");
            playIcon.setAttribute("look-at", "[gps-new-camera]");
            playIcon.id = `play-icon-${obj.id}`;
            entity.appendChild(playIcon);

            // On tap: play video
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
            let videoPlaying = false;
            entity.addEventListener("click", () => {
                if (isIOS) {
                    // iOS: fullscreen player (video textures don't work on Safari)
                    playVideoInAR(obj.media.url);
                } else if (!videoPlaying) {
                    // Android/Chrome: video texture on 3D plane
                    videoEl.muted = false;
                    videoEl.play().then(() => {
                        plane.setAttribute("material", `src: #${videoId}; shader: flat; side: double`);
                        plane.setAttribute("color", "");
                        plane.setAttribute("opacity", "1");
                        const icon = document.getElementById(`play-icon-${obj.id}`);
                        if (icon) icon.setAttribute("visible", "false");
                        videoPlaying = true;
                    }).catch(() => {
                        playVideoInAR(obj.media.url);
                    });
                } else {
                    if (videoEl.paused) { videoEl.play(); }
                    else { videoEl.pause(); }
                }
            });

            // Glowing border
            const border = document.createElement("a-plane");
            border.setAttribute("width", "3.15");
            border.setAttribute("height", "2.15");
            border.setAttribute("color", "#ff6b6b");
            border.setAttribute("opacity", "0.6");
            border.setAttribute("position", "0 0 -0.02");
            border.setAttribute("side", "double");
            border.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(border);

            const nameLabel = document.createElement("a-text");
            nameLabel.setAttribute("value", obj.name.replace("📢 ", ""));
            nameLabel.setAttribute("color", "#ff6b6b");
            nameLabel.setAttribute("align", "center");
            nameLabel.setAttribute("width", "2");
            nameLabel.setAttribute("position", "0 -0.4 0.03");
            nameLabel.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(nameLabel);

            const uploaderLabel = document.createElement("a-text");
            uploaderLabel.setAttribute("value", `Besetzt von ${obj.media.uploader || 'Anonym'}`);
            uploaderLabel.setAttribute("color", "#6a8caf");
            uploaderLabel.setAttribute("align", "center");
            uploaderLabel.setAttribute("width", "2.5");
            uploaderLabel.setAttribute("position", "0 -1.2 0.03");
            uploaderLabel.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(uploaderLabel);

        } else if (hasMedia && obj.media.media_type === "link") {
            // Link: show card style
            const plane = document.createElement("a-plane");
            plane.setAttribute("width", "3");
            plane.setAttribute("height", "2");
            plane.setAttribute("color", "#1a1a2e");
            plane.setAttribute("opacity", "0.92");
            plane.setAttribute("side", "double");
            plane.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(plane);

            const border = document.createElement("a-plane");
            border.setAttribute("width", "3.15");
            border.setAttribute("height", "2.15");
            border.setAttribute("color", "#f39c12");
            border.setAttribute("opacity", "0.6");
            border.setAttribute("position", "0 0 -0.02");
            border.setAttribute("side", "double");
            border.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(border);

            const linkIcon = document.createElement("a-text");
            linkIcon.setAttribute("value", "🔗 LINK");
            linkIcon.setAttribute("color", "#f39c12");
            linkIcon.setAttribute("align", "center");
            linkIcon.setAttribute("width", "3");
            linkIcon.setAttribute("position", "0 0.4 0.03");
            linkIcon.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(linkIcon);

            const linkUrl = document.createElement("a-text");
            const displayUrl = (obj.media.url || "").substring(0, 40);
            linkUrl.setAttribute("value", displayUrl);
            linkUrl.setAttribute("color", "#ffffff");
            linkUrl.setAttribute("align", "center");
            linkUrl.setAttribute("width", "2");
            linkUrl.setAttribute("position", "0 -0.1 0.03");
            linkUrl.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(linkUrl);

            const uploaderLabel = document.createElement("a-text");
            uploaderLabel.setAttribute("value", `Besetzt von ${obj.media.uploader || 'Anonym'}`);
            uploaderLabel.setAttribute("color", "#6a8caf");
            uploaderLabel.setAttribute("align", "center");
            uploaderLabel.setAttribute("width", "2.5");
            uploaderLabel.setAttribute("position", "0 -1.2 0.03");
            uploaderLabel.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(uploaderLabel);

        } else {
            // Default: text-only billboard (original style)
            const plane = document.createElement("a-plane");
            plane.setAttribute("width", "3");
            plane.setAttribute("height", "2");
            plane.setAttribute("color", "#1a1a2e");
            plane.setAttribute("opacity", "0.92");
            plane.setAttribute("side", "double");
            plane.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(plane);

            const border = document.createElement("a-plane");
            border.setAttribute("width", "3.15");
            border.setAttribute("height", "2.15");
            border.setAttribute("color", "#00d4ff");
            border.setAttribute("opacity", "0.6");
            border.setAttribute("position", "0 0 -0.02");
            border.setAttribute("side", "double");
            border.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(border);

            const header = document.createElement("a-text");
            header.setAttribute("value", "DIGITALE PLAKETTE");
            header.setAttribute("color", "#00d4ff");
            header.setAttribute("align", "center");
            header.setAttribute("width", "2.5");
            header.setAttribute("position", "0 0.65 0.03");
            header.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(header);

            const displayText = (obj.content || "Platz für Ihre Nachricht!").substring(0, 80);
            const contentText = document.createElement("a-text");
            contentText.setAttribute("value", displayText);
            contentText.setAttribute("color", "#ffffff");
            contentText.setAttribute("align", "center");
            contentText.setAttribute("width", "2.2");
            contentText.setAttribute("position", "0 0.1 0.03");
            contentText.setAttribute("baseline", "center");
            contentText.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(contentText);

            const label = document.createElement("a-text");
            label.setAttribute("value", obj.name.replace("📢 ", ""));
            label.setAttribute("color", "#6a8caf");
            label.setAttribute("align", "center");
            label.setAttribute("width", "2");
            label.setAttribute("position", "0 -0.55 0.03");
            label.setAttribute("look-at", "[gps-new-camera]");
            entity.appendChild(label);

            const statusColor = STATUS_COLORS[obj.status] || "#2ecc71";
            const statusDot = document.createElement("a-sphere");
            statusDot.setAttribute("radius", "0.08");
            statusDot.setAttribute("color", statusColor);
            statusDot.setAttribute("position", "1.3 0.75 0.03");
            entity.appendChild(statusDot);
        }

        scene.appendChild(entity);
    });

    container.appendChild(scene);
    arSceneEl = scene;

    // Listen for GPS updates from A-Frame camera
    scene.addEventListener("loaded", () => {
        const cam = document.querySelector("[gps-new-camera]");
        if (cam) {
            cam.addEventListener("gps-camera-update-position", (e) => {
                userLat = e.detail.position.latitude;
                userLon = e.detail.position.longitude;
                document.getElementById("ar-gps-status").textContent =
                    `📍 ${userLat.toFixed(4)}, ${userLon.toFixed(4)}`;
            });
        }
    });

    // Click/tap handler for billboards
    setupARClickHandler(scene);
}

function setupARClickHandler(scene) {
    scene.addEventListener("loaded", () => {
        const canvas = scene.canvas;
        if (!canvas) return;

        // Pinch-to-zoom on AR billboards
        let initialPinchDistance = null;
        let currentZoom = 1;

        canvas.addEventListener("touchstart", (evt) => {
            if (evt.touches.length === 2) {
                const dx = evt.touches[0].clientX - evt.touches[1].clientX;
                const dy = evt.touches[0].clientY - evt.touches[1].clientY;
                initialPinchDistance = Math.sqrt(dx * dx + dy * dy);
            }
        }, { passive: true });

        canvas.addEventListener("touchmove", (evt) => {
            if (evt.touches.length === 2 && initialPinchDistance) {
                const dx = evt.touches[0].clientX - evt.touches[1].clientX;
                const dy = evt.touches[0].clientY - evt.touches[1].clientY;
                const currentDistance = Math.sqrt(dx * dx + dy * dy);
                const scale = currentDistance / initialPinchDistance;
                currentZoom = Math.max(0.5, Math.min(3.0, scale));

                const entities = scene.querySelectorAll("[gps-new-entity-place]");
                entities.forEach(e => {
                    e.setAttribute("scale", `${currentZoom} ${currentZoom} ${currentZoom}`);
                });
            }
        }, { passive: true });

        canvas.addEventListener("touchend", (evt) => {
            if (evt.touches.length < 2) {
                initialPinchDistance = null;
            }
        }, { passive: true });

        // Tap handler for billboards
        canvas.addEventListener("click", (evt) => {
            const rect = canvas.getBoundingClientRect();
            const x = ((evt.clientX - rect.left) / rect.width) * 2 - 1;
            const y = -((evt.clientY - rect.top) / rect.height) * 2 + 1;

            const camera = scene.camera;
            const raycaster = new THREE.Raycaster();
            raycaster.setFromCamera(new THREE.Vector2(x, y), camera);

            const entities = scene.querySelectorAll("[gps-new-entity-place]");
            const meshes = [];
            entities.forEach(ent => {
                ent.object3D.traverse(child => {
                    if (child.isMesh) {
                        child.userData.entityEl = ent;
                        meshes.push(child);
                    }
                });
            });

            const intersects = raycaster.intersectObjects(meshes, false);
            if (intersects.length > 0) {
                const hitEntity = intersects[0].object.userData.entityEl;
                if (hitEntity && hitEntity.dataset.objectId) {
                    const objId = parseInt(hitEntity.dataset.objectId);
                    const obj = objects.find(o => o.id === objId);
                    if (obj) showARInfo(obj);
                }
            }
        });
    });
}

function showARInfo(obj) {
    const overlay = document.getElementById("ar-info-overlay");
    const content = document.getElementById("ar-info-content");
    const statusDot = `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${STATUS_COLORS[obj.status]};margin-right:6px;"></span>`;
    const dist = haversine(userLat, userLon, obj.lat, obj.lon);

    let mediaHtml = '';
    if (obj.media && obj.media.media_type === "video") {
        mediaHtml = `
            <div style="text-align:center;margin:8px 0;">
                <button onclick="playVideoInAR('${obj.media.url}')" style="background:#ff6b6b;color:white;border:none;padding:12px 24px;border-radius:8px;font-size:16px;cursor:pointer;">
                    ▶ Video abspielen
                </button>
            </div>`;
    } else if (obj.media) {
        mediaHtml = renderMediaDisplay(obj.media);
    } else if (obj.content) {
        mediaHtml = `<p class="ar-info-message">${obj.content}</p>`;
    }

    content.innerHTML = `
        <span class="info-type">📢 ${TYPE_LABELS[obj.type]}</span>
        <h3>${obj.name}</h3>
        ${mediaHtml}
        <div class="info-row"><span>Status</span><span>${statusDot}${STATUS_LABELS[obj.status]}</span></div>
        <div class="info-row"><span>Entfernung</span><span>${Math.round(dist)}m</span></div>
        <div class="info-row"><span>Zuletzt geprüft</span><span>${obj.lastVerified}</span></div>
        <button class="btn-claim" onclick="openUploadModal(${obj.id})">📷 Plakette beanspruchen</button>
        <button class="btn-verify" onclick="openVerifyModal(objects.find(o=>o.id===${obj.id}))">✅ Jetzt verifizieren</button>
    `;
    overlay.classList.remove("hidden");
}

function closeARInfo() {
    document.getElementById("ar-info-overlay").classList.add("hidden");
}

// Fullscreen video player for AR view
function playVideoInAR(videoUrl) {
    let player = document.getElementById("ar-video-player");
    if (!player) {
        player = document.createElement("div");
        player.id = "ar-video-player";
        player.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.95);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;";
        player.innerHTML = `
            <button onclick="closeVideoPlayer()" style="position:absolute;top:16px;right:16px;background:rgba(255,255,255,0.2);border:none;color:white;font-size:24px;width:44px;height:44px;border-radius:50%;cursor:pointer;">✕</button>
            <video id="ar-video-element" controls autoplay playsinline style="max-width:95vw;max-height:80vh;border-radius:12px;"></video>
            <p style="color:#888;font-size:12px;margin-top:12px;">Tippe ✕ oder außerhalb zum Schließen</p>
        `;
        player.addEventListener("click", (e) => { if (e.target === player) closeVideoPlayer(); });
        document.body.appendChild(player);
    }
    player.style.display = "flex";
    const videoEl = document.getElementById("ar-video-element");
    videoEl.src = videoUrl;
    videoEl.play().catch(() => {}); // autoplay might be blocked
}

function closeVideoPlayer() {
    const player = document.getElementById("ar-video-player");
    if (player) {
        const videoEl = document.getElementById("ar-video-element");
        if (videoEl) { videoEl.pause(); videoEl.src = ""; }
        player.style.display = "none";
    }
}

function stopAR() {
    if (!arActive) return;
    arActive = false;

    // Hide gate/indoor overlays
    document.getElementById("ar-outdoor-gate")?.classList.add("hidden");
    document.getElementById("ar-indoor-message")?.classList.add("hidden");

    if (arSceneEl) {
        const videos = arSceneEl.querySelectorAll("video");
        videos.forEach(v => {
            if (v.srcObject) {
                v.srcObject.getTracks().forEach(t => t.stop());
                v.srcObject = null;
            }
        });
        arSceneEl.parentNode?.removeChild(arSceneEl);
        arSceneEl = null;
    }
    document.querySelectorAll("video[autoplay]").forEach(v => {
        if (v.srcObject) {
            v.srcObject.getTracks().forEach(t => t.stop());
        }
        v.remove();
    });
    closeARInfo();
}

// ──── Verification Modal ────
function openVerifyFromMap(objId) {
    const obj = objects.find(o => o.id === objId);
    if (obj) openVerifyModal(obj);
}

function openVerifyModal(obj) {
    selectedObject = obj;
    const modal = document.getElementById("verify-modal");
    const title = document.getElementById("modal-title");
    const body = document.getElementById("modal-body");

    title.textContent = `${TYPE_ICONS[obj.type]} ${obj.name}`;
    let html = `
        <label>Ist dieses Objekt noch vorhanden?</label>
        <select id="verify-exists">
            <option value="yes">✅ Ja, vorhanden</option>
            <option value="moved">🔄 Ja, aber verschoben</option>
            <option value="no">❌ Nicht mehr vorhanden</option>
        </select>
    `;
    if (obj.type === "tree") {
        html += `
            <label>Art (optional aktualisieren)</label>
            <input type="text" id="verify-species" value="${obj.species || ""}" placeholder="z.B. Quercus robur">
        `;
    }
    if (obj.type === "billboard") {
        html += `
            <label>Inhalt aktualisieren (optional)</label>
            <input type="text" id="verify-content" value="${obj.content || ""}" placeholder="Neue Nachricht...">
        `;
    }
    html += `
        <label>Anmerkung (optional)</label>
        <input type="text" id="verify-note" placeholder="z.B. Beschädigt, neu aufgestellt...">
        <button class="btn-confirm" onclick="submitVerification()">✅ Verifizierung absenden</button>
    `;
    body.innerHTML = html;
    modal.classList.remove("hidden");
}

function closeVerifyModal() {
    document.getElementById("verify-modal").classList.add("hidden");
}

async function submitVerification() {
    if (!selectedObject) return;
    const exists = document.getElementById("verify-exists").value;
    const species = document.getElementById("verify-species")?.value || null;
    const newContent = document.getElementById("verify-content")?.value || null;
    const note = document.getElementById("verify-note")?.value || "";

    try {
        await fetch("/api/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                object_id: selectedObject.id,
                exists,
                species,
                content: newContent,
                note,
                lat: userLat,
                lon: userLon,
                timestamp: new Date().toISOString()
            })
        });
    } catch (e) {
        console.warn("Backend nicht erreichbar, lokal gespeichert");
    }

    const obj = objects.find(o => o.id === selectedObject.id);
    if (obj) {
        obj.status = exists === "no" ? "outdated" : "verified";
        obj.lastVerified = new Date().toISOString().split("T")[0];
        if (species) obj.species = species;
        if (newContent) obj.content = newContent;
    }

    closeVerifyModal();
    closeARInfo();
    document.getElementById("info-panel")?.classList.add("hidden");
    addPoints(10, "verify");
}

// ──── Profile ────
function updateProfileUI(stats) {
    document.getElementById("stat-points").textContent = stats.points;
    document.getElementById("stat-verified").textContent = stats.verified;
    document.getElementById("stat-new").textContent = stats.newObjects;

    const level = stats.points < 50 ? "Level 1 — Neuling" :
                  stats.points < 200 ? "Level 2 — Entdecker*in" :
                  stats.points < 500 ? "Level 3 — Kartograph*in" :
                  "Level 4 — Münchner Geo-Held*in";
    document.getElementById("profile-level").textContent = level;
}

async function loadLeaderboard() {
    const container = document.getElementById("leaderboard");
    let data;
    try {
        const res = await fetch("/api/leaderboard");
        data = await res.json();
    } catch {
        data = [
            { name: "MaxMünchen", points: 1250 },
            { name: "IsarEntdeckerin", points: 980 },
            { name: "BaumFreund42", points: 870 },
            { name: "StadtPlanerin", points: 650 },
            { name: "Du", points: loadStats().points },
        ];
    }
    data.sort((a, b) => b.points - a.points);
    container.innerHTML = data.map((entry, i) => {
        const rankClass = i === 0 ? "gold" : i === 1 ? "silver" : i === 2 ? "bronze" : "";
        return `<div class="leaderboard-row">
            <div class="leaderboard-rank ${rankClass}">${i + 1}</div>
            <div class="leaderboard-name">${entry.name}</div>
            <div class="leaderboard-pts">${entry.points} Pkt.</div>
        </div>`;
    }).join("");
}

// ──── Utilities ────
function haversine(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function getBearing(lat1, lon1, lat2, lon2) {
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const y = Math.sin(dLon) * Math.cos(lat2 * Math.PI / 180);
    const x = Math.cos(lat1*Math.PI/180) * Math.sin(lat2*Math.PI/180) -
              Math.sin(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.cos(dLon);
    return ((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360;
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ──── Init ────
document.addEventListener("DOMContentLoaded", () => {
    initMap();
    updateProfileUI(loadStats());
});
