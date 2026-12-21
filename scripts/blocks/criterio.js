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
      labEscenario: "vibracion"