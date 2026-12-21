    {
      id: "vibracion",
      n: "05",
      titulo: "Vibración de motor",
      foto: "motor",
      gancho: "1× es una vez por revolución; 2× suele ser desalineación; 60 Hz de red no es el eje.",
      ritmoModulo: "Anota rpm, punto de medida y fs en la misma hoja que la gráfica.",
      intro:
        "El diagnóstico traduce rpm a hertz (divide entre 60) y busca picos. En planta la red a 60 Hz y el variador compiten con esos picos. Primero acondicionas; después interpretas.",
      ejemplo:
        "1800 rpm ÷ 60 = 30 Hz. Eso es 1× (una vez por vuelta). 2× = 60 Hz mecánico (desalineación o acoplamiento). La red eléctrica también está en 60 Hz. Por eso 60 Hz en el espectro puede ser eje o red: el notch quita la raya eléctrica; si el pico mecánico de 2× existe, no desaparece igual que la interferencia. Compara el mismo registro, misma fs, antes y después.",
      secciones: [
        {
          titulo: "De rpm a hertz",
          parrafos: [
            "Frecuencia de giro (Hz) = rpm / 60. 1800 rpm → 30 Hz = 1×. Desbalanceo suele verse en 1×. Desalineación o acoplamiento a menudo suben 2× (60 Hz mecánico).",
            "Rodamientos y engranajes aparecen más arriba, a veces como golpes que modulan otra banda (módulo 07, envolvente), no como una sola raya limpia.",
          ],
        },
        {
          titulo: "Red frente a eje",
          parrafos: [
            "Si 60 Hz eléctrico es más alto que 30 Hz, en escala lineal el 1× parece no estar. El notch no «arregla el motor»: quita la interferencia para que el pico de giro se lea.",
            "Siempre el mismo archivo, la misma fs, antes y después. Lo que se defiende es la diferencia medida, no una captura suelta.",
          ],
        },
        {
          titulo: "Orden de trabajo",
          parrafos: [
            "1) rpm y punto de medida. 2) Espectro crudo. 3) Filtro del caso (a menudo notch 60 Hz). 4) Otra vez 1×, 2× y banda de rodamiento.",
            "Si el resultado va a un reporte, guarda coeficientes, fs y versión del motor (memoria de cálculo).",
          ],
        },
      ],
      cierre: "30 Hz = giro. 60 Hz puede ser red o 2×: el filtro y el antes/después distinguen.",
      vida:
        "En ronda preguntan si el pico creció respecto al mes pasado y si es mecánico o eléctrico. El espectro antes y después responde eso, no el nombre de la familia del filtro.",
      vidaConsejo: "Sin rpm, punto y fs en la hoja, el pico no se defiende.",
      labGuia:
        "Escenario vibración, fs = 2000 Hz. Localiza 30 Hz y 60 Hz. Notch en 60 Hz. El 1× debe verse mejor; anota 1800 rpm como si fuera ronda.",
      labEscenario: "vibracion"