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
      labEscenario: "pulsos"