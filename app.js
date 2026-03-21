/* === GeoPlay München — App Logic === */

// ──── Sample Geodata: 20 real Munich locations ────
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
    // Heßstraße / Maxvorstadt area
    { id: 21, type: "billboard", name: "📢 Digitale Werbetafel Heßstraße 38", species: null, lat: 48.1517, lon: 11.5670, planted: null, status: "verified", lastVerified: "2026-03-21", content: "Willkommen bei GeoPlay München! Tippen Sie hier, um Ihre eigene Nachricht zu hinterlassen." },
    { id: 22, type: "tree", name: "Linde Heßstraße", species: "Tilia cordata", lat: 48.1519, lon: 11.5672, planted: 1995, status: "needs_check", lastVerified: "2025-12-01" },
    { id: 23, type: "bench", name: "Sitzbank Heßstraße/Arcisstraße", species: null, lat: 48.1515, lon: 11.5665, planted: null, status: "verified", lastVerified: "2026-03-10" },
    { id: 24, type: "tree", name: "Kastanie TUM Nordcampus", species: "Aesculus hippocastanum", lat: 48.1520, lon: 11.5675, planted: 1970, status: "outdated", lastVerified: "2024-05-15" },
    { id: 25, type: "lamppost", name: "Straßenlaterne Heßstraße", species: null, lat: 48.1514, lon: 11.5668, planted: null, status: "verified", lastVerified: "2026-02-28" },
];

const TYPE_ICONS = { tree: "🌳", bench: "🪑", lamppost: "🏮", billboard: "📢" };
const TYPE_LABELS = { tree: "Baum", bench: "Sitzbank", lamppost: "Straßenlaterne", billboard: "Digitale Werbetafel" };
const STATUS_COLORS = { verified: "#2ecc71", needs_check: "#f39c12", outdated: "#e74c3c" };
const STATUS_LABELS = { verified: "Verifiziert", needs_check: "Prüfung nötig", outdated: "Veraltet" };

// ──── State ────
let map, userMarker, selectedObject = null;
let userLat = 48.137, userLon = 11.576, userHeading = 0;
let arStream = null, arInterval = null;
let objects = [...SAMPLE_OBJECTS];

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
        const icon = L.divIcon({
            className: `marker-icon ${statusClass}`,
            html: TYPE_ICONS[obj.type],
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
    html += `<div class="info-row"><span>Zuletzt geprüft</span><span>${obj.lastVerified}</span></div>`;
    html += `<button class="btn-ar" onclick="switchView('ar')">📷 AR ansehen</button>`;
    html += `<button class="btn-verify" onclick="openVerifyFromMap(${obj.id})">✅ Jetzt verifizieren</button>`;

    content.innerHTML = html;
    panel.classList.remove("hidden");
}

document.getElementById("info-close").addEventListener("click", () => {
    document.getElementById("info-panel").classList.add("hidden");
    selectedObject = null;
});

// ──── AR ────
async function startAR() {
    const video = document.getElementById("ar-video");
    const overlay = document.getElementById("ar-overlay");

    // Try camera
    try {
        if (!arStream) {
            arStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
            });
            video.srcObject = arStream;
        }
    } catch (e) {
        overlay.innerHTML = `<div style="color:white;text-align:center;padding:40px;font-size:16px;">
            📷 Kamera nicht verfügbar<br><small>Bitte Kamerazugriff erlauben</small></div>`;
        return;
    }

    // Track heading via device orientation
    if (window.DeviceOrientationEvent) {
        // iOS 13+ requires permission
        if (typeof DeviceOrientationEvent.requestPermission === "function") {
            try { await DeviceOrientationEvent.requestPermission(); } catch(e) {}
        }
        window.addEventListener("deviceorientation", handleOrientation);
    }

    // GPS tracking every 2s
    arInterval = setInterval(updateAROverlay, 2000);
    updateAROverlay();
}

function handleOrientation(e) {
    if (e.alpha !== null) {
        userHeading = e.webkitCompassHeading || (360 - e.alpha);
        document.getElementById("ar-heading-status").textContent = `🧭 ${Math.round(userHeading)}°`;
    }
}

function stopAR() {
    if (arStream) {
        arStream.getTracks().forEach(t => t.stop());
        arStream = null;
        document.getElementById("ar-video").srcObject = null;
    }
    if (arInterval) { clearInterval(arInterval); arInterval = null; }
    window.removeEventListener("deviceorientation", handleOrientation);
    document.getElementById("ar-overlay").innerHTML = "";
}

function updateAROverlay() {
    const overlay = document.getElementById("ar-overlay");
    const gpsStatus = document.getElementById("ar-gps-status");

    // Update GPS
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            userLat = pos.coords.latitude;
            userLon = pos.coords.longitude;
            gpsStatus.textContent = `📍 ${userLat.toFixed(4)}, ${userLon.toFixed(4)}`;
        }, null, { enableHighAccuracy: true });
    }

    // Find nearby objects (within ~500m)
    const nearby = objects.filter(obj => {
        const d = haversine(userLat, userLon, obj.lat, obj.lon);
        return d < 500;
    }).slice(0, 8); // max 8 plaketten visible

    overlay.innerHTML = "";
    nearby.forEach((obj, i) => {
        const bearing = getBearing(userLat, userLon, obj.lat, obj.lon);
        const distance = haversine(userLat, userLon, obj.lat, obj.lon);
        const relAngle = ((bearing - userHeading + 360) % 360);

        // Only show if roughly in front (within ~80° of camera direction)
        if (relAngle > 80 && relAngle < 280) return;

        // Map angle to screen X position
        const screenX = ((relAngle < 180 ? relAngle : relAngle - 360) / 80) * 50 + 50;
        // Y position: closer = lower on screen (street level plakette at 0.5m)
        // Spread labels vertically to avoid overlap — each label gets its own row
        const baseY = 50 + (500 - distance) / 20;
        const spreadOffset = i * 12; // 12% gap between each label
        const screenY = Math.min(85, Math.max(15, 25 + spreadOffset));

        const plakette = document.createElement("div");
        plakette.className = "ar-plakette";
        plakette.style.left = `${Math.max(10, Math.min(90, screenX))}%`;
        plakette.style.top = `${screenY}%`;
        plakette.style.opacity = Math.max(0.5, 1 - distance / 500);
        const isBillboard = obj.type === "billboard";
        plakette.innerHTML = isBillboard ? `
            <div class="plakette-billboard">
                <div class="billboard-header">📢 DIGITALE WERBETAFEL</div>
                <div class="billboard-content">${obj.content || 'Platz für Ihre Nachricht!'}</div>
                <div class="billboard-footer">Tippen zum Bearbeiten · ${Math.round(distance)}m</div>
            </div>
        ` : `
            <div class="plakette-icon">${TYPE_ICONS[obj.type]}</div>
            <div class="plakette-name">${obj.name}</div>
            <div class="plakette-distance">${Math.round(distance)}m</div>
            <div class="plakette-action">Tippen zum Verifizieren</div>
        `;
        if (isBillboard) plakette.classList.add("ar-billboard");
        plakette.addEventListener("click", () => openVerifyModal(obj));
        overlay.appendChild(plakette);
    });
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
    html += `
        <label>Anmerkung (optional)</label>
        <input type="text" id="verify-note" placeholder="z.B. Beschädigt, neu gepflanzt...">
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
    const note = document.getElementById("verify-note")?.value || "";

    // Send to backend
    try {
        await fetch("/api/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                object_id: selectedObject.id,
                exists,
                species,
                note,
                lat: userLat,
                lon: userLon,
                timestamp: new Date().toISOString()
            })
        });
    } catch (e) {
        console.warn("Backend nicht erreichbar, lokal gespeichert");
    }

    // Update local state
    const obj = objects.find(o => o.id === selectedObject.id);
    if (obj) {
        obj.status = exists === "no" ? "outdated" : "verified";
        obj.lastVerified = new Date().toISOString().split("T")[0];
        if (species) obj.species = species;
    }

    closeVerifyModal();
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
