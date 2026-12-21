import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const Motor = require(path.resolve("C:/Proyectos/dsp-acondicionamiento/motor.js"));

let fallos = 0;
function ok(cond, nombre, detalle = "") {
  if (cond) console.log("OK  ", nombre);
  else {
    fallos += 1;
    console.log("FAIL", nombre, detalle);
  }
}

ok(Motor.VERSION === "1.0.0", "versión del motor");

const x = [];
for (let i = 0; i < 64; i++) x.push(Math.sin((2 * Math.PI * 4 * i) / 64));
ok(Motor.parsevalOk(x), "Parseval FFT");

const a = Motor.generarEscenario({ escenario: "vibracion", seed: 7, fs: 2000, dur: 0.1 });
const b = Motor.generarEscenario({ escenario: "vibracion", seed: 7, fs: 2000, dur: 0.1 });
ok(a.medida.every((v, i) => v === b.medida[i]), "misma semilla, misma señal");
const c = Motor.generarEscenario({ escenario: "vibracion", seed: 8, fs: 2000, dur: 0.1 });
ok(a.medida.some((v, i) => v !== c.medida[i]), "semilla distinta cambia el ruido");

ok(!Motor.nyquistOk(1000, 600), "Nyquist rechaza 600 Hz con fs=1000");
ok(Motor.nyquistOk(2000, 60), "Nyquist acepta 60 Hz con fs=2000");

const fir = Motor.disenarFir({ fs: 2000, tipo: "pasabajos", fc: 200, orden: 32, ventana: "hamming" });
const rFir = Motor.respuestaFreq(fir, 200);
const dc = rFir.ptsMag[0].y;
const alto = rFir.ptsMag[rFir.ptsMag.length - 1].y;
ok(Math.abs(dc) < 0.4, "FIR LP ganancia DC ≈ 0 dB", String(dc));
ok(alto < -20, "FIR LP atenúa Nyquist", String(alto));
ok(Motor.estable(fir).ok, "FIR estable");

const bw = Motor.disenarIir({ fs: 2000, tipo: "pasabajos", familia: "butterworth", orden: 4, fc: 200 });
const rBw = Motor.respuestaFreq(bw, 300);
const dcBw = rBw.ptsMag[0].y;
let cercaCorte = rBw.ptsMag.reduce((best, p) => (Math.abs(p.f - 200) < Math.abs(best.f - 200) ? p : best));
ok(Math.abs(dcBw) < 0.6, "Butterworth DC ≈ 0 dB", String(dcBw));
ok(cercaCorte.y < -1.5 && cercaCorte.y > -6, "Butterworth ≈ −3 dB en fc", String(cercaCorte.y));
const nyBw = rBw.ptsMag[rBw.ptsMag.length - 1].y;
ok(nyBw < -20, "Butterworth atenúa Nyquist", String(nyBw));

const ch = Motor.disenarIir({ fs: 2000, tipo: "pasabajos", familia: "chebyshev1", orden: 4, fc: 200, rippleDb: 0.5 });
ok(Motor.estable(ch).ok, "Chebyshev I estable");
const rCh = Motor.respuestaFreq(ch, 200);
ok(rCh.ptsMag[0].y > -1.2, "Chebyshev DC cerca de 0 dB", String(rCh.ptsMag[0].y));

const hp = Motor.disenarIir({ fs: 2000, tipo: "pasaaltos", familia: "butterworth", orden: 2, fc: 200 });
const rHp = Motor.respuestaFreq(hp, 200);
ok(rHp.ptsMag[0].y < -10, "pasaaltos atenúa DC", String(rHp.ptsMag[0].y));
ok(Motor.estable(hp).ok, "pasaaltos estable");
ok(Motor.estable(bw).ok, "Butterworth estable", JSON.stringify(bw.polos));

const notch = Motor.disenarNotch({ fs: 2000, f0: 60, Q: 12 });
const rN = Motor.respuestaFreq(notch, 400);
const en60 = rN.ptsMag.reduce((best, p) => (Math.abs(p.f - 60) < Math.abs(best.f - 60) ? p : best));
const en200 = rN.ptsMag.reduce((best, p) => (Math.abs(p.f - 200) < Math.abs(best.f - 200) ? p : best));
ok(en60.y < -20, "notch hunde 60 Hz", String(en60.y));
ok(en200.y > -1.5, "notch deja pasar 200 Hz", String(en200.y));
ok(Motor.estable(notch).ok, "notch estable");

const tono = [];
const fs = 2000;
for (let i = 0; i < 800; i++) tono.push(Math.sin((2 * Math.PI * 60 * i) / fs) + 0.4 * Math.sin((2 * Math.PI * 200 * i) / fs));
const yN = Motor.aplicarFiltro(tono, notch);
const cola = yN.slice(200);
const ref = [];
for (let i = 200; i < 800; i++) ref.push(0.4 * Math.sin((2 * Math.PI * 200 * i) / fs));
ok(Motor.snrDb(ref, cola) > 8, "notch recupera el tono útil", String(Motor.snrDb(ref, cola)));

const selRed = Motor.seleccionarFiltro({
  fs: 4000,
  fUtil: 30,
  fInterf: 60,
  faseLineal: false,
  escenario: "red",
  ordenMax: 32,
});
ok(selRed.ok && selRed.familia === "notch", "selector: red → notch", JSON.stringify(selRed));

const selFase = Motor.seleccionarFiltro({
  fs: 4000,
  fUtil: 40,
  fInterf: 400,
  faseLineal: true,
  escenario: "pulsos",
  ordenMax: 64,
});
ok(selFase.ok && selFase.familia === "FIR", "selector: fase lineal → FIR", JSON.stringify(selFase));

const csv = Motor.parseCsv("t,y\n0,0.1\n0.001,0.2\n0.002,0.15\n0.003,0.11\n0.004,0.09\n0.005,0.2\n0.006,0.3\n0.007,0.25\n0.008,0.1\n0.009,0.05\n0.01,0.02\n0.011,0.04\n0.012,0.08\n0.013,0.1\n0.014,0.12\n0.015,0.11\n", 1000);
ok(csv.n === 16 && csv.fs === 1000, "CSV con cabecera");

const am = Motor.modular({ tipo: "AM", fs: 8000, dur: 0.05, fm: 80, fc: 800 });
ok(am.modulada.length === am.n && am.n > 100, "AM genera muestras");

function memLab() {
  const s = Motor.generarEscenario({ escenario: "vibracion", fs: 2000, seed: 20261220, dur: 0.25 });
  const f = Motor.disenarNotch({ fs: 2000, f0: 60, Q: 12 });
  const y = Motor.aplicarFiltro(s.medida, f);
  return Motor.memoriaCorrida({
    escenario: s.escenario,
    fs: s.fs,
    seed: s.seed,
    dur: s.t[s.t.length - 1],
    filtro: { familia: f.familia, tipo: f.tipo, orden: f.orden, fs: f.fs, fc: f.fc, f0: f.f0, Q: f.Q, sos: f.sos, polos: f.polos, ceros: f.ceros },
    metricas: { snrAntes: Motor.snrDb(s.limpia, s.medida), snrDesp: Motor.snrDb(s.limpia, y), rmsAntes: Motor.rms(s.medida), rmsDesp: Motor.rms(y) },
  });
}
const mem1 = JSON.stringify(memLab());
const mem2 = JSON.stringify(memLab());
ok(mem1 === mem2, "memoria: dos corridas iguales, mismo JSON");
ok(!JSON.parse(mem1).fecha, "memoria sin reloj de pared");

if (fallos) {
  console.log(`\n${fallos} fallos`);
  process.exit(1);
}
console.log("\nTodos los tests del motor pasaron.");
