import urllib.request
from pathlib import Path

out = Path(r"C:/Proyectos/dsp-acondicionamiento/assets/planta")
out.mkdir(parents=True, exist_ok=True)
ua = {"User-Agent": "Mozilla/5.0 (compatible; IdeaOS/1.0)"}

files = {
    "motor-linea-360.mp4": "https://assets.mixkit.co/videos/17341/17341-360.mp4",
    "motor-linea-poster.jpg": "https://assets.mixkit.co/videos/17341/17341-thumb-720-0.jpg",
    "nave-metal-360.mp4": "https://assets.mixkit.co/videos/17025/17025-360.mp4",
    "nave-metal-poster.jpg": "https://assets.mixkit.co/videos/17025/17025-thumb-720-0.jpg",
    "hum-industrial.mp3": "https://assets.mixkit.co/active_storage/sfx/2139/2139-preview.mp3",
    "nave-maquinaria.mp3": "https://assets.mixkit.co/active_storage/sfx/803/803-preview.mp3",
    "maquina-fuerte.mp3": "https://assets.mixkit.co/active_storage/sfx/823/823-preview.mp3",
}

for name, url in files.items():
    dest = out / name
    print("GET", name)
    req = urllib.request.Request(url, headers=ua)
    with urllib.request.urlopen(req, timeout=120) as r:
        dest.write_bytes(r.read())
    print(" ", dest.stat().st_size, "bytes")