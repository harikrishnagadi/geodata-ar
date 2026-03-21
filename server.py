"""GeoPlay München — FastAPI Backend (Prototyp)"""
import json
import math
from pathlib import Path
from datetime import datetime

from fastapi import FastAPI, Query
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

app = FastAPI(title="GeoPlay München API", version="0.1.0")

DATA_FILE = Path(__file__).parent / "data.json"

# ──── Sample Data ────
INITIAL_OBJECTS = [
    {"id": 1, "type": "tree", "name": "Rotbuche", "species": "Fagus sylvatica", "lat": 48.1535, "lon": 11.5875, "planted": 1965, "status": "verified", "lastVerified": "2026-03-15"},
    {"id": 2, "type": "tree", "name": "Stieleiche", "species": "Quercus robur", "lat": 48.1548, "lon": 11.5912, "planted": 1980, "status": "verified", "lastVerified": "2026-03-10"},
    {"id": 3, "type": "tree", "name": "Bergahorn", "species": "Acer pseudoplatanus", "lat": 48.1502, "lon": 11.5890, "planted": 1972, "status": "needs_check", "lastVerified": "2025-08-20"},
    {"id": 4, "type": "tree", "name": "Winterlinde", "species": "Tilia cordata", "lat": 48.1565, "lon": 11.5810, "planted": 1990, "status": "verified", "lastVerified": "2026-02-28"},
    {"id": 5, "type": "tree", "name": "Spitzahorn", "species": "Acer platanoides", "lat": 48.1590, "lon": 11.5825, "planted": 1988, "status": "needs_check", "lastVerified": "2025-11-15"},
    {"id": 6, "type": "tree", "name": "Platane", "species": "Platanus × acerifolia", "lat": 48.1510, "lon": 11.5785, "planted": 2001, "status": "verified", "lastVerified": "2026-03-18"},
    {"id": 7, "type": "tree", "name": "Kastanie", "species": "Aesculus hippocastanum", "lat": 48.1372, "lon": 11.5755, "planted": 1955, "status": "outdated", "lastVerified": "2024-06-01"},
    {"id": 8, "type": "tree", "name": "Sommerlinde", "species": "Tilia platyphyllos", "lat": 48.1385, "lon": 11.5740, "planted": 1960, "status": "verified", "lastVerified": "2026-01-20"},
    {"id": 9, "type": "tree", "name": "Hainbuche", "species": "Carpinus betulus", "lat": 48.1398, "lon": 11.5780, "planted": 2010, "status": "needs_check", "lastVerified": "2025-09-30"},
    {"id": 10, "type": "tree", "name": "Feldahorn", "species": "Acer campestre", "lat": 48.1345, "lon": 11.5720, "planted": 2015, "status": "verified", "lastVerified": "2026-03-01"},
    {"id": 11, "type": "bench", "name": "Isarbank Süd", "species": None, "lat": 48.1280, "lon": 11.5835, "planted": None, "status": "verified", "lastVerified": "2026-03-12"},
    {"id": 12, "type": "bench", "name": "Isarbank Reichenbachbrücke", "species": None, "lat": 48.1295, "lon": 11.5810, "planted": None, "status": "needs_check", "lastVerified": "2025-10-05"},
    {"id": 13, "type": "bench", "name": "Isarbank Wehrsteg", "species": None, "lat": 48.1320, "lon": 11.5855, "planted": None, "status": "outdated", "lastVerified": "2024-04-15"},
    {"id": 14, "type": "bench", "name": "Viktualienmarkt Brunnen", "species": None, "lat": 48.1352, "lon": 11.5762, "planted": None, "status": "verified", "lastVerified": "2026-02-14"},
    {"id": 15, "type": "bench", "name": "Viktualienmarkt Ost", "species": None, "lat": 48.1348, "lon": 11.5775, "planted": None, "status": "verified", "lastVerified": "2026-03-05"},
    {"id": 16, "type": "lamppost", "name": "Kandelaber Maximilianstraße 1", "species": None, "lat": 48.1395, "lon": 11.5830, "planted": None, "status": "verified", "lastVerified": "2026-01-10"},
    {"id": 17, "type": "lamppost", "name": "Kandelaber Maximilianstraße 2", "species": None, "lat": 48.1392, "lon": 11.5860, "planted": None, "status": "needs_check", "lastVerified": "2025-07-22"},
    {"id": 18, "type": "lamppost", "name": "Kandelaber Maximilianstraße 3", "species": None, "lat": 48.1390, "lon": 11.5895, "planted": None, "status": "outdated", "lastVerified": "2024-09-01"},
    {"id": 19, "type": "lamppost", "name": "Odeonsplatz Laterne West", "species": None, "lat": 48.1425, "lon": 11.5770, "planted": None, "status": "verified", "lastVerified": "2026-03-08"},
    {"id": 20, "type": "lamppost", "name": "Odeonsplatz Laterne Ost", "species": None, "lat": 48.1420, "lon": 11.5790, "planted": None, "status": "verified", "lastVerified": "2026-02-20"},
    # Billboards — shown in AR view
    {"id": 21, "type": "billboard", "name": "Digitale Plakette Heßstraße 38", "species": None, "lat": 48.1517, "lon": 11.5670, "planted": None, "status": "verified", "lastVerified": "2026-03-21", "content": "Willkommen bei GeoPlay München! Entdecke deine Stadt mit Augmented Reality."},
    {"id": 22, "type": "billboard", "name": "Plakette Marienplatz", "species": None, "lat": 48.1372, "lon": 11.5755, "planted": None, "status": "verified", "lastVerified": "2026-03-20", "content": "Marienplatz — Herz der Stadt. Nächste Veranstaltung: Ostermarkt ab 28. März!"},
    {"id": 23, "type": "billboard", "name": "Plakette Odeonsplatz", "species": None, "lat": 48.1425, "lon": 11.5770, "planted": None, "status": "verified", "lastVerified": "2026-03-19", "content": "Odeonsplatz Open Air 2026 — Klassik unter Sternen. Tickets jetzt verfügbar!"},
    {"id": 24, "type": "billboard", "name": "Plakette Viktualienmarkt", "species": None, "lat": 48.1352, "lon": 11.5762, "planted": None, "status": "needs_check", "lastVerified": "2026-03-18", "content": "Viktualienmarkt — Frische Produkte direkt vom Erzeuger. Mo-Sa 8-20 Uhr"},
    {"id": 25, "type": "billboard", "name": "Plakette Leopoldstraße/Uni", "species": None, "lat": 48.1565, "lon": 11.5810, "planted": None, "status": "verified", "lastVerified": "2026-03-21", "content": "LMU & TUM Campus — Semesterstart 14. April. Willkommen zurück, Studierende!"},
    # Extra map-only objects near Heßstraße
    {"id": 26, "type": "tree", "name": "Linde Heßstraße", "species": "Tilia cordata", "lat": 48.1519, "lon": 11.5672, "planted": 1995, "status": "needs_check", "lastVerified": "2025-12-01"},
    {"id": 27, "type": "bench", "name": "Sitzbank Heßstraße/Arcisstraße", "species": None, "lat": 48.1515, "lon": 11.5665, "planted": None, "status": "verified", "lastVerified": "2026-03-10"},
    {"id": 28, "type": "tree", "name": "Kastanie TUM Nordcampus", "species": "Aesculus hippocastanum", "lat": 48.1520, "lon": 11.5675, "planted": 1970, "status": "outdated", "lastVerified": "2024-05-15"},
    {"id": 29, "type": "lamppost", "name": "Straßenlaterne Heßstraße", "species": None, "lat": 48.1514, "lon": 11.5668, "planted": None, "status": "verified", "lastVerified": "2026-02-28"},
]


def load_data():
    if DATA_FILE.exists():
        return json.loads(DATA_FILE.read_text())
    return {"objects": INITIAL_OBJECTS, "verifications": []}


def save_data(data):
    DATA_FILE.write_text(json.dumps(data, indent=2, ensure_ascii=False))


def haversine(lat1, lon1, lat2, lon2):
    R = 6371000
    dLat = math.radians(lat2 - lat1)
    dLon = math.radians(lon2 - lon1)
    a = math.sin(dLat / 2) ** 2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dLon / 2) ** 2
    return R * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))


# ──── Models ────
class VerifyRequest(BaseModel):
    object_id: int
    exists: str
    species: str | None = None
    content: str | None = None
    note: str = ""
    lat: float | None = None
    lon: float | None = None
    timestamp: str | None = None


class ContentRequest(BaseModel):
    object_id: int
    content_type: str = "text"
    content: str = ""
    lat: float | None = None
    lon: float | None = None


# ──── API Routes ────
@app.get("/api/objects")
def get_objects(
    lat: float = Query(48.137, description="Latitude"),
    lon: float = Query(11.576, description="Longitude"),
    radius: float = Query(5000, description="Radius in meters"),
):
    data = load_data()
    nearby = [
        obj for obj in data["objects"]
        if haversine(lat, lon, obj["lat"], obj["lon"]) <= radius
    ]
    return nearby


@app.post("/api/verify")
def verify_object(req: VerifyRequest):
    data = load_data()
    # Update object status
    for obj in data["objects"]:
        if obj["id"] == req.object_id:
            obj["status"] = "outdated" if req.exists == "no" else "verified"
            obj["lastVerified"] = datetime.now().strftime("%Y-%m-%d")
            if req.species:
                obj["species"] = req.species
            if req.content:
                obj["content"] = req.content
            break
    # Log verification
    data.setdefault("verifications", []).append({
        "object_id": req.object_id,
        "exists": req.exists,
        "species": req.species,
        "note": req.note,
        "lat": req.lat,
        "lon": req.lon,
        "timestamp": req.timestamp or datetime.now().isoformat(),
    })
    save_data(data)
    return {"status": "ok", "points": 10}


@app.post("/api/content")
def submit_content(req: ContentRequest):
    data = load_data()
    data.setdefault("content", []).append({
        "object_id": req.object_id,
        "content_type": req.content_type,
        "content": req.content,
        "lat": req.lat,
        "lon": req.lon,
        "timestamp": datetime.now().isoformat(),
    })
    save_data(data)
    return {"status": "ok"}


@app.get("/api/leaderboard")
def leaderboard():
    return [
        {"name": "MaxMünchen", "points": 1250},
        {"name": "IsarEntdeckerin", "points": 980},
        {"name": "BaumFreund42", "points": 870},
        {"name": "StadtPlanerin", "points": 650},
        {"name": "GeoNerd_089", "points": 520},
    ]


# ──── Static Files & SPA ────
app.mount("/", StaticFiles(directory=Path(__file__).parent, html=True), name="static")


if __name__ == "__main__":
    import uvicorn
    # Initialize data file
    if not DATA_FILE.exists():
        save_data({"objects": INITIAL_OBJECTS, "verifications": []})
    print("🌳 GeoPlay München — Server startet auf http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)
