import fs from "fs";
import path from "path";
const root = path.resolve(import.meta.dirname, "..");
const appPath = path.join(root, "app.js");
let app = fs.readFileSync(appPath, "utf8");
const leadNew = `<p class="lead">Aquí aprendes a <strong>acondicionar</strong> una señal antes de confiar en ella: quitar el 60&nbsp;Hz de la red, no deformar el pulso del encoder, ver si un pico es el eje del motor o solo ruido eléctrico. Cada gráfica y cada coeficiente salen del motor DSP-ACOND (cálculo fijo y repetible), no de un texto generado.</p>`;
app = app.replace(/<p class="lead">[\s\S]*?<\/p>\s*\n\s*<div class="acciones">\s*\n\s*<a class="btn" href="#lab">Abrir laboratorio<\/a>/, leadNew + `\n          <div class="acciones">\n            <a class="btn" href="#lab">Abrir laboratorio`);
app = app.replace(`<p class="muted">Cada uno trae foto de oficio, teoría corta, laboratorio y tres preguntas. Oppenheim y Schafer quedan de fondo; el oficio es elegir y comprobar.</p>`, `<p class="muted">En cada módulo lees la idea con calma (con ejemplos de planta), pruebas el caso en el laboratorio, oyes la señal si quieres, y cierras con tres preguntas. Oppenheim queda de referencia; aquí el foco es el oficio del instrumentista.</p>`);
app = app.replace(`<p class="lead">Ocho paradas: del sensor al criterio de selección. El laboratorio libre está siempre abierto.</p>`, `<p class="lead">Del sensor al número, del ruido al filtro, y al final sabes <em>por qué</em> elegiste un FIR y no un notch. Puedes ir al laboratorio cuando quieras; estos ocho textos te dan el hilo conductor.</p>`);
const reModulo = /function pintarModulo\(id\) \{[\s\S]*?<div class="acciones">\s*\n\s*<button type="button" class="btn" id="abrir-lab-mod">/;
const newModuloStart = `function pintarModulo(id) {
    const m = MODULOS.find((x) => x.id === id) || MODULOS[0];
    setNav("modulos");
    const cuerpo = m.secciones
      ? m.secciones
          .map(
            (s) =>
              \`\${s.titulo ? \`<h3 class="mod-h3">\${s.titulo}</h3>\` : ""}\${(s.parrafos || []).map((p) => \`<p class="cuerpo">\${p}</p>\`).join("")}\`
          )
          .join("")
      : (m.teoria || []).map((t) => \`<p class="cuerpo">\${t}</p>\`).join("");
    vista.innerHTML = \`
      <nav class="miga"><a href="#modulos">← Módulos</a> · \${m.n} de \${MODULOS.length}</nav>
      <p class="kicker">Módulo \${m.n}</p>
      <h1>\${m.titulo}</h1>
      <p class="lead">\${m.gancho}</p>
      \${m.intro ? \`<p class="mod-intro">\${m.intro}</p>\` : ""}
      <div class="banner">\${foto(m.foto)}</div>
      <div class="bloque lectura">\${cuerpo}</div>
      <div class="bloque en-planta">
        <h2 class="mod-h3">En planta</h2>
        <p class="cuerpo">\${m.vida}</p>
        \${m.vidaConsejo ? \`<p class="nota">\${m.vidaConsejo}</p>\` : ""}
      </div>
      <div class="bloque">
        <h2>Pruébalo en el laboratorio</h2>
        <p class="cuerpo">\${m.labGuia || "Se abre el escenario de este módulo. Mira forma de onda y espectro; si puedes, oye la señal antes del filtro."}</p>
        <div class="acciones">
          <button type="button" class="btn" id="abrir-lab-mod">`;
if (!reModulo.test(app)) { console.error("modulo block fail"); process.exit(1); }
app = app.replace(reModulo, newModuloStart);
app = app.replace(`: "Genera el caso, inyecta red, variador y ruido, aplica el filtro y mira tiempo, espectro, Bode y plano Z. Play para oír."}`, `: "Elige un caso de planta (motor, encoder, tono). Genera la señal medida con red, variador y ruido; aplica un filtro y compara tiempo, espectro, Bode y polos. Usa Oír antes / Oír después."}`);
app = app.replace(`<p class="lead">Entras el escenario. El motor aplica reglas escritas y dice qué familia cumple, cuál se descarta y por qué.</p>`, `<p class="lead">Respondes con datos (fs, banda útil, interferencia, fase, orden, latencia). El motor aplica reglas fijas: recomendación, reglas activadas y diseños descartados con motivo.</p>`);
fs.writeFileSync(appPath, app);
const cssPath = path.join(root, "estilos.css");
let css = fs.readFileSync(cssPath, "utf8");
if (!css.includes(".mod-intro")) {
  css = css.replace(`@media (max-width: 820px) {`, `.miga { font-size: 0.9rem; margin-bottom: 0.75rem; }\n.miga a { color: var(--marca); font-weight: 600; text-decoration: none; }\n.mod-intro { font-size: 1.05rem; line-height: 1.65; margin: 0.5rem 0 1.25rem; max-width: 42rem; }\n.bloque.lectura .cuerpo, .en-planta .cuerpo { line-height: 1.68; margin: 0 0 0.85rem; max-width: 44rem; }\n.mod-h3 { font-family: var(--serif); font-size: 1.2rem; margin: 1.35rem 0 0.5rem; }\n.nota { font-size: 0.92rem; color: var(--tinta-dim); border-left: 3px solid var(--marca); padding-left: 0.85rem; }\n\n@media (max-width: 820px) {`);
  fs.writeFileSync(cssPath, css);
}
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
html = html.replace("estilos.css?v=2", "estilos.css?v=3").replace("contenido.js?v=1", "contenido.js?v=2").replace("app.js?v=3", "app.js?v=4");
fs.writeFileSync(path.join(root, "index.html"), html);
console.log("done");
