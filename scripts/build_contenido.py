from pathlib import Path
import re

root = Path(r"C:/Proyectos/dsp-acondicionamiento")
text = (root / "contenido.js").read_text(encoding="utf-8")
blocks_dir = Path(__file__).parent / "blocks"
order = ["sensor","ruido","fir","iir","vibracion","pulsos","modulacion","criterio"]
for mid in order:
    bf = blocks_dir / f"{mid}.js"
    if not bf.exists():
        print("skip", mid)
        continue
    block = bf.read_text(encoding="utf-8").rstrip()
    pat = rf"    \{{\s*id: \"{mid}\"[\s\S]*?labEscenario: \"[^\"]+\""
    if not re.search(pat, text):
        raise SystemExit("missing " + mid)
    text = re.sub(pat, block, text, count=1)
    print("ok", mid)
(root / "contenido.js").write_text(text, encoding="utf-8")