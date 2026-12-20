    {
      id: "modulacion",
      n: "07",
      titulo: "Modulación y envolvente",
      foto: "engranajes",
      gancho: "AM, FM y FSK comparten la idea: una portadora y un mensaje que la modifica.",
      ritmoModulo: "La envolvente es lenta sobre una portadora más rápida; piensa así y no te pierdes.",
      intro:
        "En comunicaciones se modula para transmitir. En vibración, un rodamiento defectuoso puede modular una resonancia alta: el golpe no es un tono fijo, aparece como envolvente lenta sobre una frecuencia más alta.",
      secciones: [
        {
          titulo: "AM y la envolvente",
          parrafos: [
            "En AM la amplitud de la portadora sigue al mensaje. Si el índice de modulación no es exagerado, la envolvente recupera el mensaje rectificando y pasando un pasabajos.",
            "En el laboratorio de modulación ves mensaje, portadora modulada y envolvente recuperada para entender el mecanismo antes de verlo en vibración.",
          ],
        },
        {
          titulo: "FM y diagnóstico",
          parrafos: [
            "En FM la frecuencia instantánea se desplaza. En analizadores de vibración avanzados hay conceptos afines; aquí lo importante es reconocer que un pulso periódico puede modular otra banda.",
            "Demodular envolvente en vibración (rectificar la banda de interés y filtrar pasabajos) resalta golpes de rodamiento que en el registro crudo se pierden entre picos.",
          ],
        },
        {
          titulo: "FSK y PSK (visión)",
          parrafos: [
            "FSK cambia la frecuencia según el bit; PSK cambia la fase. Son la base de enlaces digitales industriales, no del ajuste de un notch.",
            "Este módulo las dibuja para cerrar el mapa mental de modulación que aparece en cursos de DSP y señales.",
          ],
        },
      ],
      cierre: "En resumen, lleva esta imagen mental al laboratorio cuando pulses Calcular.",
      vida:
        "Cuando el técnico experimentado habla de ver la envolvente, no está siendo poético: está aplicando rectificación y pasabajos sobre una banda donde espera golpes repetidos del rodamiento.",
      vidaConsejo: "La envolvente complementa el espectro; no reemplaza el notch de 60 Hz si la red sigue dominando.",
      labGuia:
        "Ve a la sección Modulación del menú: prueba AM con distinto índice y mira cómo se recupera la envolvente. Relaciona eso con rectificar y pasabajos en un registro de vibración filtrado por banda.",
      labEscenario: "vibracion"
