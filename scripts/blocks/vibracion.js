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
      labEscenario: "vibracion"
