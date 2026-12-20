# Prueba exploratoria (visitas e interés)

Objetivo: saber si alguien entra, prueba el laboratorio y **quiere decirte** si le sirve. No es monetización todavía.

## Qué ya tienes

- **Web pública:** https://hernan240254.github.io/dsp-acondicionamiento/
- **Sin PC encendido** para quien visita.
- Menú **Uso** → sección «Prueba abierta» con enlaces para compartir.

## Cómo medir (sin ser experto)

| Señal | Qué significa | Cómo la ves |
|-------|----------------|-------------|
| **Opiniones** | Interés real | Respuestas del formulario Google (cuenta 1 min) |
| **Visitas** | Cuántos entraron | GoatCounter gratis (opcional, 10 min) o impresiones de LinkedIn/WhatsApp |
| **Uso en app** | Si crean cuenta | Bitácora en Perfil (solo quien se registró) |

No hace falta todo el primer día. **Empieza por el formulario** y comparte un enlace.

## Paso 1 — Formulario de opinión (recomendado)

1. En el navegador: https://forms.google.com → **Formulario en blanco**.
2. Título: «DSP Acondicionamiento — prueba abierta».
3. Preguntas sugeridas:
   - ¿Eres…? (Estudiante / Técnico o ingeniero de planta / Profesor / Otro)
   - ¿Entraste desde…? (Móvil / PC)
   - ¿Llegaste al laboratorio o solo miraste módulos? (Sí laboratorio / Solo leí / No llegué)
   - Del 1 al 5, ¿te despertó interés seguir?
   - Comentario libre (¿qué confundió? ¿qué faltaría?)
4. **Enviar** → icono de enlace → **URL corta**.
5. Dile al equipo la URL: la pegamos en `publico.js` → `formularioOpinion` y se activa el botón **Dejar mi opinión** en la app.

## Paso 2 — Enlaces para compartir (saber de dónde vienen)

Usa un enlace distinto por canal (ya preparados en **Uso** dentro de la app):

- WhatsApp → `utm_medium=whatsapp`
- LinkedIn → `utm_medium=linkedin`
- Correo → `utm_medium=email`

Si más adelante activamos GoatCounter, verás cuántos clics por medio.

## Paso 3 — Visitas (opcional)

1. https://www.goatcounter.com → cuenta gratis.
2. Crear sitio con la URL de GitHub Pages.
3. Copiar el **código de sitio** → equipo lo pone en `publico.js` → `goatCounter`.

No vende datos; es contador simple. Aviso en privacidad si lo activas.

## Qué decir al publicar (texto corto)

> Prueba abierta: laboratorio web de DSP y acondicionamiento de señales (motor, 60 Hz, encoder, filtros). No es curso oficial. Me ayudas con 2 minutos de opinión: [enlace]

## Preguntas frecuentes

**¿Necesito Google Play para probar?** No. El enlace web basta.

**¿Cuánto tiempo dejo la prueba?** 2–4 semanas suele bastar para ver si hay comentarios.

**¿Y si nadie responde?** Ajustas el mensaje, otro canal (LinkedIn técnico, grupo de clase), o acortas la demo.

**¿Puedo cobrar en esta fase?** Mejor no; di «beta / prueba» para no generar expectativa de producto pagado.

## Siguiente fase (cuando tú digas)

Demo parcial + desbloqueo, APK, Play Store → ver conversación de monetización y `AUDITORIA-UX-v1.md`.