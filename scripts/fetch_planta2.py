import re
import urllib.request

ua = {"User-Agent": "Mozilla/5.0 (compatible; IdeaOS/1.0)"}


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers=ua)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")


pages = [
    "https://mixkit.co/free-stock-video/machine-working-on-a-metallurgic-factory-17025/",
    "https://mixkit.co/free-sound-effects/industrial-machine-hum-2131/",
    "https://mixkit.co/free-sound-effects/industrial-hum-loop/",
    "https://mixkit.co/free-sound-effects/construction-place-machinery-ambience/",
    "https://mixkit.co/free-sound-effects/loud-construction-machine/",
    "https://mixkit.co/free-sound-effects/search/factory/",
]
for url in pages:
    print("\n====", url)
    try:
        html = fetch(url)
    except Exception as e:
        print("ERR", e)
        continue
    assets = sorted(set(re.findall(r"https://assets\.mixkit\.co/(?:videos|active_storage)[^\"'\s]+", html)))
    for a in assets:
        print(a)
    titles = re.findall(r"<h1[^>]*>([^<]+)</h1>", html)
    print("h1", titles[:3])