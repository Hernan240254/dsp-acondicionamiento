import re
import urllib.request
from pathlib import Path

tmp = Path(r"C:/Users/herna/AppData/Local/Temp")
ua = {"User-Agent": "Mozilla/5.0 (compatible; IdeaOS/1.0)"}


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers=ua)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


html = fetch("https://mixkit.co/free-stock-video/factory-machine-working-17341/").decode("utf-8", "replace")
urls = sorted(set(re.findall(r"https://assets\.mixkit\.co[^\"'\s]+", html)))
print("video urls", len(urls))
for u in urls[:40]:
    print(u)

html2 = fetch("https://mixkit.co/free-sound-effects/hum/").decode("utf-8", "replace")
urls2 = sorted(set(re.findall(r"https://assets\.mixkit\.co[^\"'\s]+", html2)))
print("hum urls", len(urls2))
for u in urls2[:50]:
    print(u)