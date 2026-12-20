# Paso 1 (elegido por el equipo): Google Search Console

**Por qué este camino y no el formulario primero:** tu pregunta era que la gente **te encuentre al buscar**. Search Console es la puerta oficial con Google. El formulario de opinión es el **Paso 2** (cuando la propiedad esté verificada o en paralelo si ya tienes Gmail abierto).

Tiempo: unos **10 minutos**, una sola vez. Tú solo haces clics en el navegador; el equipo mete el código o el archivo en la web.

## Qué hace el equipo por ti

- Web publicada con `sitemap.xml` y texto para buscadores.
- Atajo en el Escritorio: **DSP Paso 1 Google** (abre Search Console).
- Cuando verifiques: subimos el archivo o la etiqueta a GitHub y pedimos indexación del mapa del sitio.

## Instrucciones (sigue el orden)

### 1. Abrir Search Console

Doble clic en el Escritorio: **DSP Paso 1 Google**  
(o el equipo abre: https://search.google.com/search-console/welcome )

### 2. Iniciar sesión

Usa tu **cuenta Google** (Gmail familiar sirve). Si no tienes, el equipo te ayuda a crear una solo para esto.

### 3. Añadir la propiedad

- Pulsa el botón azul grande **Añadir sitio web** (arriba, en la tarjeta gris).
- **No uses** la sección “Nuevo” de Instagram, TikTok, X ni YouTube (eso es para redes, no para tu laboratorio).
- Tipo: **Prefijo de URL** — pestaña de la **derecha**. **No** la de “Dominio” (izquierda): si pegas la URL entera ahí, sale “Dominio no válido”.
- URL exacta (copiar/pegar):

  `https://hernan240254.github.io/dsp-acondicionamiento/`

- Continuar.

### 4. Verificar que eres el dueño (elige UNA opción)

**Opción recomendada — Archivo HTML**

1. En métodos de verificación, elige **Archivo HTML**.
2. **Descargar** el archivo (nombre tipo `google1234567890abcdef.html`).
3. No renombres ni abras el archivo.
4. **Avisa al equipo:** «descargué el archivo de Google».  
   El equipo lo copia a la carpeta del proyecto, hace publicación y pulsas **Comprobar** en Search Console.

**Opción B — Etiqueta HTML** (si no te deja archivo)

1. Elige **Etiqueta HTML**.
2. Copia **solo** el texto que va dentro de `content="..."` (una línea de letras y números).
3. Pégalo en el Escritorio, archivo **DSP codigo verificacion Google.txt** (el equipo lo creó vacío).
4. Avisa: «pegué el código». El equipo actualiza la web y pulsas **Comprobar**.

### 5. Enviar el mapa del sitio (después de verificar)

En el menú izquierdo: **Sitemaps** → nuevo mapa → escribe:

`sitemap.xml`

→ Enviar. No hace falta `https://`, solo esa palabra.

### 6. Pedir indexación de la portada (opcional pero útil)

Menú **Inspección de URLs** → pega la URL pública de la app → **Solicitar indexación**.

## Paso 2 (después, mismo día o otro)

Formulario de opinión (2 min de quien visita). Guía en Escritorio **DSP prueba exploratoria** o `docs/PRUEBA-EXPLORATORIA.md`. Cuando tengas el enlace corto del formulario, dices «tengo el formulario» y el equipo activa el botón en la app.

## Qué no debes preocuparte

- Git, GitHub, `publico.js`, sitemap técnico: el equipo.
- No esperes visitas al día siguiente: Google suele tardar **días o semanas** en mostrarte en resultados.

## Si algo se atora

- «No puedo verificar»: dime qué opción ves en pantalla (archivo o etiqueta).
- «No tengo cuenta Google»: lo creamos juntos en una sesión.