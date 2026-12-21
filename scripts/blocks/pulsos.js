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
      labEscenario: "pulsos"