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
      titulo: "FIR: fase lineal y forma del pulso",
      foto: "chip",
      gancho:
        "Cuando un algoritmo debe filtrar ruido sin distorsionar de forma asimétrica los flancos de una señal digital o un pulso, un filtro FIR simétrico suele ser la primera opción.",
      intro:
        "Un filtro FIR (respuesta finita al impulso) calcula cada salida como una combinación lineal ponderada de la muestra actual y las N muestras anteriores de la entrada. Como no realimenta salidas pasadas, todos sus polos se ubican en el origen y el filtro resulta intrínsecamente estable para coeficientes finitos. Además, cuando sus coeficientes son simétricos, todas las componentes frecuenciales sufren el mismo retardo temporal (fase lineal): la forma del pulso se desplaza en bloque sin introducirse distorsión de fase asimétrica.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "Consideremos un tren de pulsos procedente de un encoder o un sensor digital acoplado al mismo equipo de planta, muestreado a fs = 2000 Hz. Cuando se requiere filtrado digital para atenuar ruido de alta frecuencia sobre ese registro, no basta con verificar cuánto baja el ruido en el espectro: también hay que cuidar que los flancos conserven su simetría para no desplazar de forma desigual los instantes de detección.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el análisis técnico corresponde a este caso de referencia.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "La ecuación en diferencias",
          parrafos: [
            "La salida de un filtro FIR de orden N (es decir, N + 1 coeficientes) se define como y[n] = b0·x[n] + b1·x[n−1] + … + bN·x[n−N]. En la expresión no aparece ningún término y[n−k], porque el filtro carece de realimentación.",
            "Esta estructura directa facilita la auditoría y la repetibilidad: al almacenar la lista exacta de coeficientes b, cualquier equipo que evalúe la misma aritmética obtiene la misma salida.",
          ],
        },
        {
          titulo: "Fase lineal y retardo de grupo",
          parrafos: [
            "Un pulso contiene múltiples armónicos superpuestos; si cada frecuencia se retrasa una cantidad de tiempo distinta, la forma de onda pierde simetría y el PLC puede detectar el cruce de umbral en otro instante.",
            "Conviene recordar que todo filtro pasabajos suaviza ligeramente las transiciones al limitar el ancho de banda, pero un FIR simétrico mantiene la simetría del flanco porque introduce un retardo de grupo constante igual a N/2 muestras. En tiempo, ese retardo equivale a N/(2·fs) segundos: como ejemplo ilustrativo, a fs = 2000 Hz, un filtro de orden N = 15 retrasa toda la señal 7,5 muestras, es decir, 3,75 ms.",
          ],
        },
        {
          titulo: "Diseño por ventanas y costo de orden",
          parrafos: [
            "Una técnica clásica para diseñar filtros FIR consiste en truncar la respuesta al impulso ideal mediante una función ventana: Hamming, Hann, Blackman o Kaiser. Cada ventana negocia dos variables opuestas: el ancho de la banda de transición (lóbulo principal) y la atenuación en la banda de rechazo (lóbulos laterales).",
            "Hamming suele servir como punto de partida equilibrado; Blackman reduce aún más los lóbulos laterales pero ensancha la transición y exige un orden mayor; Kaiser incorpora el parámetro β para ajustar ese compromiso de forma continua. No conviene subir el orden si el espectro y la señal ya cumplen la especificación, pues cada coeficiente adicional añade retardo y carga de cómputo.",
          ],
        },
      ],
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "El botón abre el escenario pulsos. Selecciona la familia FIR con ventana Hamming y observa el desplazamiento uniforme y la simetría del tren de pulsos. Prueba después un filtro IIR sobre el mismo registro para comparar visualmente la forma del flanco y el retardo. Si el instante exacto del flanco es crítico, prioriza FIR; si solo necesitas suprimir un tono de 60 Hz y la fase no es determinante, pasa al módulo IIR.",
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
      gancho:
        "Pocos coeficientes y una transición abrupta: el filtro IIR logra selectividad compacta incorporando salidas anteriores mediante realimentación.",
      intro:
        "Un filtro IIR (respuesta infinita al impulso) calcula cada nueva salida combinando tanto muestras de la entrada como valores previos de la propia salida. Gracias a esa realimentación puede alcanzar una atenuación pronunciada con un orden mucho menor que un FIR equivalente, lo que ahorra memoria y cómputo en microcontroladores o PLC. La contrapartida habitual es que su respuesta de fase no es lineal (el retardo varía con la frecuencia), por lo que suele elegirse cuando importa suprimir bandas o tonos concretos más que preservar la simetría exacta de un pulso.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "Retomamos la vibración del motor de 1800 rpm (30 Hz) contaminada con un tono de red en 60 Hz a fs = 2000 Hz. Cuando la fase no es crítica, un filtro notch IIR de orden 2 centrado en f0 = 60 Hz (por ejemplo, con Q = 12, cuyos polos quedan en |z| ≈ 0,9922 < 1) atenúa la interferencia con muy pocos cálculos, sin recurrir a un FIR largo.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el análisis técnico corresponde a este caso de referencia.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "Realimentación y polos",
          parrafos: [
            "Al incluir términos y[n−k] en la ecuación en diferencias, la función de transferencia del filtro incorpora polos además de ceros. Esa estructura recursiva permite que un Butterworth de orden 4 separe bandas con pocos coeficientes en un controlador industrial, aunque introduce un retardo de grupo que cambia según la frecuencia.",
          ],
        },
        {
          titulo: "Butterworth y Chebyshev I",
          parrafos: [
            "Ambas familias permiten diseñar filtros pasabajos, pasaaltos o pasabandas con distintas prioridades. El filtro Butterworth ofrece una respuesta de magnitud máximamente plana en la banda de paso y cae alrededor de −3 dB en la frecuencia de corte fc; es la referencia inicial cuando no se tolera rizado en la banda útil.",
            "Por su parte, el filtro Chebyshev Tipo I admite un rizado controlado en la banda de paso a cambio de lograr una transición más abrupta con el mismo orden, lo que resulta útil cuando la interferencia está muy próxima a la señal de interés.",
          ],
        },
        {
          titulo: "Notch, factor Q y estabilidad",
          parrafos: [
            "Un filtro notch (rechazabanda estrecho) coloca ceros sobre el círculo unitario a la frecuencia f0 para abrir un hueco localizado —por ejemplo, en 60 Hz— dejando casi intactas las frecuencias inferiores y superiores.",
            "Para un diseño causal, el filtro es estable (BIBO) si y solo si todos sus polos están estrictamente dentro del círculo unitario (|z| < 1). Al elevar mucho el factor de calidad Q, el ancho de banda se estrecha (BW ≈ f0/Q) y los polos se aproximan al borde |z| = 1: eso prolonga la respuesta transitoria («cantar» ante escalones o impulsos), aumenta la sensibilidad al redondeo numérico en procesadores de precisión finita y puede hacer que el filtro falle parcialmente la raya si la frecuencia real de red se desvía un poco de f0. El laboratorio dibuja polos y avisa si el diseño se sale del círculo unitario.",
          ],
        },
      ],
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "El botón del módulo abre primero el escenario tono. Configura la familia notch con f0 = 60 Hz, revisa el hueco en el diagrama de Bode y comprueba en el plano Z que todos los polos permanecen dentro de |z| < 1. Luego cambia manualmente al escenario vibración para verificar cómo se atenúa 60 Hz manteniendo casi intacto el pico de 30 Hz, y por último abre pulsos con el mismo filtro IIR para observar el efecto de la fase no lineal sobre los flancos.",
      labEscenario: "tono",
      quiz: [
        { p: "Butterworth en fc vale…", ok: 1, ops: ["0 dB", "−3 dB", "−40 dB"] },
        {
          p: "Un IIR causal es estable (BIBO) si…",
          ok: 0,
          ops: [
            "Todos los polos quedan estrictamente dentro de |z| = 1",
            "El orden es par",
            "La ventana es Hann",
          ],
        },
        { p: "Chebyshev I, frente a Butterworth…", ok: 2, ops: ["Siempre tiene fase lineal", "No tiene polos", "Riza la banda de paso y corta más seco"] },
      ],
    },
    {
      id: "vibracion",
      n: "05",
      titulo: "Vibración de motor",
      foto: "motor",
      gancho:
        "La componente 1× marca una vez por revolución y 2× suele asociarse a desalineación, acoplamiento u holgura; en un motor de 1800 rpm, el armónico 2× coincide en frecuencia con la red eléctrica de 60 Hz.",
      intro:
        "El análisis básico de vibración traduce la velocidad de rotación de rpm a hertz dividiendo entre 60 e identifica picos dominantes en el espectro. Sin embargo, en planta la interferencia de la red a 60 Hz y los armónicos del variador pueden superponerse a las firmas mecánicas del equipo. Por eso conviene registrar siempre rpm, punto de medida y fs junto con la gráfica, acondicionar primero la señal y luego interpretar los picos sobre una comparación antes y después del mismo registro.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "En un motor girando a 1800 rpm, la frecuencia fundamental es 1× = 1800 / 60 = 30 Hz, y su segundo armónico mecánico (2×) cae en 60 Hz, exactamente la misma frecuencia de la red eléctrica de 60 Hz. A escala lineal, si la interferencia eléctrica supera ampliamente al pico de 30 Hz, la componente del eje puede quedar visualmente oculta. Al aplicar un notch digital centrado en 60 Hz, se atenúa toda la energía en esa frecuencia —sea eléctrica o mecánica— para despejar la lectura de 30 Hz; el filtro por sí solo no distingue el origen de un tono exacto de 60 Hz.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el análisis numérico corresponde a este caso de referencia.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "De rpm a hertz y familias de picos",
          parrafos: [
            "La frecuencia de rotación se obtiene como Hz = rpm / 60. En vibración de maquinaria rotativa, el desbalanceo suele reflejarse principalmente en 1×, mientras que desalineación, problemas de acoplamiento u holguras suelen incrementar también 2× (y otros armónicos). Por su parte, defectos en rodamientos y engranajes suelen manifestarse en bandas más altas, con frecuencia como impactos repetitivos que modulan una resonancia estructural (tema del módulo 07).",
          ],
        },
        {
          titulo: "Coincidencia en 60 Hz y resolución espectral",
          parrafos: [
            "Dado que un filtro notch solo discrimina frecuencia y no origen físico, a 1800 rpm exactas atenúa tanto la red de 60 Hz como un eventual 2× mecánico. En motores de inducción bajo carga, el deslizamiento real suele situar el giro ligeramente por debajo de la velocidad síncrona —por ejemplo, entre 1770 y 1785 rpm (1× ≈ 29,5–29,75 Hz y 2× ≈ 59,0–59,5 Hz)—. Para distinguir 59,5 Hz de 60,0 Hz se necesita una resolución frecuencial Δf = fs / N suficientemente fina: mientras la corrida corta del laboratorio (500 muestras a 2000 Hz, 0,25 s) ofrece Δf = 4 Hz, resolver una separación de 0,5 Hz exige del orden de 2 s de registro (4000 muestras a 2000 Hz), además de pruebas complementarias como variar velocidad o comparar con el equipo desenergizado.",
          ],
        },
        {
          titulo: "Secuencia defendible de trabajo",
          parrafos: [
            "Un procedimiento auditable sigue cuatro pasos sobre el mismo archivo y la misma fs: 1) anotar rpm, punto y dirección de medida; 2) guardar el espectro crudo; 3) aplicar el filtro correspondiente (por ejemplo, notch en 60 Hz para despejar 30 Hz cuando la red domina); y 4) comparar antes y después conservando los coeficientes del filtro, fs, semilla (si es simulación) y versión del motor en la memoria de cálculo.",
          ],
        },
      ],
      cierre:
        "Anota siempre rpm, punto de medida y fs: lo defendible es la diferencia medida sobre el mismo registro, no una captura aislada ni el nombre de la familia del filtro.",
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "El botón abre el escenario vibracion con fs = 2000 Hz. Identifica 30 Hz y 60 Hz en el espectro crudo, aplica un notch en 60 Hz y compara antes y después en el mismo registro. Verifica que el pico de 30 Hz queda mejor definido y descarga la memoria de cálculo si quieres conservar los coeficientes y parámetros.",
      labEscenario: "vibracion",
      quiz: [
        { p: "1800 rpm equivalen a…", ok: 0, ops: ["30 Hz", "1800 Hz", "60 Hz"] },
        { p: "Si un tono de red en 60 Hz tapa 30 Hz…", ok: 1, ops: ["Subes fs a ciegas", "Pruebas un notch en 60 Hz", "Borras el CSV"] },
        { p: "La envolvente sirve para…", ok: 2, ops: ["Medir la deriva DC", "Diseñar Kaiser", "Ver golpes de rodamiento"] },
      ],
    },
    {
      id: "pulsos",
      n: "06",
      titulo: "Pulsos y variador",
      foto: "hmi",
      gancho:
        "Un encoder entrega un tren de pulsos de banda ancha; al arrancar un variador de velocidad, el ruido acoplado en esa línea suele provocar conteos falsos aunque el HMI aparente normalidad.",
      intro:
        "A diferencia de una vibración senoidal de 30 Hz, un tren de pulsos alterna entre niveles lógicos mediante transiciones rápidas cuya energía se distribuye en un ancho de banda amplio. En este escenario existen dos modos de fallo distintos al filtrar: dejar pasar picos de interferencia que generan flancos falsos (cuentas de más) o recortar en exceso y deformar asimétricamente la fase, desplazando los instantes de conmutación o atenuando pulsos estrechos.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "Consideremos el mismo motor a 1800 rpm equipado con un encoder conectado a una entrada rápida de PLC y alimentado junto a un variador de velocidad (VFD). Durante el arranque del variador, las corrientes de conmutación suelen acoplarse por referencia común de masa o cables paralelos, introduciendo pulsos espurios durante unos segundos mientras la pantalla general sigue mostrando operación normal. El objetivo es filtrar sin degradar la simetría de los flancos y acompañar el algoritmo con buenas prácticas de instalación.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el análisis técnico corresponde a este caso de referencia.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "El pulso no es una senoide",
          parrafos: [
            "Un pulso rectangular contiene múltiples armónicos superpuestos; en el dominio del tiempo, lo crítico para el PLC es la claridad del cruce de umbral en cada subida o bajada. Si el filtro recorta demasiada banda alta, el tiempo de subida aumenta; si además altera de forma desigual la fase de los distintos armónicos, el flanco pierde simetría y puede introducir error de tiempo o desfase entre canales (por ejemplo, en señales A/B en cuadratura).",
          ],
        },
        {
          titulo: "Criterio FIR frente a IIR en conteo",
          parrafos: [
            "Cuando importa la posición instantánea, la sincronía entre canales o la simetría de cada transición, suele preferirse un filtro FIR de fase lineal: introduce un retardo constante N/(2·fs) y desplaza el tren en bloque conservando la simetría del pulso (siempre que la frecuencia de corte no suavice en exceso las transiciones). Si solo se necesita verificar presencia de pulsos o velocidad promedio sobre muchos ciclos con recursos muy limitados de CPU, un IIR puede resultar suficiente aceptando su distorsión de fase.",
          ],
        },
        {
          titulo: "Interferencia en el arranque del variador",
          parrafos: [
            "Al energizar el VFD aparecen transitorios y armónicos de conmutación de alta frecuencia que pueden entrar en el rango de trabajo de la entrada digital o plegarse antes del ADC si no existe acondicionamiento previo. La solución de campo combina medidas físicas —separación física entre cables de potencia y señal, cable apantallado o par trenzado diferencial cuando el hardware lo admite y correcta puesta a tierra del blindaje evitando bucles de masa— con filtrado adecuado a la entrada del PLC. Registrar unos segundos durante la rampa de arranque permite detectar defectos que desaparecen en marcha estable.",
          ],
        },
      ],
      cierre:
        "Prioriza FIR de fase lineal cuando el instante o la simetría del flanco sean críticos; ante fallos intermitentes al arrancar el VFD, audita primero el cableado y el transitorio antes de culpar al filtro o al sensor.",
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "El botón abre el escenario pulsos. Selecciona primero un FIR con ventana Hamming y luego un IIR sobre el mismo tren de pulsos. Compara ambos resultados en el dominio del tiempo —no solo en el espectro— observando el retardo, el tiempo de subida y la simetría de los flancos.",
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
      gancho:
        "Un defecto incipiente en un rodamiento rara vez aparece como una raya limpia de baja frecuencia: suelen ser impactos periódicos que modulan una resonancia de alta frecuencia.",
      intro:
        "En comunicaciones, la modulación en amplitud (AM) utiliza una señal lenta (mensaje) para variar la amplitud de una portadora rápida. En diagnóstico mecánico ocurre un mecanismo análogo: los golpes repetitivos de una pista o elemento rodante picado excitan una banda de resonancia aguda cuya amplitud sube y baja al ritmo del fallo. El análisis de envolvente busca extraer ese ritmo lento sin confundirlo con tonos estacionarios como la red de 60 Hz.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "En un motor de 1800 rpm (30 Hz de giro) con daño localizado en un rodamiento, el espectro crudo suele estar poblado de energía de banda ancha y componentes eléctricas. Cuando una raya fuerte en 60 Hz domina la señal, primero debe tratarse la interferencia de red; el análisis de envolvente es una etapa distinta pensada para aislar impactos periódicos sobre una banda alta de resonancia, no un sustituto del notch.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el análisis técnico corresponde a este mecanismo físico.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "Cadena clásica de extracción de envolvente",
          parrafos: [
            "El procedimiento estándar consta de tres pasos seguidos de un ajuste básico antes del espectro: 1) aplicar un filtro pasabandas en la zona de alta frecuencia donde resuenan los impactos (dejando fuera 1× y componentes bajas); 2) demodular rectificando la señal (valor absoluto) o, como alternativa clásica de procesamiento digital, mediante la magnitud de la señal analítica obtenida con la transformada de Hilbert; y 3) aplicar un filtro pasabajos para conservar únicamente la variación lenta de amplitud. Como la rectificación introduce un nivel medio positivo (componente DC), conviene restar la media antes de calcular la FFT de la envolvente para evitar que ese pico oculte frecuencias de fallo cercanas a cero.",
          ],
        },
        {
          titulo: "Diferencia frente a FM, FSK y PSK",
          parrafos: [
            "Este módulo no aborda diseño de radioenlaces, pero conviene distinguir tres términos frecuentes en bibliografía de señales: en AM la información viaja en la amplitud (envolvente); en FM varía la frecuencia instantánea de la portadora; y en esquemas digitales como FSK o PSK los bits se codifican cambiando la frecuencia o la fase, respectivamente. Ninguna de esas modulaciones de transmisión sustituye el análisis de vibraciones ni el notch de red.",
          ],
        },
        {
          titulo: "Alcance de simulación en esta versión (1.0.0)",
          parrafos: [
            "En esta aplicación puedes consultar la vista Modulación (AM, FM, FSK y PSK) entrando desde Inicio mediante el botón «Ver modulación» (#mod); no aparece como pestaña en la barra superior. El motor DSP-ACOND 1.0.0 no incluye todavía un escenario sintético de impactos de rodamiento ni la cadena completa de demodulación de envolvente en el laboratorio. Al pulsar el botón de abajo se abre el escenario vibracion (30 Hz + 60 Hz), útil para repasar el paso previo de suprimir la interferencia de red antes de pasar a análisis avanzados.",
          ],
        },
      ],
      cierre:
        "Impacto periódico en banda alta → pasabandas + envolvente (rectificación o Hilbert) + pasabajos y resta de media. Tono estacionario de red → notch.",
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "Consulta primero la vista Modulación (#mod) desde Inicio para observar el comportamiento de AM frente a FM, FSK y PSK. Después, el botón de abajo abre el escenario vibracion (30 Hz + 60 Hz) como recordatorio del acondicionamiento previo frente a la red; ten presente que el motor 1.0.0 no simula todavía impactos de rodamiento ni el cálculo de envolvente en el laboratorio.",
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
      gancho:
        "Un catálogo ofrece decenas de familias de filtros; en ingeniería se defiende la regla aplicada, los parámetros declarados y la memoria reproducible, no una preferencia personal.",
      intro:
        "En textos clásicos como Discrete-Time Signal Processing se estudian múltiples arquitecturas, pero en planta la selección parte de restricciones concretas: frecuencia de muestreo (fs), banda útil, frecuencia de interferencia, exigencia de fase lineal y límite de orden o latencia. El selector de esta aplicación traduce esas entradas mediante reglas deterministas explícitas —sin IA generativa— e indica qué familias se descartan y por qué.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "Compara dos decisiones con la misma lógica determinista: en el Caso A —valores de arranque de la pestaña Elegir filtro: fs = 4000 Hz, señal útil 30 Hz, interferencia 60 Hz, escenario de red y sin fase lineal obligatoria—, las reglas recomiendan un notch IIR de orden 2 (Q = 12, latencia de referencia orden/fs = 0,50 ms, no retardo de grupo constante) y descartan filtros pasabajos largos innecesarios. En el Caso B —pulsos de encoder a fs = 2000 Hz, útil 40 Hz, interferencia 400 Hz y fase lineal obligatoria—, las reglas eligen un FIR con ventana Hamming (orden 15, fc ≈ 220 Hz, retardo de grupo exacto N/(2·fs) = 3,75 ms) y descartan las familias IIR por fase no lineal.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el criterio técnico se ejecuta con los datos declarados en la herramienta.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "Datos que conviene declarar",
          parrafos: [
            "Para que la selección sea auditable deben definirse la frecuencia de muestreo (fs, procedente del instrumento o del eje de tiempo de un CSV), la banda útil (por ejemplo, vibración por debajo de 500 Hz), la frecuencia de la perturbación (60 Hz, armónicos de VFD u otra interferencia dentro de Nyquist) y si la aplicación exige fase lineal. Cuando el PLC o microcontrolador impone un techo de cómputo o latencia, esa restricción también acota el orden admisible.",
          ],
        },
        {
          titulo: "Qué entrega la aplicación y qué queda guardado",
          parrafos: [
            "En la pestaña Elegir filtro se obtienen la familia recomendada, las reglas aplicadas y la lista de familias descartadas con su motivo; esa pantalla no calcula los coeficientes definitivos hasta trasladar el diseño al Laboratorio. Una vez calculado allí, el archivo descargable memoria-dsp-acond.json registra fs, semilla, duración del último instante (dur), coeficientes en secciones de segundo orden (SOS), polos, ceros, criterio de estabilidad, ecuación en diferencias, métricas rms y SNR (calculado frente a la señal limpia sintética), notas metodológicas y versión del motor (1.0.0), sin reloj de pared para preservar repetibilidad byte a byte.",
          ],
        },
        {
          titulo: "Alcance y límites explícitos",
          parrafos: [
            "Esta herramienta es un recurso determinista de estudio y análisis: no sustituye normas aplicables, hojas de datos del fabricante ni el criterio del responsable en planta; tampoco inventa fs ni unidades físicas de un CSV externo. Además, en la versión 1.0.0 no incluye todas las familias de la bibliografía avanzada (por ejemplo, filtros elípticos ni diseño óptimo equirrizado Parks-McClellan).",
          ],
        },
      ],
      cierre:
        "Declara los datos → verifica la regla y los descartes → calcula en el laboratorio → conserva el JSON con coeficientes, parámetros y versión del motor.",
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "Abre primero Elegir filtro con sus valores de arranque (Caso A: fs = 4000 Hz, red 60 Hz, fase lineal en no) y luego cambia al escenario pulsos con fs = 2000 Hz, útil 40 Hz, interferencia 400 Hz y fase lineal en sí. Lee los descartes, lleva el diseño al Laboratorio y descarga el JSON de memoria de cálculo para verificar su repetibilidad.",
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
