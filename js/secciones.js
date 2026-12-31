/* Anécdotas, fotos, documentos, recorrido, lugares, apellidos y plan. */
(function(){
"use strict";
/* En la web publicada no están las copias de documentos/solo-en-casa/ */
if (location.protocol !== "file:") (window.DOCUMENTOS || []).forEach(d => { if (d.soloEnCasa) { d.archivo = ""; d.resaltado = null; } });
const A = window.A, P = A.P, L = A.L, $ = A.$, $$ = A.$$, esc = A.esc;
const punto = r => `<span class="punto" style="--c:${A.color(r)}"></span>`;
const vacia = (id, titulo, frase) => { const s = $("#" + id); s.classList.add("vacia"); s.innerHTML = `<h2>${titulo}</h2><p>${frase}</p>`; };

/* ---------- Anécdotas ---------- */
if (!window.HISTORIAS.length) vacia("anecdotas", "Anécdotas", "Todavía no hay historias apuntadas.");
else {
  const cols = [["pelicula", "Historias de película"], ["suerte", "Suerte, negocios y oficios"], ["casualidad", "Casualidades"]];
  $("#anecdotas").innerHTML = `<h2>Lo que se cuenta en casa</h2><div class="columnas">${cols.map(([k, t]) => {
    const l = window.HISTORIAS.filter(h => h.columna === k);
    return `<div><h3>${t}</h3>${l.map(h => `<article class="historia"><h4>${(h.ramas || []).map(punto).join("")}${esc(h.titular)}</h4><p>${A.texto(h.texto)}</p>${h.documento ? `<p><button type="button" class="nombre" data-doc="${h.documento}">Ver el documento</button></p>` : ""}</article>`).join("") || `<p class="suave">Ninguna todavía.</p>`}</div>`;
  }).join("")}</div>`;
}

/* ---------- Visor (fotos y documentos) ---------- */
const visor = $("#visor");
let serie = [], pos = 0, zoom = 1, volver = null;
function verEn(){
  const d = serie[pos];
  const medio = !d.archivo ? `<p>${d.enlace ? `<a href="${esc(d.enlace)}" target="_blank" rel="noopener noreferrer">Abrir el artículo original</a>` : d.soloEnCasa ? "La copia de este documento se abre solo desde el ordenador de casa." : "No hay copia guardada de este documento; solo sus datos."}</p>`
    : d.tipo === "video" ? `<video src="${esc(d.archivo)}" controls></video>`
    : d.tipo === "audio" ? `<audio src="${esc(d.archivo)}" controls></audio>`
    : /\.pdf$/i.test(d.archivo) ? `<iframe src="${esc(d.archivo)}" title="${esc(d.titulo)}" style="width:100%;height:80vh;border:0"></iframe>`
    : `<img src="${esc(d.archivo)}" alt="${esc(d.titulo)}">`;
  const m = d.resaltado;
  visor.innerHTML = `<div class="herr"><button type="button" data-v="menos" aria-label="Alejar">−</button><button type="button" data-v="mas" aria-label="Acercar">+</button><button type="button" data-v="antes" aria-label="Anterior">←</button><button type="button" data-v="despues" aria-label="Siguiente">→</button><button type="button" data-v="cerrar">Cerrar</button></div>
    <div class="hoja"><div class="pagina" style="width:${zoom * 100}%;max-width:${zoom * 900}px">${medio}${m ? `<div class="marca" style="left:${m.x}%;top:${m.y}%;width:${m.ancho}%;height:${m.alto}%"></div>` : ""}</div></div>
    <aside><h3>${esc(d.titulo)}</h3><p>${A.texto(d.que || "")}</p>${d.cita ? `<p>Dice el original: «${A.texto(d.cita)}»</p>` : ""}<p>${[d.anio, A.lugar(d.lugar)].filter(Boolean).map(esc).join(", ")}</p>
    <p>${(d.personas || []).map(id => P[id] ? A.enlace(id) : "").join("<br>")}</p>${d.origen ? `<p class="suave">Sale de: ${esc(d.origen)}</p>` : ""}</aside>`;
}
function abrirVisor(lista, i, desde){ serie = lista; pos = i; zoom = 1; volver = desde; visor.hidden = false; verEn(); $("[data-v=cerrar]", visor).focus(); }
function cerrarVisor(){ visor.hidden = true; visor.innerHTML = ""; if (volver) volver.focus(); }
const mover = n => { pos = (pos + n + serie.length) % serie.length; zoom = 1; verEn(); };
visor.addEventListener("click", e => {
  e.stopPropagation();
  const p = e.target.closest("[data-persona]");
  if (p) { const id = p.dataset.persona; cerrarVisor(); A.abrir(id); return; }
  const b = e.target.closest("[data-v]"); if (!b) return;
  const v = b.dataset.v;
  if (v === "cerrar") cerrarVisor();
  else if (v === "antes") mover(-1);
  else if (v === "despues") mover(1);
  else { zoom = Math.min(3, Math.max(.5, zoom + (v === "mas" ? .25 : -.25))); verEn(); }
});
document.addEventListener("keydown", e => {
  if (visor.hidden) return;
  if (e.key === "Escape") cerrarVisor();
  if (e.key === "ArrowLeft") mover(-1);
  if (e.key === "ArrowRight") mover(1);
});
const porAnio = l => l.slice().sort((a, b) => (a.anio || 9999) - (b.anio || 9999));
const fotos = porAnio(window.FOTOS), docs = porAnio(window.DOCUMENTOS);
document.addEventListener("click", e => {
  const f = e.target.closest("[data-foto]"), d = e.target.closest("[data-doc]");
  if (f) abrirVisor(fotos, +f.dataset.foto, f);
  if (d) { const i = docs.findIndex(x => x.id === d.dataset.doc); if (i >= 0) { A.cerrar(); abrirVisor(docs, i, d); } }
});

const miniatura = d => !d.archivo || d.tipo === "audio" || /\.pdf$/i.test(d.archivo) ? `<span class="icono">${d.tipo === "audio" ? "Audio" : "Documento"}</span>`
  : d.tipo === "video" ? `<video src="${esc(d.archivo)}" muted></video>` : `<img src="${esc(d.archivo)}" alt="">`;

if (!fotos.length) vacia("fotos", "Fotos", "Aún no hay fotos, vídeos ni audios de la familia.");
else $("#fotos").innerHTML = `<h2>Las caras de la familia</h2><div class="galeria">${fotos.map((f, i) => `<button type="button" data-foto="${i}">${miniatura(f)}<span class="pie"><b>${esc(f.titulo)}</b><br>${(f.personas || []).map(id => P[id] ? A.velo(P[id], P[id].nombre) : "").join(", ")}<br><span class="suave">${[f.anio, A.lugar(f.lugar)].filter(Boolean).map(esc).join(", ")}</span></span></button>`).join("")}</div>`;

if (!docs.length) vacia("documentos", "Documentos", "Todavía no hay ningún documento guardado.");
else {
  const s = $("#documentos");
  s.innerHTML = `<h2>Papeles que lo demuestran</h2><div class="filtros">${["Todas las ramas", "Abuelo paterno", "Abuela paterna", "Abuelo materno", "Abuela materna"].map((t, i) => `<button type="button" data-f="${i - 1}" aria-pressed="${i === 0}">${i ? punto(i - 1) + " " : ""}${t}</button>`).join("")}</div><div class="galeria"></div>`;
  const pintar = f => $(".galeria", s).innerHTML = docs.filter(d => f < 0 || (d.ramas || []).includes(f)).map(d => `<button type="button" data-doc="${d.id}">${miniatura(d)}<span class="pie"><b>${d.anio || ""}</b><br>${esc(d.titulo)}</span></button>`).join("") || "<p>No hay documentos de esta rama.</p>";
  $(".filtros", s).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$(".filtros button", s).forEach(x => x.setAttribute("aria-pressed", x === b)); pintar(+b.dataset.f); });
  pintar(-1);
}

/* ---------- Recorrido ---------- */
(function(){
  const todos = [], bodas = new Set();
  window.PERSONAS.forEach(p => {
    const r = A.rama(p), n = A.anio(p.nacimiento), m = A.anio(p.muerte);
    if (n) todos.push({anio: n, tipo: "nacimiento", lugar: p.nacimiento.lugar, r, frase: `Nace ${A.enlace(p.id)}`});
    if (m) todos.push({anio: m, tipo: "muerte", lugar: p.muerte.lugar, r, frase: `Muere ${A.enlace(p.id)}${p.muerte.aprox ? " (fecha aproximada)" : p.muerte.texto ? ` (${esc(p.muerte.texto)})` : ""}`});
    const b = p.boda && parseInt(p.boda, 10);
    const par = [p.id, p.pareja].sort().join("+");
    if (b && !bodas.has(par)) { bodas.add(par); todos.push({anio: b, tipo: "boda", lugar: p.lugarBoda, r, frase: `Boda de ${A.enlace(p.id)}${p.pareja ? " y " + A.enlace(p.pareja) : ""}`}); }
  });
  if (!todos.length) { vacia("recorrido", "Recorrido", "Aún no hay fechas para recorrer."); return; }
  todos.sort((a, b) => a.anio - b.anio);
  const ini = todos[0].anio, fin = Math.max(new Date().getFullYear(), todos[todos.length - 1].anio);
  const x = a => fin === ini ? 50 : (a - ini) / (fin - ini) * 100;
  const sinLugar = todos.filter(e => !L[e.lugar]).length;
  const lugares = window.LUGARES.filter(l => todos.some(e => e.lugar === l.id));
  const principal = window.LUGARES.find(l => l.principal);
  $("#recorrido").innerHTML = `<h2>${esc(principal.nombre)}, de ${ini} a hoy</h2>
    <div class="anio">${ini}</div><p class="frase" aria-live="polite"></p>
    <div class="mando"><button type="button">Reproducir</button><input type="range" min="${ini}" max="${fin}" value="${ini}" aria-label="Año"></div>
    ${lugares.map(l => `<div class="fila"><b>${esc(l.nombre)}</b><div class="pista">${todos.map((e, i) => e.lugar === l.id ? `<button type="button" class="hito ${e.tipo}" style="left:${x(e.anio)}%;--c:${A.color(e.r)}" data-i="${i}" aria-label="${e.tipo} en ${e.anio}"></button>` : "").join("")}</div></div>`).join("")}
    <div class="claves"><span>● Nacimiento</span><span>◆ Boda</span><span>○ Muerte</span></div>
    ${sinLugar ? `<p class="suave">Hay ${sinLugar} ${sinLugar === 1 ? "momento" : "momentos"} sin lugar conocido.</p>` : ""}`;
  $$("#recorrido .pista").forEach(pista => {
    let antes = -99, alto = 0;
    $$(".hito", pista).map(h => [h, parseFloat(h.style.left)]).sort((a, b) => a[1] - b[1]).forEach(([h, px]) => {
      alto = px - antes < 4 ? (alto + 1) % 3 : 0; antes = px;
      h.style.top = [50, 14, 86][alto] + "%";
    });
  });
  const s = $("#recorrido"), barra = $("input", s), boton = $(".mando button", s);
  let reloj = null;
  function ir(a){
    $(".anio", s).textContent = a; barra.value = a;
    $(".frase", s).innerHTML = todos.filter(e => e.anio === a).map(e => e.frase + (L[e.lugar] ? ` en ${esc(L[e.lugar].nombre)}` : "") + ".").join(" ") || "Sin noticias de este año.";
    $$(".hito", s).forEach(h => h.classList.toggle("ahora", todos[+h.dataset.i].anio === a));
  }
  const parar = () => { clearInterval(reloj); reloj = null; boton.textContent = "Reproducir"; };
  boton.addEventListener("click", () => {
    if (reloj) return parar();
    const anios = [...new Set(todos.map(e => e.anio))];
    let i = anios.findIndex(a => a > +barra.value);
    if (i < 0) i = 0;
    boton.textContent = "Pausar";
    ir(anios[i]);
    reloj = setInterval(() => { if (++i >= anios.length) return parar(); ir(anios[i]); }, 1600);
  });
  barra.addEventListener("input", () => { parar(); ir(+barra.value); });
  s.addEventListener("click", e => { const h = e.target.closest(".hito"); if (h) { parar(); ir(todos[+h.dataset.i].anio); } });
  ir(ini);
})();

/* ---------- Lugares ---------- */
(function(){
  const c = window.LUGARES.find(l => l.principal);
  const rad = g => g * Math.PI / 180;
  const km = l => { const h = Math.sin(rad(l.lat - c.lat) / 2) ** 2 + Math.cos(rad(c.lat)) * Math.cos(rad(l.lat)) * Math.sin(rad(l.lon - c.lon) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  const rumbo = l => Math.atan2(Math.sin(rad(l.lon - c.lon)) * Math.cos(rad(l.lat)), Math.cos(rad(c.lat)) * Math.sin(rad(l.lat)) - Math.sin(rad(c.lat)) * Math.cos(rad(l.lat)) * Math.cos(rad(l.lon - c.lon)));
  const redondo = d => (d < 20 ? Math.round(d) : Math.round(d / 10) * 10).toLocaleString("es-ES", {useGrouping: "always"});
  const lejos = Math.max(...window.LUGARES.map(km), 10);
  const W = 640, H = 560, cx = 300, cy = 350;
  let lineas = "", puntos = "";
  const sitios = [];
  window.LUGARES.filter(l => l !== c).forEach(l => {
    const d = km(l), r = 85 + 175 * Math.log(1 + d / 4) / Math.log(1 + lejos / 4), a = rumbo(l);
    const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
    const ramas = l.ramas || [];
    if (!ramas.length) lineas += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#f8eef3" stroke-opacity=".55" stroke-width="3" ${l.dudoso ? 'stroke-dasharray="3 9" stroke-linecap="round"' : ""}/>`;
    ramas.forEach((rm, i) => {
      const o = (i - (ramas.length - 1) / 2) * 7, ox = Math.cos(a) * o, oy = Math.sin(a) * o;
      lineas += `<line x1="${cx + ox}" y1="${cy + oy}" x2="${x + ox}" y2="${y + oy}" style="stroke:var(--r${rm})" stroke-width="5" stroke-linecap="round"/>`;
    });
    sitios.push({l, d, x, y});
    puntos += `<circle cx="${x}" cy="${y}" r="10" fill="#f8eef3"/>`;
  });
  /* Cada rótulo busca un hueco libre: encima, debajo o a un lado de su punto */
  const ocupado = [[cx - 80, cy - 20, cx + 80, cy + 56], ...sitios.map(q => [q.x - 11, q.y - 11, q.x + 11, q.y + 11])];
  const pisa = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  sitios.forEach(({l, d, x, y}) => {
    const w = Math.max(l.nombre.length * 11.5, 70);
    const huecos = [["middle", 0, -38], ["middle", 0, 36], ["end", -18, -4], ["start", 18, -4], ["end", -14, -40], ["start", 14, -40], ["end", -14, 34], ["start", 14, 34], ["middle", 0, -84]];
    const caja = ([anc, dx, dy]) => { const x0 = x + dx - (anc === "end" ? w : anc === "start" ? 0 : w / 2); return [x0, y + dy - 20, x0 + w, y + dy + 25]; };
    const h = huecos.find(h => !ocupado.some(o => pisa(caja(h), o))) || huecos[0];
    ocupado.push(caja(h));
    puntos += `<text x="${x + h[1]}" y="${y + h[2]}" text-anchor="${h[0]}" fill="#f8eef3" font-size="20" font-weight="700">${esc(l.nombre)}</text><text x="${x + h[1]}" y="${y + h[2] + 20}" text-anchor="${h[0]}" fill="#f8eef3" font-size="16">${redondo(d)} km</text>`;
  });
  puntos += `<circle cx="${cx}" cy="${cy}" r="17" fill="#ffcb45"/><text x="${cx}" y="${cy + 46}" text-anchor="middle" fill="#f8eef3" font-size="28" font-weight="700">${esc(c.nombre)}</text>`;

  const pasa = l => {
    const f = [];
    window.PERSONAS.forEach(p => {
      if (p.nacimiento && p.nacimiento.lugar === l.id) f.push([A.anio(p.nacimiento) || 0, A.anio(p.nacimiento) ? `${A.anio(p.nacimiento)}: nace ${A.enlace(p.id)}.` : `Sin fecha conocida: nace ${A.enlace(p.id)}.`]);
      if (p.muerte && p.muerte.lugar === l.id) f.push([A.anio(p.muerte), `${p.muerte.texto ? esc(p.muerte.texto) : (p.muerte.aprox ? "Hacia " : "") + A.anio(p.muerte)}: muere ${A.enlace(p.id)}.`]);
    });
    return f.sort((a, b) => a[0] - b[0]).map(x => x[1]).join("<br>");
  };
  $("#lugares").innerHTML = `<h2>${window.LUGARES.filter(l => l.enTitulo !== false).map(l => esc(l.nombre)).join(", ").replace(/, ([^,]*)$/, " y $1")}</h2>
    <div class="mapa"><div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa esquemático de los lugares de la familia">${lineas}${puntos}</svg><p class="tenue">Esquema: la dirección es la real y los kilómetros son en línea recta, pero el dibujo no está a escala.</p></div>
    <div>${window.LUGARES.map(l => `<div class="sitio"><h3>${esc(l.nombre)}</h3>${l.detalle ? `<p class="tenue">${esc(l.detalle)}</p>` : ""}<p>${esc(l.nota || "")}</p><p>${pasa(l)}</p></div>`).join("")}</div></div>
    <div class="album">${window.LUGARES.filter(l => l.foto).map(l => `<figure><img src="${esc(l.foto)}" alt="${esc(l.pie)}" loading="lazy"><figcaption>${esc(l.pie)}<br><span class="tenue">Foto: ${esc(l.autor)}, ${esc(l.licencia)}</span></figcaption></figure>`).join("")}</div>`;
})();

(function(){
  const svg = $("#lugares .mapa svg");
  const encajar = () => { const b = svg.getBBox(), w = Math.max(b.width + 30, 340); svg.setAttribute("viewBox", (b.x - (w - b.width) / 2) + " " + (b.y - 15) + " " + w + " " + (b.height + 30)); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(encajar);
})();

/* ---------- Apellidos ---------- */
(function(){
  const titulos = ["Los de mi padre y mi madre", "Los que traen mis abuelas", "Los que traen mis bisabuelas", "Los que traen mis tatarabuelas"];
  const niveles = [];
  Object.entries(A.anc).forEach(([id, a]) => {
    const p = P[id];
    const pon = (n, nombre, rama) => {
      if (!nombre) return;
      (niveles[n] ||= new Map());
      if (!niveles[n].has(nombre)) niveles[n].set(nombre, {rama, de: id});
    };
    if (a.prof === 0) { pon(0, p.apellidos[0], 0); pon(0, p.apellidos[1], 2); }
    else {
      /* el segundo apellido de cada antepasado es el primero de su madre */
      const rama = a.prof === 1 ? a.camino[0] * 2 + 1 : a.rama;
      pon(a.prof, p.apellidos[1], rama);
    }
  });
  const primero = A.yo.apellidos[0];
  const origen = window.ORIGENES[primero];
  const s = $("#apellidos");
  s.innerHTML = `<h2>${esc(A.yo.apellidos.join(", "))} y los que llegaron con ellos</h2>
    ${Array.from(niveles, (m, n) => m ? `<div class="nivel"><p>${titulos[n] || `Los de hace ${n + 1} generaciones`}</p>${[...m].map(([nom, d]) => `<button type="button" style="--c:${A.color(d.rama)}" aria-expanded="false" data-n="${n}" data-a="${esc(nom)}">${esc(nom)}</button>`).join("")}<div class="detalle" hidden></div></div>` : "").join("")}
    <div class="origen"><h3>De dónde viene ${esc(primero)}</h3>${origen ? `<p><b>Documentado:</b> ${esc(origen.documentado)}</p>${origen.leyenda ? "<p><b>Leyenda:</b> " + esc(origen.leyenda) + "</p>" : ""}<p class="suave">Fuente: ${esc(origen.fuente)}</p>` : "<p>Todavía no lo he investigado.</p>"}</div>`;
  s.addEventListener("click", e => {
    const b = e.target.closest("button[data-a]"); if (!b) return;
    const caja = b.parentElement.querySelector(".detalle"), abierto = b.getAttribute("aria-expanded") === "true";
    $$("button[data-a]", b.parentElement).forEach(x => x.setAttribute("aria-expanded", "false"));
    caja.hidden = abierto; if (abierto) return;
    b.setAttribute("aria-expanded", "true");
    const n = +b.dataset.n, nom = b.dataset.a, d = niveles[n].get(nom), p = P[d.de];
    const dudoso = p.apellidos[1] === nom && p.estado && p.estado.apellido2;
    let t;
    if (n === 0) {
      const q = P[(A.yo.padres || [])[p.apellidos[0] === nom ? 0 : 1]];
      t = q ? `Me llega por ${A.enlace(q.id)}.` : "";
    } else {
      const madre = P[(p.padres || [])[1]];
      t = `Lo trae ${A.enlace(p.id)} como segundo apellido: le viene de su madre${madre ? ", " + A.enlace(madre.id) : ", de quien aún no sabemos el nombre"}.`;
    }
    caja.innerHTML = t + (dudoso ? ` <b>Sin confirmar.</b>` : "") + ((window.CIFRAS || {})[nom] ? "<br>" + esc(window.CIFRAS[nom]) : "");
  });
})();

/* ---------- Plan ---------- */
if (!window.PLAN.length) vacia("plan", "Plan", "No hay búsquedas pendientes.");
else $("#plan").innerHTML = `<h2>Lo que falta por descubrir</h2><div class="tarjetas">${window.PLAN.map(t => {
  const p = P[t.persona];
  return `<article class="tarjeta" style="--c:${A.color(A.rama(p))}"><h3>${A.enlace(p.id)}</h3><span class="suave">${esc(A.parentesco(p))}</span><p><b>Qué falta</b>${A.texto(t.falta)}</p><p><b>Dónde puede estar</b>${A.texto(t.donde)}</p><p><b>Siguiente paso</b>${A.texto(t.paso)}</p></article>`;
}).join("")}</div>`;
})();
