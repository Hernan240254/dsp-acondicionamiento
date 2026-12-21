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
      gancho:
        "Interferencia de red en 60 Hz, armónicos de conmutación del variador y deriva lenta del sensor: tres firmas espectrales distintas que exigen estrategias de filtrado diferentes.",
      intro:
        "En un entorno industrial, la señal útil rara vez llega limpia al conversor A/D. En un mismo registro conviven la componente mecánica del equipo, el acoplamiento de la red eléctrica, el ruido de conmutación de variadores de velocidad (VFD), desplazamientos lentos del nivel de referencia y ruido de fondo de banda ancha. Identificar primero la firma de cada perturbación en el espectro evita aplicar un filtro que resulte ineficaz o que distorsione la información que se busca medir.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "Retomamos el mismo motor de 1800 rpm (componente fundamental 1× en 30 Hz) muestreado a fs = 2000 Hz. En el registro aparece una raya estrecha en 60 Hz cuya amplitud puede superar incluso a la de 30 Hz; ese pico no implica que el eje gire a 3600 rpm, sino que suele deberse a acoplamiento de la red eléctrica. En el espectro, el objetivo es distinguir tres patrones: una raya fina (tono de red), una familia de rayas o peine (variador) y un nivel base que se desplaza lentamente (deriva).",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el diagnóstico numérico corresponde a este caso de referencia.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "Tono de red (50 o 60 Hz)",
          parrafos: [
            "La alimentación eléctrica induce con frecuencia una raya muy estrecha en 50 o 60 Hz (y, en algunos casos, armónicos en 120 o 180 Hz) que puede ocultar componentes cercanas de baja frecuencia. Un filtro notch IIR centrado en 60 Hz atenúa esa banda angosta manteniendo casi intacta la respuesta en 30 Hz (1× del eje).",
            "Conviene recordar una precaución práctica: si el eje gira exactamente a 1800 rpm (30 Hz), su segundo armónico mecánico (2×) coincide también en 60 Hz, de modo que el notch atenúa cualquier energía en esa frecuencia sin distinguir su origen eléctrico o mecánico. Para diferenciar ambos en campo suele aprovecharse el deslizamiento real de los motores de inducción con mayor resolución espectral, o se verifica el espectro cambiando la carga y energizando o deteniendo el equipo.",
          ],
        },
        {
          titulo: "Variador de velocidad (VFD)",
          parrafos: [
            "La etapa de conmutación de un variador genera un peine de armónicos típicamente en el rango de kilohertz. Cuando los cables de señal corren paralelos a los de potencia o falta una referencia adecuada de tierra y blindaje, esa energía se acopla a la medición.",
            "La corrección combina medidas físicas (separación y apantallamiento) con filtrado: primero un filtro analógico anti-alias antes del ADC para evitar que las componentes superiores a fs/2 = 1000 Hz se plieguen dentro del espectro útil, y luego un pasabajos digital (por ejemplo, con corte en 500 Hz cuando toda la vibración de interés está por debajo) para limpiar lo que quede dentro de la banda digitalizada.",
          ],
        },
        {
          titulo: "Deriva de baja frecuencia y ruido de banda ancha",
          parrafos: [
            "La deriva consiste en un desplazamiento lento del nivel de referencia (componente DC o muy baja frecuencia) causado, por ejemplo, por temperatura o polarización del sensor; se corrige restando la media del registro o aplicando un pasaaltos de frecuencia de corte muy baja, nunca con un notch.",
            "Por su parte, el ruido granulado repartido de forma continua en todo el espectro no desaparece con un filtro estrecho: requiere mejorar el apantallamiento y la relación señal-ruido en origen, restringir el ancho de banda a la zona útil o promediar múltiples adquisiciones si el fenómeno es repetitivo.",
          ],
        },
      ],
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "En el escenario vibración conviven 30 Hz y 60 Hz. Antes de pulsar Calcular, identifica qué patrón observas: una raya fija (notch), un peine de armónicos (cableado + pasabajos) o un cero que se desplaza lentamente (pasaaltos o resta de media). Aplica luego el notch en 60 Hz y verifica en el espectro que el pico de 30 Hz permanezca prácticamente sin atenuación.",
      labEscenario: "vibracion",
      quiz: [
        { p: "Un tono de red de 60 Hz se ataca mejor con…", ok: 1, ops: ["Un FIR de orden 4", "Un notch IIR", "Subir la ganancia"] },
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
