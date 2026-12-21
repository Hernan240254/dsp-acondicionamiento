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
      labEscenario: "pulsos"