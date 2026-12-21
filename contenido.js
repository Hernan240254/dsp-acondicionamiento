(function () {
  "use strict";

  const FOTOS = {
    hero: { src: "assets/hero-planta.jpg", alt: "Ingeniera en una línea de producción, con cables y banco de prueba alrededor" },
    motor: { src: "assets/mundo/motor2.jpg", alt: "Técnica con casco trabajando sobre el motor abierto de una máquina" },
    engranajes: { src: "assets/mundo/engranaje2.jpg", alt: "Tren de engranajes: la vibración del eje se mide aquí" },
    tablero: { src: "assets/mundo/cables2.jpg", alt: "Tablero eléctrico con bornes, protecciones y cableado de planta" },
    nave: { src: "assets/mundo/industria.jpg", alt: "Nave industrial vacía: el ruido de planta vive en este espacio" },
    eje: { src: "assets/mundo/soldar2.jpg", alt: "Operario junto a un eje de gran diámetro en una planta" },
    taller: { src: "assets/mundo/motor-pexels.jpg", alt: "Tablero de herramientas de taller, el banco donde se mide" },
    red: { src: "assets/mundo/energia.jpg", alt: "Líneas de alta tensión al atardecer: la red de 50 o 60 Hz" },
    chip: { src: "assets/mundo/circuito.jpg", alt: "Placa con microcontrolador: aquí corre el filtro digital" },
    lab: { src: "assets/mundo/banco-lab.jpg", alt: "Osciloscopio y protoboard en el banco de laboratorio" },
    hmi: { src: "assets/mundo/panel.jpg", alt: "Pantalla táctil de máquina: la señal ya digitalizada" },
    placa: { src: "assets/mundo/osciloscopio.jpg", alt: "Manos reparando una placa: instrumentación de banco" },
    maquina: { src: "assets/mundo/motor-gris.jpg", alt: "Mecanismo industrial antiguo con palanca y escala" },
    fabrica: { src: "assets/mundo/fabrica-pexels.jpg", alt: "Montacargas en nave: motores, variadores y ruido eléctrico" },
  };

  const MODULOS = [
    {
      id: "sensor",
      n: "01",
      titulo: "Del sensor al número",
      foto: "lab",
      gancho:
        "Todo filtro digital trabaja sobre una secuencia de muestras. Este módulo define qué es esa secuencia y qué condiciones debe cumplir antes de diseñar un FIR o un IIR.",
      intro:
        "En instrumentación, la señal física (vibración, tensión en un canal analógico, tren de pulsos) aparece primero como una magnitud continua en el tiempo. El conversor analógico-digital (ADC) la convierte en números discretos. A partir de ahí el programa —PLC, analizador o este laboratorio— solo puede operar sobre esa lista. Por eso el acondicionamiento no empieza en el notch de 60 Hz: empieza en la ganancia, el cableado, el anti-alias y la elección de la frecuencia de muestreo fs.",
      secciones: [
        {
          titulo: "Señal continua y secuencia muestreada",
          parrafos: [
            "Denotamos la señal continua del sensor como x(t). En el osciloscopio la ves como una curva; en un acelerómetro o en la salida de acondicionamiento es una tensión que varía con el tiempo.",
            "El muestreo consiste en tomar el valor de x(t) cada intervalo T = 1/fs segundos. La secuencia x[0], x[1], x[2], … es la entrada real del procesamiento digital. Cualquier filtro posterior —FIR, IIR, notch— actúa solo sobre esos valores; no «ve» la curva entre muestras.",
            "Un registro o un programa de control, por tanto, no almacena la forma de onda completa: almacena fs y la tabla de muestras. Si fs o el instante de toma son inadecuados, la información se pierde en origen y ningún algoritmo la reconstruye.",
          ],
        },
        {
          titulo: "Caso de estudio (motor y red)",
          parrafos: [
            "A lo largo del curso usamos un mismo ejemplo numérico para enlazar módulos con el laboratorio: un motor a 1800 rpm, la componente de giro 1× a 30 Hz (1800 ÷ 60), interferencia de la red a 60 Hz y una frecuencia de muestreo fs = 2000 Hz, es decir un periodo de muestreo T = 0,5 ms.",
            "Esas frecuencias están muy por debajo del límite de Nyquist fs/2 = 1000 Hz, de modo que 30 Hz y 60 Hz se representan sin ambigüedad si el canal analógico está bien acondicionado. El problema típico en planta no es «olvidar» el 30 Hz, sino que el 60 Hz de la red oculte o confunda la lectura del eje en el espectro; eso se trata después con filtrado, no con cambiar fs sin criterio.",
          ],
        },
        {
          titulo: "Límite de Nyquist y aliasing",
          parrafos: [
            "El teorema de muestreo establece que, para recuperar sin ambigüedad componentes sinusoidales, la frecuencia de muestreo debe ser mayor que el doble de la frecuencia máxima presente en la señal continua antes del ADC. En notación habitual, las frecuencias útiles deben quedar por debajo de fs/2 (frecuencia de Nyquist).",
            "Si energía real existe por encima de fs/2 y no se atenúa con un filtro anti-alias analógico, aparece aliasing: una componente alta se «pliega» y se observa como si fuera una frecuencia baja distinta. Por ejemplo, un tono de 1200 Hz con fs = 2000 Hz sin anti-alias se manifestaría como 800 Hz (porque |2000 − 1200| = 800). Un FIR o un IIR calculado después del ADC no corrigen ese error; solo procesan lo que ya quedó guardado.",
            "Por eso, si en un espectro aparecen picos que no coinciden con rpm, armónicos mecánicos o red, conviene revisar fs, el filtro de entrada y el aliasing antes de ajustar coeficientes de un filtro digital.",
          ],
        },
        {
          titulo: "Cadena de acondicionamiento (orden del oficio)",
          parrafos: [
            "En campo, la cadena habitual es: transductor → acondicionamiento analógico (ganancia, acoplamiento, a veces filtro anti-alias) → ADC → secuencia digital → filtro digital y análisis (espectro, RMS, alarmas).",
            "Saltarse un eslabón —por ejemplo subir ganancia hasta saturar el ADC, o muestrear sin anti-alias— limita todo lo que sigue. Los módulos siguientes suponen que fs y el muestreo son defendibles; aquí se fija ese supuesto.",
          ],
        },
      ],
      cierre:
        "Resumen: primero sensor, acondicionador analógico y ADC; después la secuencia x[n] y, solo entonces, filtros digitales y diagnóstico.",
      vida:
        "Ante picos «imposibles» en el espectro, verifica muestreo y anti-alias antes de probar familias de filtros.",
      vidaConsejo: "Si la frecuencia no cuadra con la física del equipo, sospecha alias o fs mal elegida.",
      labGuia:
        "En el laboratorio, genera un registro con fs = 2000 Hz y localiza las regiones de 30 Hz y 60 Hz en el espectro. Si reduces fs de forma arbitraria y los picos cambian de posición sin cambiar la máquina, estás observando efectos de muestreo, no un fallo nuevo del motor.",
      labEscenario: "instrumento",
      quiz: [
        { p: "Con fs = 2 kHz, ¿cuál es Nyquist?", ok: 1, ops: ["2 kHz", "1 kHz", "500 Hz"] },
        { p: "x[n] es…", ok: 0, ops: ["La señal ya muestreada", "Siempre una senoide", "El ruido de red"] },
        { p: "El anti-alias va…", ok: 2, ops: ["Después de la FFT", "Solo en FM", "Antes de muestrear"] },
      ],
    },
    {
      id: "ruido",
      n: "02",
      titulo: "Ruido de planta",
      foto: "red",
      gancho: "60 Hz de red, suciedad del variador y deriva lenta: tres problemas, tres filtros distintos.",
      ritmoModulo: "Mira el espectro: una raya fina, una familia de rayas, o un nivel que se va despacio.",
      intro:
        "La señal útil casi nunca viaja sola. En el mismo registro conviven el tono de la red, armónicos del variador, deriva del sensor y ruido de fondo. Si no reconoces cuál es cuál, aplicas el filtro equivocado.",
      ejemplo:
        "Mismo motor: 1800 rpm → 30 Hz (pico 1× del eje). En el espectro suele aparecer también una raya en 60 Hz, a menudo más alta que la de 30 Hz. Eso no es que el motor gire a 3600 rpm: es interferencia de la red. El notch ataca 60 Hz; el 30 Hz debe quedarse.",
      secciones: [
        {
          titulo: "Tono de red (50 o 60 Hz)",
          parrafos: [
            "La red deja una raya estrecha en 50 o 60 Hz (y a veces armónicos 120, 180…). En vibración esa raya tapa el 1× del eje.",
            "Un notch IIR en 60 Hz recorta esa frecuencia y deja el resto de baja frecuencia. Después sí puedes leer 30 Hz (1×) y 60 Hz mecánico (2×) sin confundirlos con la red.",
          ],
        },
        {
          titulo: "Variador (VFD)",
          parrafos: [
            "El variador conmuta a kilohertz. No es una sola raya: es un peine de armónicos. Si el cable de señal corre junto al de potencia, ese peine se cuela en la medida.",
            "Además de tierra y separación de cables, suele hacer falta un pasabajos (por ejemplo cortar por encima de 500 Hz si tu vibración útil está debajo).",
          ],
        },
        {
          titulo: "Deriva y granulado",
          parrafos: [
            "Deriva: el cero del instrumento se va despacio (offset). Se trata con pasaaltos muy bajo o restando la media, no con un notch.",
            "Ruido granulado en todo el espectro: el notch no lo quita. Hace falta mejor apantallamiento, más señal útil o promediar si el proceso lo permite.",
          ],
        },
      ],
      cierre: "Antes de pulsar Calcular: ¿el problema es una raya (notch), un peine (pasabajos + cableado) o un cero que se va (pasaaltos)?",
      vida:
        "Al arrancar el variador el acelerómetro se inunda y el HMI sigue en OK. Mira espectro y tierra; no subas ganancia a ciegas.",
      vidaConsejo: "Si al subir ganancia crece todo el ruido, solo amplificas el problema.",
      labGuia:
        "Escenario de vibración: 30 Hz + 60 Hz juntos. Aplica notch en 60 Hz y compara el espectro antes y después. El 30 Hz debe seguir ahí.",
      labEscenario: "vibracion",
      quiz: [
        { p: "Un tono de 60 Hz se ataca mejor con…", ok: 1, ops: ["Un FIR de orden 4", "Un notch IIR", "Subir la ganancia"] },
        { p: "El VFD suele meter…", ok: 0, ops: ["Armónicos de conmutación", "Solo continua pura", "Una senoide de 1 Hz"] },
        { p: "La deriva DC es…", ok: 2, ops: ["Un tono de Nyquist", "Alias de 60 Hz", "Un desplazamiento lento"] },
      ],
    },
    {
      id: "fir",
      n: "03",
      titulo: "FIR: la fase no se tuerce",
      foto: "chip",
      gancho: "Si el PLC cuenta flancos del encoder, el filtro no puede redondearlos. Ahí suele ganar un FIR.",
      ritmoModulo: "FIR = suma de muestras de entrada, sin realimentar la salida.",
      intro:
        "Un FIR (respuesta finita al impulso) es una media ponderada de las últimas N+1 muestras de entrada. No usa la salida anterior. Por eso es estable. Si los coeficientes son simétricos, todas las frecuencias se retrasan lo mismo (fase lineal): el pulso llega más tarde, pero no se deforma.",
      ejemplo:
        "El encoder manda un tren de pulsos. El PLC cuenta cada subida. Si filtras con un IIR, el flanco se «acuesta» y el conteo se corre. Un FIR Hamming sobre el mismo tren retrasa todo el tren unos milisegundos, pero el flanco sigue siendo un flanco. En el laboratorio: escenario Pulsos, familia FIR.",
      secciones: [
        {
          titulo: "La cuenta que hace",
          parrafos: [
            "y[n] = b0·x[n] + b1·x[n−1] + … + bN·x[n−N]. Cada b es el peso de una muestra pasada de la entrada.",
            "No aparece y[n−1]: el filtro no se realimenta. Puedes listar los coeficientes y repetir el mismo número en otro equipo.",
          ],
        },
        {
          titulo: "Por qué importa el flanco",
          parrafos: [
            "Un pulso tiene muchas frecuencias. Si unas se retrasan más que otras, el flanco se redondea. El PLC detecta la transición en otro instante y la velocidad «salta».",
            "Fase lineal: el pulso entero se corre igual. Llega un poco tarde (latencia = N/2 muestras a fs = 2000 Hz), pero sigue contable.",
          ],
        },
        {
          titulo: "Ventanas (Hamming y compañía)",
          parrafos: [
            "Aquí el FIR se diseña por ventana: se parte de un filtro ideal infinito y se recorta con Hamming, Hann, Blackman o Kaiser para tener N+1 coeficientes.",
            "Hamming es el punto de partida. Blackman baja más los lóbulos laterales pero pide más orden. Kaiser ajusta con un parámetro β. Más orden = más retardo y más CPU.",
          ],
        },
      ],
      cierre: "Si el instante del flanco importa: FIR. Si solo quieres tumbar 60 Hz y el pulso no cuenta: mira el módulo IIR.",
      vida:
        "Si el encoder «falla solo cuando filtras», compara FIR e IIR en el mismo registro y mira el ancho del flanco, no solo el espectro.",
      vidaConsejo: "No subas el orden FIR si el espectro ya cumple; cada coeficiente extra es retardo.",
      labGuia:
        "Escenario Pulsos. Familia FIR, ventana Hamming. El pulso debe seguir con flanco claro. Luego prueba IIR en el mismo registro y verás el flanco más suave.",
      labEscenario: "pulsos",
      quiz: [
        { p: "FIR significa…", ok: 0, ops: ["Respuesta finita al impulso", "Filtro infinito recursivo", "Frecuencia instantánea real"] },
        { p: "Fase lineal importa cuando…", ok: 2, ops: ["Solo miras el RMS", "Quieres el menor orden", "La forma de onda debe conservarse"] },
        { p: "Hamming es…", ok: 1, ops: ["Un tipo de VFD", "Una ventana para diseñar el FIR", "Un sensor de vibración"] },
      ],
    },
    {
      id: "iir",
      n: "04",
      titulo: "IIR: Butterworth, Chebyshev, notch",
      foto: "tablero",
      gancho: "Pocos coeficientes y corte fuerte: el IIR usa la salida anterior (realimentación).",
      ritmoModulo: "El IIR limpia bien un tono; no lo uses primero si el encoder tiene que conservar el flanco.",
      intro:
        "Un IIR (respuesta infinita al impulso) combina muestras de entrada y de salida pasadas. Con pocos coeficientes corta más seco que un FIR corto. Sirve para quitar 60 Hz o limitar banda cuando la forma exacta del pulso no es lo que se cobra.",
      ejemplo:
        "Vibración del motor 1800 rpm: quieres ver 30 Hz y tumbar la raya de 60 Hz. Un notch IIR en f0 = 60 Hz (orden bajo) cabe en el micro. No uses ese mismo notch como primer filtro del encoder: la fase se tuerce y el flanco se deforma.",
      secciones: [
        {
          titulo: "Realimentación",
          parrafos: [
            "La ecuación incluye y[n−k]: la salida de ahora depende de salidas anteriores. Eso da polos y permite filtros compactos.",
            "Un Butterworth de orden 4 ya separa bandas en un micro de planta, si aceptas que la fase no sea lineal.",
          ],
        },
        {
          titulo: "Butterworth y Chebyshev I",
          parrafos: [
            "Butterworth: banda de paso plana; en la frecuencia de corte fc vale unos −3 dB. Empieza por aquí si no quieres rizado de amplitud en la banda útil.",
            "Chebyshev I: permite un rizado pequeño en la banda de paso a cambio de un corte más seco con el mismo orden. Útil si el tono molesto está muy cerca de lo que quieres conservar.",
          ],
        },
        {
          titulo: "Notch y estabilidad",
          parrafos: [
            "Notch: un hueco en una frecuencia f0 (aquí, 60 Hz). No es un pasabajos: deja pasar por debajo y por encima, recorta solo esa raya.",
            "Estable si todos los polos están dentro del círculo |z| < 1. El laboratorio dibuja polos y avisa si el diseño se sale.",
          ],
        },
      ],
      cierre: "Notch en 60 Hz para ver el 1×. FIR si el flanco del encoder no puede redondearse.",
      vida:
        "En tablero, un notch de pocos polos suele devolver el pico de 30 Hz. No hace falta un FIR de 80 coeficientes para esa raya.",
      vidaConsejo: "Si subes mucho Q, mira el plano Z: el polo se acerca al borde y el filtro puede cantar o inestabilizarse.",
      labGuia:
        "Escenario tono o vibración. Familia notch, f0 = 60 Hz. Mira Bode (hueco en 60 Hz) y polos. Luego abre Pulsos con el mismo IIR y compara el flanco.",
      labEscenario: "tono",
      quiz: [
        { p: "Butterworth en fc vale…", ok: 1, ops: ["0 dB", "−3 dB", "−40 dB"] },
        { p: "Un IIR es estable si…", ok: 0, ops: ["Todos los polos están dentro de |z|=1", "El orden es par", "La ventana es Hann"] },
        { p: "Chebyshev I, frente a Butterworth…", ok: 2, ops: ["Siempre tiene fase lineal", "No tiene polos", "Riza la banda de paso y corta más seco"] },
      ],
    },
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
      labEscenario: "vibracion",
      quiz: [
        { p: "1800 rpm equivalen a…", ok: 0, ops: ["30 Hz", "1800 Hz", "60 Hz"] },
        { p: "Si 60 Hz tapa 30 Hz…", ok: 1, ops: ["Subes fs a ciegas", "Pruebas un notch en 60 Hz", "Borras el CSV"] },
        { p: "La envolvente sirve para…", ok: 2, ops: ["Medir la deriva DC", "Diseñar Kaiser", "Ver golpes de rodamiento"] },
      ],
    },
    {
      id: "pulsos",
      n: "06",
      titulo: "Pulsos y variador",
      foto: "hmi",
      gancho: "El encoder es un tren de pulsos; al arrancar el variador esa línea se ensucia.",
      ritmoModulo: "Si el HMI se ve bien y el PLC pierde cuentas, mira el cable del encoder, no la pantalla.",
      intro:
        "El encoder no es un tono de 30 Hz. Es un tren de subidas y bajadas. El espectro de un pulso es ancho. Filtrar mal = flancos redondeados (cuentas tarde) o ruido que parece pulso (cuentas de más).",
      ejemplo:
        "Misma planta: motor 1800 rpm + encoder. El HMI muestra movimiento normal. El programa de velocidad salta al arrancar el VFD. En el laboratorio: escenario Pulsos. Compara FIR (flanco nítido, un poco más tarde) e IIR (flanco más suave). El oficio es no perder el conteo.",
      secciones: [
        {
          titulo: "El pulso no es una senoide",
          parrafos: [
            "Un pulso rectangular tiene muchas frecuencias. En tiempo lo que importa es si el flanco sigue siendo una transición clara.",
            "El PLC cuenta transiciones. Si el filtro las redondea, detecta el flanco en otro instante y la velocidad calculada salta.",
          ],
        },
        {
          titulo: "FIR o IIR para contar",
          parrafos: [
            "Posición o velocidad fina: FIR de fase lineal. Retrasa el tren; no lo deforma.",
            "Solo «¿hay pulsos?» y poca CPU: un IIR puede servir, aceptando distorsión de fase en altas frecuencias.",
          ],
        },
        {
          titulo: "Arranque del variador",
          parrafos: [
            "Al energizar el VFD, la conmutación se acopla por masa y por cables paralelos. El encoder «falla» unos segundos; el HMI sigue tranquilo.",
            "Oficio: separar cables, blindar, filtrar a la entrada del PLC y revisar la masa del sensor. Graba el arranque y compáralo con marcha estable.",
          ],
        },
      ],
      cierre: "Flanco sagrado → FIR. Arranque sucio → también mira cableado, no solo el filtro.",
      vida:
        "La máquina se mueve bien y la velocidad en el programa no. Primero cable del encoder y espectro de esa línea.",
      vidaConsejo: "Un tramo de pocos segundos al arranque suele mostrar el defecto; en marcha estable ya se limpió.",
      labGuia:
        "Escenario Pulsos. FIR Hamming y luego IIR. Mira el flanco en tiempo, no solo el espectro. El pulso no debe acostarse si vas a contar.",
      labEscenario: "pulsos",
      quiz: [
        { p: "Un pulso, en frecuencia…", ok: 2, ops: ["Es un solo tono", "No tiene espectro", "Ocupa una banda ancha"] },
        { p: "Si el flanco no puede deformarse…", ok: 0, ops: ["FIR de fase lineal", "Notch en 60 Hz solamente", "Bajar fs a 10 Hz"] },
        { p: "Cuentas falsas al arrancar el VFD suelen ser…", ok: 1, ops: ["Error de Nyquist del HMI", "Ruido acoplado en la línea", "Falta de color en la UI"] },
      ],
    },
    {
      id: "modulacion",
      n: "07",
      titulo: "Modulación y envolvente",
      foto: "engranajes",
      gancho: "Un golpe de rodamiento no es una raya fija: monta un ritmo lento sobre un ruido más agudo.",
      ritmoModulo: "Envolvente = ritmo lento. Portadora = lo que vibra más rápido. Primero el caso de planta; AM es el dibujo del mismo mecanismo.",
      intro:
        "En radio, AM sirve para transmitir un mensaje. En vibración el «mensaje» puede ser el golpe periódico de un rodamiento y la «portadora» una resonancia alta. El golpe no aparece como 30 Hz limpio: aparece como una amplitud que sube y baja sobre una banda más aguda.",
      ejemplo:
        "Motor 1800 rpm (30 Hz de giro) con un rodamiento picado. El espectro crudo está lleno. Recortas una banda alta, rectificas (valor absoluto) y pasas un pasabajos: sale un ritmo lento (la envolvente) a la frecuencia de paso de bola o de jaula. Eso no sustituye el notch de 60 Hz: si la red tapa todo, primero quita la red.",
      secciones: [
        {
          titulo: "Cómo se saca la envolvente",
          parrafos: [
            "1) Filtra la banda donde esperas el golpeteo (alta, no el 1×). 2) Rectifica (valor absoluto). 3) Pasabajos: queda la variación lenta de amplitud.",
            "En AM de comunicaciones es lo mismo: la amplitud de la portadora sigue al mensaje. El menú Modulación dibuja mensaje, portadora y envolvente para ver el mecanismo sin el ruido de planta.",
          ],
        },
        {
          titulo: "Qué no es este módulo",
          parrafos: [
            "No es un curso de radio. FM (cambia la frecuencia) y FSK/PSK (bits en frecuencia o fase) están para no confundirlos con el notch ni con el 1× del motor.",
            "Si tu caso de hoy es solo 60 Hz tapando 30 Hz, vuelve al módulo de vibración. La envolvente es el siguiente paso, cuando el defecto es un golpe, no un tono de red.",
          ],
        },
      ],
      cierre: "Golpe periódico en banda alta → rectificar y pasabajos. Tono de red → notch. No mezclar los dos oficios.",
      vida:
        "«Ver la envolvente» en planta es esa cadena (banda + rectificar + pasabajos), no una metáfora.",
      vidaConsejo: "Si 60 Hz sigue dominando, la envolvente no milagra: primero el notch.",
      labGuia:
        "Abre Modulación y mira mensaje / portadora / envolvente. Después, en laboratorio, escenario vibración: quita 60 Hz y no esperes que el 1× sea el golpe del rodamiento.",
      labEscenario: "vibracion",
      quiz: [
        { p: "En AM, el mensaje viaja en…", ok: 0, ops: ["La envolvente", "Solo la fase", "El orden del FIR"] },
        { p: "Demodular envolvente es…", ok: 1, ops: ["Hacer FFT y borrar bins", "Rectificar y pasar un pasabajos", "Subir Q del notch"] },
        { p: "FSK cambia…", ok: 2, ops: ["La fs del ADC", "El rizado Chebyshev", "La frecuencia según el bit"] },
      ],
    },
    {
      id: "criterio",
      n: "08",
      titulo: "Elegir el filtro con regla",
      foto: "taller",
      gancho: "El catálogo es grande; lo que se defiende es la regla y los números, no el nombre de moda.",
      ritmoModulo: "El selector aplica reglas fijas. Tú pones fs, rpm y si el flanco importa.",
      intro:
        "En el libro hay decenas de familias. En planta entras con datos: fs, qué banda te importa, qué frecuencia molesta, si la fase del pulso cuenta, cuánto orden aguanta el micro. El selector de esta app usa esas reglas y dice qué descarta y por qué.",
      ejemplo:
        "Caso A — vibración 1800 rpm, fs = 2000 Hz, problema en 60 Hz, fase no crítica → notch IIR. Caso B — encoder, mismos 2000 Hz, el flanco no puede deformarse → FIR, y se descartan IIR/notch por fase. Abre Elegir filtro, prueba A y B, y lee la lista de descartes.",
      secciones: [
        {
          titulo: "Datos que tienes que declarar",
          parrafos: [
            "fs (instrumento o CSV). Banda útil (p. ej. vibración por debajo de 500 Hz). Frecuencia del problema (60 Hz, peine del VFD…). Si el flanco es sagrado, marca fase lineal.",
            "Orden o latencia máxima si el PLC o el lazo tienen techo de CPU o de retardo.",
          ],
        },
        {
          titulo: "Qué sale (y se puede repetir)",
          parrafos: [
            "Recomendación + reglas usadas + familias descartadas con motivo corto. Eso es lo que pegas en un informe de estudio.",
            "La memoria de cálculo guarda coeficientes, ecuación, SNR estimado y versión del motor para repetir el número más adelante.",
          ],
        },
        {
          titulo: "Qué no hace",
          parrafos: [
            "No sustituye la norma del fabricante ni al responsable en planta. No inventa fs ni las unidades de tu CSV.",
            "No incluye todas las familias (p. ej. elípticos o Parks-McClellan en esta versión). No promete un diseño que el motor no calcula.",
          ],
        },
      ],
      cierre: "Declara el caso → lee descarte → lleva el filtro al laboratorio y mira SNR antes/después.",
      vida:
        "La pregunta es: por qué este y no el otro. Si la respuesta es «me gusta», no defiendes una parada.",
      vidaConsejo: "Selector → laboratorio → SNR antes/después → JSON de memoria.",
      labGuia:
        "En Elegir filtro: primero red 60 Hz sin exigir fase lineal; después pulsos exigiendo fase lineal. Compara qué se descarta. Abre el laboratorio con esa familia.",
      labEscenario: "vibracion",
      quiz: [
        { p: "El selector de esta app…", ok: 1, ops: ["Pide el filtro a una IA", "Aplica reglas deterministas", "Copia un catálogo comercial"] },
        { p: "Auditable significa…", ok: 0, ops: ["Puedes repetir la corrida y ver coeficientes", "La gráfica se ve bonita", "Hay login en la nube"] },
        { p: "Si exiges fase lineal…", ok: 2, ops: ["Notch IIR", "Chebyshev I", "FIR"] },
      ],
    },
  ];

  const EXAMEN = [
    { p: "Nyquist con fs = 4 kHz es…", ok: 1, ops: ["4 kHz", "2 kHz", "1 kHz"] },
    { p: "Un notch en 60 Hz sirve para…", ok: 0, ops: ["Quitar el tono de red", "Subir la vibración 1×", "Medir rpm"] },
    { p: "FIR de fase lineal conserva…", ok: 2, ops: ["Solo el RMS", "El orden mínimo", "La forma del pulso"] },
    { p: "Butterworth orden 4 en fc está cerca de…", ok: 1, ops: ["0 dB", "−3 dB", "−60 dB"] },
    { p: "Polos con |z| > 1 implican…", ok: 0, ops: ["Filtro inestable", "Fase lineal", "Mejor SNR"] },
    { p: "1800 rpm son…", ok: 2, ops: ["1800 Hz", "60 Hz", "30 Hz"] },
    { p: "El VFD suele ensuciar con…", ok: 1, ops: ["Solo DC", "Armónicos de conmutación", "Una constante"] },
    { p: "Parseval relaciona…", ok: 0, ops: ["Energía en tiempo y en frecuencia", "fs y rpm", "Q y orden"] },
    { p: "La memoria de cálculo debe guardar…", ok: 2, ops: ["Solo la captura de pantalla", "El nombre del alumno", "Coeficientes, fs, semilla y versión"] },
    { p: "Si la fase no importa y el tono es 60 Hz…", ok: 1, ops: ["FIR orden 80", "Notch IIR", "Pasaaltos en 800 Hz"] },
    { p: "Aliasing ocurre cuando…", ok: 0, ops: ["Hay energía sobre fs/2", "Usas Hamming", "El CSV tiene cabecera"] },
    { p: "La envolvente se obtiene…", ok: 2, ops: ["Con un notch", "Bajando fs", "Rectificando y filtrando pasabajos"] },
  ];

  globalThis.ContenidoDSP = { FOTOS, MODULOS, EXAMEN };
})();
