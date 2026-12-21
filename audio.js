(function () {
  "use strict";
  let ctx = null;
  let fuente = null;
  let audioEl = null;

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
    if (audioEl) {
      try {
        audioEl.pause();
        audioEl.currentTime = 0;
      } catch {
        /* ya parado */
      }
      audioEl = null;
    }
  }

  function reproducirArchivo(url) {
    cortar();
    if (audioEl) {
      audioEl.pause();
      audioEl = null;
    }
    if (!url) return false;
    audioEl = new Audio(url);
    audioEl.play().catch(() => {});
    return true;
  }

  function extenderMuestras(muestras, fs, opts) {
    if (!opts || !opts.duracionMin || !fs) return muestras;
    const d0 = muestras.length / fs;
    if (d0 >= opts.duracionMin - 1e-6) return muestras;
    const rep = Math.min(12, Math.max(1, Math.ceil(opts.duracionMin / d0)));
    if (rep <= 1) return muestras;
    const out = new Array(rep * muestras.length);
    for (let r = 0; r < rep; r++) {
      for (let i = 0; i < muestras.length; i++) out[r * muestras.length + i] = muestras[i];
    }
    return out;
  }

  function reproducir(muestras, fs, opts) {
    const a = ac();
    if (!muestras || !muestras.length) return false;
    const data = extenderMuestras(muestras, fs, opts);
    if (!a) return false;
    cortar();
    const destFs = a.sampleRate;
    const dur = data.length / fs;
    const n = Math.max(1, Math.round(dur * destFs));
    const buf = a.createBuffer(1, n, destFs);
    const ch = buf.getChannelData(0);
    let pico = 1e-6;
    for (let i = 0; i < data.length; i++) pico = Math.max(pico, Math.abs(data[i]));
    for (let i = 0; i < n; i++) {
      const x = (i / destFs) * fs;
      const i0 = Math.min(data.length - 1, Math.floor(x));
      const i1 = Math.min(data.length - 1, i0 + 1);
      const f = x - i0;
      ch[i] = ((1 - f) * data[i0] + f * data[i1]) / pico * 0.28;
    }
    fuente = a.createBufferSource();
    fuente.buffer = buf;
    fuente.connect(a.destination);
    fuente.start();
    return true;
  }

  globalThis.AudioDSP = { reproducir, reproducirArchivo, cortar };
})();
