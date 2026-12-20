(function () {
  "use strict";

  /** Ajustes de la publicación exploratoria (el equipo actualiza el formulario y analítica cuando existan). */
  globalThis.ConfigPublicoDSP = {
    fase: "prueba-exploratoria",
    urlPublica: "https://hernan240254.github.io/dsp-acondicionamiento/",
    campana: "prueba-dsp-dec2026",
    /** Google Forms u otro: pegar URL cuando Hernán cree el formulario (ver docs/PRUEBA-EXPLORATORIA.md). */
    formularioOpinion: "",
    /** GoatCounter: código de sitio (opcional). Vacío = no se envía visitas a terceros. */
    goatCounter: "",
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