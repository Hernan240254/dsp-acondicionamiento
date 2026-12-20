# Cómo compartir «DSP · Acondicionamiento»

Carpeta: `C:\Proyectos\dsp-acondicionamiento`

## ¿Puedo mandar un enlace como el de Intro?

Sí, con el **mismo tipo de idea**, pero hay dos caminos:

| Camino | Enlace ejemplo | Qué es |
|--------|----------------|--------|
| **Enlace publicado (GitHub Pages)** | **https://hernan240254.github.io/dsp-acondicionamiento/** | Esta es la copia en internet: tu sobrino entra cuando quiera sin que tengas el PC encendido. Mismo tipo de idea que el enlace de Intro, pero hospedado en GitHub. |
| **Nubbo / webapp-project.com** | `https://introduccion-al-analisiscxrb.webapp-project.com` | La Intro salió de **Nubbo** (créditos). Ya no hace falta para DSP: usamos GitHub Pages. |
| **Netlify Drop** (manual) | `https://algo.netlify.app` | Alternativa si algún día quieres otro dominio: arrastra la carpeta a [Netlify Drop](https://app.netlify.com/drop). |
| **Túnel temporal** | `https://....loca.lt` | Ejecuta **`compartir-internet.ps1`**. Mientras la ventana siga abierta, el enlace funciona. Para prueba rápida, no para venta. |

Para **monetización seria** más adelante hará falta hosting fijo + política de privacidad publicada + (si cobras) login en servidor o pasarela de pago. La app ya lleva cuentas locales, auditoría en el navegador y pantallas legales para subir de nivel.

## Misma WiFi (aula, casa)

1. **`Abrir-Red.bat`**
2. Copia la URL `http://192.168.x.x:3849/` y envíala por WhatsApp.

## PC del invitado (ZIP)

1. Comprime la carpeta (sin `node_modules` si algún día existe).
2. Incluye **`Abrir.bat`** y **`LEEME.txt`**.

## Qué debe saber quien prueba

- **Entrar / Crear cuenta:** opcional; el progreso y la auditoría quedan en **ese navegador**.
- **Sonido:** botones «Oír antes / después».
- No abrir solo `index.html`; usar URL con servidor (`Abrir.bat` o enlace publicado).