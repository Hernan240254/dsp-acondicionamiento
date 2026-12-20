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
      gancho: "El PLC no ve voltios: ve muestras tomadas cada 1/fs segundos.",
      intro:
        "Antes de los filtros digitales hay que fijar qué entra al programa: una lista de números x[n], no la curva continua x(t). El muestreo define lo que podrás recuperar después; un filtro mal elegido puede arreglar ruido, pero no borra un error de alias. No hace falta correr: este módulo solo arma el vocabulario que usarás en planta.",
      ritmoModulo:
        "Si un término suena raro, quédate con la imagen del osciloscopio y vuelve al texto después de ver una gráfica.",
      secciones: [
        {
          titulo: "De x(t) a x[n]",
          parrafos: [
            "El acelerómetro o el canal del osciloscopio muestran una tensión que cambia en el tiempo: eso es la señal continua x(t).",
            "El conversor A/D toma una muestra cada T = 1/fs segundos. La secuencia x[0], x[1], x[2]… es x[n]. Todo el DSP de esta aplicación opera sobre esa lista.",
          ],
        },
        {
          titulo: "Nyquist y aliasing",
          parrafos: [
            "Con fs = 2000 Hz, el tope sin ambigüedad es fs/2 = 1000 Hz (frecuencia de Nyquist).",
            "Si hay energía por encima de 1000 Hz, reaparece en el espectro como si fuera otra frecuencia más baja. Eso es aliasing: ocurre al muestrear mal o sin anti-alias analógico, y ningún FIR o IIR lo corrige después.",
          ],
        },
        {
          titulo: "Cadena de acondicionamiento",
          parrafos: [
            "Acondicionar incluye ganancia (que el ADC no sature), cableado y masa, filtro anti-alias antes del ADC y, ya en digital, el filtro que estudiarás en los siguientes módulos.",
            "Orden útil: sensor → acondicionador → ADC → x[n] → filtro digital → diagnóstico o control.",
          ],
        },
      ],
      cierre:
        "Quédate con esta cadena: sensor analógico → ADC → números x[n] → recién ahí hablamos de filtros digitales.",
      vida:
        "En el banco, si el trazo del osciloscopio trae dientes o líneas en el espectro que no cuadran con el giro del motor, revisa fs y el filtro de entrada antes de discutir Butterworth. Un filtro digital solo limpia lo que ya quedó bien muestreado.",
      vidaConsejo: "Si las frecuencias no tienen sentido físico, sospecha muestreo o alias primero.",
      labGuia:
        "Corre el caso de abajo y mira la forma de onda. Abre el laboratorio: cambia fs y compara el espectro. Pulsa Oír la señal sucia para relacionar oído y gráfica.",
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
      gancho: "Poco orden, corte agudo: el IIR realimenta y aprovecha los polos.",
      ritmoModulo: "El IIR es compacto y fuerte; la fase puede sufrir, y eso hay que decirlo.",
      intro:
        "Los filtros IIR usan muestras pasadas de la salida (realimentación). Con pocos coeficientes logran un corte fuerte, ideal para quitar un tono de red o limitar banda cuando la forma exacta del pulso es menos crítica.",
      secciones: [
        {
          titulo: "Realimentación y orden",
          parrafos: [
            "La ecuación incluye términos y[n−k]: la salida depende de valores anteriores de la misma salida. Eso concentra energía en pocos polos y hace filtros compactos.",
            "Butterworth de orden 4 ya puede separar bandas con pocos recursos en un microcontrolador de planta, siempre que la fase no sea crítica.",
          ],
        },
        {
          titulo: "Butterworth y Chebyshev I",
          parrafos: [
            "Butterworth mantiene la banda de paso plana y cae aproximadamente a −3 dB en la frecuencia de corte fc. Es el punto de partida cuando no quieres distorsionar amplitudes en la banda útil.",
            "Chebyshev tipo I permite un pequeño rizado en la banda de paso a cambio de una transición más steep (corte más rápido con el mismo orden). Útil si la banda útil es estrecha y el tono molesto está muy cerca.",
          ],
        },
        {
          titulo: "Notch y estabilidad",
          parrafos: [
            "El notch (rechazo de banda) clava un hueco en una frecuencia f0 concreta, típico para 60 Hz en vibración.",
            "Estabilidad BIBO: todos los polos deben quedar dentro del círculo unitario |z|<1 en el plano Z. El laboratorio calcula polos y te avisa si el diseño sería inestable en implementación.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "En tablero, quitar 60 Hz con un notch de dos polos suele bastar para ver de nuevo el pico de 1x en el espectro del motor. No hace falta un FIR enorme si la fase del pulso no es el problema del momento.",
      vidaConsejo: "Revisa en el plano Z después de cambiar Q o orden: un notch muy agresivo puede acercarse al borde de estabilidad.",
      labGuia:
        "Prueba escenario tono o vibración con familia notch en 60 Hz. Cambia Q y orden; observa Bode y polos. Compara Butterworth pasabajos frente a notch cuando la interferencia es solo la red.",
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
      gancho: "1× es el giro; 2× suele hablar de desalineación; el rodamiento aparece más arriba.",
      ritmoModulo: "Anota rpm, punto de medida y fs en la misma hoja que la gráfica.",
      intro:
        "El diagnóstico por vibración traduce rpm en hertz (divide entre 60) y busca picos en el espectro. Pero en planta el 60 Hz de la red y el ruido del variador compiten con esos picos: primero limpias, luego interpretas.",
      secciones: [
        {
          titulo: "De rpm a frecuencia",
          parrafos: [
            "Un motor a 1800 rpm gira a 30 Hz. Ese es el pico 1× (una vez por revolución). Un desbalanceo fuerte suele verse ahí; desalineación o problemas de acoplamiento a menudo suben el 2×.",
            "Rodamientos y engranajes agregan familias de frecuencias más altas. No siempre son tonos puros: a veces modulan una resonancia y hay que mirar envolventes (módulo 07).",
          ],
        },
        {
          titulo: "Red versus eje",
          parrafos: [
            "Si el espectro está dominado por 60 Hz, el pico de 30 Hz puede quedar oculto en escala lineal. Un notch en 60 Hz no magic el motor, solo quita la interferencia eléctrica para ver la mecánica.",
            "Compara siempre antes y después en el mismo registro y la misma fs. Lo defendible es la diferencia medible, no un captura bonita.",
          ],
        },
        {
          titulo: "Orden mental del técnico",
          parrafos: [
            "Confirma rpm y sensor. Revisa espectro crudo. Aplica el filtro que el caso pide (muchas veces notch + pasabajos). Vuelve a medir picos 1×, 2× y banda de rodamiento.",
            "Guarda memoria de cálculo (coeficientes, fs, versión del motor) si el resultado alimenta un reporte o una decisión de parada.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "En ronda de planta nadie pide un nombre de filtro por moda: piden si el pico creció respecto al mes pasado y si es mecánico o eléctrico. El espectro antes y después del acondicionamiento responde eso.",
      vidaConsejo: "Anota rpm, punto de medida y fs en la misma hoja que la gráfica; sin contexto el pico no se defiende.",
      labGuia:
        "Escenario vibración: verás 1× mezclado con red. Prueba notch 60 Hz y mira si reaparece el pico de giro. Descarga memoria de cálculo si quieres archivar la corrida.",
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
      gancho: "El encoder habla a golpes; el variador puede ensuciar la línea al arrancar.",
      ritmoModulo: "Si la pantalla miente y el PLC no, mira el cable del encoder.",
      intro:
        "Un encoder entrega pulsos digitales o trenes con flancos rápidos. Su espectro es ancho: no es un solo tono. Filtrar mal significa perder flancos (cuentas tarde) o dejar ruido (cuentas de más).",
      secciones: [
        {
          titulo: "Por qué el espectro es ancho",
          parrafos: [
            "Un pulso rectangular contiene muchas frecuencias. En tiempo lo importante es la anchura y la inclinación del flanco.",
            "El PLC cuenta transiciones. Si el filtro redondea el flanco, la transición se detecta en otro instante y la velocidad calculada salta.",
          ],
        },
        {
          titulo: "FIR frente a IIR en conteo",
          parrafos: [
            "Si el instante del flanco es sagrado (posición, velocidad fina), prima un FIR de fase lineal: retrasa el tren pero no lo deforma.",
            "Si solo necesitas saber si hay actividad y tienes poca CPU, un IIR bien diseñado puede valer, aceptando distorsión de fase en las altas frecuencias.",
          ],
        },
        {
          titulo: "Arranque del VFD",
          parrafos: [
            "Al energizar el variador, corrientes de conmutación se acoplan por masa y cableado paralelo. El encoder parece fallar mientras el HMI sigue bien.",
            "Solución de oficio: separación, blindaje, filtros en entrada del PLC y revisar dónde se referencia la masa del sensor.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "El operador ve la máquina moverse bien; el programa de velocidad muestra valores locos. Casi siempre la vista debe ir al cable del encoder y al espectro de la línea, no a la animación de la pantalla.",
      vidaConsejo: "Graba un tramo de pocos segundos al arranque y compáralo con marcha estable: el defecto suele estar en el transitorio.",
      labGuia:
        "Escenario pulsos: mira el mini-gráfico y abre el laboratorio con FIR Hamming. Luego repite con IIR y observa si el flanco se redondea. Oye la señal si te ayuda a notar el ensuciamiento.",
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
      gancho: "AM, FM y FSK comparten la idea: una portadora y un mensaje que la modifica.",
      ritmoModulo: "La envolvente es lenta sobre una portadora más rápida; piensa así y no te pierdes.",
      intro:
        "En comunicaciones se modula para transmitir. En vibración, un rodamiento defectuoso puede modular una resonancia alta: el golpe no es un tono fijo, aparece como envolvente lenta sobre una frecuencia más alta.",
      secciones: [
        {
          titulo: "AM y la envolvente",
          parrafos: [
            "En AM la amplitud de la portadora sigue al mensaje. Si el índice de modulación no es exagerado, la envolvente recupera el mensaje rectificando y pasando un pasabajos.",
            "En el laboratorio de modulación ves mensaje, portadora modulada y envolvente recuperada para entender el mecanismo antes de verlo en vibración.",
          ],
        },
        {
          titulo: "FM y diagnóstico",
          parrafos: [
            "En FM la frecuencia instantánea se desplaza. En analizadores de vibración avanzados hay conceptos afines; aquí lo importante es reconocer que un pulso periódico puede modular otra banda.",
            "Demodular envolvente en vibración (rectificar la banda de interés y filtrar pasabajos) resalta golpes de rodamiento que en el registro crudo se pierden entre picos.",
          ],
        },
        {
          titulo: "FSK y PSK (visión)",
          parrafos: [
            "FSK cambia la frecuencia según el bit; PSK cambia la fase. Son la base de enlaces digitales industriales, no del ajuste de un notch.",
            "Este módulo las dibuja para cerrar el mapa mental de modulación que aparece en cursos de DSP y señales.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "Cuando el técnico experimentado habla de ver la envolvente, no está siendo poético: está aplicando rectificación y pasabajos sobre una banda donde espera golpes repetidos del rodamiento.",
      vidaConsejo: "La envolvente complementa el espectro; no reemplaza el notch de 60 Hz si la red sigue dominando.",
      labGuia:
        "Ve a la sección Modulación del menú: prueba AM con distinto índice y mira cómo se recupera la envolvente. Relaciona eso con rectificar y pasabajos en un registro de vibración filtrado por banda.",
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
