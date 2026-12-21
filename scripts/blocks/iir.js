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
      labEscenario: "tono"