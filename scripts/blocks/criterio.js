    {
      id: "criterio",
      n: "08",
      titulo: "Elegir el filtro con regla",
      foto: "taller",
      gancho: "El catálogo es grande; lo que se defiende es la regla y los números, no el nombre de moda.",
      ritmoModulo: "El selector aplica reglas fijas. Tú pones fs, rpm y si el flanco importa.",
      intro:
        "En el libro hay decenas de familias. En planta entras con datos: fs, qué banda te importa, qué frecuencia molesta, si la fase del pulso cuenta, cuánto orden aguanta el micro. El selector de esta app usa esas reglas y dice qué descarta y por qué.",
      ejemplo:
        "Caso A — vibración 1800 rpm, fs = 2000 Hz, problema en 60 Hz, fase no crítica → notch IIR. Caso B — encoder, mismos 2000 Hz, el flanco no puede deformarse → FIR, y se descartan IIR/notch por fase. Abre Elegir filtro, prueba A y B, y lee la lista de descartes.",
      secciones: [
        {
          titulo: "Datos que tienes que declarar",
          parrafos: [
            "fs (instrumento o CSV). Banda útil (p. ej. vibración por debajo de 500 Hz). Frecuencia del problema (60 Hz, peine del VFD…). Si el flanco es sagrado, marca fase lineal.",
            "Orden o latencia máxima si el PLC o el lazo tienen techo de CPU o de retardo.",
          ],
        },
        {
          titulo: "Qué sale (y se puede repetir)",
          parrafos: [
            "Recomendación + reglas usadas + familias descartadas con motivo corto. Eso es lo que pegas en un informe de estudio.",
            "La memoria de cálculo guarda coeficientes, ecuación, SNR estimado y versión del motor para repetir el número más adelante.",
          ],
        },
        {
          titulo: "Qué no hace",
          parrafos: [
            "No sustituye la norma del fabricante ni al responsable en planta. No inventa fs ni las unidades de tu CSV.",
            "No incluye todas las familias (p. ej. elípticos o Parks-McClellan en esta versión). No promete un diseño que el motor no calcula.",
          ],
        },
      ],
      cierre: "Declara el caso → lee descarte → lleva el filtro al laboratorio y mira SNR antes/después.",
      vida:
        "La pregunta es: por qué este y no el otro. Si la respuesta es «me gusta», no defiendes una parada.",
      vidaConsejo: "Selector → laboratorio → SNR antes/después → JSON de memoria.",
      labGuia:
        "En Elegir filtro: primero red 60 Hz sin exigir fase lineal; después pulsos exigiendo fase lineal. Compara qué se descarta. Abre el laboratorio con esa familia.",
      labEscenario: "vibracion"