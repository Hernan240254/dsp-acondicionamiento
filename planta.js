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
      oir: "Escuchar ambiente de la nave (referencia sonora)",
      titulo: "Dónde se mide",
      pie: "Vista de una nave en producción: el transductor va en el equipo, no en el cuaderno del curso.",
      historia:
        "En servicio, la secuencia digital es el último eslabón de una cadena física: punto de medida, cable al acondicionador, ajuste de ganancia y recién el ADC. Confirmar rpm del eje y el estado del cableado forma parte del mismo oficio que elegir fs en el instrumento.",
      consejo:
        "El audio y el video recuerdan el entorno; las definiciones y el caso numérico están en el texto de arriba.",
    },
    ruido: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_HUM,
      oir: "Oír el zumbido (red + máquina)",
      titulo: "El oído mezcla; el espectro separa",
      pie: "Máquina en marcha. Juntos suenan red, variador y nave. En el espectro: raya en 60 Hz (red), a veces peine del VFD, y 30 Hz del eje.",
      historia:
        "En este laboratorio el caso fijo es: 30 Hz de giro tapado por 60 Hz de red. El variador, al arrancar, añade un peine de armónicos por tierra o cables paralelos. La deriva es otra cosa: el cero del instrumento se va despacio. Tres firmas, tres filtros.",
      consejo:
        "Pregunta: ¿raya fija (notch), peine al arrancar (pasabajos + cableado) o cero que se va (pasaaltos)? Luego abre el laboratorio.",
    },
    fir: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_FUERTE,
      oir: "Oír golpes de máquina (flancos)",
      titulo: "El encoder se cuenta por flancos",
      pie: "Si el filtro redondea el pulso, el PLC cuenta tarde o de más. Un FIR retrasa el tren entero; el flanco sigue siendo flanco.",
      historia:
        "Mismo motor, ahora el canal es el encoder. El HMI puede verse bien y el programa de posición no. El oficio no es el filtro más agresivo: es no deformar el flanco. FIR Hamming sobre el escenario Pulsos.",
      consejo:
        "En el laboratorio compara FIR e IIR en el mismo tren. El IIR suele suavizar el flanco; el FIR lo corre de a un bloque.",
    },
    iir: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_HUM,
      oir: "Oír el tono continuo (candidato a 60 Hz)",
      titulo: "Notch para la raya de red",
      pie: "Para tumbar 60 Hz y ver 30 Hz basta un IIR corto. El mismo filtro no es el primero si hoy cuentas pulsos.",
      historia:
        "Caso A: vibración, f0 = 60 Hz, fase no crítica → notch. Caso B: encoder → no empieces por este IIR. El laboratorio muestra polos y el hueco en Bode.",
      consejo:
        "Notch en 60 Hz, mira polos. Si el caso del día es pulsos, cambia de escenario.",
    },
    vibracion: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_HUM,
      oir: "Oír el motor de línea",
      titulo: "1800 rpm = 30 Hz en el espectro",
      pie: "rpm / 60 = hertz. 1× = 30 Hz. 2× = 60 Hz mecánico. La red también está en 60 Hz: por eso hace falta antes/después con notch.",
      historia:
        "En ronda preguntan si el pico creció y si es mecánico o eléctrico. Divides 1800 entre 60: 30 Hz es el giro. Si 60 Hz eléctrico tapa ese pico, primero notch y luego lees 1× y 2× en el mismo registro, misma fs.",
      consejo:
        "En el instrumento busca 30 Hz y 60 Hz. Frase defendible: «el 1× estaba tapado por la red; después del notch reaparece».",
    },
    pulsos: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_FUERTE,
      oir: "Oír un tramo fuerte (tipo arranque)",
      titulo: "La pantalla bien, el conteo mal",
      pie: "Al arrancar el variador el encoder se ensucia unos segundos. El HMI no lo cuenta. Graba el transitorio.",
      historia:
        "Misma línea: motor + encoder + VFD. El defecto típico es acoplamiento por masa y cable paralelo en el arranque, no «sensor malo». En el laboratorio el tren de pulsos; FIR si el flanco no puede acostarse.",
      consejo:
        "Compara arranque y marcha estable. En el lab, FIR vs IIR sobre Pulsos.",
    },
    modulacion: {
      video: V_LINEA,
      poster: P_LINEA,
      audio: A_NAVE,
      oir: "Oír si hay un ritmo lento encima",
      titulo: "Golpe de rodamiento ≠ raya de 30 Hz",
      pie: "Un picado suele modular una banda más aguda. Se recorta esa banda, se rectifica y se pasa un pasabajos (envolvente). No es el notch de 60 Hz.",
      historia:
        "Si el caso de hoy es 60 Hz tapando 30 Hz, no es este módulo. Aquí el defecto es un golpeteo periódico. El menú Modulación dibuja AM para ver el mecanismo: amplitud que sigue un mensaje lento.",
      consejo:
        "Primero quita 60 Hz si tapa todo. La envolvente no sustituye ese paso.",
    },
    criterio: {
      video: V_NAVE,
      poster: P_NAVE,
      audio: A_HUM,
      oir: "Oír planta (luego declara números)",
      titulo: "Dos casos, dos reglas",
      pie: "Caso A: 60 Hz, fase no crítica → notch. Caso B: encoder, flanco sagrado → FIR. El selector lista qué descarta.",
      historia:
        "Nadie paga el nombre del filtro. Pagan: ¿parar, tierra, o pulsos? Declara fs = 2000 Hz y si la fase importa. Lee los descartes. Lleva esa familia al laboratorio.",
      consejo:
        "Prueba A y B en Elegir filtro. Guarda la memoria de cálculo.",
    },
  };

  globalThis.PlantaDSP = PLANTA;
})();
