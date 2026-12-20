(function () {
  "use strict";

  function crearCanvas(contenedor, alto) {
    contenedor.replaceChildren();
    const canvas = document.createElement("canvas");
    const ancho = Math.max(280, contenedor.clientWidth || 360);
    canvas.width = ancho;
    canvas.height = alto || 210;
    canvas.style.width = "100%";
    canvas.style.height = (alto || 210) + "px";
    canvas.className = "canvas-senal";
    contenedor.append(canvas);
    return canvas;
  }

  function ejes(ctx, w, h, pad) {
    ctx.strokeStyle = "#d9cbb3";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, h - pad.b);
    ctx.lineTo(w - pad.r, h - pad.b);
    ctx.stroke();
  }

  function dibujarSerie(canvas, series, opts) {
    opts = opts || {};
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const pad = { l: 46, r: 14, t: 18, b: 30 };
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(0, 0, w, h);
    const all = series.flatMap((s) => s.pts);
    if (!all.length) return;
    let tMin = opts.tMin ?? Math.min(...all.map((p) => p.t));
    let tMax = opts.tMax ?? Math.max(...all.map((p) => p.t));
    let yMin = opts.yMin ?? Math.min(...all.map((p) => p.y));
    let yMax = opts.yMax ?? Math.max(...all.map((p) => p.y));
    if (yMin === yMax) {
      yMin -= 1;
      yMax += 1;
    }
    const margen = (yMax - yMin) * 0.12;
    yMin -= margen;
    yMax += margen;
    const xPx = (t) => pad.l + ((t - tMin) / (tMax - tMin || 1)) * (w - pad.l - pad.r);
    const yPx = (y) => pad.t + (1 - (y - yMin) / (yMax - yMin)) * (h - pad.t - pad.b);
    ejes(ctx, w, h, pad);
    const y0 = yPx(0);
    if (y0 >= pad.t && y0 <= h - pad.b) {
      ctx.strokeStyle = "#e7dcc8";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pad.l, y0);
      ctx.lineTo(w - pad.r, y0);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    for (const s of series) {
      ctx.strokeStyle = s.color || "#c45c26";
      ctx.lineWidth = s.width || 2.2;
      ctx.beginPath();
      s.pts.forEach((p, i) => {
        const x = xPx(p.t);
        const y = yPx(p.y);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
    ctx.fillStyle = "#5c6b73";
    ctx.font = "11px Outfit, sans-serif";
    ctx.fillText(opts.ejeX || "t (s)", w - pad.r - 36, h - 10);
    ctx.fillText(opts.ejeY || "x", 8, pad.t + 4);
  }

  function dibujarPolos(canvas, polos, ceros) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.36;
    ctx.strokeStyle = "#d9cbb3";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r - 12, cy);
    ctx.lineTo(cx + r + 12, cy);
    ctx.moveTo(cx, cy - r - 12);
    ctx.lineTo(cx, cy + r + 12);
    ctx.stroke();
    (ceros || []).forEach((z) => {
      ctx.strokeStyle = "#1f6f6a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx + z.re * r, cy - z.im * r, 6, 0, Math.PI * 2);
      ctx.stroke();
    });
    (polos || []).forEach((p) => {
      const x = cx + p.re * r;
      const y = cy - p.im * r;
      ctx.strokeStyle = "#c45c26";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 6);
      ctx.lineTo(x + 6, y + 6);
      ctx.moveTo(x + 6, y - 6);
      ctx.lineTo(x - 6, y + 6);
      ctx.stroke();
    });
    ctx.fillStyle = "#5c6b73";
    ctx.font = "11px Outfit, sans-serif";
    ctx.fillText("Plano Z  ·  × polos  ·  ○ ceros  ·  círculo |z|=1", 12, h - 10);
  }

  function ptsDe(t, y) {
    return y.map((v, i) => ({ t: t ? t[i] : i, y: v }));
  }

  globalThis.GraficosDSP = { crearCanvas, dibujarSerie, dibujarPolos, ptsDe };
})();
