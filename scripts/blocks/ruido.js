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
      labEscenario: "vibracion"