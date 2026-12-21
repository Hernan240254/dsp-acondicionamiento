(function () {
  "use strict";

  const M = globalThis.MotorDSP;
  const G = globalThis.GraficosDSP;
  const A = globalThis.AudioDSP;
  const { FOTOS, MODULOS, EXAMEN } = globalThis.ContenidoDSP;
  const vista = document.getElementById("vista");
  const nav = document.querySelectorAll("[data-nav]");
  const Auth = globalThis.AuthDSP;
  const CLAVE_GUEST = "dsp-acond-v1";

  function progKey() {
    const s = Auth?.sesion();
    return s ? `dsp-acond-prog-${s.email}` : CLAVE_GUEST;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cuentasPublicas() {
    return globalThis.ConfigPublicoDSP?.cuentasPublicas === true;
  }

  function actualizarBarraAuth() {
    const ses = Auth?.sesion();
    const reg = document.getElementById("nav-registro");
    const ent = document.getElementById("nav-entrar");
    const per = document.getElementById("nav-perfil");
    const sep = document.getElementById("nav-auth-sep");
    if (!reg) return;
    if (!cuentasPublicas()) {
      reg.hidden = true;
      ent.hidden = true;
      per.hidden = true;
      if (sep) sep.hidden = true;
      return;
    }
    if (sep) sep.hidden = false;
    if (ses) {
      reg.hidden = true;
      ent.hidden = true;
      per.hidden = false;
      per.textContent = ses.nombre.split(/\s+/)[0] || "Perfil";
    } else {
      reg.hidden = false;
      ent.hidden = false;
      per.hidden = true;
    }
  }

  const estado = {
    ultima: null,
    lab: {
      escenario: "vibracion",
      fs: 2000,
      seed: 20261220,
      familia: "notch",
      tipo: "pasabajos",
      ventana: "hamming",
      orden: 4,
      fc: 120,
      f0: 60,
      Q: 12,
    },
  };

  function prog() {
    try {
      return JSON.parse(localStorage.getItem(progKey()) || "{}");
    } catch {
      return {};
    }
  }
  function guardar(p) {
    localStorage.setItem(progKey(), JSON.stringify(p));
  }
  function hecho(id) {
    return !!prog().modulos?.[id];
  }
  function marcar(id) {
    const p = prog();
    p.modulos = p.modulos || {};
    if (p.modulos[id]) return;
    p.modulos[id] = { ok: true, ts: Date.now() };
    guardar(p);
    Auth?.auditar?.("modulo_completo", { id, modulo: id });
  }

  function idxModulo(id) {
    return MODULOS.findIndex((x) => x.id === id);
  }

  function navModulo(m) {
    const i = idxModulo(m.id);
    const prev = i > 0 ? MODULOS[i - 1] : null;
    const next = i >= 0 && i < MODULOS.length - 1 ? MODULOS[i + 1] : null;
  return `<nav class="mod-nav" aria-label="Recorrido del curso">
      ${
        prev
          ? `<a class="mod-nav-prev" href="#m/${prev.id}">← Módulo ${prev.n}: ${prev.titulo}</a>`
          : "<span></span>"
      }
      ${
        next
          ? `<a class="btn sec mod-nav-next" href="#m/${next.id}">Siguiente: ${next.titulo} →</a>`
          : `<a class="btn sec mod-nav-next" href="#examen">Examen final →</a>`
      }
    </nav>`;
  }
  function resumen() {
    const total = MODULOS.length;
    const n = MODULOS.filter((m) => hecho(m.id)).length;
    return { n, total, pct: Math.round((100 * n) / total) };
  }

  function foto(key, cls) {
    const f = FOTOS[key];
    if (!f) return "";
    return `<img class="${cls || ""}" src="${f.src}" alt="${f.alt}" loading="lazy" />`;
  }

  function setNav(id) {
    nav.forEach((a) => {
      if (a.dataset.nav === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.getElementById("topnav").classList.remove("abierto");
  }

  function hash() {
    return (location.hash || "#inicio").slice(1);
  }

  function ir() {
    A.cortar();
    actualizarBarraAuth();
    const h = hash();
    if (h === "registro" || h === "entrar" || h === "perfil" || h === "recuperar") {
      if (!cuentasPublicas()) return pintarUso();
      if (h === "registro") return pintarRegistro();
      if (h === "entrar") return pintarEntrada();
      if (h === "perfil") return pintarPerfil();
      return pintarRecuperar();
    }
    if (h === "legal") return pintarLegal();
    if (h.startsWith("m/")) return pintarModulo(h.slice(2));
    if (h === "modulos") return pintarModulos();
    if (h === "lab") return pintarLab();
    if (h === "selector") return pintarSelector();
    if (h === "csv") return pintarCsv();
    if (h === "mod") return pintarMod();
    if (h === "examen") return pintarExamen();
    if (h === "uso") return pintarUso();
    if (h === "memoria") return pintarMemoria();
    return pintarInicio();
  }

  function pintarRegistro() {
    setNav("");
    actualizarBarraAuth();
    document.title = "Crea tu cuenta · DSP · Acondicionamiento";
    vista.innerHTML = `
      <section class="auth-wrap">
        <h1>Crea tu cuenta</h1>
        <p class="auth-lead">Tardas menos de un minuto. Tu progreso y la bitácora quedan en este navegador hasta que publiques con servidor.</p>
        <div class="auth-panel">
          <form id="form-reg" class="form-auth">
            <label>Nombre <input name="nombre" required autocomplete="name" /></label>
            <label>Correo electrónico <input name="email" type="email" required autocomplete="email" /></label>
            <label>Contraseña <input name="clave" type="password" required minlength="8" autocomplete="new-password" />
              <span class="field-hint">Al menos 8 caracteres</span></label>
            <label>Repetir contraseña <input name="clave2" type="password" required minlength="8" autocomplete="new-password" /></label>
            <p class="legal-check">Al crear la cuenta aceptas los <a href="#legal">términos y privacidad</a> de uso de estudio.</p>
            <button type="submit" class="btn btn-prim">Crear cuenta</button>
            <p class="msg bad" id="reg-err" hidden></p>
          </form>
        </div>
        <p class="auth-alt">¿Ya tienes cuenta? <a href="#entrar">Entrar</a></p>
      </section>`;
    document.getElementById("form-reg").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const f = ev.target;
      const res = Auth.registrar({
        nombre: f.nombre.value,
        email: f.email.value,
        clave: f.clave.value,
        clave2: f.clave2.value,
      });
      const err = document.getElementById("reg-err");
      if (!res.ok) {
        err.hidden = false;
        err.textContent = res.error;
        return;
      }
      const mail = f.email.value.trim().toLowerCase();
      const kUser = `dsp-acond-prog-${mail}`;
      if (!localStorage.getItem(kUser)) {
        const guest = localStorage.getItem(CLAVE_GUEST);
        if (guest) localStorage.setItem(kUser, guest);
      }
      location.hash = "perfil";
    });
  }

  function pintarEntrada() {
    setNav("");
    actualizarBarraAuth();
    document.title = "Entrar · DSP · Acondicionamiento";
    vista.innerHTML = `
      <section class="auth-wrap">
        <h1>Hola de nuevo</h1>
        <p class="auth-lead">Entra para seguir con tu estudio.</p>
        <div class="auth-panel">
          <form id="form-ent" class="form-auth">
            <label>Correo electrónico <input name="email" type="email" required autocomplete="email" /></label>
            <label class="label-row">Contraseña
              <a class="link-olvido" href="#recuperar">¿Olvidaste tu contraseña?</a>
            </label>
            <input name="clave" type="password" required autocomplete="current-password" />
            <button type="submit" class="btn btn-prim">Entrar</button>
            <p class="msg bad" id="ent-err" hidden></p>
          </form>
        </div>
        <p class="auth-alt">¿Aún no tienes cuenta? <a href="#registro"><strong>Crear una cuenta</strong></a></p>
      </section>`;
    document.getElementById("form-ent").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const res = Auth.entrar(ev.target.email.value, ev.target.clave.value);
      const err = document.getElementById("ent-err");
      if (!res.ok) {
        err.hidden = false;
        err.textContent = res.error;
        return;
      }
      location.hash = "inicio";
    });
  }

  function pintarRecuperar() {
    setNav("");
    actualizarBarraAuth();
    document.title = "Contraseña · DSP · Acondicionamiento";
    vista.innerHTML = `
      <section class="auth-wrap">
        <h1>Recuperar acceso</h1>
        <div class="auth-panel">
          <p>En esta versión las cuentas viven <strong>solo en el navegador de este equipo</strong>. No hay correo de recuperación automático.</p>
          <p>Si olvidaste la contraseña y aún estás en el mismo navegador, crea una cuenta nueva con otro correo o borra los datos del sitio en ajustes del navegador y vuelve a registrarte.</p>
          <p>Cuando publiques la app en internet con servidor (Nubbo, tu backend o pasarela de pago), ahí sí podrás ofrecer restablecimiento por correo.</p>
          <a class="btn sec" href="#entrar">Volver a entrar</a>
        </div>
      </section>`;
  }

  function pintarPerfil() {
    const ses = Auth.sesion();
    if (!ses) {
      location.hash = "entrar";
      return;
    }
    setNav("");
    actualizarBarraAuth();
    const r = resumen();
    const p = prog();
    document.title = `Perfil · ${ses.nombre}`;
    vista.innerHTML = `
      <section class="auth-wrap">
        <div class="auth-panel perfil-panel">
          <div class="perfil-cab">
            <div class="avatar" aria-hidden="true">${esc(ses.nombre.charAt(0).toUpperCase())}</div>
            <div>
              <h1>${esc(ses.nombre)}</h1>
              <p class="auth-lead">${esc(ses.email)}</p>
            </div>
          </div>
          <form id="form-perf" class="form-auth">
            <label>Nombre visible <input name="nombre" value="${esc(ses.nombre)}" required /></label>
            <button type="submit" class="btn sec">Guardar nombre</button>
            <p class="msg ok" id="perf-ok" hidden>Perfil actualizado.</p>
          </form>
          <div class="perfil-stats">
            <div><span class="stat-num">${r.pct}%</span><span class="stat-lbl">Módulos vistos</span></div>
            <div><span class="stat-num">${r.n}/${r.total}</span><span class="stat-lbl">Completados</span></div>
            <div><span class="stat-num">${(Auth.exportarAuditoria() || []).length}</span><span class="stat-lbl">Eventos en bitácora</span></div>
          </div>
          ${p.examen ? `<p class="muted">Último examen: ${p.examen.bien} / ${p.examen.total} correctas.</p>` : ""}
          <button type="button" class="btn linea" id="btn-audit">Descargar bitácora (JSON)</button>
          <button type="button" class="btn sec" id="btn-salir">Cerrar sesión</button>
        </div>
      </section>`;
    document.getElementById("form-perf").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const res = Auth.actualizarPerfil({ nombre: ev.target.nombre.value });
      const ok = document.getElementById("perf-ok");
      if (res.ok) {
        ok.hidden = false;
        actualizarBarraAuth();
      }
    });
    document.getElementById("btn-salir").onclick = () => {
      Auth.salir();
      location.hash = "inicio";
    };
    document.getElementById("btn-audit").onclick = () => {
      const blob = new Blob([JSON.stringify(Auth.exportarAuditoria(), null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `dsp-acond-audit-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      Auth.auditar("export_audit", { email: ses.email });
    };
  }

  function pintarLegal() {
    setNav("");
    actualizarBarraAuth();
    document.title = "Términos · DSP · Acondicionamiento";
    vista.innerHTML = `
      <h1>Términos y privacidad (versión estudio)</h1>
      <div class="bloque">
        <h2>Qué es</h2>
        <p>Laboratorio didáctico de DSP y acondicionamiento. No sustituye normativa, curso oficial ni criterio en planta.</p>
        <h2>Datos en el navegador</h2>
        <p>El avance de módulos se guarda en este navegador (almacenamiento local). No hay cuentas de usuario ni servidor de autenticación: el laboratorio está publicado como sitio estático.</p>
        <h2>Imágenes y motor</h2>
        <p>Fotos con licencia libre (ver Uso). Cálculos con motor DSP-ACOND 1.0.0, determinista, sin IA en tiempo de ejecución.</p>
        <h2>Acceso</h2>
        <p>El laboratorio web es gratuito y de estudio. No sustituye formación reglada ni el criterio del responsable en planta.</p>
        <h2>Opinión y visitas</h2>
        <p>El botón <strong>Dejar mi opinión</strong> en <a href="#uso">Uso</a> abre un formulario de Google: solo guardamos lo que tú escribes, sin cuenta en este sitio. Si activamos un contador de visitas agregadas (GoatCounter), se indica aquí; no usamos datos personales del visitante.</p>
        <p><a href="#uso">Uso del laboratorio</a></p>
      </div>`;
  }

  function pintarInicio() {
    setNav("inicio");
    actualizarBarraAuth();
    const r = resumen();
    const C = globalThis.ConfigPublicoDSP || {};
    const form = C.formularioOpinion;
    const escucha = C.escuchaActiva !== false && form;
    vista.innerHTML = `
      <section class="hero">
        <div class="hero-copy">
          <p class="kicker">Instrumentación · DSP · planta</p>
          <h1>Acondicionar la señal <span>antes</span> de creerla</h1>
          <p class="lead">Aquí aprendes a <strong>acondicionar</strong> una señal antes de confiar en ella: quitar el 60&nbsp;Hz de la red, no deformar el pulso del encoder, ver si un pico es el eje del motor o solo ruido eléctrico. Cada gráfica y cada coeficiente salen del motor DSP-ACOND (cálculo fijo y repetible), no de un texto generado.</p>
          <div class="acciones">
            <a class="btn" href="#lab">Abrir laboratorio</a>
            <a class="btn sec" href="#modulos">Seguir los módulos</a>
            <a class="btn linea" href="#selector">Elegir un filtro</a>
          </div>
        </div>
        <div class="hero-foto-wrap">
          ${foto("hero", "hero-foto")}
          <p class="hero-leyenda"><strong>Caso que se repite:</strong> motor 1800&nbsp;rpm (30&nbsp;Hz), red 60&nbsp;Hz, muestreo 2000&nbsp;Hz. Cada módulo usa esos números; el video es contexto de planta.</p>
        </div>
      </section>
      ${
        escucha
          ? `<div class="aviso-beta"><strong>¿Te sirvió?</strong> Cuéntanos en unos 2 minutos (opcional) para seguir mejorando el laboratorio. <a href="${form}" target="_blank" rel="noopener">Dejar mi opinión</a> · <a href="#uso">Compartir y más info</a></div>`
          : ""
      }
      <div class="avance">
        <strong>Tu avance · ${r.n} / ${r.total} módulos</strong>
        <div class="barra" aria-hidden="true"><span style="width:${r.pct}%"></span></div>
      </div>
      <h2>Para qué sirve en planta</h2>
      <div class="rejilla">
        <a class="tarjeta" href="#m/vibracion">${foto("motor")}<div class="cuerpo"><strong>Vibración de motor</strong><span class="muted">1×, 2× y el 60 Hz que tapa el eje.</span></div></a>
        <a class="tarjeta" href="#m/pulsos">${foto("hmi")}<div class="cuerpo"><strong>Pulsos del encoder</strong><span class="muted">Cuando el variador arranca y el PLC pierde cuentas.</span></div></a>
        <a class="tarjeta" href="#m/ruido">${foto("tablero")}<div class="cuerpo"><strong>Tablero y tierra</strong><span class="muted">La interferencia entra por cables, no por magia.</span></div></a>
        <a class="tarjeta" href="#m/iir">${foto("chip")}<div class="cuerpo"><strong>El filtro en el chip</strong><span class="muted">FIR, IIR, polos y la ecuación que sí se puede defender.</span></div></a>
      </div>
      <h2>Ocho módulos</h2>
      <p class="muted">En cada uno: un ejemplo con números, texto corto, video de planta y el mismo caso en el laboratorio.</p>
      <div class="acciones">
        <a class="btn" href="#m/sensor">Empezar por el muestreo</a>
        <a class="btn linea" href="#csv">Cargar un CSV</a>
        <a class="btn linea" href="#mod">Ver modulación</a>
      </div>
    `;
  }

  function pintarModulos() {
    setNav("modulos");
    vista.innerHTML = `
      <h1>Módulos</h1>
      <p class="lead">Un caso recorre los ocho módulos: motor 1800 rpm (30 Hz), interferencia de red 60 Hz, fs = 2000 Hz. El laboratorio usa ese mismo registro sintético.</p>
      <div class="rejilla">
        ${MODULOS.map(
          (m) => `
          <a class="tarjeta" href="#m/${m.id}">
            ${foto(m.foto)}
            <div class="cuerpo">
              <span class="kicker">${m.n} ${hecho(m.id) ? "· hecho" : ""}</span>
              <strong>${m.titulo}</strong>
              <span class="muted">${m.gancho}</span>
            </div>
          </a>`
        ).join("")}
      </div>
    `;
  }

  function htmlSeccionesModulo(secciones) {
    if (!secciones || !secciones.length) return "";
    return secciones
      .map(
        (s) =>
          `${s.titulo ? `<h3 class="mod-h3">${s.titulo}</h3>` : ""}${(s.parrafos || []).map((p) => `<p class="cuerpo">${p}</p>`).join("")}${s.nota ? `<p class="nota">${s.nota}</p>` : ""}`
      )
      .join("");
  }

  function pintarModulo(id) {
    const m = MODULOS.find((x) => x.id === id) || MODULOS[0];
    const planta = (globalThis.PlantaDSP && globalThis.PlantaDSP[m.id]) || null;
    setNav("modulos");
    const tienePostPlanta = Boolean(m.seccionesPostPlanta && m.seccionesPostPlanta.length);
    const cuerpo = m.secciones
      ? htmlSeccionesModulo(m.secciones)
      : (m.teoria || []).map((t) => `<p class="cuerpo">${t}</p>`).join("");
    const cuerpoPost = tienePostPlanta ? htmlSeccionesModulo(m.seccionesPostPlanta) : "";
    const pieCierre = m.cierre ? `<p class="cuerpo cierre">${m.cierre}</p>` : "";
    const bloqueLectura = (html) => (html ? `<div class="bloque lectura">${html}</div>` : "");
    const escena = planta
      ? `<section class="escena-planta">
        <p class="kicker">Contexto de planta</p>
        <h2>${planta.titulo}</h2>
        <figure class="planta-media">
          <video id="vid-planta" playsinline loop muted poster="${planta.poster}" src="${planta.video}"></video>
          <figcaption>${planta.pie}</figcaption>
        </figure>
        <p class="cuerpo">${planta.historia}</p>
        ${planta.consejo ? `<p class="nota">${planta.consejo}</p>` : ""}
        <div class="acciones">
          <button type="button" class="btn" id="oir-planta">${planta.oir}</button>
          <button type="button" class="btn linea" id="parar-planta">Silencio</button>
        </div>
      </section>`
      : `<div class="banner">${foto(m.foto)}</div>`;
    vista.innerHTML = `
      <nav class="miga"><a href="#modulos">← Módulos</a> · ${m.n} de ${MODULOS.length}</nav>
      <p class="kicker">Módulo ${m.n}</p>
      <h1>${m.titulo}</h1>
      <p class="lead">${m.gancho}</p>
      ${m.intro ? `<p class="mod-intro">${m.intro}</p>` : ""}
      ${bloqueLectura(tienePostPlanta ? cuerpo : cuerpo + pieCierre)}
      ${escena}
      ${tienePostPlanta ? bloqueLectura(cuerpoPost + pieCierre) : ""}
      <div class="bloque">
        <h2>${m.labTitulo || "Lo que vería el instrumento"}</h2>
        <p class="cuerpo">${m.labGuia || "Registro del instrumento (misma fs). Compáralo con el ejemplo de arriba."}</p>
        <div class="acciones">
          <button type="button" class="btn" id="abrir-lab-mod">Abrir laboratorio de este caso</button>
          <button type="button" class="btn linea" id="oir-caso">Oír el registro (DSP)</button>
        </div>
        <div id="mini-plot"></div>
      </div>
      <div class="bloque quiz" id="quiz">
        <h2>Comprueba lo que aprendiste</h2>
        <p class="cuerpo muted">Responde las tres. Cuando aciertes todas, el módulo se guarda en tu avance y aparece el botón para seguir.</p>
        ${m.quiz
          .map(
            (q, i) => `
          <p><strong>${i + 1}.</strong> ${q.p}</p>
          ${q.ops.map((op, j) => `<button type="button" data-q="${i}" data-j="${j}">${op}</button>`).join("")}
        `
          )
          .join("")}
        <p id="quiz-msg" class="msg" hidden></p>
        <div id="quiz-cta" class="quiz-cta" hidden>
          <p class="kicker">Qué hacer ahora</p>
          <p class="cuerpo"><strong>Módulo ${m.n} cerrado.</strong> Puedes pasar al siguiente o repasar el laboratorio.</p>
          <div class="acciones">
            <a class="btn sec" href="#modulos">Ver todos los módulos</a>
            <a class="btn linea" href="#lab">Abrir laboratorio</a>
          </div>
        </div>
      </div>
      ${navModulo(m)}
    `;
    const caso = M.generarEscenario({ escenario: m.labEscenario, fs: 2000, seed: 11, dur: 0.2 });
    const plot = G.crearCanvas(document.getElementById("mini-plot"), 200);
    G.dibujarSerie(plot, [{ pts: G.ptsDe(caso.t, caso.medida), color: "#c45c26" }], { ejeY: "medida" });
    const vid = document.getElementById("vid-planta");
    if (vid) {
      vid.play().catch(() => {});
    }
    document.getElementById("oir-planta")?.addEventListener("click", () => {
      if (vid) {
        vid.muted = true;
        vid.play().catch(() => {});
      }
      A.reproducirArchivo(planta.audio);
    });
    document.getElementById("parar-planta")?.addEventListener("click", () => A.cortar());
    document.getElementById("abrir-lab-mod").onclick = () => {
      A.cortar();
      estado.lab.escenario = m.labEscenario;
      location.hash = "#lab";
    };
    document.getElementById("oir-caso").onclick = () => A.reproducir(caso.medida, caso.fs);
    const aciertos = {};
    const msg = document.getElementById("quiz-msg");
    const cta = document.getElementById("quiz-cta");

    function refrescarQuiz() {
      const total = m.quiz.length;
      const contestadas = Object.keys(aciertos).length;
      const nOk = Object.values(aciertos).filter(Boolean).length;
      const listo = contestadas === total && nOk === total;
      if (listo) {
        marcar(m.id);
        msg.hidden = false;
        msg.className = "msg ok";
        const ses = cuentasPublicas() ? Auth?.sesion() : null;
        msg.innerHTML = `<strong>Módulo ${m.n} completado.</strong> Quedó en tu avance${
          ses ? ` (cuenta ${esc(ses.email)})` : " en este navegador"
        }.`;
        cta.hidden = false;
        cta.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      cta.hidden = true;
      msg.hidden = false;
      if (contestadas < total) {
        msg.className = "msg";
        msg.textContent = `Llevas ${contestadas} de ${total} preguntas respondidas. Acerta las tres para cerrar el módulo.`;
      } else {
        msg.className = "msg bad";
        msg.textContent = `Tienes ${nOk} de ${total} bien. Repasa la escena de planta o el laboratorio y vuelve a intentar.`;
      }
    }

    if (hecho(m.id)) {
      msg.hidden = false;
      msg.className = "msg ok";
      msg.innerHTML = `<strong>Ya completaste este módulo.</strong> Puedes seguir al siguiente o repasar.`;
      cta.hidden = false;
    }

    document.getElementById("quiz").onclick = (ev) => {
      const b = ev.target.closest("button[data-q]");
      if (!b) return;
      const qi = Number(b.dataset.q);
      const j = Number(b.dataset.j);
      const q = m.quiz[qi];
      [...document.querySelectorAll(`#quiz button[data-q="${qi}"]`)].forEach((x) => x.classList.remove("bien", "mal"));
      if (j === q.ok) {
        b.classList.add("bien");
        aciertos[qi] = true;
      } else {
        b.classList.add("mal");
        aciertos[qi] = false;
      }
      refrescarQuiz();
    };
  }

  function leerLabForm() {
    const g = (id) => document.getElementById(id);
    estado.lab.escenario = g("escenario").value;
    estado.lab.fs = Number(g("fs").value);
    estado.lab.seed = Number(g("seed").value);
    estado.lab.familia = g("familia").value;
    estado.lab.tipo = g("tipo").value;
    estado.lab.ventana = g("ventana").value;
    estado.lab.orden = Number(g("orden").value);
    estado.lab.fc = Number(g("fc").value);
    estado.lab.f0 = Number(g("f0").value);
    estado.lab.Q = Number(g("Q").value);
  }

  function construirFiltroLab() {
    const L = estado.lab;
    if (L.familia === "fir") {
      return M.disenarFir({ fs: L.fs, tipo: L.tipo === "notch" ? "pasabajos" : L.tipo, fc: L.fc, orden: Math.max(8, L.orden), ventana: L.ventana });
    }
    if (L.familia === "notch") return M.disenarNotch({ fs: L.fs, f0: L.f0, Q: L.Q });
    return M.disenarIir({
      fs: L.fs,
      tipo: L.tipo === "notch" ? "pasabajos" : L.tipo,
      familia: L.familia,
      orden: Math.min(8, L.orden),
      fc: L.fc,
      rippleDb: 0.5,
    });
  }

  function correrLab(senal) {
    const filtro = construirFiltroLab();
    const y = M.aplicarFiltro(senal.medida, filtro);
    const est = M.estable(filtro);
    const espectroAntes = M.espectro(senal.medida, senal.fs);
    const espectroDesp = M.espectro(y, senal.fs);
    const resp = M.respuestaFreq(filtro, 220);
    const snrAntes = senal.limpia ? M.snrDb(senal.limpia, senal.medida) : null;
    const snrDesp = senal.limpia ? M.snrDb(senal.limpia, y) : null;
    const corrida = {
      senal,
      filtro,
      y,
      est,
      espectroAntes,
      espectroDesp,
      resp,
      metricas: {
        snrAntes,
        snrDesp,
        rmsAntes: M.rms(senal.medida),
        rmsDesp: M.rms(y),
      },
    };
    estado.ultima = corrida;
    return corrida;
  }

  function pintarCorrida(host, corrida) {
    const fCita = corrida.filtro.f0 || corrida.filtro.fc;
    let bodeNota = "";
    if (corrida.resp && corrida.resp.ptsMag && fCita) {
      const bin = corrida.resp.ptsMag.reduce((best, p) =>
        Math.abs(p.f - fCita) < Math.abs(best.f - fCita) ? p : best
      );
      bodeNota = ` · bin más cercano a ${fCita} Hz: ${bin.f.toFixed(4)} Hz → ${bin.y.toFixed(2)} dB (no es el cero teórico en f exacta)`;
    }
    host.innerHTML = `
      <div class="metricas">
        <span class="chip ${corrida.est.ok ? "ok" : "bad"}">${corrida.est.ok ? "Estable" : "Inestable"} · ${corrida.est.motivo}</span>
        <span class="chip">${corrida.filtro.familia} · ${corrida.filtro.tipo}</span>
        ${corrida.metricas.snrAntes != null ? `<span class="chip">SNR antes ${corrida.metricas.snrAntes.toFixed(1)} dB · vs limpia sintética</span>` : ""}
        ${corrida.metricas.snrDesp != null ? `<span class="chip">SNR después ${corrida.metricas.snrDesp.toFixed(1)} dB · vs limpia sintética</span>` : ""}
      </div>
      <div class="lab-grid dos">
        <div><p class="muted">Tiempo · sucia y filtrada</p><div id="p-tiempo"></div></div>
        <div><p class="muted">Espectro después</p><div id="p-fft"></div></div>
        <div><p class="muted">Magnitud |H(f)| en dB${bodeNota}</p><div id="p-bode"></div></div>
        <div><p class="muted">Polos y ceros</p><div id="p-polos"></div></div>
      </div>
      <div class="acciones">
        <button type="button" class="btn" id="oir-antes">Oír antes</button>
        <button type="button" class="btn sec" id="oir-desp">Oír después</button>
        <a class="btn linea" href="#memoria">Memoria de cálculo</a>
      </div>
      <pre>${M.ecuacionDiferencias(corrida.filtro)}</pre>
    `;
    const t = corrida.senal.t;
    G.dibujarSerie(G.crearCanvas(document.getElementById("p-tiempo"), 210), [
      { pts: G.ptsDe(t, corrida.senal.medida), color: "#c4b39a", width: 1.6 },
      { pts: G.ptsDe(t, corrida.y), color: "#1f6f6a", width: 2.3 },
    ]);
    G.dibujarSerie(
      G.crearCanvas(document.getElementById("p-fft"), 210),
      [{ pts: corrida.espectroDesp.bins.filter((b) => b.f <= corrida.senal.fs / 2), color: "#c45c26" }],
      { ejeX: "f (Hz)", ejeY: "|X|" }
    );
    G.dibujarSerie(G.crearCanvas(document.getElementById("p-bode"), 210), [{ pts: corrida.resp.ptsMag, color: "#1f2a30" }], {
      ejeX: "f (Hz)",
      ejeY: "dB",
    });
    G.dibujarPolos(G.crearCanvas(document.getElementById("p-polos"), 210), corrida.filtro.polos || [{ re: 0, im: 0 }], corrida.filtro.ceros || []);
    document.getElementById("oir-antes").onclick = () => A.reproducir(corrida.senal.medida, corrida.senal.fs);
    document.getElementById("oir-desp").onclick = () => A.reproducir(corrida.y, corrida.senal.fs);
  }

  function pintarLab() {
    setNav("lab");
    const L = estado.lab;
    vista.innerHTML = `
      <h1>Laboratorio</h1>
      <p class="lead">${estado.usarCsv && estado.csvSenal ? "Estás filtrando el CSV que cargaste. Pulsa Calcular tras cambiar el filtro. Para volver a una señal sintética, elige un escenario y pulsa Calcular de nuevo." : "Elige un caso de planta (motor, encoder, tono). Genera la señal medida con red, variador y ruido; aplica un filtro y compara tiempo, espectro, Bode y polos. Usa Oír antes / Oír después."}</p>
      <div class="bloque">
        <div class="controles">
          <label>Escenario
            <select id="escenario">
              <option value="vibracion">Vibración de motor</option>
              <option value="pulsos">Pulsos de encoder</option>
              <option value="instrumento">Instrumento lento</option>
              <option value="tono">Tono de prueba</option>
            </select>
          </label>
          <label>fs (Hz)<input id="fs" type="number" min="200" max="20000" value="${L.fs}" /></label>
          <label>Semilla<input id="seed" type="number" value="${L.seed}" /></label>
          <label>Familia
            <select id="familia">
              <option value="notch">IIR notch</option>
              <option value="butterworth">IIR Butterworth</option>
              <option value="chebyshev1">IIR Chebyshev I</option>
              <option value="fir">FIR ventana</option>
            </select>
          </label>
          <label>Tipo
            <select id="tipo">
              <option value="pasabajos">Pasabajos</option>
              <option value="pasaaltos">Pasaaltos</option>
              <option value="pasabanda">Pasabanda (FIR)</option>
              <option value="rechazabanda">Rechazabanda (FIR)</option>
            </select>
          </label>
          <label>Ventana FIR
            <select id="ventana">
              <option>hamming</option><option>hann</option><option>blackman</option><option>kaiser</option><option>rect</option>
            </select>
          </label>
          <label>Orden<input id="orden" type="number" min="2" max="64" value="${L.orden}" /></label>
          <label>fc (Hz)<input id="fc" type="number" value="${L.fc}" /></label>
          <label>f0 notch (Hz)<input id="f0" type="number" value="${L.f0}" /></label>
          <label>Q notch<input id="Q" type="number" step="0.5" value="${L.Q}" /></label>
        </div>
        <div class="acciones"><button type="button" class="btn" id="correr">Calcular</button></div>
      </div>
      <div id="salida-lab"></div>
    `;
    document.getElementById("escenario").value = L.escenario;
    document.getElementById("familia").value = L.familia;
    document.getElementById("tipo").value = L.tipo;
    document.getElementById("ventana").value = L.ventana;
    const correr = () => {
      leerLabForm();
      if (!M.nyquistOk(estado.lab.fs, estado.lab.fc) && estado.lab.familia !== "notch") {
        document.getElementById("salida-lab").innerHTML = `<p class="chip bad">Nyquist: fc debe quedar bajo fs/2.</p>`;
        return;
      }
      let senal;
      if (estado.usarCsv && estado.csvSenal) {
        senal = estado.csvSenal;
        estado.lab.fs = senal.fs;
      } else {
        senal = M.generarEscenario({
          escenario: estado.lab.escenario,
          fs: estado.lab.fs,
          seed: estado.lab.seed,
          dur: 0.25,
        });
      }
      pintarCorrida(document.getElementById("salida-lab"), correrLab(senal));
    };
    document.getElementById("escenario").onchange = () => {
      estado.usarCsv = false;
    };
    document.getElementById("correr").onclick = correr;
    correr();
  }

  function pintarSelector() {
    setNav("selector");
    vista.innerHTML = `
      <h1>Elegir filtro</h1>
      <p class="lead">Respondes con datos (fs, banda útil, interferencia, fase, orden, latencia). El motor aplica reglas fijas: recomendación, reglas activadas y diseños descartados con motivo.</p>
      <div class="bloque">
        <div class="controles">
          <label>fs (Hz)<input id="s-fs" type="number" value="4000" /></label>
          <label>Banda útil (Hz)<input id="s-util" type="number" value="30" /></label>
          <label>Interferencia (Hz)<input id="s-int" type="number" value="60" /></label>
          <label>Orden máximo<input id="s-ord" type="number" value="32" /></label>
          <label>Latencia máx. (ms)<input id="s-lat" type="number" value="20" /></label>
          <label>Escenario
            <select id="s-esc">
              <option value="red">Tono de red 50/60 Hz</option>
              <option value="vfd">Armónicos de variador</option>
              <option value="pulsos">Pulsos / flanco</option>
              <option value="tono">Caso general</option>
            </select>
          </label>
          <label>Fase lineal
            <select id="s-fase"><option value="no">No hace falta</option><option value="si">Obligatoria</option></select>
          </label>
        </div>
        <div class="acciones"><button type="button" class="btn" id="s-correr">Aplicar reglas</button></div>
      </div>
      <div id="s-out"></div>
    `;
    document.getElementById("s-correr").onclick = () => {
      const sel = M.seleccionarFiltro({
        fs: Number(document.getElementById("s-fs").value),
        fUtil: Number(document.getElementById("s-util").value),
        fInterf: Number(document.getElementById("s-int").value),
        ordenMax: Number(document.getElementById("s-ord").value),
        latenciaMaxMs: Number(document.getElementById("s-lat").value),
        escenario: document.getElementById("s-esc").value,
        faseLineal: document.getElementById("s-fase").value === "si",
      });
      const out = document.getElementById("s-out");
      if (!sel.ok) {
        out.innerHTML = `<p class="chip bad">${sel.error}</p>`;
        return;
      }
      const filtro = M.construirFiltroDesdeSeleccion(sel);
      out.innerHTML = `
        <div class="bloque">
          <h2>${sel.justificacion}</h2>
          <p>${
            sel.faseLineal
              ? `Retardo de grupo FIR (constante): <strong>${sel.latenciaMs.toFixed(2)} ms</strong> = N / (2·fs). Fase lineal: sí.`
              : `Latencia de referencia IIR: <strong>${sel.latenciaMs.toFixed(2)} ms</strong> = orden / fs (orden de magnitud). El retardo de grupo de un IIR <strong>no es constante</strong>: bajo en la banda de paso, pico cerca del corte o del notch. Fase lineal: no.`
          }</p>
          <h3>Reglas usadas</h3>
          <ul>${sel.reglas.map((r) => `<li><strong>${r.id}</strong> — ${r.texto}</li>`).join("")}</ul>
          <h3>Descartes</h3>
          <ul>${sel.descartes.map((d) => `<li><strong>${d.familia}</strong> — ${d.motivo}</li>`).join("")}</ul>
          <div class="acciones">
            <button type="button" class="btn" id="s-lab">Llevar al laboratorio</button>
          </div>
        </div>
      `;
      estado.ultimaSel = sel;
      estado.ultimaFiltroSel = filtro;
      document.getElementById("s-lab").onclick = () => {
        estado.lab.fs = sel.fs;
        estado.lab.familia = sel.familia === "FIR" ? "fir" : sel.familia;
        estado.lab.tipo = sel.tipo === "notch" ? "pasabajos" : sel.tipo;
        estado.lab.orden = sel.orden;
        estado.lab.fc = sel.fc || sel.f0 || estado.lab.fc;
        estado.lab.f0 = sel.f0 || estado.lab.f0;
        if (sel.familia === "notch") estado.lab.escenario = "vibracion";
        location.hash = "#lab";
      };
    };
  }

  function pintarCsv() {
    setNav("csv");
    vista.innerHTML = `
      <h1>Cargar CSV</h1>
      <p class="lead">Una columna de muestras, o tiempo y valor. Declara fs si el archivo no trae tiempo. Hay un ejemplo de vibración listo.</p>
      <div class="bloque">
        <div class="controles">
          <label>Archivo CSV<input id="csv-file" type="file" accept=".csv,text/csv" /></label>
          <label>fs si no hay tiempo (Hz)<input id="csv-fs" type="number" value="2000" /></label>
        </div>
        <div class="acciones">
          <button type="button" class="btn" id="csv-ejemplo">Usar ejemplo de vibración</button>
          <a class="btn linea" href="ejemplo-vibracion.csv" download>Descargar ejemplo</a>
        </div>
        <p class="aviso">Tú confirmas que el archivo es de tu instrumento. La app no inventa unidades.</p>
      </div>
      <div id="csv-out"></div>
    `;
    const procesar = (texto) => {
      try {
        const senal = M.parseCsv(texto, Number(document.getElementById("csv-fs").value));
        senal.limpia = null;
        estado.lab.fs = senal.fs;
        estado.lab.familia = "notch";
        const y = M.aplicarFiltro(senal.medida, M.disenarNotch({ fs: senal.fs, f0: 60, Q: 12 }));
        const host = document.getElementById("csv-out");
        host.innerHTML = `<div class="bloque"><p>${senal.n} muestras · fs = ${senal.fs.toFixed(2)} Hz. Filtro de arranque: notch 60 Hz. Cambia el diseño en el laboratorio si hace falta.</p><div id="csv-plot"></div>
          <div class="acciones"><button class="btn" type="button" id="csv-lab">Abrir en laboratorio con esta fs</button></div></div>`;
        G.dibujarSerie(G.crearCanvas(document.getElementById("csv-plot"), 220), [
          { pts: G.ptsDe(senal.t, senal.medida), color: "#c4b39a" },
          { pts: G.ptsDe(senal.t, y), color: "#1f6f6a" },
        ]);
        estado.csvSenal = senal;
        document.getElementById("csv-lab").onclick = () => {
          estado.usarCsv = true;
          location.hash = "#lab";
        };
      } catch (err) {
        document.getElementById("csv-out").innerHTML = `<p class="chip bad">${err.message}</p>`;
      }
    };
    document.getElementById("csv-file").onchange = async (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      procesar(await f.text());
    };
    document.getElementById("csv-ejemplo").onclick = async () => {
      const txt = await fetch("ejemplo-vibracion.csv").then((r) => r.text());
      procesar(txt);
    };
  }

  function pintarMod() {
    setNav("lab");
    vista.innerHTML = `
      <h1>Modulación</h1>
      <p class="lead">AM, FM, FSK y PSK de laboratorio. En AM, la envolvente recupera el mensaje.</p>
      <div class="bloque">
        <div class="controles">
          <label>Tipo
            <select id="mod-tipo"><option>AM</option><option>FM</option><option>FSK</option><option>PSK</option></select>
          </label>
          <label>fm (Hz)<input id="mod-fm" type="number" value="80" /></label>
          <label>fc (Hz)<input id="mod-fc" type="number" value="800" /></label>
          <label>Índice<input id="mod-m" type="number" step="0.1" value="0.7" /></label>
        </div>
        <div class="acciones"><button class="btn" type="button" id="mod-correr">Dibujar</button></div>
      </div>
      <div id="mod-out"></div>
    `;
    const correr = () => {
      const tipo = document.getElementById("mod-tipo").value;
      const r = M.modular({
        tipo,
        fs: 8000,
        dur: 0.06,
        fm: Number(document.getElementById("mod-fm").value),
        fc: Number(document.getElementById("mod-fc").value),
        indice: Number(document.getElementById("mod-m").value),
      });
      const env = tipo === "AM" ? M.demodularEnvolvente(r.modulada, r.fs, 160) : null;
      document.getElementById("mod-out").innerHTML = `
        <div class="lab-grid dos">
          <div><p class="muted">Mensaje</p><div id="mod-msg"></div></div>
          <div><p class="muted">Modulada</p><div id="mod-mod"></div></div>
          ${env ? `<div><p class="muted">Envolvente recuperada</p><div id="mod-env"></div></div>` : ""}
        </div>`;
      G.dibujarSerie(G.crearCanvas(document.getElementById("mod-msg"), 180), [{ pts: G.ptsDe(r.t, r.mensaje), color: "#1f6f6a" }]);
      G.dibujarSerie(G.crearCanvas(document.getElementById("mod-mod"), 180), [{ pts: G.ptsDe(r.t, r.modulada), color: "#c45c26" }]);
      if (env) G.dibujarSerie(G.crearCanvas(document.getElementById("mod-env"), 180), [{ pts: G.ptsDe(r.t, env), color: "#1f2a30" }]);
    };
    document.getElementById("mod-correr").onclick = correr;
    correr();
  }

  function pintarMemoria() {
    setNav("lab");
    if (!estado.ultima) {
      vista.innerHTML = `<h1>Memoria de cálculo</h1><p>Primero corre el laboratorio.</p><a class="btn" href="#lab">Ir al laboratorio</a>`;
      return;
    }
    const c = estado.ultima;
    const mem = M.memoriaCorrida({
      escenario: c.senal.escenario,
      fs: c.senal.fs,
      seed: c.senal.seed,
      dur: c.senal.t && c.senal.t.length ? c.senal.t[c.senal.t.length - 1] : undefined,
      filtro: {
        familia: c.filtro.familia,
        tipo: c.filtro.tipo,
        orden: c.filtro.orden,
        fs: c.filtro.fs,
        fc: c.filtro.fc,
        f0: c.filtro.f0,
        Q: c.filtro.Q,
        ventana: c.filtro.ventana,
        b: c.filtro.b,
        sos: c.filtro.sos,
        polos: c.filtro.polos,
        ceros: c.filtro.ceros,
      },
      metricas: c.metricas,
      notas: {
        snr: "snrAntes y snrDesp son snrDb(limpia_sintetica, medida) y snrDb(limpia_sintetica, y). No es SNR de planta real.",
        bode: "La malla de Bode usa bins discretos; en un notch el mínimo graficado es el bin más cercano a f0, no −∞ dB en f0 exacta.",
        latenciaIir: "Si el selector reportó latencia IIR, es orden/fs, no retardo de grupo constante.",
        repetibilidad: "Sin reloj de pared: mismas fs, semilla, escenario, filtro y duración producen el mismo JSON.",
      },
    });
    const json = JSON.stringify(mem, null, 2);
    vista.innerHTML = `
      <h1>Memoria de cálculo</h1>
      <p class="lead">Parámetros, coeficientes, ecuación, estabilidad y versión del motor. El JSON no lleva reloj de pared: la misma corrida se puede repetir byte a byte. Descárgalo para archivarlo.</p>
      <pre>${json.replace(/</g, "&lt;")}</pre>
      <div class="acciones">
        <button type="button" class="btn" id="bajar-json">Descargar JSON</button>
        <button type="button" class="btn linea" id="imprimir">Imprimir / PDF</button>
      </div>
    `;
    document.getElementById("bajar-json").onclick = () => {
      const blob = new Blob([json], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "memoria-dsp-acond.json";
      a.click();
    };
    document.getElementById("imprimir").onclick = () => window.print();
  }

  function pintarExamen() {
    setNav("examen");
    vista.innerHTML = `
      <h1>Examen de 12</h1>
      <p class="lead">Una pregunta cada vez. Al final ves el recuento: aciertos sobre 12, sin pesos. Es autoevaluación de estudio, no un examen oficial con nota; en una web estática la clave vive en el código del navegador.</p>
      <div class="bloque" id="ex"></div>
    `;
    let i = 0;
    let bien = 0;
    const caja = document.getElementById("ex");
    const paso = () => {
      if (i >= EXAMEN.length) {
        caja.innerHTML = `<h2>${bien} / ${EXAMEN.length}</h2><p>Repasa el módulo donde hayas fallado y vuelve al laboratorio.</p><a class="btn" href="#modulos">Volver a módulos</a>`;
        const p = prog();
        p.examen = { bien, total: EXAMEN.length, fecha: new Date().toISOString() };
        guardar(p);
        return;
      }
      const q = EXAMEN[i];
      caja.innerHTML = `<p class="kicker">${i + 1} / ${EXAMEN.length}</p><h2>${q.p}</h2>` + q.ops.map((op, j) => `<button type="button" class="btn linea" data-j="${j}" style="display:block;width:100%;margin:0.4rem 0;border-radius:0.8rem">${op}</button>`).join("");
      caja.onclick = (ev) => {
        const b = ev.target.closest("button[data-j]");
        if (!b) return;
        if (Number(b.dataset.j) === q.ok) bien += 1;
        i += 1;
        paso();
      };
    };
    paso();
  }

  function pintarUso() {
    setNav("uso");
    actualizarBarraAuth();
    const C = globalThis.ConfigPublicoDSP || {};
    const base = C.urlPublica || "https://hernan240254.github.io/dsp-acondicionamiento/";
    const utm = C.enlaceConUtm || ((m) => `${base}?utm_medium=${m}`);
    const form = C.formularioOpinion;
    const escucha = C.escuchaActiva !== false && form;
    const gc = C.goatCounter;
    vista.innerHTML = `
      <h1>Uso del laboratorio</h1>
      <div class="bloque">
        <p>Material de estudio gratuito en la web. No sustituye el curso oficial ni el criterio del ingeniero en planta.</p>
        <p>El avance de los módulos se guarda <strong>solo en este navegador</strong>. No hay cuentas en servidor. Lee <a href="#legal">términos y privacidad</a>.</p>
        <p>El motor DSP-ACOND 1.0.0 calcula FIR por ventanas, Butterworth, Chebyshev I y notch.</p>
        <h2>Acceso</h2>
        <p><strong><a href="${base}" target="_blank" rel="noopener">${base}</a></strong></p>
        <p class="cuerpo muted">En el móvil: menú del navegador (⋮) → <strong>Añadir a pantalla de inicio</strong> para abrirlo como app. En el PC puedes guardar el enlace en favoritos.</p>
      </div>
      ${
        escucha
          ? `<div class="bloque prueba-publica">
        <h2>¿Te sirvió? (escucha abierta)</h2>
        <p class="cuerpo">Este laboratorio está en internet para que practiques sin instalar nada. Si probaste módulos o el laboratorio, puedes decir en dos minutos si te fue útil: las respuestas van a una planilla que revisamos nosotros (sin pedirte cuenta en esta web).</p>
        <p class="cuerpo"><a class="btn" href="${form}" target="_blank" rel="noopener">Dejar mi opinión</a></p>
        <h3 class="mod-h3">Compartir el enlace</h3>
        <p class="cuerpo muted">Si compartes por un canal, estos enlaces ayudan a saber de dónde llegó quien entra (solo estadística del enlace, no datos personales).</p>
        <ul class="lista-enlaces">
          <li><strong>WhatsApp:</strong> <a href="${utm("whatsapp")}" target="_blank" rel="noopener">${utm("whatsapp")}</a></li>
          <li><strong>LinkedIn / red:</strong> <a href="${utm("linkedin")}" target="_blank" rel="noopener">${utm("linkedin")}</a></li>
          <li><strong>Correo:</strong> <a href="${utm("email")}" target="_blank" rel="noopener">${utm("email")}</a></li>
        </ul>
        <h3 class="mod-h3">Visitas en la página</h3>
        <p class="cuerpo">${
          gc
            ? "Contamos visitas de forma agregada (sin identificar personas) con GoatCounter."
            : "Próximo paso opcional: activar un contador de visitas agregadas (GoatCounter). Mientras tanto puedes ver en Google Search Console si Google muestra el sitio en búsquedas."
        }</p>
      </div>`
          : ""
      }
    `;
  }

  document.getElementById("btn-menu").onclick = () => {
    const n = document.getElementById("topnav");
    const abierto = n.classList.toggle("abierto");
    document.getElementById("btn-menu").setAttribute("aria-expanded", abierto ? "true" : "false");
  };

  window.addEventListener("hashchange", ir);
  window.addEventListener("resize", () => {
    if (hash() === "lab" && estado.ultima) {
      /* el canvas se redibuja al recalcular */
    }
  });
  ir();
})();
