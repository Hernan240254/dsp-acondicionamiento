    {
      id: "modulacion",
      n: "07",
      titulo: "Modulación y envolvente",
      foto: "engranajes",
      gancho:
        "Un defecto incipiente en un rodamiento rara vez aparece como una raya limpia de baja frecuencia: suelen ser impactos periódicos que modulan una resonancia de alta frecuencia.",
      intro:
        "En comunicaciones, la modulación en amplitud (AM) utiliza una señal lenta (mensaje) para variar la amplitud de una portadora rápida. En diagnóstico mecánico ocurre un mecanismo análogo: los golpes repetitivos de una pista o elemento rodante picado excitan una banda de resonancia aguda cuya amplitud sube y baja al ritmo del fallo. El análisis de envolvente busca extraer ese ritmo lento sin confundirlo con tonos estacionarios como la red de 60 Hz.",
      secciones: [
        {
          titulo: "Caso de referencia de este módulo",
          parrafos: [
            "En un motor de 1800 rpm (30 Hz de giro) con daño localizado en un rodamiento, el espectro crudo suele estar poblado de energía de banda ancha y componentes eléctricas. Cuando una raya fuerte en 60 Hz domina la señal, primero debe tratarse la interferencia de red; el análisis de envolvente es una etapa distinta pensada para aislar impactos periódicos sobre una banda alta de resonancia, no un sustituto del notch.",
          ],
          nota:
            "El material audiovisual siguiente ilustra el entorno industrial; el análisis técnico corresponde a este mecanismo físico.",
        },
      ],
      seccionesPostPlanta: [
        {
          titulo: "Cadena clásica de extracción de envolvente",
          parrafos: [
            "El procedimiento estándar consta de tres pasos seguidos de un ajuste básico antes del espectro: 1) aplicar un filtro pasabandas en la zona de alta frecuencia donde resuenan los impactos (dejando fuera 1× y componentes bajas); 2) demodular rectificando la señal (valor absoluto) o, como alternativa clásica de procesamiento digital, mediante la magnitud de la señal analítica obtenida con la transformada de Hilbert; y 3) aplicar un filtro pasabajos para conservar únicamente la variación lenta de amplitud. Como la rectificación introduce un nivel medio positivo (componente DC), conviene restar la media antes de calcular la FFT de la envolvente para evitar que ese pico oculte frecuencias de fallo cercanas a cero.",
          ],
        },
        {
          titulo: "Diferencia frente a FM, FSK y PSK",
          parrafos: [
            "Este módulo no aborda diseño de radioenlaces, pero conviene distinguir tres términos frecuentes en bibliografía de señales: en AM la información viaja en la amplitud (envolvente); en FM varía la frecuencia instantánea de la portadora; y en esquemas digitales como FSK o PSK los bits se codifican cambiando la frecuencia o la fase, respectivamente. Ninguna de esas modulaciones de transmisión sustituye el análisis de vibraciones ni el notch de red.",
          ],
        },
        {
          titulo: "Alcance de simulación en esta versión (1.0.0)",
          parrafos: [
            "En esta aplicación puedes consultar la vista Modulación (AM, FM, FSK y PSK) entrando desde Inicio mediante el botón «Ver modulación» (#mod); no aparece como pestaña en la barra superior. El motor DSP-ACOND 1.0.0 no incluye todavía un escenario sintético de impactos de rodamiento ni la cadena completa de demodulación de envolvente en el laboratorio. Al pulsar el botón de abajo se abre el escenario vibracion (30 Hz + 60 Hz), útil para repasar el paso previo de suprimir la interferencia de red antes de pasar a análisis avanzados.",
          ],
        },
      ],
      cierre:
        "Impacto periódico en banda alta → pasabandas + envolvente (rectificación o Hilbert) + pasabajos y resta de media. Tono estacionario de red → notch.",
      labTitulo: "Lo que registra el instrumento",
      labGuia:
        "Consulta primero la vista Modulación (#mod) desde Inicio para observar el comportamiento de AM frente a FM, FSK y PSK. Después, el botón de abajo abre el escenario vibracion (30 Hz + 60 Hz) como recordatorio del acondicionamiento previo frente a la red; ten presente que el motor 1.0.0 no simula todavía impactos de rodamiento ni el cálculo de envolvente en el laboratorio.",
      labEscenario: "vibracion"