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
      labEscenario: "pulsos"
