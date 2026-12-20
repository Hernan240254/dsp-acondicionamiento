import re
import urllib.request

ua = {"User-Agent": "Mozilla/5.0 (compatible; IdeaOS/1.0)"}


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers=ua)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")


for url in [
    "https://mixkit.co/free-stock-video/search/factory/",
    "https://mixkit.co/free-stock-video/search/industrial/",
    "https://mixkit.co/free-stock-video/search/control-panel/",
]:
    print("\n====", url)
    try:
        html = fetch(url)
    except Exception as e:
        print(e)
        continue
    titles = re.findall(r'href="(/free-stock-video/[^"]+)"', html)
    for t in titles[:25]:
        print(t)