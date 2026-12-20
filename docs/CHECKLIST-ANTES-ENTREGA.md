# Checklist antes de entregar — DSP ACOND

## Corazón

1. El laboratorio calcula con el motor (no inventa SNR ni coeficientes).
2. Misma semilla → misma señal.
3. Notch 60 Hz hunde 60 Hz y deja pasar la banda útil.
4. El selector de red recomienda notch, con reglas y descartes.
5. Un CSV de ejemplo se lee y se dibuja.

## Humo

- H1 `node tests/motor.test.mjs`
- H2 Abrir `http://127.0.0.1:3849/` y ver portada con foto
- H3 Laboratorio: Calcular, gráficas y Play
- H4 Selector: red 60 Hz → notch
- H5 CSV ejemplo
- H6 Ancho 390 px: menú y una columna

## Entrega

`DSP ACOND v1.0 — humo: OK (H1–H6) — fecha`
