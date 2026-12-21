    {
      id: "modulacion",
      n: "07",
      titulo: "Modulación y envolvente",
      foto: "engranajes",
      gancho: "Un golpe de rodamiento no es una raya fija: monta un ritmo lento sobre un ruido más agudo.",
      ritmoModulo: "Envolvente = ritmo lento. Portadora = lo que vibra más rápido. Primero el caso de planta; AM es el dibujo del mismo mecanismo.",
      intro:
        "En radio, AM sirve para transmitir un mensaje. En vibración el «mensaje» puede ser el golpe periódico de un rodamiento y la «portadora» una resonancia alta. El golpe no aparece como 30 Hz limpio: aparece como una amplitud que sube y baja sobre una banda más aguda.",
      ejemplo:
        "Motor 1800 rpm (30 Hz de giro) con un rodamiento picado. El espectro crudo está lleno. Recortas una banda alta, rectificas (valor absoluto) y pasas un pasabajos: sale un ritmo lento (la envolvente) a la frecuencia de paso de bola o de jaula. Eso no sustituye el notch de 60 Hz: si la red tapa todo, primero quita la red.",
      secciones: [
        {
          titulo: "Cómo se saca la envolvente",
          parrafos: [
            "1) Filtra la banda donde esperas el golpeteo (alta, no el 1×). 2) Rectifica (valor absoluto). 3) Pasabajos: queda la variación lenta de amplitud.",
            "En AM de comunicaciones es lo mismo: la amplitud de la portadora sigue al mensaje. El menú Modulación dibuja mensaje, portadora y envolvente para ver el mecanismo sin el ruido de planta.",
          ],
        },
        {
          titulo: "Qué no es este módulo",
          parrafos: [
            "No es un curso de radio. FM (cambia la frecuencia) y FSK/PSK (bits en frecuencia o fase) están para no confundirlos con el notch ni con el 1× del motor.",
            "Si tu caso de hoy es solo 60 Hz tapando 30 Hz, vuelve al módulo de vibración. La envolvente es el siguiente paso, cuando el defecto es un golpe, no un tono de red.",
          ],
        },
      ],
      cierre: "Golpe periódico en banda alta → rectificar y pasabajos. Tono de red → notch. No mezclar los dos oficios.",
      vida:
        "«Ver la envolvente» en planta es esa cadena (banda + rectificar + pasabajos), no una metáfora.",
      vidaConsejo: "Si 60 Hz sigue dominando, la envolvente no milagra: primero el notch.",
      labGuia:
        "Abre Modulación y mira mensaje / portadora / envolvente. Después, en laboratorio, escenario vibración: quita 60 Hz y no esperes que el 1× sea el golpe del rodamiento.",
      labEscenario: "vibracion"