(function () {
  "use strict";

  /** Configuración pública: enlace canónico, formulario de utilidad y visitas agregadas (opcional). */
  globalThis.ConfigPublicoDSP = {
    urlPublica: "https://hernan240254.github.io/dsp-acondicionamiento/",
    /** Mostrar aviso en inicio y sección de opinión en Uso. */
    escuchaActiva: true,
    campana: "dsp-acond-escucha-2026",
    /** Google Forms: «cualquier persona con el vínculo». */
    formularioOpinion:
      "https://docs.google.com/forms/d/1E_EYdhIjm_KPtvqEeF8Lqvx90i9zbFyKYDExUIorpX8/viewform",
    /** GoatCounter: código de sitio (vacío = no se envían visitas a terceros). Ver docs/PRUEBA-EXPLORATORIA.md */
    goatCounter: "hernan-dsp-acond",
    cuentasPublicas: false,
  };

  globalThis.ConfigPublicoDSP.enlaceConUtm = function (medium) {
    const base = globalThis.ConfigPublicoDSP.urlPublica.replace(/\/?$/, "/");
    const q = new URLSearchParams({
      utm_source: "hernan",
      utm_medium: medium,
      utm_campaign: globalThis.ConfigPublicoDSP.campana,
    });
    return `${base}?${q.toString()}`;
  };
})();