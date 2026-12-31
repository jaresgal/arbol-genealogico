/* Árbol clásico, abanico, parientes y leyenda. */
(function(){
"use strict";
const A = window.A, P = A.P, $ = A.$, $$ = A.$$, esc = A.esc;
const marco = $("#marco");
let vista = "clasico", ramaActiva = null;

const medidor = document.createElement("canvas").getContext("2d");
const ancho = (t, px, peso) => { medidor.font = `${peso} ${px}px Figtree, system-ui, sans-serif`; return medidor.measureText(t).width; };
/* Parte un texto en líneas que quepan */
function partir(texto, max, px, peso){
  const out = [];
  texto.split(" ").filter(Boolean).forEach(w => {
    const u = out.length ? out[out.length - 1] + " " + w : w;
    if (out.length && ancho(u, px, peso) <= max) out[out.length - 1] = u; else out.push(w);
  });
  return out;
}
const iniciales = p => (p.nombre[0] || "") + ((p.apellidos[0] || "")[0] || "");
const GENERACIONES = ["", "Padres", "Abuelos", "Bisabuelos", "Tatarabuelos", "Trastatarabuelos"];
const NUMEROS = ["", "", "", "", "", "", "Seis", "Siete", "Ocho", "Nueve", "Diez", "Once", "Doce"];
const nombreGen = g => GENERACIONES[g] || `${NUMEROS[g] || g} generaciones atrás`;
const probable = (p, campo) => p.estado && p.estado[campo] && /probable|sin confirmar/.test(p.estado[campo][0]);
const resumenAria = p => A.vivo(p) && document.body.classList.contains("ojo") ? "Persona viva" : `${A.completo(p)}, ${A.parentesco(p)}`;

/* Hijos de antepasados que no son antepasados: tíos, tías abuelas y sus familias */
function losColaterales(){
  const colaterales = window.PERSONAS.filter(p => !A.anc[p.id] && p !== A.yo && !A.hermanos(A.yo).includes(p) && (p.padres || []).some(x => A.anc[x]))
    .map(p => {
      const madre = p.padres.find(x => A.anc[x]), a = A.anc[madre];
      return {p, g: a.prof - 1, lado: a.camino[0], rama: a.prof === 2 ? a.camino[0] * 2 : (a.camino.length > 1 ? a.camino[0] * 2 + a.camino[1] : a.camino[0] * 2),
        pareja: A.parejas(p).filter(q => !A.anc[q.id])[0], hijos: A.hijos(p.id)};
    }).sort((a, b) => a.g - b.g);
  return colaterales;
}

/* ---------- Árbol en el móvil: de arriba abajo, sin deslizar de lado ---------- */
function lista(){
  const colaterales = losColaterales();
  const maxProf = Math.max(...Object.values(A.anc).map(a => a.prof));
  const caja = (p, rama, g, hijo) => {
    const dudoso = hijo && probable(hijo, "padres"), v = A.vivo(p) ? "vivo" : "", an = A.anios(p);
    return `<button type="button" class="mitad${dudoso ? " dudosa" : ""}" style="--c:${rama === null ? "var(--tinta)" : A.color(rama)}" data-persona="${p.id}" data-rama="${rama ?? ""}">
      ${g <= 2 ? `<span class="iniciales"><span class="${v}">${esc(iniciales(p))}</span></span>` : ""}
      <b class="${v}">${esc(p.nombre)}</b><span class="${v}">${esc(p.apellidos.join(" "))}</span>${an ? `<small>${esc(an)}</small>` : ""}
      ${A.anc[p.id] && g && !(p.padres || []).length ? '<small class="faltan">Faltan sus padres</small>' : ""}</button>`;
  };
  const sello = (p, g) => { const a = A.boda(p); return `<span class="sello"><i></i><i></i>${a ? esc((g <= 2 ? "Casados en " : "") + a) : ""}</span>`; };
  let html = "";
  for (let g = maxProf; g >= 0; g--) {
    let bloques = "";
    if (g === 0) {
      bloques = `<div class="pareja sola">${[A.yo, ...A.hermanos(A.yo)].map(p => caja(p, null, 0)).join("")}</div>`;
    } else {
      Object.keys(A.anc).filter(id => A.anc[id].prof === g - 1 && (P[id].padres || []).some(x => P[x]))
        .sort((a, b) => A.anc[a].camino.join("").localeCompare(A.anc[b].camino.join("")))
        .forEach(id => {
          const hijo = P[id], c = A.anc[id].camino;
          const medias = [0, 1].map(k => {
            const q = P[hijo.padres[k]], cam = c.concat(k), rama = cam[0] * 2 + (cam[1] || 0);
            return q ? caja(q, rama, g, hijo) : `<span class="mitad hueco" style="--c:${A.color(rama)}">?</span>`;
          });
          const q = P[hijo.padres[0]] || P[hijo.padres[1]];
          bloques += `<div class="pareja">${medias.join("")}${sello(q, g)}</div><p class="de">Padres de ${A.enlace(id)}</p>`;
        });
    }
    colaterales.filter(u => u.g === g).forEach(u => {
      bloques += `<div class="pareja${u.pareja ? "" : " sola"}">${caja(u.p, u.rama, g, u.p)}${u.pareja ? caja(u.pareja, u.rama, g) + sello(u.p, 9) : ""}</div>
        <p class="de">${esc(A.parentesco(u.p))}</p>
        ${u.hijos.length ? `<div class="hijos" style="--c:${A.color(u.rama)}" data-rama="${u.rama}">${u.hijos.map(h => caja(h, u.rama, g - 1, h)).join("")}</div>` : ""}`;
    });
    if (bloques) html += `<div class="generacion">${g ? `<h3>${nombreGen(g)}</h3>` : ""}${bloques}</div>`;
  }
  marco.innerHTML = `<div class="lista">${html}</div>`;
}

/* ---------- Árbol clásico ---------- */
function clasico(){
  const movil = innerWidth <= 820;
  const GAP = movil ? 24 : 40, FALTA = 56;
  /* Ancho de media caja: que quepa la palabra más larga */
  let media = 150;
  Object.keys(A.anc).forEach(id => {
    const p = P[id];
    [p.nombre, ...p.apellidos].join(" ").split(" ").forEach(w => media = Math.max(media, Math.ceil(ancho(w, 17, 700)) + 24));
  });

  const colaterales = losColaterales();
  colaterales.forEach(u => [u.p, u.pareja, ...u.hijos].filter(Boolean).forEach(p =>
    [p.nombre, ...p.apellidos].join(" ").split(" ").forEach(w => media = Math.max(media, Math.ceil(ancho(w, 17, 700)) + 24))));
  const BLOQUE = media * 2;

  let maxProf = 0;
  function nodo(id, prof, camino){
    const p = P[id];
    const padres = p && p.padres ? p.padres : [];
    if (!padres[0] && !padres[1]) { maxProf = Math.max(maxProf, prof); return {falta: true, prof, w: FALTA}; }
    maxProf = Math.max(maxProf, prof);
    const up = [0, 1].map(i => nodo(padres[i], prof + 1, camino.concat(i)));
    return {prof, camino, ids: padres, hijo: p, up, w: Math.max(BLOQUE, up[0].w + GAP + up[1].w)};
  }
  const raiz = nodo(A.yo.id, 1, []);

  /* Alturas por generación */
  const lineas = p => ({n: partir(p.nombre, media - 18, 17, 700), a: partir(p.apellidos.join(" "), media - 18, 15, 500)});
  const alturas = [];
  Object.entries(A.anc).forEach(([id, a]) => {
    const l = lineas(P[id]);
    const h = (a.prof <= 2 ? 62 : 14) + l.n.length * 20 + l.a.length * 18 + 20 + 20;
    alturas[a.prof] = Math.max(alturas[a.prof] || 0, h);
  });
  const crecer = (p, g) => { const l = lineas(p); alturas[g] = Math.max(alturas[g] || 0, (g <= 2 ? 62 : 14) + l.n.length * 20 + l.a.length * 18 + 40); };
  colaterales.forEach(u => { crecer(u.p, u.g); if (u.pareja) crecer(u.pareja, u.g); u.hijos.forEach(h => crecer(h, u.g - 1)); });
  A.hermanos(A.yo).concat(A.yo).forEach(p => crecer(p, 0));
  const altoDe = g => alturas[g] || 52;
  const SUBE = 96, ETIQ = 40;
  const yDe = [];
  let y = 8;
  for (let g = maxProf; g >= 0; g--) { y += ETIQ; yDe[g] = y; y += altoDe(g) + (g ? SUBE : 0); }
  const altoTotal = y + 52;

  const hermanos = [A.yo, ...A.hermanos(A.yo)];
  const anchoYo = Math.max(210, media + 40);
  const total = Math.max(raiz.w, hermanos.length * (anchoYo + GAP)) + 40;
  const centro = total / 2;
  const enlaces = [], cajas = [], etiquetas = [];
  const fila = [], sellos = {};
  const ocupa = (g, a, b) => { const f = fila[g] || (fila[g] = [Infinity, -Infinity]); f[0] = Math.min(f[0], a); f[1] = Math.max(f[1], b); };

  const curva = (x1, y1, x2, y2, color, rama, extra) => {
    const m = (y1 + y2) / 2;
    enlaces.push(`<path class="enlace ${extra || ""}" pathLength="${/probable/.test(extra) ? 100 : 1}" d="M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}" style="stroke:${color}" data-rama="${rama ?? ""}"/>`);
  };

  function texto(p, cx, top, h, conCirculo, fill){
    const l = lineas(p), v = A.vivo(p) ? " vivo" : "";
    let s = "", yy = top + 12;
    if (conCirculo) {
      s += `<circle cx="${cx}" cy="${yy + 20}" r="21" style="fill:none;stroke:${fill};stroke-width:2"/><text class="${v}" x="${cx}" y="${yy + 26}" text-anchor="middle" style="fill:${fill};font-weight:700;font-size:16px">${esc(iniciales(p))}</text>`;
      yy += 48;
    }
    l.n.forEach(t => { yy += 20; s += `<text class="nom${v}" x="${cx}" y="${yy}" text-anchor="middle" style="fill:${fill};font-weight:700;font-size:17px">${esc(t)}</text>`; });
    l.a.forEach(t => { yy += 18; s += `<text class="nom${v}" x="${cx}" y="${yy}" text-anchor="middle" style="fill:${fill};font-weight:500;font-size:15px">${esc(t)}</text>`; });
    const an = A.anios(p);
    if (an) { yy += 20; s += `<text x="${cx}" y="${yy}" text-anchor="middle" style="fill:${fill};font-size:13.5px;opacity:.92">${esc(an)}</text>`; }
    return s;
  }

  /* Media caja: redondeada solo por fuera */
  function forma(x, y, w, h, lado, estilo){
    const r = 18;
    const d = lado === 0
      ? `M${x + w} ${y}H${x + r}Q${x} ${y} ${x} ${y + r}V${y + h - r}Q${x} ${y + h} ${x + r} ${y + h}H${x + w}Z`
      : lado === 1
      ? `M${x} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x}Z`
      : `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
    return `<path class="forma" d="${d}" style="${estilo}"/>`;
  }

  function sello(cx, cy, anio, prof, rama){
    const t = anio ? (prof <= 2 ? `Casados en ${anio}` : String(anio)) : "";
    const w = t ? ancho(t, 13, 700) + 52 : 42;
    const x = cx - w / 2;
    cajas.push(`<g class="decor" data-rama="${rama}"><rect x="${x}" y="${cy - 13}" width="${w}" height="26" rx="13" style="fill:#fff;stroke:#23101b;stroke-opacity:.18"/>
      <g style="fill:none;stroke:#23101b;stroke-width:1.8"><circle cx="${x + 17}" cy="${cy}" r="6"/><circle cx="${x + 25}" cy="${cy}" r="6"/></g>
      ${t ? `<text x="${x + 38}" y="${cy + 4.5}" style="fill:#23101b;font-size:13px;font-weight:700">${t}</text>` : ""}</g>`);
  }

  /* destinos: a dónde bajan las líneas de cada hijo */
  function pintar(n, cx, destino){
    if (n.falta) {
      const yy = yDe[n.prof] + altoDe(n.prof) - 24;
      ocupa(n.prof, cx - 26, cx + 26);
      curva(cx, yy + 22, destino.x, destino.y, A.color(destino.rama), destino.rama, "fino");
      cajas.push(`<g class="decor" data-rama="${destino.rama ?? ""}"><title>Faltan sus padres</title><circle cx="${cx}" cy="${yy}" r="22" style="fill:var(--fondo);stroke:${A.color(destino.rama)};stroke-width:2;stroke-dasharray:5 4"/><text x="${cx}" y="${yy + 7}" text-anchor="middle" style="fill:var(--tinta);font-size:20px;font-weight:700">?</text></g>`);
      return;
    }
    const g = n.prof, h = altoDe(g), top = yDe[g], base = top + h;
    const ramas = [0, 1].map(i => { const c = n.camino.concat(i); return c[0] * 2 + (c[1] || 0); });
    ocupa(g, cx - media, cx + media);
    sellos[n.ids.join()] = {x: cx, y: base};
    n.ids.forEach((id, i) => {
      const x = cx - media + i * media, mx = x + media / 2, p = P[id];
      if (!p) {
        cajas.push(`<g class="decor" data-rama="${ramas[i]}">${forma(x, top, media, h, i, `fill:var(--fondo);stroke:${A.color(ramas[i])};stroke-width:2;stroke-dasharray:6 5`)}<text x="${mx}" y="${top + h / 2 + 8}" text-anchor="middle" style="fill:var(--tinta);font-size:24px;font-weight:700">?</text></g>`);
        return;
      }
      const dudoso = probable(n.hijo, "padres");
      const estilo = dudoso ? `fill:#fff;stroke:${A.color(ramas[i])};stroke-width:2.5;stroke-dasharray:7 5` : `fill:${A.color(ramas[i])}`;
      const color = dudoso ? "#23101b" : "var(--sobre-rama)";
      cajas.push(`<g class="nodo" tabindex="0" role="button" aria-label="${esc(resumenAria(p))}" data-persona="${id}" data-rama="${ramas[i]}">${forma(x, top, media, h, i, estilo)}${texto(p, mx, top, h, g <= 2, color)}</g>`);
    });
    cajas.push(`<line x1="${cx}" y1="${top}" x2="${cx}" y2="${base}" style="stroke:var(--gris);stroke-width:1.5"/>`);
    sello(cx, base, n.ids.map(id => P[id] && A.boda(P[id])).find(Boolean), g, "");

    /* Líneas hacia el hijo o hija */
    const dudoso = probable(n.hijo, "padres") ? "probable" : "";
    if (g === 1) {
      [0, 1, 2, 3].forEach(r => {
        const dx = (r - 1.5) * 10;
        curva(cx + dx, base + 12, destino.x + dx * 1.6, destino.y, A.color(r), r, dudoso);
      });
    } else {
      curva(cx, base + 12, destino.x, destino.y, A.color(destino.rama), destino.rama, dudoso);
    }

    const w0 = n.up[0].w, w1 = n.up[1].w, junto = (w0 + GAP + w1) / 2;
    let c0 = cx - junto + w0 / 2, c1 = cx + junto - w1 / 2;
    if (w0 === w1) { const d = Math.max(BLOQUE / 4, junto - w0 / 2); c0 = cx - d; c1 = cx + d; }
    [c0, c1].forEach((c, i) => pintar(n.up[i], c, {x: cx - media / 2 + i * media, y: yDe[g], rama: ramas[i]}));
  }

  /* Fila de abajo: yo y mis hermanos */
  const h0 = altoDe(0), x0 = centro - (hermanos.length * anchoYo + (hermanos.length - 1) * GAP) / 2;
  hermanos.forEach((p, i) => {
    const x = x0 + i * (anchoYo + GAP);
    cajas.push(`<g class="nodo" tabindex="0" role="button" aria-label="${esc(resumenAria(p))}" data-persona="${p.id}" data-rama="" ${p === A.yo ? 'id="nodo-yo"' : ""}>${forma(x, yDe[0], anchoYo, h0, 2, "fill:var(--tinta)")}${texto(p, x + anchoYo / 2, yDe[0], h0, true, "var(--sobre-tinta)")}</g>`);
    if (!raiz.falta && i > 0) curva(centro, yDe[1] + altoDe(1) + 12, x + anchoYo / 2, yDe[0], "var(--tinta)", null);
  });
  const xYo = x0 + anchoYo / 2;
  if (!raiz.falta) pintar(raiz, centro, {x: xYo, y: yDe[0], rama: null});

  hermanos.forEach((p, i) => ocupa(0, x0 + i * (anchoYo + GAP), x0 + i * (anchoYo + GAP) + anchoYo));

  const caja = (p, x, g, lado, rama) => {
    const h = altoDe(g), dudoso = probable(p, "padres");
    const estilo = dudoso ? `fill:#fff;stroke:${A.color(rama)};stroke-width:2.5;stroke-dasharray:7 5` : `fill:${A.color(rama)}`;
    cajas.push(`<g class="nodo" tabindex="0" role="button" aria-label="${esc(resumenAria(p))}" data-persona="${p.id}" data-rama="${rama}">${forma(x, yDe[g], media, h, lado, estilo)}${texto(p, x + media / 2, yDe[g], h, g <= 2, dudoso ? "#23101b" : "var(--sobre-rama)")}</g>`);
  };
  /* Cada tío con su pareja e hijos forma una columna, hacia fuera de la pirámide */
  colaterales.forEach(u => {
    const g = u.g, n = u.hijos.length, sep = 16;
    const wHijos = n ? n * media + (n - 1) * sep : 0, wPar = u.pareja ? BLOQUE : media, w = Math.max(wPar, wHijos);
    const filas = [g].concat(n ? [g - 1] : []).map(f => fila[f]).filter(Boolean);
    /* Las tías abuelas van al lado que les quede más cerca de sus padres */
    const sale = sellos[u.p.padres.join()], f0 = fila[g];
    const izq = g >= 2 && f0 && sale ? sale.x - f0[0] < f0[1] - sale.x : u.lado === 0;
    const borde = filas.length ? (izq ? Math.min(...filas.map(f => f[0])) : Math.max(...filas.map(f => f[1]))) : centro;
    const x = izq ? borde - GAP - w : borde + GAP, cx = x + w / 2, px = cx - wPar / 2;
    ocupa(g, x, x + w); if (n) ocupa(g - 1, x, x + w);
    const origen = sellos[u.p.padres.join()];
    if (origen) curva(origen.x, origen.y + 12, px + media / 2, yDe[g], A.color(u.rama), u.rama, probable(u.p, "padres") ? "probable fino" : "fino");
    caja(u.p, px, g, u.pareja ? 0 : 2, u.rama);
    if (u.pareja) {
      caja(u.pareja, px + media, g, 1, u.rama);
      cajas.push(`<line x1="${cx}" y1="${yDe[g]}" x2="${cx}" y2="${yDe[g] + altoDe(g)}" style="stroke:var(--gris);stroke-width:1.5"/>`);
      sello(cx, yDe[g] + altoDe(g), A.boda(u.p), 9, u.rama);
    }
    u.hijos.forEach((h, i) => {
      const hx = cx - wHijos / 2 + i * (media + sep);
      curva(cx, yDe[g] + altoDe(g) + 12, hx + media / 2, yDe[g - 1], A.color(u.rama), u.rama, probable(h, "padres") ? "probable fino" : "fino");
      caja(h, hx, g - 1, 2, u.rama);
    });
  });

  const etiqueta = (t, yy) => {
    const w = ancho(t, 14, 700) + 30;
    etiquetas.push(`<rect x="${centro - w / 2}" y="${yy}" width="${w}" height="26" rx="13" style="fill:var(--fondo)"/><text x="${centro}" y="${yy + 17.5}" text-anchor="middle" style="fill:var(--tinta);font-size:14px;font-weight:700">${t}</text>`);
  };
  for (let g = 1; g <= maxProf; g++) etiqueta(nombreGen(g), yDe[g] - 34);

  const minX = Math.min(...fila.filter(Boolean).map(f => f[0]), centro - raiz.w / 2) - 20, maxX = Math.max(...fila.filter(Boolean).map(f => f[1]), centro + raiz.w / 2) + 20;
  marco.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${maxX - minX}" height="${altoTotal}" viewBox="${minX} 0 ${maxX - minX} ${altoTotal}" role="group" aria-label="Árbol genealógico">${enlaces.join("")}${etiquetas.join("")}${cajas.join("")}</svg>`;
}

/* ---------- Abanico ---------- */
function abanico(){
  const maxAnc = Math.max(...Object.values(A.anc).map(a => a.prof));
  const niveles = maxAnc + 1;                       /* último anillo: los que faltan */
  const radios = [92];
  for (let g = 1; g <= niveles; g++) radios[g] = radios[g - 1] + (g <= maxAnc ? 130 : 74);
  const R = radios[niveles], W = 2 * R + 24, H = R + 78, cx = W / 2, cy = R + 12;
  const punto = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const sector = (r0, r1, a0, a1) => {
    const [x1, y1] = punto(r1, a0), [x2, y2] = punto(r1, a1), [x3, y3] = punto(r0, a1), [x4, y4] = punto(r0, a0);
    return `M${x1} ${y1}A${r1} ${r1} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r0} ${r0} 0 0 0 ${x4} ${y4}Z`;
  };
  let s = "", n = 0;
  function anillo(id, g, idx, camino){
    if (g > niveles) return;
    const p = P[id], paso = Math.PI / 2 ** g;
    const a0 = Math.PI + idx * paso, a1 = a0 + paso, r0 = radios[g - 1], r1 = radios[g];
    const rama = g === 1 ? camino[0] * 2 : camino[0] * 2 + camino[1];
    const d = sector(r0, r1, a0, a1);
    if (!p) {
      s += `<g class="decor" data-rama="${rama}"><title>Falta por saber</title><path d="${d}" style="fill:var(--fondo);stroke:${A.color(rama)};stroke-width:1.5;stroke-dasharray:5 4"/>`;
      const [x, y] = punto((r0 + r1) / 2, (a0 + a1) / 2);
      s += `<text x="${x}" y="${y + 6}" text-anchor="middle" style="fill:var(--tinta);font-size:18px;font-weight:700">?</text></g>`;
    } else {
      const largo = ((r0 + r1) / 2) * paso - 20;
      const renglones = [
        ...partir(p.nombre, largo, 15, 700).map(t => [t, 700, 15, true]),
        ...partir(p.apellidos.join(" "), largo, 13.5, 500).map(t => [t, 500, 13.5, true]),
        ...(A.anios(p) ? [[A.anios(p), 400, 12.5, false]] : [])
      ];
      s += `<g class="nodo" tabindex="0" role="button" aria-label="${esc(resumenAria(p))}" data-persona="${id}" data-rama="${rama}"><path class="forma" d="${d}" style="fill:${A.color(rama)};stroke:var(--gris);stroke-width:3"/>`;
      let r = (r0 + r1) / 2 + (renglones.length - 1) * 9 - 4;
      renglones.forEach(([t, peso, px, esNombre]) => {
        const [x1, y1] = punto(r, a0), [x2, y2] = punto(r, a1), k = "arco" + n++;
        s += `<path id="${k}" d="M${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}" style="fill:none"/><text class="${esNombre && A.vivo(p) ? "vivo" : ""}" style="fill:var(--sobre-rama);font-size:${px}px;font-weight:${peso}"><textPath href="#${k}" startOffset="50%" text-anchor="middle">${esc(t)}</textPath></text>`;
        r -= 18;
      });
      s += `</g>`;
    }
    const padres = p && p.padres ? p.padres : [];
    if (p) [0, 1].forEach(i => anillo(padres[i], g + 1, idx * 2 + i, camino.concat(i)));
  }
  (A.yo.padres || [null, null]).forEach((q, i) => anillo(q, 1, i, [i]));

  const v = A.vivo(A.yo) ? "vivo" : "";
  const lineas = [...partir(A.yo.nombre, 150, 15, 700), ...A.yo.apellidos];
  let yy = cy - 14 - (lineas.length - 1) * 18 + 6;
  s += `<g class="nodo" id="nodo-yo" tabindex="0" role="button" aria-label="${esc(resumenAria(A.yo))}" data-persona="${A.yo.id}" data-rama=""><path class="forma" d="M${cx - 86} ${cy}A86 86 0 0 1 ${cx + 86} ${cy}Z" style="fill:var(--tinta)"/>`;
  lineas.forEach(t => { s += `<text class="${v}" x="${cx}" y="${yy}" text-anchor="middle" style="fill:var(--sobre-tinta);font-size:15px;font-weight:700">${esc(t)}</text>`; yy += 18; });
  s += `</g><text x="${cx - R / 2}" y="${cy + 34}" text-anchor="middle" style="fill:var(--tinta);font-size:15px">Familia de mi padre</text><text x="${cx + R / 2}" y="${cy + 34}" text-anchor="middle" style="fill:var(--tinta);font-size:15px">Familia de mi madre</text>`;
  marco.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="group" aria-label="Árbol en abanico">${s}</svg>`;
}

function aplicarRama(){
  $$("[data-rama]", marco).forEach(el => {
    const r = el.getAttribute("data-rama");
    el.classList.toggle("apagado", ramaActiva !== null && r !== "" && +r !== ramaActiva);
  });
}
const centrar = suave => {
  const yo = $("#nodo-yo");
  if (!yo) return;
  if (marco.scrollWidth <= marco.clientWidth + 2) return;
  const r = yo.getBoundingClientRect(), m = marco.getBoundingClientRect();
  marco.scrollTo({left: marco.scrollLeft + r.left + r.width / 2 - m.left - marco.clientWidth / 2, behavior: suave ? "smooth" : "auto"});
};

function dibujar(animar){
  vista !== "clasico" ? abanico() : innerWidth <= 820 ? lista() : clasico();
  marco.classList.toggle("dibuja", !!animar);
  aplicarRama();
  centrar();
  $("#aviso").hidden = marco.scrollWidth <= marco.clientWidth + 2;
}

/* Botones de rama */
const abuelos = [0, 1, 2, 3].map(r => Object.keys(A.anc).find(id => A.anc[id].prof === 2 && A.anc[id].rama === r));
const titulos = ["abuelo paterno", "abuela paterna", "abuelo materno", "abuela materna"];
$("#ramas").innerHTML = abuelos.map((id, r) => `<button type="button" data-r="${r}" aria-pressed="false" style="--c:${A.color(r)}"><span class="punto"></span>${id ? esc(P[id].nombre) + ", " : ""}${titulos[r]}</button>`).join("");
$("#ramas").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  ramaActiva = ramaActiva === +b.dataset.r ? null : +b.dataset.r;
  $$("#ramas button").forEach(x => x.setAttribute("aria-pressed", +x.dataset.r === ramaActiva));
  aplicarRama();
});
$(".selector").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  vista = b.dataset.vista;
  $$(".selector button").forEach(x => x.setAttribute("aria-pressed", x === b));
  A.cerrar(); dibujar(true);
});
$("#ir-a-mi").addEventListener("click", () => {
  centrar(true);
  const yo = $("#nodo-yo");
  if (yo) yo.scrollIntoView({block: "center", inline: "nearest", behavior: "smooth"});
});

/* Parientes que no son antepasados */
const otros = window.PERSONAS.filter(p => !A.anc[p.id]);
const familias = [
  {t: "Familia de mi padre", r: 0, l: otros.filter(p => A.rama(p) === 0 || A.rama(p) === 1)}
];
const maternos = otros.filter(p => A.rama(p) === 2 || A.rama(p) === 3);
const tios = maternos.filter(p => (p.padres || []).some(x => A.anc[x] && A.anc[x].prof === 2));
tios.forEach(t => {
  const l = [t, ...A.parejas(t), ...A.hijos(t.id)].filter(p => maternos.includes(p));
  familias.push({t: "Familia de " + t.nombre, vivo: A.vivo(t), r: 2, l});
});
const colocados = new Set(familias.flatMap(f => f.l));
const resto = otros.filter(p => !colocados.has(p));
if (resto.length) familias.push({t: "Otros parientes", r: null, l: resto});
$("#parientes").innerHTML = familias.filter(f => f.l.length).map(f => `<div><h3><span class="punto" style="--c:${A.color(f.r)}"></span><span${f.vivo ? ' class="vivo"' : ""}>${esc(f.t)}</span></h3><ul>${f.l.map(p => `<li>${A.enlace(p.id)} <span class="suave">· ${esc(A.parentesco(p))}</span></li>`).join("")}</ul></div>`).join("");
$("#ver-parientes").addEventListener("click", e => {
  const b = e.currentTarget, abrir = b.getAttribute("aria-expanded") !== "true";
  b.setAttribute("aria-expanded", abrir);
  $("#parientes").hidden = !abrir;
});

$("#leyenda").innerHTML =
  ["Abuelo paterno", "Abuela paterna", "Abuelo materno", "Abuela materna"].map((t, r) => `<span><i class="punto" style="--c:${A.color(r)}"></i>${t}</span>`).join("") +
  `<span><i class="punto"></i>Yo y mis hermanos</span><span><i class="muestra"></i>Parentesco probable</span><span><b>?</b> Padres por descubrir</span><span>Los dos anillos unen a una pareja</span>`;

/* Portada */
$("#apellidos-portada").textContent = A.yo.apellidos.join(" ");
const fechas = window.PERSONAS.flatMap(p => [A.anio(p.nacimiento), A.anio(p.muerte)]).filter(Boolean);
$("#resumen").textContent = `${window.PERSONAS.length} personas de la familia y ${window.LUGARES.length} lugares. Lo más antiguo con fecha, de momento, es de ${Math.min(...fechas)}.`;

let ultimo = innerWidth;
addEventListener("resize", () => { if (innerWidth !== ultimo) { ultimo = innerWidth; dibujar(false); A.colocarFicha(); } });
$("#ojo").addEventListener("click", () => dibujar(false));
/* Se dibuja cuando la tipografía está lista, para medir bien los nombres */
const listo = document.fonts ? Promise.all([document.fonts.load("500 15px Figtree"), document.fonts.load("700 17px Figtree")]).catch(() => {}) : Promise.resolve();
listo.then(() => dibujar(true));
})();
