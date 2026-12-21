import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const Motor = require(path.resolve("C:/Proyectos/dsp-acondicionamiento/motor.js"));
vm.runInThisContext(fs.readFileSync(path.resolve("C:/Proyectos/dsp-acondicionamiento/contenido.js"), "utf8"));
const EXAMEN = globalThis.ContenidoDSP.EXAMEN;

const letras = ["A", "B", "C"];
const examen = EXAMEN.map((q, i) => ({
  n: i + 1,
  pregunta: q.p,
  opciones: q.ops.map((texto, j) => ({ clave: letras[j], indice: j, texto })),
  correcta: { indice: q.ok, clave: letras[q.ok], texto: q.ops[q.ok] },
}));

const notas = {
  snr: "snrAntes y snrDesp son snrDb(limpia_sintetica, medida) y snrDb(limpia_sintetica, y). No es SNR de planta real.",
  bode: "La malla de Bode usa bins discretos; en un notch el mínimo graficado es el bin más cercano a f0, no −∞ dB en f0 exacta.",
  latenciaIir: "Si el selector reportó latencia IIR, es orden/fs, no retardo de grupo constante.",
  repetibilidad: "Sin reloj de pared: mismas fs, semilla, escenario, filtro y duración producen el mismo JSON.",
};

function unaMemoria() {
  const s = Motor.generarEscenario({ escenario: "vibracion", fs: 2000, seed: 20261220, dur: 0.25 });
  const f = Motor.disenarNotch({ fs: 2000, f0: 60, Q: 12 });
  const y = Motor.aplicarFiltro(s.medida, f);
  return Motor.memoriaCorrida({
    escenario: s.escenario,
    fs: s.fs,
    seed: s.seed,
    dur: s.t[s.t.length - 1],
    filtro: {
      familia: f.familia,
      tipo: f.tipo,
      orden: f.orden,
      fs: f.fs,
      fc: f.fc,
      f0: f.f0,
      Q: f.Q,
      sos: f.sos,
      polos: f.polos,
      ceros: f.ceros,
    },
    metricas: {
      snrAntes: Motor.snrDb(s.limpia, s.medida),
      snrDesp: Motor.snrDb(s.limpia, y),
      rmsAntes: Motor.rms(s.medida),
      rmsDesp: Motor.rms(y),
    },
    notas,
  });
}

const a = unaMemoria();
const b = unaMemoria();
const ja = JSON.stringify(a, null, 2);
const jb = JSON.stringify(b, null, 2);
if (ja !== jb) {
  console.error("FAIL repetibilidad");
  process.exit(1);
}

const root = path.resolve("C:/Proyectos/dsp-acondicionamiento/docs");
fs.writeFileSync(path.join(root, "PASE2-memoria-dsp-acond.json"), ja, "utf8");
fs.writeFileSync(
  path.join(root, "PASE2-examen.json"),
  JSON.stringify(
    {
      modulo: "Examen final",
      nPreguntas: examen.length,
      calificacion: {
        tipo: "conteo de aciertos",
        formula: "bien / 12",
        ponderacion: "cada ítem vale 1",
        noHayNotaSobre10: true,
        claveEnCodigo: "EXAMEN[i].ok = índice 0-based de la opción correcta",
        ui: "una pregunta a la vez; al pulsar se avanza; no se muestra la clave al alumno; al cerrar se guarda {bien, total, fecha} en este navegador",
      },
      items: examen,
    },
    null,
    2
  ),
  "utf8"
);
console.log("OK repetibilidad bytes", ja.length);
console.log("escrito PASE2-memoria-dsp-acond.json y PASE2-examen.json");
