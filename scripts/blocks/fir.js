    {
      id: "fir",
      n: "03",
      titulo: "FIR: la fase no se tuerce",
      foto: "chip",
      gancho: "Si el instante del flanco importa, suele ganar un FIR de fase lineal.",
      ritmoModulo: "El FIR es para cuando el instante del flanco importa; no porque sea de moda.",
      intro:
        "Los filtros FIR (respuesta finita al impulso) son una suma ponderada de muestras pasadas: no realimentan la salida. Eso los hace estables por construcción y, con coeficientes simétricos, preservan la forma de onda porque todas las frecuencias se retrasan igual.",
      secciones: [
        {
          titulo: "Qué calcula un FIR",
          parrafos: [
            "La ecuación es y[n] = b0·x[n] + b1·x[n−1] + … + bN·x[n−N]. Cada coeficiente bk es un peso del histórico de entrada.",
            "No hay términos y[n−1] en la salida: el filtro no recuerda su propia salida, solo la entrada. Por eso el diseño es transparente y fácil de auditar coeficiente por coeficiente.",
          ],
        },
        {
          titulo: "Fase lineal y pulsos",
          parrafos: [
            "En un tren de pulsos del encoder, el PLC cuenta flancos. Si el filtro retrasa algunas frecuencias más que otras (fase no lineal), el flanco se redondea o se corre en el tiempo.",
            "Un FIR de fase lineal retrasa todo el pulso igual: puede llegar un poco más tarde, pero sigue siendo un pulso reconocible. Eso importa en velocidad, posición y conteos.",
          ],
        },
        {
          titulo: "Ventanas al diseñar",
          parrafos: [
            "En esta app el FIR se diseña con el método de ventana (Hamming, Hann, Blackman, Kaiser…): se define la respuesta ideal y se multiplica por una ventana para obtener coeficientes finitos.",
            "Hamming es el equilibrio habitual en cursos: lóbulos laterales moderados y orden razonable. Blackman baja los lóbulos pero pide más coeficientes; Kaiser permite ajustar con un parámetro β.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "Si el técnico dice que el encoder falla solo cuando filtras, sospecha fase: prueba FIR frente a IIR en el mismo registro y compara el ancho del flanco en el osciloscopio.",
      vidaConsejo: "Más orden FIR = más retardo y más CPU; no subas el orden si no lo justifica el espectro.",
      labGuia:
        "Usa escenario pulsos. En el laboratorio elige familia FIR, ventana Hamming y sube o baja el orden: mira si el pulso sigue nítido en tiempo y si el espectro hace lo que necesitas.",
      labEscenario: "pulsos"
