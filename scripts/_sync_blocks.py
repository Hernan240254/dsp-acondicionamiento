from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
text = (root / "contenido.js").read_text(encoding="utf-8")
order = ["sensor", "ruido", "fir", "iir", "vibracion", "pulsos", "modulacion", "criterio"]
blocks_dir = Path(__file__).parent / "blocks"
for mid in order:
    pat = rf'(    \{{\s*id: "{mid}"[\s\S]*?labEscenario: "[^"]+")'
    m = re.search(pat, text)
    if not m:
        raise SystemExit("FAIL " + mid)
    (blocks_dir / f"{mid}.js").write_text(m.group(1), encoding="utf-8")
    print("wrote", mid)
