    {
      id: "ruido",
      n: "02",
      titulo: "Ruido de planta",
      foto: "red",
      gancho: "60 Hz, variador y deriva: tres problemas distintos y tres respuestas distintas.",
      ritmoModulo: "Si dudas, mira el espectro: te dice si el cuento es red, variador o deriva.",
      intro:
        "En un tablero real la señal útil casi nunca viaja sola. Conviven el tono de la red eléctrica, los armónicos del variador, deriva lenta del sensor y ruido de ancho banda. Reconocer la forma de cada uno evita aplicar el filtro equivocado.",
      secciones: [
        {
          titulo: "El tono de red (50 o 60 Hz)",
          parrafos: [
            "La red deja una línea estrecha en 50 o 60 Hz (y armónicos). En vibración de motor suele ser más fuerte que el pico del eje y tapa el diagnóstico.",
            "Un filtro notch IIR en 60 Hz puede atacar solo esa frecuencia sin tumbar toda la banda útil de baja frecuencia. Es un oficio habitual antes de interpretar 1x y 2x de giro.",
          ],
        },
        {
          titulo: "Variador de frecuencia (VFD)",
          parrafos: [
            "El variador conmuta los semiconductores a frecuencias de kilohertz. Eso no es un solo tono: aparece una familia de armónicos y, si el cableado es malo, se acopla a líneas de señal.",
            "A menudo hace falta un pasabajos que limite la banda donde interesa tu medida (por ejemplo vibración por debajo de 500 Hz), además de buena tierra y separación de cables.",
          ],
        },
        {
          titulo: "Deriva y ruido de fondo",
          parrafos: [
            "La deriva DC es un cambio muy lento del nivel (tendencia, offset del amplificador). Se corrige con pasaaltos muy bajos o restando la media, según el instrumento.",
            "El ruido blanco o granulado no se elimina con un notch: piden más ganancia en señal útil, mejor apantallamiento o promediar si el proceso lo permite.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "Cuando al arrancar el variador el encoder pierde pulsos o el acelerómetro se inunda, el HMI puede seguir mostrando OK. El problema suele estar en la línea de señal, la tierra o el acoplamiento del VFD, no en la pantalla.",
      vidaConsejo: "Mira el espectro antes de subir la ganancia a ciegas: si crece todo el ruido, solo amplificas el problema.",
      labGuia:
        "Abre el escenario vibración de motor: verás el tono de red mezclado con la componente de giro. En el laboratorio prueba familia notch en 60 Hz y compara espectro antes y después. Oye cómo baja el zumbido.",
      labEscenario: "vibracion"