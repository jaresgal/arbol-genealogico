/* Datos calculados, nombres, ficha, buscador y ojo. */
(function(){
"use strict";
const A = window.A = {};
const P = A.P = {};
window.PERSONAS.forEach(p => P[p.id] = p);
A.L = {}; window.LUGARES.forEach(l => A.L[l.id] = l);
A.yo = P[window.YO];

A.$ = (s, el) => (el || document).querySelector(s);
A.$$ = (s, el) => Array.from((el || document).querySelectorAll(s));
A.esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const esc = A.esc;

/* Vivo: sin muerte anotada y sin poder asegurar que nació hace 110 años o más. */
A.vivo = p => {
  if (p.muerte || p.fallecido) return false;
  const n = p.nacimiento && p.nacimiento.fecha;
  return !(n && new Date().getFullYear() - parseInt(n, 10) >= 110);
};

A.completo = p => [p.nombre, ...p.apellidos].join(" ");
/* Texto de una persona, borroso con el ojo si vive */
A.velo = (p, texto) => `<span${A.vivo(p) ? ' class="vivo"' : ""}>${esc(texto ?? A.completo(p))}</span>`;
A.enlace = (id, texto) => `<button type="button" class="nombre" data-persona="${id}">${A.velo(P[id], texto)}</button>`;
A.texto = s => esc(s).replace(/\{([\w-]+)(?:\|([^}]*))?\}/g, (m, id, t) => P[id] ? A.enlace(id, t) : m);

/* Antepasados: profundidad y abuelo (rama 0..3) */
const anc = A.anc = {};
(function subir(id, prof, camino){
  const p = P[id]; if (!p) return;
  anc[id] = {prof, camino, rama: prof === 0 ? null : camino[0] * 2 + (camino[1] || 0)};
  (p.padres || []).forEach((q, i) => q && subir(q, prof + 1, camino.concat(i)));
})(window.YO, 0, []);

const hijos = A.hijos = id => window.PERSONAS.filter(p => (p.padres || []).includes(id));
A.hermanos = p => window.PERSONAS.filter(q => q !== p && (q.padres || []).some(x => x && (p.padres || []).includes(x)));
A.parejas = p => {
  const s = new Set();
  if (p.pareja) s.add(p.pareja);
  window.PERSONAS.forEach(q => { if (q.pareja === p.id) s.add(q.id); });
  hijos(p.id).forEach(h => h.padres.forEach(x => x && x !== p.id && s.add(x)));
  return [...s].map(i => P[i]).filter(Boolean);
};

/* Rama de cualquier persona (para colores) */
A.rama = p => {
  if (anc[p.id]) return anc[p.id].rama;
  const visto = new Set();
  let cola = [p];
  while (cola.length) {
    const q = cola.shift(); if (visto.has(q.id)) continue; visto.add(q.id);
    if (anc[q.id]) return anc[q.id].rama;
    (q.padres || []).forEach(x => P[x] && cola.push(P[x]));
  }
  if (p.pareja && P[p.pareja]) return A.rama({...P[p.pareja], pareja: null});
  return null;
};
A.color = r => r === null || r === undefined ? "var(--tinta)" : `var(--r${r})`;

A.parentesco = p => {
  const g = (h, m) => p.sexo === "m" ? m : h;
  const a = anc[p.id];
  if (a) {
    if (a.prof === 0) return "Yo";
    if (a.prof === 1) return g("Mi padre", "Mi madre");
    const lado = a.camino[0] === 0 ? g("paterno", "paterna") : g("materno", "materna");
    const base = ["Abuel", "Bisabuel", "Tatarabuel", "Trastatarabuel"][a.prof - 2];
    return base ? `${base}${g("o", "a")} ${lado}` : `Antepasado de hace ${a.prof} generaciones`;
  }
  if (A.hermanos(A.yo).includes(p)) return g("Mi hermano", "Mi hermana");
  const esTio = q => q && !anc[q.id] && (q.padres || []).some(x => anc[x] && anc[x].prof === 2);
  if (esTio(p)) return g("Tío", "Tía") + (anc[p.padres[0]] && anc[p.padres[0]].camino[0] === 0 ? g(" paterno", " paterna") : g(" materno", " materna"));
  if ((p.padres || []).some(x => esTio(P[x]))) return g("Primo", "Prima");
  if (A.parejas(p).some(esTio)) return g("Tío político", "Tía política");
  const her = A.hermanos(p).find(q => anc[q.id]);
  if (her) return g("Hermano", "Hermana") + " de mi " + A.parentesco(her).toLowerCase();
  return "Pariente";
};

/* Fechas */
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
A.anio = d => d && d.fecha ? parseInt(d.fecha, 10) : null;
const corto = d => !d || !d.fecha ? "" : d.texto ? d.texto : (d.aprox ? "h. " : "") + A.anio(d);
A.anios = p => {
  const n = corto(p.nacimiento), m = corto(p.muerte);
  if (n && m) return `${n} – ${m}`;
  if (m) return `† ${m}`;
  return n ? `n. ${n}` : "";
};
A.fechaLarga = d => {
  if (!d || !d.fecha) return "";
  if (d.texto) return d.texto;
  const [a, m, dia] = d.fecha.split("-");
  const t = dia ? `${+dia} de ${MESES[m - 1]} de ${a}` : a;
  return (d.aprox ? "hacia " : "") + t;
};
A.lugar = id => A.L[id] ? A.L[id].nombre : "";
A.boda = p => p.boda || (A.parejas(p).find(q => q.boda) || {}).boda || "";

/* ---------- Ficha ---------- */
const ficha = A.$("#ficha");
let origen = null;

function datosDe(p){
  const est = p.estado || {};
  const lista = [];
  const pon = (clave, etiqueta) => {
    const e = est[clave] || ["confirmado por la familia", window.FUENTE_FAMILIA];
    lista.push({etiqueta, estado: e[0], fuente: e[1]});
  };
  pon("nombre", "nombre");
  if (p.apellidos[1]) pon("apellido2", "segundo apellido");
  if (p.nacimiento) pon("nacimiento", "nacimiento");
  if (p.muerte) pon("muerte", "muerte");
  if (p.fallecido) pon("fallecido", "que ya falleció");
  if (p.padres) pon("padres", "padres");
  if (p.pareja) pon("pareja", "pareja");
  if (p.oficio) pon("oficio", "oficio");
  if (p.historia) pon("historia", "historia");
  return lista;
}

A.abrir = (id, desde) => {
  const p = P[id]; if (!p) return;
  if (desde && !ficha.contains(desde)) origen = desde;
  const lugarFoto = A.L[(p.nacimiento || {}).lugar] || A.L[(p.muerte || {}).lugar] || window.LUGARES.find(l => l.principal);
  const foto = p.foto
    ? `<img src="${esc(p.foto)}" alt="">`
    : lugarFoto && lugarFoto.foto ? `<img src="${esc(lugarFoto.foto)}" alt=""><small>${esc(lugarFoto.nombre)} · ${esc(lugarFoto.autor)}, ${esc(lugarFoto.licencia)}</small>` : "";
  const fila = (t, v) => v ? `<dt>${t}</dt><dd>${v}</dd>` : "";
  const fecha = d => !d ? "" : [esc(A.fechaLarga(d)), esc(d.sitio || ""), esc(A.lugar(d.lugar))].filter(Boolean).join(", ");
  const lista = l => l.map(q => A.enlace(q.id)).join("<br>");
  const padres = (p.padres || []).map(x => P[x]).filter(Boolean);
  const docs = window.DOCUMENTOS.filter(d => (d.personas || []).includes(id));
  const grupos = {};
  datosDe(p).forEach(d => (grupos[JSON.stringify([d.estado, d.fuente])] ||= []).push(d.etiqueta));
  const fuentes = Object.entries(grupos).map(([k, v]) => {
    const [estado, fuente] = JSON.parse(k);
    return `<p><b>${esc(estado[0].toUpperCase() + estado.slice(1))}</b>: ${esc(v.join(", "))}.<br>Fuente: ${A.texto(fuente)}.</p>`;
  }).join("");

  ficha.innerHTML = `
    <button type="button" class="cerrar" aria-label="Cerrar">×</button>
    <div class="foto">${foto}</div>
    <div class="cuerpo">
      <h3>${A.velo(p)}</h3>
      <div class="par"><span class="punto" style="--c:${A.color(A.rama(p))}"></span>${esc(A.parentesco(p))}${A.vivo(p) ? " · vive" : ""}</div>
      <dl>
        ${fila("Nació", fecha(p.nacimiento))}
        ${fila("Boda", esc(A.boda(p)))}
        ${fila("Murió", fecha(p.muerte))}
        ${fila("Padres", lista(padres))}
        ${fila("Pareja", lista(A.parejas(p)))}
        ${fila("Hijos", lista(A.hijos(id)))}
        ${fila("Hermanos", lista(A.hermanos(p)))}
        ${fila("Oficio", esc(p.oficio))}
      </dl>
      ${p.historia ? `<h4>Historia</h4><p>${A.vivo(p) ? A.velo(p, p.historia) : A.texto(p.historia)}</p>` : ""}
      ${docs.length ? `<h4>Documentos</h4>${docs.map(d => `<p><button type="button" class="nombre" data-doc="${d.id}">${esc(d.titulo)}</button></p>`).join("")}` : ""}
      ${p.eseDia ? `<h4>El día que nació</h4><p>${esc(p.eseDia.texto)}</p><p class="suave">Fuente: ${esc(p.eseDia.fuente)}.</p>` : ""}
      <div class="fuentes">${fuentes}</div>
    </div>`;
  ficha.hidden = false;
  ficha.scrollTop = 0;
  A.colocarFicha();
  A.$(".cerrar", ficha).focus({preventScroll: true});
};

A.colocarFicha = () => {
  if (ficha.hidden || innerWidth <= 820) return;
  const w = 380, alto = ficha.offsetHeight;
  let x = (innerWidth - w) / 2, y = 76;
  if (origen && origen.isConnected) {
    const r = origen.getBoundingClientRect();
    if (r.bottom > 64 && r.top < innerHeight) {
      x = r.right + 14 + w < innerWidth ? r.right + 14 : r.left - 14 - w;
      y = r.top;
    }
  }
  ficha.style.left = Math.max(12, Math.min(x, innerWidth - w - 12)) + "px";
  ficha.style.top = Math.max(76, Math.min(y, innerHeight - alto - 12)) + "px";
};

A.cerrar = () => {
  if (ficha.hidden) return;
  const dentro = ficha.contains(document.activeElement);
  ficha.hidden = true;
  if (dentro && origen && origen.isConnected) origen.focus({preventScroll: true});
};

document.addEventListener("click", e => {
  const b = e.target.closest("[data-persona]");
  if (b) { A.abrir(b.dataset.persona, b); return; }
  if (e.target.closest("#ficha .cerrar")) { A.cerrar(); return; }
  if (!e.composedPath().includes(ficha)) A.cerrar();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { A.cerrar(); A.$("#sugerencias").hidden = true; }
  const n = e.target.closest && e.target.closest("g[data-persona]");
  if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); A.abrir(n.dataset.persona, n); }
});

/* ---------- Buscador ---------- */
const campo = A.$("#buscar"), sug = A.$("#sugerencias");
const llano = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function sugerir(){
  const q = llano(campo.value.trim());
  const res = q ? window.PERSONAS.filter(p => q.split(/\s+/).every(t => llano(A.completo(p)).includes(t))).slice(0, 8) : [];
  sug.innerHTML = res.map(p => `<li><button type="button" data-persona="${p.id}">${A.velo(p)}<small>${esc(A.parentesco(p))}</small></button></li>`).join("")
    || (q ? `<li class="suave">&nbsp;No hay nadie con ese nombre.</li>` : "");
  sug.hidden = !q;
}
campo.addEventListener("input", sugerir);
campo.addEventListener("focus", sugerir);
campo.addEventListener("keydown", e => { if (e.key === "Enter") { const b = A.$("button", sug); if (b) b.click(); } });
document.addEventListener("click", e => { if (!e.target.closest(".buscador") || e.target.closest("#sugerencias button")) sug.hidden = true; });

/* ---------- Ojo ---------- */
const ojo = A.$("#ojo");
function ponerOjo(si){
  document.body.classList.toggle("ojo", si);
  ojo.setAttribute("aria-pressed", si);
}
let guardado = false;
try { guardado = localStorage.getItem("arbol-ojo") === "1"; } catch (e) {}
ponerOjo(guardado);
ojo.addEventListener("click", () => {
  const si = !document.body.classList.contains("ojo");
  ponerOjo(si);
  try { localStorage.setItem("arbol-ojo", si ? "1" : "0"); } catch (e) {}
});
})();
