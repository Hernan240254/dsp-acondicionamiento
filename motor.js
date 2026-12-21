/**
 * Motor DSP determinista — DSP-ACOND v1.0.0
 * La UI no inventa coeficientes, SNR ni recomendaciones.
 * Mismos parámetros + misma semilla → mismos números.
 */
(function (root) {
  "use strict";

  const VERSION = "1.0.0";
  const EPS = 1e-15;

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gauss(rng) {
    let u = 0;
    let v = 0;
    while (u === 0) u = rng();
    while (v === 0) v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function linspaceN(n) {
    const x = new Array(n);
    for (let i = 0; i < n; i++) x[i] = i;
    return x;
  }

  function zeros(n) {
    return new Array(n).fill(0);
  }

  function clone(a) {
    return a.slice();
  }

  function energia(x) {
    let s = 0;
    for (let i = 0; i < x.length; i++) s += x[i] * x[i];
    return s;
  }

  function rms(x) {
    return Math.sqrt(energia(x) / Math.max(1, x.length));
  }

  function media(x) {
    let s = 0;
    for (let i = 0; i < x.length; i++) s += x[i];
    return s / Math.max(1, x.length);
  }

  function snrDb(limpia, medida) {
    const n = Math.min(limpia.length, medida.length);
    let ps = 0;
    let pn = 0;
    for (let i = 0; i < n; i++) {
      ps += limpia[i] * limpia[i];
      const e = medida[i] - limpia[i];
      pn += e * e;
    }
    if (pn < EPS) return 120;
    if (ps < EPS) return -120;
    return 10 * Math.log10(ps / pn);
  }

  function siguientePot2(n) {
    let p = 1;
    while (p < n) p <<= 1;
    return p;
  }

  function fft(reIn, imIn) {
    const n0 = reIn.length;
    const n = siguientePot2(n0);
    const re = zeros(n);
    const im = zeros(n);
    for (let i = 0; i < n0; i++) {
      re[i] = reIn[i];
      im[i] = imIn ? imIn[i] : 0;
    }
    let j = 0;
    for (let i = 1; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        const tr = re[i];
        re[i] = re[j];
        re[j] = tr;
        const ti = im[i];
        im[i] = im[j];
        im[j] = ti;
      }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = (-2 * Math.PI) / len;
      const wlenRe = Math.cos(ang);
      const wlenIm = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let wRe = 1;
        let wIm = 0;
        for (let k = 0; k < len / 2; k++) {
          const uRe = re[i + k];
          const uIm = im[i + k];
          const vRe = re[i + k + len / 2] * wRe - im[i + k + len / 2] * wIm;
          const vIm = re[i + k + len / 2] * wIm + im[i + k + len / 2] * wRe;
          re[i + k] = uRe + vRe;
          im[i + k] = uIm + vIm;
          re[i + k + len / 2] = uRe - vRe;
          im[i + k + len / 2] = uIm - vIm;
          const nWre = wRe * wlenRe - wIm * wlenIm;
          wIm = wRe * wlenIm + wIm * wlenRe;
          wRe = nWre;
        }
      }
    }
    return { re, im, n };
  }

  function espectro(x, fs) {
    const w = hann(x.length);
    const xw = x.map((v, i) => v * w[i]);
    const { re, im, n } = fft(xw);
    const mitad = Math.floor(n / 2);
    const bins = [];
    let pot = 0;
    for (let k = 0; k <= mitad; k++) {
      const mag = Math.hypot(re[k], im[k]) / n;
      const f = (k * fs) / n;
      bins.push({ f, mag, t: f, y: mag });
      pot += mag * mag;
    }
    return { bins, nFft: n, potencia: pot };
  }

  function parsevalOk(x) {
    const { re, im, n } = fft(x);
    const t = energia(x);
    let f = 0;
    for (let k = 0; k < n; k++) f += re[k] * re[k] + im[k] * im[k];
    f /= n;
    const escala = Math.max(t, 1e-12);
    return Math.abs(t - f) / escala < 1e-8;
  }

  function besselI0(x) {
    let sum = 1;
    let term = 1;
    const y = (x * x) / 4;
    for (let k = 1; k < 40; k++) {
      term *= y / (k * k);
      sum += term;
      if (term < 1e-12 * sum) break;
    }
    return sum;
  }

  function ventana(tipo, n, beta) {
    const w = new Array(n);
    const m = n - 1;
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / m;
      if (tipo === "rect") w[i] = 1;
      else if (tipo === "hann") w[i] = 0.5 - 0.5 * Math.cos(a);
      else if (tipo === "hamming") w[i] = 0.54 - 0.46 * Math.cos(a);
      else if (tipo === "blackman") w[i] = 0.42 - 0.5 * Math.cos(a) + 0.08 * Math.cos(2 * a);
      else if (tipo === "kaiser") {
        const t = (2 * i) / m - 1;
        const b = beta == null ? 5 : beta;
        w[i] = besselI0(b * Math.sqrt(Math.max(0, 1 - t * t))) / besselI0(b);
      } else w[i] = 0.54 - 0.46 * Math.cos(a);
    }
    return w;
  }

  function hann(n) {
    return ventana("hann", n);
  }

  function sinc(x) {
    if (Math.abs(x) < 1e-12) return 1;
    return Math.sin(Math.PI * x) / (Math.PI * x);
  }

  function disenarFir(opts) {
    const fs = opts.fs;
    const tipo = opts.tipo || "pasabajos";
    const orden = Math.max(4, Math.min(128, opts.orden | 0));
    const n = orden + 1;
    const vent = opts.ventana || "hamming";
    const w = ventana(vent, n, opts.beta);
    const m = (n - 1) / 2;
    const f1 = (opts.fc || opts.fc1 || 0.1 * fs) / fs;
    const f2 = (opts.fc2 || 0.3 * fs) / fs;
    const h = new Array(n);
    for (let i = 0; i < n; i++) {
      const k = i - m;
      let hd = 0;
      if (tipo === "pasabajos") hd = 2 * f1 * sinc(2 * f1 * k);
      else if (tipo === "pasaaltos") hd = sinc(k) - 2 * f1 * sinc(2 * f1 * k);
      else if (tipo === "pasabanda") hd = 2 * f2 * sinc(2 * f2 * k) - 2 * f1 * sinc(2 * f1 * k);
      else if (tipo === "rechazabanda") hd = sinc(k) - (2 * f2 * sinc(2 * f2 * k) - 2 * f1 * sinc(2 * f1 * k));
      else hd = 2 * f1 * sinc(2 * f1 * k);
      h[i] = hd * w[i];
    }
    if (tipo === "pasabajos" || tipo === "rechazabanda") {
      const s = h.reduce((a, b) => a + b, 0);
      if (Math.abs(s) > EPS) for (let i = 0; i < n; i++) h[i] /= s;
    } else if (tipo === "pasaaltos") {
      const ny = h.reduce((a, b, i) => a + b * (i % 2 === 0 ? 1 : -1), 0);
      if (Math.abs(ny) > EPS) for (let i = 0; i < n; i++) h[i] /= ny;
    }
    return {
      familia: "FIR",
      tipo,
      ventana: vent,
      orden,
      fs,
      fc: opts.fc || opts.fc1,
      fc2: opts.fc2,
      b: h,
      a: [1],
      faseLineal: true,
    };
  }

  function cMul(a, b) {
    return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
  }
  function cDiv(a, b) {
    const d = b.re * b.re + b.im * b.im;
    return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
  }
  function cAdd(a, b) {
    return { re: a.re + b.re, im: a.im + b.im };
  }
  function cSub(a, b) {
    return { re: a.re - b.re, im: a.im - b.im };
  }

  function bilinearPolo(p, fs) {
    const T = 1 / fs;
    const num = { re: 1 + (p.re * T) / 2, im: (p.im * T) / 2 };
    const den = { re: 1 - (p.re * T) / 2, im: -(p.im * T) / 2 };
    return cDiv(num, den);
  }

  function polosButterworth(n) {
    const poles = [];
    for (let k = 0; k < n; k++) {
      const theta = (Math.PI * (2 * k + 1 + n)) / (2 * n);
      poles.push({ re: Math.cos(theta), im: Math.sin(theta) });
    }
    return poles.filter((p) => p.re < -1e-12);
  }

  function polosCheby1(n, rippleDb) {
    const eps = Math.sqrt(Math.pow(10, rippleDb / 10) - 1);
    const mu = Math.asinh(1 / eps) / n;
    const poles = [];
    for (let k = 0; k < n; k++) {
      const theta = ((2 * k + 1) * Math.PI) / (2 * n);
      poles.push({
        re: -Math.sinh(mu) * Math.sin(theta),
        im: Math.cosh(mu) * Math.cos(theta),
      });
    }
    return poles.filter((p) => p.re < -1e-12);
  }

  function prewarp(fc, fs) {
    return 2 * fs * Math.tan((Math.PI * fc) / fs);
  }

  function paresConjugados(poles) {
    const usados = new Array(poles.length).fill(false);
    const pares = [];
    for (let i = 0; i < poles.length; i++) {
      if (usados[i]) continue;
      const p = poles[i];
      if (Math.abs(p.im) < 1e-10) {
        pares.push({ real: true, p });
        usados[i] = true;
        continue;
      }
      let hallado = -1;
      for (let j = i + 1; j < poles.length; j++) {
        if (!usados[j] && Math.abs(poles[j].re - p.re) < 1e-8 && Math.abs(poles[j].im + p.im) < 1e-8) {
          hallado = j;
          break;
        }
      }
      usados[i] = true;
      if (hallado >= 0) usados[hallado] = true;
      pares.push({ real: false, p: { re: p.re, im: Math.abs(p.im) } });
    }
    return pares;
  }

  function seccionDesdePar(par, fs, analogGain) {
    if (par.real) {
      const pz = bilinearPolo(par.p, fs);
      const b0 = analogGain;
      return {
        b: [b0, b0, 0],
        a: [1, -pz.re, 0],
        polos: [pz],
        ceros: [{ re: -1, im: 0 }],
      };
    }
    const p = par.p;
    const pc = { re: p.re, im: -p.im };
    const z1 = bilinearPolo(p, fs);
    const z2 = bilinearPolo(pc, fs);
    const a1 = -(z1.re + z2.re);
    const a2 = z1.re * z1.re + z1.im * z1.im;
    return {
      b: [1, 2, 1],
      a: [1, a1, a2],
      polos: [z1, { re: z2.re, im: z2.im }],
      ceros: [
        { re: -1, im: 0 },
        { re: -1, im: 0 },
      ],
    };
  }

  function gananciaDcSos(sos) {
    let g = 1;
    for (const s of sos) {
      const num = s.b[0] + s.b[1] + s.b[2];
      const den = s.a[0] + s.a[1] + s.a[2];
      g *= num / den;
    }
    return g;
  }

  function gananciaNyquistSos(sos) {
    let g = 1;
    for (const s of sos) {
      const num = s.b[0] - s.b[1] + s.b[2];
      const den = s.a[0] - s.a[1] + s.a[2];
      g *= num / den;
    }
    return g;
  }

  function disenarIir(opts) {
    const fs = opts.fs;
    const tipo = opts.tipo || "pasabajos";
    const familia = opts.familia || "butterworth";
    const orden = Math.max(1, Math.min(8, opts.orden | 0));
    const fc = opts.fc || 0.1 * fs;
    const ripple = opts.rippleDb == null ? 0.5 : opts.rippleDb;

    if (tipo === "notch" || familia === "notch") {
      return disenarNotch({ fs, f0: opts.f0 || fc, Q: opts.Q || 12 });
    }

    const wc = prewarp(tipo === "pasaaltos" ? fc : fc, fs);
    let poles = familia === "chebyshev1" ? polosCheby1(orden, ripple) : polosButterworth(orden);
    poles = poles.map((p) => ({ re: p.re * wc, im: p.im * wc }));

    if (tipo === "pasaaltos") {
      poles = poles.map((p) => {
        const d = p.re * p.re + p.im * p.im;
        return { re: (wc * p.re) / d, im: (-wc * p.im) / d };
      });
    }

    const pares = paresConjugados(poles);
    const sos = [];
    for (const par of pares) {
      const analogP = par.real ? par.p : par.p;
      if (tipo === "pasaaltos") {
        const sec = seccionPasaAltos(par, fs);
        sos.push(sec);
      } else {
        sos.push(seccionDesdePar(par, fs, 1));
      }
    }

    if (tipo === "pasabajos") {
      const g = gananciaDcSos(sos);
      if (Math.abs(g) > EPS) {
        sos[0].b = sos[0].b.map((v) => v / g);
      }
    } else if (tipo === "pasaaltos") {
      const g = gananciaNyquistSos(sos);
      if (Math.abs(g) > EPS) {
        sos[0].b = sos[0].b.map((v) => v / g);
      }
    }

    const polos = [];
    const ceros = [];
    sos.forEach((s) => {
      polos.push(...s.polos);
      ceros.push(...s.ceros);
    });

    return {
      familia: familia === "chebyshev1" ? "IIR Chebyshev I" : "IIR Butterworth",
      tipo,
      orden,
      fs,
      fc,
      rippleDb: familia === "chebyshev1" ? ripple : 0,
      sos,
      b: null,
      a: null,
      polos,
      ceros,
      faseLineal: false,
    };
  }

  function seccionPasaAltos(par, fs) {
    if (par.real) {
      const pz = bilinearPolo(par.p, fs);
      return {
        b: [1, -1, 0],
        a: [1, -pz.re, 0],
        polos: [pz],
        ceros: [{ re: 1, im: 0 }],
      };
    }
    const p = par.p;
    const pc = { re: p.re, im: -p.im };
    const z1 = bilinearPolo(p, fs);
    const z2 = bilinearPolo(pc, fs);
    const a1 = -(z1.re + z2.re);
    const a2 = z1.re * z1.re + z1.im * z1.im;
    return {
      b: [1, -2, 1],
      a: [1, a1, a2],
      polos: [z1, z2],
      ceros: [
        { re: 1, im: 0 },
        { re: 1, im: 0 },
      ],
    };
  }

  function disenarNotch({ fs, f0, Q }) {
    const w0 = (2 * Math.PI * f0) / fs;
    const alpha = Math.sin(w0) / (2 * Q);
    const b0 = 1;
    const b1 = -2 * Math.cos(w0);
    const b2 = 1;
    const a0 = 1 + alpha;
    const a1 = -2 * Math.cos(w0);
    const a2 = 1 - alpha;
    const b = [b0 / a0, b1 / a0, b2 / a0];
    const a = [1, a1 / a0, a2 / a0];
    const disc = a[1] * a[1] - 4 * a[2];
    let polos;
    if (disc >= 0) {
      polos = [
        { re: (-a[1] + Math.sqrt(disc)) / 2, im: 0 },
        { re: (-a[1] - Math.sqrt(disc)) / 2, im: 0 },
      ];
    } else {
      polos = [
        { re: -a[1] / 2, im: Math.sqrt(-disc) / 2 },
        { re: -a[1] / 2, im: -Math.sqrt(-disc) / 2 },
      ];
    }
    const zc = Math.cos(w0);
    const zs = Math.sin(w0);
    return {
      familia: "IIR notch",
      tipo: "notch",
      orden: 2,
      fs,
      fc: f0,
      f0,
      Q,
      sos: [{ b, a, polos, ceros: [{ re: zc, im: zs }, { re: zc, im: -zs }] }],
      polos,
      ceros: [
        { re: zc, im: zs },
        { re: zc, im: -zs },
      ],
      faseLineal: false,
    };
  }

  function aplicarFir(x, b) {
    const y = zeros(x.length);
    for (let n = 0; n < x.length; n++) {
      let acc = 0;
      for (let k = 0; k < b.length; k++) {
        const i = n - k;
        if (i >= 0) acc += b[k] * x[i];
      }
      y[n] = acc;
    }
    return y;
  }

  function aplicarBiquad(x, b, a) {
    const y = zeros(x.length);
    let x1 = 0;
    let x2 = 0;
    let y1 = 0;
    let y2 = 0;
    for (let n = 0; n < x.length; n++) {
      const yn = b[0] * x[n] + b[1] * x1 + b[2] * x2 - a[1] * y1 - a[2] * y2;
      y[n] = yn;
      x2 = x1;
      x1 = x[n];
      y2 = y1;
      y1 = yn;
    }
    return y;
  }

  function aplicarFiltro(x, filtro) {
    if (filtro.b && filtro.a && filtro.a.length === 1) return aplicarFir(x, filtro.b);
    if (filtro.sos) {
      let y = clone(x);
      for (const s of filtro.sos) y = aplicarBiquad(y, s.b, s.a);
      return y;
    }
    return clone(x);
  }

  function respuestaFreq(filtro, nPts) {
    const fs = filtro.fs;
    const n = nPts || 256;
    const mag = [];
    const fase = [];
    const ptsMag = [];
    const ptsFase = [];
    for (let i = 0; i < n; i++) {
      const f = (i * (fs / 2)) / (n - 1);
      const w = (2 * Math.PI * f) / fs;
      let re = 1;
      let im = 0;
      const applyZ = (b, a) => {
        const z1re = Math.cos(-w);
        const z1im = Math.sin(-w);
        const z2re = Math.cos(-2 * w);
        const z2im = Math.sin(-2 * w);
        const numRe = b[0] + b[1] * z1re + (b[2] || 0) * z2re;
        const numIm = b[1] * z1im + (b[2] || 0) * z2im;
        const denRe = a[0] + a[1] * z1re + (a[2] || 0) * z2re;
        const denIm = a[1] * z1im + (a[2] || 0) * z2im;
        const h = cDiv({ re: numRe, im: numIm }, { re: denRe, im: denIm });
        const nre = re * h.re - im * h.im;
        im = re * h.im + im * h.re;
        re = nre;
      };
      if (filtro.b && filtro.a && filtro.a.length === 1) {
        let numRe = 0;
        let numIm = 0;
        for (let k = 0; k < filtro.b.length; k++) {
          numRe += filtro.b[k] * Math.cos(-w * k);
          numIm += filtro.b[k] * Math.sin(-w * k);
        }
        re = numRe;
        im = numIm;
      } else if (filtro.sos) {
        for (const s of filtro.sos) applyZ(s.b, s.a);
      }
      const m = Math.hypot(re, im);
      const db = 20 * Math.log10(Math.max(m, 1e-12));
      const ph = Math.atan2(im, re);
      mag.push(db);
      fase.push(ph);
      ptsMag.push({ t: f, y: db, f, mag: db });
      ptsFase.push({ t: f, y: ph, f, mag: ph });
    }
    return { mag, fase, ptsMag, ptsFase, fs };
  }

  function retardoGrupo(filtro) {
    const r = respuestaFreq(filtro, 256);
    const tau = [];
    for (let i = 1; i < r.fase.length; i++) {
      let d = r.fase[i] - r.fase[i - 1];
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      const df = r.ptsMag[i].f - r.ptsMag[i - 1].f;
      const dw = 2 * Math.PI * df;
      tau.push({ t: r.ptsMag[i].f, y: dw === 0 ? 0 : -d / dw });
    }
    return tau;
  }

  function estable(filtro) {
    const polos = filtro.polos || [];
    if (!polos.length && filtro.b) return { ok: true, motivo: "FIR: todos los polos en el origen." };
    for (const p of polos) {
      if (Math.hypot(p.re, p.im) >= 1 - 1e-9) {
        return { ok: false, motivo: "Hay un polo sobre o fuera del círculo unidad." };
      }
    }
    return { ok: true, motivo: "Todos los polos cumplen |z| < 1." };
  }

  function metricasBanda(filtro, fPass, fStop) {
    const r = respuestaFreq(filtro, 400);
    let ripple = 0;
    let minP = Infinity;
    let maxP = -Infinity;
    let aten = 0;
    for (const p of r.ptsMag) {
      if (filtro.tipo === "pasabajos" || filtro.tipo === "notch") {
        if (p.f <= fPass) {
          minP = Math.min(minP, p.y);
          maxP = Math.max(maxP, p.y);
        }
        if (p.f >= fStop) aten = Math.min(aten, p.y);
      } else if (filtro.tipo === "pasaaltos") {
        if (p.f >= fPass) {
          minP = Math.min(minP, p.y);
          maxP = Math.max(maxP, p.y);
        }
        if (p.f <= fStop) aten = Math.min(aten, p.y);
      }
    }
    if (minP < Infinity) ripple = maxP - minP;
    return { rizadoDb: ripple, atenuacionDb: aten };
  }

  function ordenFirEstimado(fs, fPass, fStop, atenDb) {
    const df = Math.abs(fStop - fPass) / fs;
    const A = Math.max(21, atenDb || 40);
    const n = Math.ceil((A - 8) / (2.285 * 2 * Math.PI * Math.max(df, 1e-4)));
    return Math.max(8, Math.min(128, n));
  }

  function generarEscenario(opts) {
    const fs = opts.fs || 2000;
    const dur = opts.dur || 0.25;
    const n = Math.max(64, Math.round(fs * dur));
    const seed = opts.seed == null ? 20261220 : opts.seed >>> 0;
    const rng = mulberry32(seed);
    const t = new Array(n);
    const limpia = zeros(n);
    const escenario = opts.escenario || "vibracion";

    for (let i = 0; i < n; i++) {
      t[i] = i / fs;
      if (escenario === "vibracion") {
        const f0 = opts.f0 || 30;
        limpia[i] =
          0.7 * Math.sin(2 * Math.PI * f0 * t[i]) +
          0.25 * Math.sin(2 * Math.PI * 2 * f0 * t[i] + 0.4) +
          0.12 * Math.sin(2 * Math.PI * 5.1 * f0 * t[i]);
      } else if (escenario === "pulsos") {
        const f0 = opts.f0 || 40;
        const fase = (t[i] * f0) % 1;
        limpia[i] = fase < 0.18 ? 1 : 0;
      } else if (escenario === "instrumento") {
        limpia[i] = 0.4 + 0.35 * Math.sin(2 * Math.PI * (opts.f0 || 2) * t[i]);
      } else if (escenario === "tono") {
        limpia[i] = Math.sin(2 * Math.PI * (opts.f0 || 80) * t[i]);
      } else {
        limpia[i] = Math.sin(2 * Math.PI * (opts.f0 || 30) * t[i]);
      }
    }

    const ruido = zeros(n);
    const red = opts.redHz == null ? 60 : opts.redHz;
    const ampRed = opts.ampRed == null ? 0.35 : opts.ampRed;
    const ampVfd = opts.ampVfd == null ? 0.22 : opts.ampVfd;
    const fVfd = opts.fVfd || 480;
    const sigma = opts.sigma == null ? 0.08 : opts.sigma;
    const deriva = opts.deriva == null ? 0.15 : opts.deriva;
    for (let i = 0; i < n; i++) {
      ruido[i] =
        ampRed * Math.sin(2 * Math.PI * red * t[i] + 0.3) +
        ampVfd * Math.sin(2 * Math.PI * fVfd * t[i]) +
        0.08 * Math.sin(2 * Math.PI * 2 * fVfd * t[i]) +
        sigma * gauss(rng) +
        deriva * (t[i] / dur);
    }
    const medida = limpia.map((v, i) => v + ruido[i]);
    return { t, limpia, ruido, medida, fs, n, seed, escenario, redHz: red, fVfd };
  }

  function parseCsv(texto, fsDeclarada) {
    const lineas = String(texto)
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lineas.length) throw new Error("El archivo CSV está vacío.");
    const sep = lineas[0].includes(";") ? ";" : ",";
    let start = 0;
    const primera = lineas[0].split(sep).map((c) => c.trim());
    const esCabecera = primera.some((c) => Number.isNaN(Number(c.replace(",", "."))));
    if (esCabecera) start = 1;
    const ys = [];
    const ts = [];
    for (let i = start; i < lineas.length; i++) {
      const cols = lineas[i].split(sep).map((c) => c.trim().replace(",", "."));
      if (cols.length === 1) {
        const y = Number(cols[0]);
        if (Number.isFinite(y)) ys.push(y);
      } else {
        const t = Number(cols[0]);
        const y = Number(cols[1]);
        if (Number.isFinite(y)) {
          ys.push(y);
          if (Number.isFinite(t)) ts.push(t);
        }
      }
    }
    if (ys.length < 16) throw new Error("Hacen falta al menos 16 muestras numéricas.");
    let fs = fsDeclarada;
    if ((!fs || fs <= 0) && ts.length === ys.length && ts.length > 2) {
      const dt = (ts[ts.length - 1] - ts[0]) / (ts.length - 1);
      if (dt > 0) fs = 1 / dt;
    }
    if (!fs || fs <= 0) throw new Error("Declara la frecuencia de muestreo fs (Hz).");
    const t = ys.map((_, i) => (ts.length === ys.length ? ts[i] : i / fs));
    return { t, medida: ys, limpia: null, fs, n: ys.length, escenario: "csv", seed: null };
  }

  function modular(opts) {
    const fs = opts.fs || 8000;
    const dur = opts.dur || 0.08;
    const n = Math.round(fs * dur);
    const fm = opts.fm || 80;
    const fc = opts.fc || 800;
    const tipo = opts.tipo || "AM";
    const m = opts.indice == null ? 0.7 : opts.indice;
    const t = [];
    const mensaje = [];
    const modulada = [];
    for (let i = 0; i < n; i++) {
      const ti = i / fs;
      t.push(ti);
      const msg = Math.sin(2 * Math.PI * fm * ti);
      mensaje.push(msg);
      if (tipo === "AM") modulada.push((1 + m * msg) * Math.cos(2 * Math.PI * fc * ti));
      else if (tipo === "FM") modulada.push(Math.cos(2 * Math.PI * fc * ti + m * Math.sin(2 * Math.PI * fm * ti)));
      else if (tipo === "FSK") {
        const bit = Math.sin(2 * Math.PI * fm * ti) >= 0 ? 1 : 0;
        const df = opts.df || 200;
        const f = bit ? fc + df : fc - df;
        modulada.push(Math.cos(2 * Math.PI * f * ti));
      } else if (tipo === "PSK") {
        const bit = Math.sin(2 * Math.PI * fm * ti) >= 0 ? 0 : Math.PI;
        modulada.push(Math.cos(2 * Math.PI * fc * ti + bit));
      } else modulada.push((1 + m * msg) * Math.cos(2 * Math.PI * fc * ti));
    }
    return { t, mensaje, modulada, fs, n, tipo, fm, fc };
  }

  function demodularEnvolvente(x, fs, fcLp) {
    const rect = x.map((v) => Math.abs(v));
    const fir = disenarFir({ fs, tipo: "pasabajos", fc: fcLp || 120, orden: 48, ventana: "hamming" });
    return aplicarFir(rect, fir.b);
  }

  function seleccionarFiltro(p) {
    const fs = Number(p.fs);
    const fUtil = Number(p.fUtil);
    const fInterf = Number(p.fInterf);
    const faseLineal = !!p.faseLineal;
    const ordenMax = Number(p.ordenMax || 64);
    const latenciaMaxMs = Number(p.latenciaMaxMs || 20);
    const escenario = p.escenario || "tono";
    const reglas = [];
    const descartes = [];
    const fmtHz = (x) => Number(x).toFixed(1).replace(/\.0$/, "").replace(".", ",");
    const fmtNum = (x) => String(Number(x)).replace(".", ",");
    const fmtDec = (x, n = 2) => Number(x).toFixed(n).replace(".", ",");

    if (!(fs > 0) || !(fUtil > 0) || !(fInterf > 0)) {
      return {
        ok: false,
        error: "La frecuencia de muestreo (fs), la banda útil y la interferencia deben ser valores positivos.",
      };
    }
    if (fUtil >= fs / 2 || fInterf >= fs / 2) {
      return {
        ok: false,
        error: "Condición de Nyquist: la banda útil y la interferencia deben ser estrictamente menores que fs/2.",
      };
    }

    const nyquist = fs / 2;
    reglas.push({
      id: "R-NYQ",
      texto: `Límite de Nyquist: fs/2 = ${fmtHz(nyquist)} Hz. Tanto la banda útil (${fmtNum(fUtil)} Hz) como la interferencia (${fmtNum(fInterf)} Hz) están por debajo de Nyquist.`,
    });

    const tonoEstrecho = Math.abs(fInterf - fUtil) > 0.08 * fs || escenario === "red" || escenario === "vfd";
    const latFirMs = (n) => ((n / 2) / fs) * 1000;

    if (faseLineal) {
      const fStop = fInterf > fUtil ? Math.max(fUtil * 1.15, fInterf * 0.85) : fUtil * 0.85;
      let orden = ordenFirEstimado(fs, fUtil, fStop, 40);
      if (orden > ordenMax) {
        const ordenEstimado = orden;
        descartes.push({
          familia: "FIR de orden estimado",
          motivo: `El orden estimado (${ordenEstimado}) supera el máximo fijado (${ordenMax}); se ajustó al límite permitido.`,
        });
        orden = ordenMax;
      }
      const lat = latFirMs(orden);
      if (lat > latenciaMaxMs) {
        descartes.push({
          familia: "Restricción de latencia",
          motivo: `El retardo de grupo del FIR (${fmtDec(lat, 2)} ms) supera el máximo fijado (${fmtNum(latenciaMaxMs)} ms).`,
        });
      }
      reglas.push({
        id: "R-FASE",
        texto:
          "Requisito de fase lineal: un filtro FIR simétrico conserva la forma de onda en la banda de paso (retardo de grupo constante), mientras que un IIR introduce distorsión de fase.",
      });
      descartes.push({
        familia: "IIR Butterworth / Chebyshev I",
        motivo: "Presentan fase no lineal; incompatibles con el requisito de fase lineal obligatoria.",
      });
      descartes.push({
        familia: "Notch IIR",
        motivo: "No ofrece fase lineal (retardo de grupo pronunciado cerca de la muesca).",
      });
      const tipo = fInterf > fUtil ? "pasabajos" : "pasaaltos";
      const fc = fInterf > fUtil ? (fUtil + Math.min(fInterf, nyquist * 0.95)) / 2 : (fUtil + fInterf) / 2;
      return {
        ok: true,
        familia: "FIR",
        tipo,
        ventana: "hamming",
        orden,
        fc,
        fs,
        faseLineal: true,
        latenciaMs: latFirMs(orden),
        reglas,
        descartes,
        justificacion: `Filtro FIR ${tipo} (ventana Hamming, orden ${orden}, fc ≈ ${fmtHz(fc)} Hz) — fase lineal, transición hacia ${fmtNum(fInterf)} Hz.`,
      };
    }

    const esRed = Math.abs(fInterf - 50) < 1.5 || Math.abs(fInterf - 60) < 1.5 || escenario === "red";
    if (tonoEstrecho && esRed) {
      const f0 = Math.abs(fInterf - 50) < 1.5 ? 50 : Math.abs(fInterf - 60) < 1.5 ? 60 : fInterf;
      const notaAjuste = f0 !== fInterf ? ` (ajustado desde ${fmtNum(fInterf)} Hz)` : "";
      reglas.push({
        id: "R-RED",
        texto:
          "Interferencia de red de banda estrecha (50/60 Hz): un notch IIR de orden 2 la atenúa selectivamente sin afectar de forma relevante la banda útil.",
      });
      descartes.push({
        familia: "FIR pasabajos de orden alto",
        motivo:
          "Requiere mayor orden y latencia para rechazar un tono puntual que un notch de orden 2 (2 polos y 2 ceros) atenúa selectivamente.",
      });
      descartes.push({
        familia: "Butterworth pasabajos",
        motivo: "Si la banda útil está próxima a 50/60 Hz, la zona de transición del pasabajos atenúa parte de la señal útil.",
      });
      return {
        ok: true,
        familia: "notch",
        tipo: "notch",
        orden: 2,
        f0,
        Q: 12,
        fs,
        faseLineal: false,
        latenciaMs: (2 / fs) * 1000,
        reglas,
        descartes,
        justificacion: `Filtro notch IIR en ${fmtNum(f0)} Hz${notaAjuste} (Q = 12, orden 2) — baja latencia.`,
      };
    }

    if (escenario === "vfd" && fInterf > fUtil * 2) {
      reglas.push({
        id: "R-VFD",
        texto:
          "Interferencia de variador (VFD) por encima de la banda útil: se recomienda un pasabajos IIR Butterworth, ya que la fase lineal no es obligatoria.",
      });
      const orden = Math.min(ordenMax, 4);
      const fc = Math.min(nyquist * 0.9, (fUtil * 1.4 + fInterf * 0.35) / 1.75);
      descartes.push({
        familia: "FIR de fase lineal",
        motivo: "Sin requisito de fase lineal, un filtro IIR alcanza la atenuación requerida con menor orden y retardo.",
      });
      descartes.push({
        familia: "Notch IIR",
        motivo: "El ruido de un variador contiene múltiples armónicos, no un único tono; un pasabajos atenúa toda la banda superior.",
      });
      return {
        ok: true,
        familia: "butterworth",
        tipo: "pasabajos",
        orden,
        fc,
        fs,
        faseLineal: false,
        latenciaMs: (orden / fs) * 1000,
        reglas,
        descartes,
        justificacion: `Filtro Butterworth pasabajos (orden ${orden}, fc ≈ ${fmtHz(fc)} Hz) — preserva la vibración útil y atenúa los armónicos del VFD.`,
      };
    }

    if (ordenMax <= 6) {
      reglas.push({
        id: "R-ORDEN",
        texto:
          "Límite de orden bajo (≤ 6): un IIR Chebyshev I logra una banda de transición más estrecha que Butterworth, a costa de rizado en la banda de paso.",
      });
      descartes.push({
        familia: "FIR",
        motivo: "Con un orden ≤ 6, un filtro FIR no logra selectividad ni atenuación suficientes en la banda de rechazo.",
      });
      const tipo = fInterf > fUtil ? "pasabajos" : "pasaaltos";
      const fc = (fUtil + fInterf) / 2;
      return {
        ok: true,
        familia: "chebyshev1",
        tipo,
        orden: Math.min(4, ordenMax),
        fc,
        fs,
        rippleDb: 0.5,
        faseLineal: false,
        latenciaMs: (4 / fs) * 1000,
        reglas,
        descartes,
        justificacion: `Filtro Chebyshev I ${tipo} (orden ${Math.min(4, ordenMax)}, rizado 0,5 dB, fc ≈ ${fmtHz(fc)} Hz).`,
      };
    }

    reglas.push({
      id: "R-DEF",
      texto:
        "Caso general sin requisito de fase lineal: Butterworth ofrece respuesta máximamente plana en la banda de paso y una implementación clásica estable.",
    });
    const tipo = fInterf > fUtil ? "pasabajos" : "pasaaltos";
    const fc = (fUtil + fInterf) / 2;
    const orden = Math.min(4, ordenMax);
    descartes.push({
      familia: "Chebyshev I",
      motivo: "No se justifica introducir rizado en la banda de paso cuando Butterworth ofrece una separación adecuada.",
    });
    return {
      ok: true,
      familia: "butterworth",
      tipo,
      orden,
      fc,
      fs,
      faseLineal: false,
      latenciaMs: (orden / fs) * 1000,
      reglas,
      descartes,
      justificacion: `Filtro Butterworth ${tipo} (orden ${orden}, fc ≈ ${fmtHz(fc)} Hz).`,
    };
  }

  function construirFiltroDesdeSeleccion(sel) {
    if (!sel || !sel.ok) return null;
    if (sel.familia === "FIR") {
      return disenarFir({
        fs: sel.fs,
        tipo: sel.tipo,
        fc: sel.fc,
        orden: sel.orden,
        ventana: sel.ventana || "hamming",
      });
    }
    if (sel.familia === "notch") {
      return disenarNotch({ fs: sel.fs, f0: sel.f0, Q: sel.Q || 12 });
    }
    return disenarIir({
      fs: sel.fs,
      tipo: sel.tipo,
      familia: sel.familia,
      orden: sel.orden,
      fc: sel.fc,
      rippleDb: sel.rippleDb,
    });
  }

  function ecuacionDiferencias(filtro) {
    if (filtro.b && filtro.a && filtro.a.length === 1) {
      const terms = filtro.b.map((bk, k) => `${bk.toFixed(6)}·x[n-${k}]`).join(" + ");
      return `y[n] = ${terms}`;
    }
    if (filtro.sos) {
      return filtro.sos
        .map((s, i) => {
          return `Sección ${i + 1}: y[n] = ${s.b[0].toFixed(6)} x[n] + ${s.b[1].toFixed(6)} x[n-1] + ${s.b[2].toFixed(6)} x[n-2] − (${s.a[1].toFixed(6)}) y[n-1] − (${s.a[2].toFixed(6)}) y[n-2]`;
        })
        .join("\n");
    }
    return "";
  }

  function memoriaCorrida(payload) {
    const mem = {
      motor: "DSP-ACOND",
      version: VERSION,
      escenario: payload.escenario,
      fs: payload.fs,
      seed: payload.seed,
      dur: payload.dur,
      filtro: payload.filtro,
      ecuacion: payload.filtro ? ecuacionDiferencias(payload.filtro) : "",
      estabilidad: payload.filtro ? estable(payload.filtro) : null,
      metricas: payload.metricas || {},
      notas: payload.notas || null,
      seleccion: payload.seleccion || null,
    };
    if (payload.fecha) mem.fecha = payload.fecha;
    return mem;
  }

  function nyquistOk(fs, f) {
    return f < fs / 2;
  }

  const api = {
    VERSION,
    mulberry32,
    fft,
    espectro,
    parsevalOk,
    ventana,
    disenarFir,
    disenarIir,
    disenarNotch,
    aplicarFiltro,
    respuestaFreq,
    retardoGrupo,
    estable,
    metricasBanda,
    ordenFirEstimado,
    generarEscenario,
    parseCsv,
    modular,
    demodularEnvolvente,
    seleccionarFiltro,
    construirFiltroDesdeSeleccion,
    ecuacionDiferencias,
    memoriaCorrida,
    snrDb,
    rms,
    media,
    nyquistOk,
    energia,
  };

  root.MotorDSP = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
