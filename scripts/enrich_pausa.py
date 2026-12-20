from pathlib import Path

blocks = Path(__file__).parent / "blocks"
extras = {
    "ruido": "Si dudas, mira el espectro: te dice si el cuento es red, variador o deriva.",
    "fir": "El FIR es para cuando el instante del flanco importa; no porque sea de moda.",
    "iir": "El IIR es compacto y fuerte; la fase puede sufrir, y eso hay que decirlo.",
    "vibracion": "Anota rpm, punto de medida y fs en la misma hoja que la gráfica.",
    "pulsos": "Si la pantalla miente y el PLC no, mira el cable del encoder.",
    "modulacion": "La envolvente es lenta sobre una portadora más rápida; piensa así y no te pierdes.",
    "criterio": "El selector ordena el catálogo; la defensa la haces tú con números.",
}
for f in blocks.glob("*.js"):
    t = f.read_text(encoding="utf-8")
    if "ritmoModulo" not in t:
        e = extras.get(f.stem, "Lee sin prisa; el laboratorio sigue abierto.")
        t = t.replace("intro:", f'ritmoModulo: "{e}",\n      intro:', 1)
    if "cierre:" not in t:
        t = t.replace(
            "      vida:",
            '      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",\n      vida:',
            1,
        )
    f.write_text(t, encoding="utf-8")
print("ok")