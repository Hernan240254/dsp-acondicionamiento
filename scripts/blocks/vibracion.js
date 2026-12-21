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
      labEscenario: "vibracion"