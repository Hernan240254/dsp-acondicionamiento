    {
      id: "sensor",
      n: "01",
      titulo: "Del sensor al número",
      foto: "lab",
      gancho:
        "Un PLC o un sistema de adquisición no procesa la curva continua que observas en un osciloscopio, sino una secuencia discreta de valores numéricos tomados cada 1/fs segundos.",
      intro:
        "Antes de diseñar cualquier filtro digital es indispensable comprender qué información ingresa realmente al algoritmo. El transductor entrega una tensión analógica continua que el conversor analógico-digital (ADC) transforma en una lista finita de muestras. Como el procesamiento digital opera exclusivamente sobre esa secuencia, cualquier error cometido en la etapa física o de muestreo queda fijado en los datos y no puede corregirse después por software.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "Consideremos un motor girando a 1800 rpm, lo que equivale a 30 vueltas por segundo (una componente útil de 30 Hz), afectado por interferencia de la red eléctrica a 60 Hz. Si el instrumento muestrea a fs = 2000 Hz, registrará un dato cada T = 0,5 ms. Estos tres parámetros —30 Hz, 60 Hz y fs = 2000 Hz— serán la base numérica de todo el laboratorio.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el cálculo matemático corresponde a este caso de referencia.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "Qué es una muestra",
          parrafos: [
            "Mientras el osciloscopio representa una función continua del tiempo x(t), el conversor A/D toma el valor de esa tensión a intervalos uniformes de muestreo T = 1/fs; para fs = 2000 Hz el periodo es T = 0,5 ms y la secuencia discreta x[0], x[1], x[2], … es lo que el filtro digital procesa. La cuantización —el redondeo de cada muestra al nivel permitido por la resolución en bits del ADC— es un paso distinto: define el error de amplitud, no el instante en que se toma cada muestra.",
          ],
        },
        {
          titulo: "Teorema de muestreo y frecuencia de Nyquist",
          parrafos: [
            "Para reconstruir una señal sinusoidal sin ambigüedad, la frecuencia de muestreo debe ser estrictamente mayor que el doble de la frecuencia máxima presente en la señal continua antes del ADC (fs > 2·fmax). En el límite fs = 2·fmax una senoide muestreada en sus cruces por cero puede producir solo muestras nulas. Con fs = 2000 Hz, el tope de banda sin plegamiento por muestreo es la frecuencia de Nyquist: fs/2 = 1000 Hz.",
            "Tanto la vibración del eje (30 Hz) como el tono de red (60 Hz) se encuentran muy por debajo de 1000 Hz, por lo que este caso está correctamente muestreado si el canal analógico está bien acondicionado. En cambio, si existiera una componente de 1200 Hz sin un filtro anti-alias analógico previo al ADC, su energía se plegaría dentro de la banda visible y aparecería falsamente en |2000 − 1200| = 800 Hz. A este fenómeno se le denomina aliasing y, una vez producido en el muestreo, ningún filtro FIR o IIR posterior puede eliminarlo.",
          ],
        },
        {
          titulo: "La cadena completa de acondicionamiento",
          parrafos: [
            "El acondicionamiento de señales no se reduce al filtrado digital. Antes de digitalizar, la etapa analógica debe ajustar la ganancia (para aprovechar el rango dinámico sin saturar el ADC), garantizar una correcta referencia de tierra y blindaje, y aplicar un filtro pasa-bajos analógico anti-alias.",
            "La secuencia de ingeniería correcta es: sensor → acondicionador analógico (ganancia y anti-alias) → ADC → secuencia x[n] → filtro digital → diagnóstico o control.",
          ],
        },
      ],
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "En el espectro obtenido a fs = 2000 Hz deben identificarse claramente los picos de 30 Hz (eje) y 60 Hz (red). Una prueba práctica de diagnóstico consiste en reducir fs: si al cambiar la frecuencia de muestreo los picos se desplazan de posición, estás observando aliasing y no un cambio real en el comportamiento de la máquina.",
      labEscenario: "instrumento"