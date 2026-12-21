import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs";

const require = createRequire(import.meta.url);
const Motor = require(path.resolve("C:/Proyectos/dsp-acondicionamiento/motor.js"));

function magAt(resp, f) {
  return resp.ptsMag.reduce((best, p) => (Math.abs(p.f - f) < Math.abs(best.f - f) ? p : best));
}

function round(x, n = 8) {
  if (typeof x !== "number" || !Number.isFinite(x)) return x;
  return Number(x.toFixed(n));
}

function roundZ(z) {
  return { re: round(z.re, 8), im: round(z.im, 8), r: round(Math.hypot(z.re, z.im), 8) };
}

const lab = {
  escenario: "vibracion",
  fs: 2000,
  seed: 20261220,
  dur: 0.25,
  familia: "notch",
  f0: 60,
  Q: 12,
};

const senal = Motor.generarEscenario({
  escenario: lab.escenario,
  fs: lab.fs,
  seed: lab.seed,
  dur: lab.dur,
});
const filtro = Motor.disenarNotch({ fs: lab.fs, f0: lab.f0, Q: lab.Q });
const y = Motor.aplicarFiltro(senal.medida, filtro);
const est = Motor.estable(filtro);
const resp = Motor.respuestaFreq(filtro, 400);
const p30 = magAt(resp, 30);
const p60 = magAt(resp, 60);
const p120 = magAt(resp, 120);
const p200 = magAt(resp, 200);

const sos = filtro.sos[0];
const colaIn = senal.limpia.slice(400);
const colaOut = y.slice(400);
const snrVsLimpia = Motor.snrDb(colaIn, colaOut);

const casoA = Motor.seleccionarFiltro({
  fs: 2000,
  fUtil: 30,
  fInterf: 60,
  faseLineal: false,
  escenario: "red",
  ordenMax: 32,
});
const casoB = Motor.seleccionarFiltro({
  fs: 2000,
  fUtil: 40,
  fInterf: 400,
  faseLineal: true,
  escenario: "pulsos",
  ordenMax: 64,
});

const csvTxt = fs.readFileSync(path.resolve("C:/Proyectos/dsp-acondicionamiento/ejemplo-vibracion.csv"), "utf8");
const csv = Motor.parseCsv(csvTxt);
const csvNotch = Motor.disenarNotch({ fs: csv.fs, f0: 60, Q: 12 });
const csvY = Motor.aplicarFiltro(csv.medida, csvNotch);

const out = {
  motor: "DSP-ACOND",
  version: Motor.VERSION,
  fuente: "tests/dump-auditoria-lab.mjs → MotorDSP (motor.js)",
  laboratorioDefectoApp: lab,
  senal: {
    n: senal.n,
    fs: senal.fs,
    seed: senal.seed,
    escenario: senal.escenario,
    redHz: senal.redHz,
    muestra0a4: senal.medida.slice(0, 5).map((v) => round(v, 8)),
  },
  notch: {
    f0: filtro.f0,
    Q: filtro.Q,
    orden: filtro.orden,
    b: sos.b.map((v) => round(v, 12)),
    a: sos.a.map((v) => round(v, 12)),
    polos: filtro.polos.map(roundZ),
    ceros: filtro.ceros.map(roundZ),
    estable: est,
    bodeDb: {
      f30: { f: round(p30.f, 4), dB: round(p30.y, 4) },
      f60: { f: round(p60.f, 4), dB: round(p60.y, 4) },
      f120: { f: round(p120.f, 4), dB: round(p120.y, 4) },
      f200: { f: round(p200.f, 4), dB: round(p200.y, 4) },
    },
    snrAntesDb: round(Motor.snrDb(senal.limpia, senal.medida), 4),
    snrDespuesDb: round(Motor.snrDb(senal.limpia, y), 4),
    ecuacion: Motor.ecuacionDiferencias(filtro),
  },
  selector: {
    casoA_red_sinFaseLineal: casoA,
    casoB_pulsos_faseLineal: casoB,
  },
  csvEjemplo: {
    archivo: "ejemplo-vibracion.csv",
    n: csv.n,
    fs: csv.fs,
    muestra0a4: csv.medida.slice(0, 5).map((v) => round(v, 8)),
    yNotch0a4: csvY.slice(0, 5).map((v) => round(v, 8)),
  },
};

const dest = path.resolve("C:/Proyectos/dsp-acondicionamiento/docs/AUDITORIA-MOTOR-2026-12-21.json");
fs.writeFileSync(dest, JSON.stringify(out, null, 2), "utf8");
console.log("escrito", dest);
console.log(JSON.stringify({ version: out.version, bode: out.notch.bodeDb, estable: out.notch.estable, selA: casoA.familia, selB: casoB.familia, csvN: csv.n, csvFs: csv.fs }, null, 2));
