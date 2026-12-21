(function () {
  "use strict";

  const V_LINEA = "assets/planta/motor-linea-360.mp4";
  const P_LINEA = "assets/planta/motor-linea-poster.jpg";
  const V_NAVE = "assets/planta/nave-metal-360.mp4";
  const P_NAVE = "assets/planta/nave-metal-poster.jpg";
  const A_HUM = "assets/planta/hum-industrial.mp3";
  const A_NAVE = "assets/planta/nave-maquinaria.mp3";
  const A_FUERTE = "assets/planta/maquina-fuerte.mp3";

  const PLANTA = {
    sensor: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_NAVE,
      oir: "Oír el ambiente de planta",
      titulo: "El sensor está en la máquina",
      pie: "Nave en producción: el acelerómetro o el encoder van en el equipo; el instrumento digitaliza después.",
      historia:
        "En campo, el trabajo no comienza con la secuencia x[n], sino con la instalación física: montar correctamente el acelerómetro o el encoder sobre la carcasa, verificar la velocidad real del eje (1800 rpm → 30 Hz) y asegurar la integridad del cableado hasta el tablero. Solo cuando esa señal llega limpia y estable al ADC comienza la captura cada 0,5 ms.",
    },
    ruido: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_HUM,
      oir: "Oír el ambiente de planta",
      titulo: "El oído mezcla; el espectro separa",
      pie:
        "Máquina en marcha: en el ambiente se superponen red eléctrica, variador y nave, mientras el espectro separa la componente de 30 Hz del eje, la raya de 60 Hz y los armónicos del VFD.",
      historia:
        "En planta es frecuente que, al arrancar el variador de velocidad, el registro del acelerómetro se llene de ruido aun cuando el HMI no reporte alarmas. Ante ese escenario, subir la ganancia del canal no resuelve el problema, porque amplifica por igual la señal útil y la perturbación. El primer paso es revisar el espectro, el apantallamiento y la puesta a tierra para determinar si predomina una raya fija (notch), un peine de armónicos que aparece al arrancar (cableado y pasabajos) o un desplazamiento lento del cero (pasaaltos).",
    },
    fir: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_FUERTE,
      oir: "Oír el ambiente de planta",
      titulo: "El encoder se cuenta por flancos",
      pie:
        "En un canal de pulsos, la distorsión asimétrica de fase altera el instante de detección de cada transición; un FIR simétrico retrasa el tren completo de manera uniforme.",
      historia:
        "En planta puede ocurrir que el HMI parezca estable mientras el conteo de posición o velocidad comienza a presentar saltos solo después de activar el filtro digital. Si un flanco se deforma de manera asimétrica (por ejemplo, al pasar por un IIR de fase no lineal), el cruce de umbral ocurre en otro instante. En esos casos el criterio de diseño no es elegir el filtro más agresivo, sino preservar la geometría temporal del pulso y medir el ancho del flanco antes y después de filtrar.",
    },
    iir: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_HUM,
      oir: "Oír el ambiente de planta",
      titulo: "Notch para la raya de red",
      pie:
        "Para atenuar un tono estacionario de 60 Hz y despejar el pico de 30 Hz suele bastar un IIR de orden bajo; conviene evitarlo como primera etapa si el objetivo es contar flancos de un encoder.",
      historia:
        "En un tablero de monitoreo se presentan dos criterios distintos. En un registro de vibración con interferencia fija en 60 Hz donde la forma de onda transitoria no es crítica, un notch IIR resuelve el caso con carga mínima. En cambio, en un canal de pulsos donde el cruce de flanco define velocidad o posición, la fase no lineal del IIR puede alterar la simetría del pulso y conviene contrastarlo frente a un FIR antes de implementarlo.",
    },
    vibracion: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_HUM,
      oir: "Oír el motor de línea",
      titulo: "1800 rpm = 30 Hz en el espectro",
      pie:
        "rpm / 60 = hertz. A 1800 rpm exactas, 1× cae en 30 Hz y 2× coincide con la red en 60 Hz; la comparación antes y después exige el mismo registro y la misma fs.",
      historia:
        "En una ronda de inspección suele preguntarse si un pico creció respecto a la medición anterior y si tiene origen eléctrico o mecánico. El primer paso es comprobar las rpm reales y registrar el espectro crudo. Un notch en 60 Hz permite leer mejor 30 Hz cuando la red domina la escala lineal, pero no separa dos tonos idénticos en 60 Hz: para esa distinción se requieren mediciones con suficiente resolución espectral o pruebas operativas de velocidad y energía.",
    },
    pulsos: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_FUERTE,
      oir: "Oír un tramo fuerte (tipo arranque)",
      titulo: "La pantalla bien, el conteo mal",
      pie:
        "Durante el arranque del variador el canal del encoder suele recibir ruido transitorio que el HMI no refleja; conviene registrar el arranque y contrastarlo con la marcha estable.",
      historia:
        "Cuando el motor gira aparentemente estable pero el cálculo de velocidad o posición en el PLC da saltos al energizar el VFD, el origen suele ser acoplamiento electromagnético en la línea de señal y no necesariamente un sensor averiado. Antes de elevar el orden de un filtro digital, conviene inspeccionar el transitorio de arranque, verificar la separación de cables de potencia y señal, y revisar el blindaje y la referencia de tierra.",
    },
    modulacion: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_NAVE,
      oir: "Oír si hay un ritmo lento encima",
      titulo: "Golpe de rodamiento frente a raya de 30 Hz",
      pie:
        "Los impactos periódicos de un rodamiento suelen modular una banda más aguda. Para revelarlos se aísla esa banda, se extrae la envolvente y se observa el ritmo lento resultante.",
      historia:
        "Si el síntoma actual es únicamente un pico de red de 60 Hz ocultando la fundamental de 30 Hz, el caso corresponde al módulo de vibración y no a demodulación. El análisis de envolvente cobra sentido cuando se sospecha un golpeteo repetitivo oculto dentro del ruido de alta frecuencia y se busca medir su cadencia característica (por ejemplo, frecuencia de paso de bola o de jaula).",
    },
    criterio: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_HUM,
      oir: "Oír planta (luego declara números)",
      titulo: "Dos casos, dos reglas",
      pie:
        "Cuando la fase no es crítica y el problema es una raya fija de 60 Hz, las reglas priorizan un notch IIR compacto; cuando el flanco de un pulso exige fase lineal, las reglas seleccionan FIR y documentan cada descarte.",
      historia:
        "Frente a una revisión técnica o una parada de planta no basta decir «este filtro me funciona». La respuesta defendible exige declarar fs, banda de interés, interferencia y restricciones de fase, revisar las alternativas descartadas y pasar al laboratorio para cuantificar el resultado antes y después.",
    },
  };

  globalThis.PlantaDSP = PLANTA;
})();
