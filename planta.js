(function () {
  "use strict";

  const V_LINEA = "assets/planta/motor-linea-360.mp4";
  const P_LINEA = "assets/planta/motor-linea-poster.jpg";
  const V_NAVE = "assets/planta/nave-metal-360.mp4";
  const P_NAVE = "assets/planta/nave-metal-poster.jpg";
  const A_HUM = "assets/planta/hum-industrial.mp3";
  const A_NAVE = "assets/planta/nave-maquinaria.mp3";
  const A_FUERTE = "assets/planta/maquina-fuerte.mp3";

  /** Escena de fábrica por módulo: ver + oír planta, no banco de laboratorio. */
  const PLANTA = {
    sensor: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_NAVE,
      oir: "Oír la nave (máquinas en marcha)",
      titulo: "El sensor está en esa máquina, no en el cuaderno",
      pie: "Nave metalúrgica. El acelerómetro o el encoder viven pegados al equipo. Lo que oyes es el ambiente de planta; el instrumento después lo convierte en números.",
      historia:
        "Antes de hablar de x[n], párate junto a la línea. El motor ya gira, el aire huele a aceite y hay un zumbido continuo. El técnico no «muestrea una senoide»: pega un sensor, mira si el cable llega al tablero y pregunta a qué rpm está el eje. Recién entonces el conversor empieza a guardar una muestra cada 1/fs segundos. Si esa cadena falla, el filtro digital no rescata el caso.",
      consejo:
        "Oye la nave. Luego oye «lo que mide el instrumento»: son dos capas distintas. Una es la fábrica; la otra es el registro que el PLC o el analizador sí pueden guardar.",
    },
    ruido: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_HUM,
      oir: "Oír el zumbido de planta",
      titulo: "Ese zumbido no es un solo problema",
      pie: "Máquina de línea en marcha. El oído mezcla red eléctrica, conmutación del variador y ruido de la nave. El espectro, no el oído solo, separa los tres.",
      historia:
        "En planta el 60 Hz no se presenta como una fórmula: se presenta como un ronroneo que tapa el pico del eje. El variador, al arrancar, añade un «chisporroteo» eléctrico que se cuela por tierra y por cables paralelos. La deriva es más lenta: el técnico ve el cero del instrumento irse mientras la máquina sigue igual. Tres suciedades, tres oficios.",
      consejo:
        "Escucha el zumbido y pregúntate: ¿es tono fijo (red), es más sucio al arrancar (VFD) o el nivel se va de a poco (deriva)? Después abre el laboratorio para ver esas tres firmas en el espectro.",
    },
    fir: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_FUERTE,
      oir: "Oír golpes y flancos de la máquina",
      titulo: "El pulso de planta no perdona un flanco redondeado",
      pie: "La máquina pega y gira. Si filtras mal, el PLC cuenta tarde o de más. Un FIR de fase lineal retrasa todo el tren, pero el golpe sigue siendo un golpe.",
      historia:
        "En la línea el encoder no «suena a senoide». Suena a golpes regulares mezclados con el ruido de la nave. El operador ve la pieza avanzar bien; el programa de posición, no. Ahí el oficio no es poner el filtro más agresivo: es no deformar el flanco. El FIR existe para eso: la pieza sigue llegando un milisegundo más tarde, pero el conteo no se vuelve loco.",
      consejo:
        "Oye los golpes de la máquina. En el laboratorio compara FIR e IIR sobre el mismo tren de pulsos: el IIR suele «acostar» el flanco; el FIR lo retrasa entero.",
    },
    iir: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_HUM,
      oir: "Oír la nave (el 60 Hz está ahí)",
      titulo: "El notch se decide junto al tablero, no en el pizarrón",
      pie: "Nave en producción. Quitar el tono de red con un IIR de pocos polos es lo que el técnico hace cuando el oído y el espectro coinciden en «es la red, no el eje».",
      historia:
        "En el tablero de planta no hay tiempo para un FIR de 80 coeficientes si el problema es un tono estrecho de 60 Hz. El IIR (Butterworth, Chebyshev o notch) cabe en el micro y corta fuerte. La contrapartida la sientes en pulsos: la fase se tuerce. Por eso el mismo filtro que «limpia» la vibración puede estropear un encoder. La planta te obliga a elegir según el oficio del día.",
      consejo:
        "Oye el zumbido continuo de la nave: eso es candidato a notch. Si el caso del día fueran pulsos, no empieces por este filtro.",
    },
    vibracion: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_HUM,
      oir: "Oír el motor de línea (1× debajo del zumbido)",
      titulo: "1800 rpm es un motor que oyes; 30 Hz es el pico que mides",
      pie: "Máquina industrial girando. El oído oye el conjunto. El 1× (una vez por revolución) y el 2× (desalineación, acoplamiento) solo se defienden cuando los ves en el espectro, con rpm y punto de medida anotados.",
      historia:
        "Un motor a 1800 rpm no «es 30 Hz» en la conversación de planta: es ese equipo que está ahí, caliente, con guarda y con un técnico preguntando si el pico creció respecto al mes pasado. Divides 1800 entre 60 y obtienes 30 Hz: esa es la 1×. Si 60 Hz de la red tapa ese pico, el oído no te va a salvar: oyes la nave, no el eje. Por eso primero acondicionas (a menudo un notch) y después interpretas 1× y 2×.",
      consejo:
        "Mira el video y oye la nave. Luego, en el instrumento, busca 30 Hz y 60 Hz en el mismo registro. Lo defendible es decir: «el pico de giro estaba tapado por la red; después del notch reaparece».",
    },
    pulsos: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_FUERTE,
      oir: "Oír la máquina (el HMI sigue «bien»)",
      titulo: "La máquina se ve bien; el encoder, no",
      pie: "La nave sigue produciendo. El operador mira el movimiento y dice que está bien. El programa de velocidad, no. El defecto suele estar en el cable del encoder al arrancar el variador, no en la animación de la pantalla.",
      historia:
        "Este es el caso más injusto de planta: la pieza se mueve, el HMI muestra una animación tranquila y el PLC pierde cuentas. Casi nunca es «el sensor malo». Es el variador que arranca, se cuela por masa y por un cable que corre paralelo al de potencia, y ensucia el tren de pulsos unos segundos. Por eso se graba el arranque y se compara con marcha estable: el transitorio cuenta la historia.",
      consejo:
        "Oye la máquina fuerte (como un arranque sucio). En el laboratorio mira el tren de pulsos y no dejes que un IIR redondee el flanco si el conteo es lo que se cobra.",
    },
    modulacion: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_NAVE,
      oir: "Oír la nave (golpes sobre el zumbido)",
      titulo: "El rodamiento no canta un tono: modula lo que ya suena",
      pie: "Línea en marcha. Un golpe de rodamiento no se oye como una nota de piano: aparece como una envolvente lenta montada sobre un ruido más agudo. En planta se rectifica y se pasa un pasabajos; no se «adivina» el AM.",
      historia:
        "El técnico experimentado habla de «oír la envolvente» porque en la nave el defecto de rodamiento llega como un golpeteo periódico encima del zumbido. Eso es la misma idea que AM: una portadora (resonancia, ruido de alta frecuencia) cuya amplitud sigue al golpe. Por eso a veces no filtras solo la vibración cruda: recortas una banda, rectificas y miras la envolvente. El laboratorio de AM te muestra el mecanismo; la fábrica te muestra por qué importa.",
      consejo:
        "Oye la nave con atención a si hay un ritmo más lento encima del zumbido. Eso, en el instrumento, es candidato a demodular envolvente —después de no dejar que 60 Hz lo tape todo.",
    },
    criterio: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_HUM,
      oir: "Oír la planta antes de elegir filtro",
      titulo: "La regla se escribe después de haber estado junto a la máquina",
      pie: "Nave en producción. El catálogo de filtros es enorme. Lo profesional es anotar fs, rpm, interferencia y si el flanco importa —con la máquina a la vista— y recién entonces aplicar la regla.",
      historia:
        "En reunión de planta nadie paga un nombre de filtro. Pagan una decisión: parar o no, cambiar un rodamiento o revisar tierra, filtrar pulsos o quitar 60 Hz. El selector de esta app no sustituye esa ronda: ordena lo que ya viste y oíste. Si no puedes decir «fase lineal porque el encoder cuenta flancos» o «notch porque el oído y el espectro coinciden en la red», la recomendación no se defiende.",
      consejo:
        "Oye la nave, decide qué oficio es (vibración, pulsos, red) y entonces usa Elegir filtro. Lleva el resultado al laboratorio y guarda la memoria de cálculo.",
    },
  };

  globalThis.PlantaDSP = PLANTA;
})();
