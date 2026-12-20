    {
      id: "criterio",
      n: "08",
      titulo: "Elegir el filtro con regla",
      foto: "taller",
      gancho: "El catálogo es grande; lo profesional es la regla que justifica la elección.",
      ritmoModulo: "El selector ordena el catálogo; la defensa la haces tú con números.",
      intro:
        "En libros hay decenas de familias. En planta entras con datos: fs, banda útil, frecuencia del problema, si la fase importa, orden máximo, latencia y CPU. El selector de esta app aplica reglas fijas y muestra qué opciones se descartan y por qué.",
      secciones: [
        {
          titulo: "Qué datos debes tener",
          parrafos: [
            "Frecuencia de muestreo fs (del instrumento o del CSV). Banda donde está tu información útil. Frecuencia dominante del problema (60 Hz, armónicos de VFD, etc.).",
            "Si el flanco del pulso no puede deformarse, marca fase lineal obligatoria. Define orden o latencia máxima si el PLC o el lazo tienen límite.",
          ],
        },
        {
          titulo: "Salida auditable",
          parrafos: [
            "La recomendación viene con lista de reglas activadas y familias descartadas con motivo corto. Eso es lo que puedes pegar en un informe de estudio o mostrar en una demo.",
            "La memoria de cálculo guarda coeficientes, ecuación en diferencias, SNR estimado y versión del motor para repetir el mismo número meses después.",
          ],
        },
        {
          titulo: "Qué no hace el selector",
          parrafos: [
            "No sustituye la norma del fabricante del equipo ni el criterio del ingeniero responsable. No inventa fs ni unidades de tu CSV.",
            "No incluye todas las familias del mercado (por ejemplo elípticos o Parks-McClellan en esta versión): evita prometer un diseño que no está implementado de forma defendible.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "En posgrado o en reunión de planta, la pregunta incómoda es siempre: por qué este y no el otro. Si la respuesta es intuición, no defiendes la parada ni el cobro del servicio.",
      vidaConsejo: "Usa el selector, lleva el resultado al laboratorio, mide SNR antes/después y archiva el JSON de memoria.",
      labGuia:
        "Abre Elegir filtro: rellena escenario tono de red con fase no obligatoria y luego repite marcando fase lineal sí; compara descartes. Lleva la recomendación al laboratorio con el botón correspondiente.",
      labEscenario: "vibracion"
