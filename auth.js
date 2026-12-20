(function () {
  "use strict";

  const CUENTAS = "dsp-acond-cuentas-v1";
  const SESION = "dsp-acond-sesion-v1";
  const AUDIT = "dsp-acond-audit-v1";
  const MAX_AUDIT = 400;

  function leerCuentas() {
    try {
      return JSON.parse(localStorage.getItem(CUENTAS) || "{}");
    } catch {
      return {};
    }
  }

  function guardarCuentas(obj) {
    localStorage.setItem(CUENTAS, JSON.stringify(obj));
  }

  function hashClave(email, clave) {
    const s = `${String(email).trim().toLowerCase()}|${clave}`;
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = (h * 33) ^ s.charCodeAt(i);
    return `h${(h >>> 0).toString(16)}`;
  }

  function auditar(evento, detalle) {
    try {
      const log = JSON.parse(localStorage.getItem(AUDIT) || "[]");
      log.push({
        ts: new Date().toISOString(),
        evento,
        detalle: detalle || {},
        motor: globalThis.MotorDSP?.VERSION || "1.0.0",
      });
      while (log.length > MAX_AUDIT) log.shift();
      localStorage.setItem(AUDIT, JSON.stringify(log));
    } catch {
      /* no bloquear UX */
    }
  }

  function exportarAuditoria() {
    try {
      return JSON.parse(localStorage.getItem(AUDIT) || "[]");
    } catch {
      return [];
    }
  }

  function sesion() {
    try {
      const s = JSON.parse(localStorage.getItem(SESION) || "null");
      if (!s?.email) return null;
      const cuentas = leerCuentas();
      if (!cuentas[s.email]) {
        localStorage.removeItem(SESION);
        return null;
      }
      return { email: s.email, ...cuentas[s.email] };
    } catch {
      return null;
    }
  }

  function registrar({ nombre, email, clave, clave2 }) {
    const mail = String(email || "")
      .trim()
      .toLowerCase();
    const nom = String(nombre || "").trim();
    if (!nom || nom.length < 2) return { ok: false, error: "Escribe tu nombre (mínimo 2 caracteres)." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return { ok: false, error: "Correo no válido." };
    if (!clave || clave.length < 8) return { ok: false, error: "La contraseña debe tener al menos 8 caracteres." };
    if (clave !== clave2) return { ok: false, error: "Las contraseñas no coinciden." };
    const cuentas = leerCuentas();
    if (cuentas[mail]) return { ok: false, error: "Ya existe una cuenta con ese correo." };
    cuentas[mail] = {
      nombre: nom,
      hash: hashClave(mail, clave),
      creado: Date.now(),
      aceptoTerminos: Date.now(),
    };
    guardarCuentas(cuentas);
    localStorage.setItem(SESION, JSON.stringify({ email: mail }));
    auditar("cuenta_creada", { email: mail });
    return { ok: true };
  }

  function entrar(email, clave) {
    const mail = String(email || "")
      .trim()
      .toLowerCase();
    const cuentas = leerCuentas();
    const cuenta = cuentas[mail];
    if (!cuenta || cuenta.hash !== hashClave(mail, clave)) {
      auditar("login_fallido", { email: mail });
      return { ok: false, error: "Correo o contraseña incorrectos." };
    }
    localStorage.setItem(SESION, JSON.stringify({ email: mail }));
    auditar("login_ok", { email: mail });
    return { ok: true };
  }

  function salir() {
    const s = sesion();
    if (s) auditar("logout", { email: s.email });
    localStorage.removeItem(SESION);
  }

  function actualizarPerfil({ nombre }) {
    const s = sesion();
    if (!s) return { ok: false, error: "No hay sesión." };
    const nom = String(nombre || "").trim();
    if (nom.length < 2) return { ok: false, error: "Nombre demasiado corto." };
    const cuentas = leerCuentas();
    cuentas[s.email].nombre = nom;
    guardarCuentas(cuentas);
    auditar("perfil_actualizado", { email: s.email });
    return { ok: true };
  }

  globalThis.AuthDSP = {
    sesion,
    registrar,
    entrar,
    salir,
    actualizarPerfil,
    auditar,
    exportarAuditoria,
  };
})();