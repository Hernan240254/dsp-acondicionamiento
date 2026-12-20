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
      labEscenario: "tono"
