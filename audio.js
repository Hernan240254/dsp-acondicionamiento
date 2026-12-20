(function () {
  "use strict";
  let ctx = null;
  let fuente = null;

  function ac() {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!ctx) ctx = new C();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function cortar() {
    if (fuente) {
      try {
        fuente.stop();
      } catch {
        /* ya parado */
      }
      fuente = null;
    }
  }

  function reproducir(muestras, fs) {
    const a = ac();
    if (!a || !muestras || !muestras.length) return false;
    cortar();
    const destFs = a.sampleRate;
    const dur = muestras.length / fs;
    const n = Math.max(1, Math.round(dur * destFs));
    const buf = a.createBuffer(1, n, destFs);
    const ch = buf.getChannelData(0);
    let pico = 1e-6;
    for (let i = 0; i < muestras.length; i++) pico = Math.max(pico, Math.abs(muestras[i]));
    for (let i = 0; i < n; i++) {
      const x = (i / destFs) * fs;
      const i0 = Math.min(muestras.length - 1, Math.floor(x));
      const i1 = Math.min(muestras.length - 1, i0 + 1);
      const f = x - i0;
      ch[i] = ((1 - f) * muestras[i0] + f * muestras[i1]) / pico * 0.28;
    }
    fuente = a.createBufferSource();
    fuente.buffer = buf;
    fuente.connect(a.destination);
    fuente.start();
    return true;
  }

  globalThis.AudioDSP = { reproducir, cortar };
})();
