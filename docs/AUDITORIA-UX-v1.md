# Auditoría UX — DSP ACOND (20 dic 2026)

## Hallazgo que reportó Hernán

Tras acertar las tres preguntas de un módulo solo aparecía el texto «Módulo cerrado…» **sin** indicar el siguiente paso (Siguiente módulo, examen, laboratorio). Eso **no** es defendible como curso guiado aunque el avance se guarde en `localStorage`.

## Corrección (v7 app)

- Bloque **Qué hacer ahora** con botón **Siguiente módulo**, ver listado, laboratorio.
- Barra **Anterior / Siguiente** al pie de cada módulo (como Intro).
- Mensajes de quiz: progreso parcial, error, éxito con cuenta o navegador.
- Evento `modulo_completo` en bitácora local al cerrar por primera vez.

## Qué significa «auditable» hoy (honesto)

| Sí está | No sustituye (v1 local) |
|---------|-------------------------|
| Cuenta Entrar/Crear cuenta, bitácora descargable en Perfil | Login en servidor / facturación |
| Memoria de cálculo JSON por corrida de laboratorio | LMS con notas centralizadas |
| Motor DSP-ACOND versionado, tests en repo | Informe legal para monetización sin hosting + política publicada |

## Antes de decir «lista para el sobrino»

- [ ] Completar un módulo y usar **Siguiente módulo**
- [ ] Perfil: ver avance y descargar bitácora
- [ ] Enlace público con Ctrl+F5 tras cada despliegue