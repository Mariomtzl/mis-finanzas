'use strict';
/* Interfaz de la app. Usa el núcleo F (core.js). */
{
const { esc, $m, $0, pct } = F;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IC = {
  cart: 'M3 4h2l2.4 11h10.2L20 8H7M9 20h.01M17 20h.01', fork: 'M7 3v8a2 2 0 0 0 2 2v8M11 3v8M7 7h4M17 21v-8c-2 0-3-2-3-5s1-5 3-5v18',
  car: 'M5 16h14M3 16v-3l2-5h14l2 5v3h-2M7 16v2M17 16v2M6 12h12', fuel: 'M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3M6 8h6',
  home: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7', film: 'M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4', bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  repeat: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5', plane: 'M2 13l20-8-6 16-4-6zM12 15l4-6', gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0',
  smile: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01', percent: 'M19 5L5 19M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', dots: 'M5 12h.01M12 12h.01M19 12h.01',
  briefcase: 'M3 8h18v12H3zM8 8V5h8v3M3 13h18', coins: 'M12 3c4 0 7 1.3 7 3s-3 3-7 3-7-1.3-7-3 3-3 7-3zM5 6v6c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3 3 7 3s7-1.3 7-3v-6', tag: 'M3 12V3h9l9 9-9 9zM7.5 7.5h.01',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6', card: 'M3 6h18v12H3zM3 10h18M7 15h4', cal: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  swap: 'M7 7h13l-4-4M17 17H4l4 4', camera: 'M4 8h3l2-3h6l2 3h3v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', plus: 'M12 5v14M5 12h14', down: 'M12 4v12M6 10l6 6 6-6M4 20h16',
  copy: 'M8 8h12v12H8zM4 16V4h12', upload: 'M12 20V8M6 14l6-6 6 6M4 4h16', bank: 'M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18', chev: 'M9 6l6 6-6 6', left: 'M15 6l-6 6 6 6', x: 'M6 6l12 12M18 6L6 18'
};
const ico = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n] || IC.dots}"/></svg>`;
const TABS = [{ id: 'inicio', n: 'Inicio', i: 'home' }, { id: 'cuentas', n: 'Cuentas', i: 'card' }, { id: 'deudas', n: 'Deudas', i: 'cal' }, { id: 'analista', n: 'Analista', i: 'chart' }, { id: 'invertir', n: 'Invertir', i: 'trend' }];
let tab = 'inicio';
const sub = { analista: 'reporte', invertir: 'ruta' };
let per = 'mes', extraDeuda = null;
const RANGO = [];
const repActual = () => { if (per !== 'rango') return F.reporte(per); if (!RANGO[0]) RANGO[0] = F.addD(F.addM(F.HOY(), -1), 1); if (!RANGO[1]) RANGO[1] = F.HOY(); return F.reporte('rango', RANGO[0], RANGO[1]); };
const hoyD = new Date();
const cal = { y: hoyD.getFullYear(), m: hoyD.getMonth(), sel: F.HOY() };

function cambio() { pagosPrestamo(); F.invalidar(); F.guardar(); render(); }
// Un gasto con nota de carro/auto (o el nombre del préstamo) y monto ±3% de la mensualidad es el pago del préstamo: se convierte en pago con su desglose.
function pagosPrestamo() {
  const S = F.S, L = S.cuentas.filter(a => a.tipo === 'prestamo' && +a.pagoMensual > 0); let n = 0; if (!L.length) return 0;
  for (const t of S.mov.slice().sort((x, y) => x.fecha < y.fecha ? -1 : 1)) {
    if (t.tipo !== 'gasto' || t.rec || t.msi || t.liga || !t.cuenta || F.esDeuda(F.cta(t.cuenta)) || F.cta(t.cuenta)?.tipo === 'activo') continue;
    const nn = F.norm(t.nota || '');
    const a = L.find(a => { const pm = F.paramPrest(a, t.fecha).pago; return pm && Math.abs(t.monto - pm) <= pm * 0.03 && (/\b(carro|auto|coche|vehiculo|camioneta)\b/.test(nn) || palabrasCta(a).some(w => new RegExp('\\b' + w + '\\b').test(nn))); });
    if (!a) continue;
    const auto = S.mov.filter(x => x.autoP === a.id && x.tipo === 'transfer' && Math.abs(F.difDias(x.fecha, t.fecha)) <= 15).map(x => x.id);
    S.mov = S.mov.filter(x => !auto.includes(x.id) && !auto.includes(x.liga) && !(x.autoP === a.id && x.tipo === 'interes' && Math.abs(F.difDias(x.fecha, t.fecha)) <= 15));
    F.invalidar(); const partes = F.partirPago(a, t.fecha, t.monto, t.id);
    t.tipo = 'transfer'; t.destino = a.id; delete t.cat; S.mov.push(...partes); F.invalidar(); n++;
  }
  return n;
}
const opt = (v, l, s) => `<option value="${esc(v)}"${String(v) === String(s) ? ' selected' : ''}>${esc(l)}</option>`;
const cuentasOpt = (sel, filtro = () => true, vacio = '') => (vacio ? opt('', vacio, sel) : '') + F.S.cuentas.filter(filtro).map(a => opt(a.id, a.nombre, sel)).join('');
const destinosOpt = (sel, vacio = '') => cuentasOpt(sel, () => true, vacio) + (F.S.inversiones.length ? `<optgroup label="Inversiones">${F.S.inversiones.map(i => opt('inv:' + i.id, i.nombre, sel)).join('')}</optgroup>` : '');
const catOpt = (sel, tipo) => (tipo === 'ingreso' ? F.CI : F.CG).map(c => opt(c.id, F.catN(c.id), sel)).join('');
const num = v => { const n = parseFloat(String(v).replace(/[$,\s]/g, '')); return isFinite(n) ? n : 0; };
const ordenMov = () => F.S.mov.slice().reverse().sort((a, b) => a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0);

/* ---------- Hojas, avisos, exportar ---------- */
function abrir(html, cls = '') {
  cerrar();
  const w = document.createElement('div'); w.className = 'sheet-wrap';
  w.innerHTML = `<div class="sheet ${cls}" role="dialog" aria-modal="true"><div class="sh-top"><div class="grip"></div><button type="button" class="x-close" data-act="cerrar" aria-label="Cerrar">${ico('x')}</button></div>${html}</div>`;
  w.addEventListener('click', e => { if (e.target === w) cerrar(); });
  document.body.appendChild(w); requestAnimationFrame(() => w.classList.add('on'));
  return w.firstElementChild;
}
function cerrar() { $$('.sheet-wrap').forEach(x => x.remove()); }
let _toastT;
function toast(msg, undo) {
  $$('.toast').forEach(x => x.remove()); clearTimeout(_toastT);
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Deshacer</button>' : ''}`;
  if (undo) t.querySelector('button').onclick = () => { undo(); t.remove(); };
  document.body.appendChild(t); _toastT = setTimeout(() => t.remove(), undo ? 5000 : 4000);
}
async function copiar(txt) {
  try { await navigator.clipboard.writeText(txt); return true; } catch (e) {
    try { const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e2) { return false; }
  }
}
function descargar(nombre, contenido, mime) {
  try { const b = new Blob([contenido], { type: mime }); const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(u); a.remove(); }, 2000); } catch (e) { toast('No se pudo descargar. Usa Copiar.'); }
}
function exportar({ nombre, contenido, mime, titulo, nota }) {
  const puedeCompartir = !!(navigator.canShare && (() => { try { return navigator.canShare({ files: [new File([contenido], nombre, { type: mime })] }); } catch (e) { return false; } })());
  const s = abrir(`<h2>${esc(titulo)}</h2>${nota ? `<p class="small mute">${esc(nota)}</p>` : ''}
    <div class="btns"><button class="btn pri" id="exD">${ico('down')} Descargar</button>${puedeCompartir ? `<button class="btn" id="exS">${ico('upload')} Compartir</button>` : ''}<button class="btn" id="exC">${ico('copy')} Copiar</button></div>
    <label class="f" for="exT">Contenido</label><textarea id="exT" readonly></textarea><button class="btn full" style="margin-top:10px" data-act="cerrar">Cerrar</button>`);
  $('#exT', s).value = contenido;
  $('#exD', s).onclick = () => { descargar(nombre, contenido, mime); toast('Descarga iniciada. Si no aparece, usa Compartir o Copiar.'); };
  $('#exC', s).onclick = async () => toast(await copiar(contenido) ? 'Copiado' : 'No se pudo copiar; selecciona el texto.');
  const sh = $('#exS', s); if (sh) sh.onclick = async () => { try { await navigator.share({ files: [new File([contenido], nombre, { type: mime })], title: titulo }); } catch (e) { } };
}
const _scr = {};
function script(src) { return _scr[src] || (_scr[src] = new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete _scr[src]; ko(new Error('red')); }; document.head.appendChild(s); })); }

/* ---------- Componentes ---------- */
function movItem(t) {
  const c = F.CAT[t.cat] || F.CAT.otros, a = F.cta(t.cuenta), tr = t.tipo === 'transfer';
  const titulo = t.nota || (tr ? 'Transferencia' : F.catN(t.cat));
  const det = tr ? `${F.nombreCuenta(t.cuenta) || 'Externa'} → ${F.nombreCuenta(t.destino) || '—'}` : `${F.catN(t.cat)}${a ? ' · ' + a.nombre : ''}`;
  const signo = t.tipo === 'ingreso' ? '+' : tr ? '' : '−';
  return `<button class="item" data-act="editMov" data-id="${esc(t.id)}"><span class="dot" style="background:${tr ? '#55606e' : c.c}">${ico(tr ? 'swap' : c.i)}</span><span class="t"><b>${esc(titulo)}</b><span>${esc(det)} · ${F.fCorta(t.fecha)}${t.ded ? ' · deducible' : ''}${t.msi ? ' · MSI' : ''}</span></span><b class="num ${t.tipo === 'ingreso' ? 'pos' : ''}">${signo}${$m(t.monto)}</b></button>`;
}
const EVC = { pago: 'Pago', corte: 'Corte', ingreso: 'Ingreso', sus: 'Suscripción', fijo: 'Gasto fijo', rec: 'Recordatorio', temp: 'Temporada', cobro: 'Cobro' };
function evItem(e, conIcs = false, i = 0) {
  const pagable = (e.fuente === 'rec' || e.fuente === 'recordatorio') && e.monto > 0;
  return `<div class="item" style="${e.pagado ? 'opacity:.6' : ''}"><span class="dot ev-${e.t}" style="width:12px;height:12px;border-radius:6px"></span><span class="t"><b>${esc(e.n)}</b><span>${EVC[e.t]} · ${F.fLarga(e.f)}${e.enTarjeta ? ' · se carga a tarjeta' : ''}${e.pagado ? ` · <span class="pos">✓ ${e.t === 'ingreso' ? 'Cobrado' : 'Pagado'}</span>` : ''}</span></span>${e.monto ? `<b class="num ${e.t === 'ingreso' || e.t === 'cobro' ? 'pos' : ''}">${$0(e.monto)}</b>` : e.porDefinir ? '<span class="small mute">Por definir</span>' : ''}${pagable && !e.pagado ? `<button class="chip" data-act="pagarEv" data-fuente="${e.fuente}" data-ref="${esc(e.ref)}" data-f="${e.f}">${e.t === 'ingreso' ? 'Cobrar' : 'Pagar'}</button>` : ''}${e.fuente === 'cuenta' && e.t === 'pago' && !e.pagado ? `<button class="chip" data-act="pagar" data-id="${esc(e.ref)}">Pagar</button>` : ''}${e.dup && e.dup.length ? `<button class="chip" style="color:var(--acc)" data-act="quitarDup" data-ids="${esc(e.dup.join(','))}">⚠️ ${e.dup.length + 1} veces · Quitar repetido</button>` : ''}${e.fuente === 'recordatorio' ? `<button class="iconbtn" data-act="quitarRecd" data-ref="${esc(e.ref)}" aria-label="Quitar recordatorio">${ico('x')}</button>` : ''}${conIcs ? `<button class="iconbtn" data-act="icsUno" data-i="${i}" aria-label="Agregar a mi calendario">${ico('cal')}</button>` : ''}</div>`;
}
function ring(v, max = 100, color = 'var(--ink)') {
  const r = 38, c = 2 * Math.PI * r, p = F.clamp(v / max, 0, 1);
  return `<svg class="ring" viewBox="0 0 92 92"><circle cx="46" cy="46" r="${r}" style="stroke:var(--panel2)"/><circle cx="46" cy="46" r="${r}" style="stroke:${color};stroke-dasharray:${c * p} ${c};stroke-linecap:round" transform="rotate(-90 46 46)"/><text x="46" y="53" text-anchor="middle" style="font:800 24px 'Schibsted Grotesk',system-ui;fill:var(--ink)">${Math.round(v)}</text></svg>`;
}
const colorScore = s => s >= 70 ? 'var(--pos)' : s >= 45 ? 'var(--warn)' : 'var(--acc)';
function barras(rows, max) { return `<div class="rows">${rows.map(r => `<div class="brow"><span title="${esc(r.l)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(r.l)}</span><div class="bar"><i style="width:${F.clamp(r.v / (max || 1), 0, 1) * 100}%;background:${r.c || 'var(--ink)'}"></i></div><b class="num">${r.txt || $0(r.v)}</b></div>`).join('')}</div>`; }
function chips(k, items) { return `<div class="chips" role="tablist">${items.map(([v, l]) => `<button class="chip ${sub[k] === v ? 'on' : ''}" data-act="sub" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`; }

/* ---------- Vistas ---------- */
const VIEWS = {};
VIEWS.bienvenida = () => `<section class="welcome"><h1>Tu dinero, en orden.</h1><p class="mute">Ingresos, gastos, tarjetas, préstamos, calendario de pagos y un analista que te dice qué hacer. Todo se guarda solo en este teléfono.</p>
  <div class="btns" style="flex-direction:column"><button class="btn pri full" data-act="empezar">Empezar con mis cuentas</button><button class="btn full" data-act="cargarEjemplo">Ver primero con datos de ejemplo</button></div>
  <div class="card small"><b>Cómo empezar</b><ol style="margin:8px 0 0;padding-left:20px"><li>Agrega tus cuentas de débito, tarjetas y préstamos con su saldo actual.</li><li>Agrega tu nómina y pagos fijos como recurrentes (renta, Netflix…).</li><li>Registra cada gasto con el botón rojo +: monto y categoría.</li></ol></div></section>`;

VIEWS.inicio = () => {
  const S = F.S, t = F.totales(), hoy = F.HOY(), mes = F.sumas(F.movRango(F.mesIni(), hoy)), nm = F.MESES[new Date().getMonth()];
  const gd = F.gastoDiario(), sal = F.saldos();
  let h = S.ejemplo ? `<div class="banner"><span>Estás viendo datos de ejemplo.</span><button data-act="borrarEjemplo">Usar los míos</button></div>` : '';
  h += `<section class="hero"><div class="lbl">Saldo total (débito)</div><div class="big">${$m(t.deb)}</div>
    <div class="trio"><div><span>Deuda total</span><b class="neg">${$0(t.deuda)}</b></div><div><span>Patrimonio neto</span><b>${$0(t.neto)}</b></div><div><span>Libre por día</span><b class="${gd.diario < 0 ? 'neg' : ''}">${S.cuentas.some(a => a.tipo === 'debito') ? $0(gd.diario) : '—'}</b></div></div></section>`;
  const w = F.wrapped(); const dHoy = new Date().getDate();
  if (w && dHoy <= 10 && S.wrappedVisto !== w.key) h += `<button class="card wrapped" data-act="wrapped" style="width:100%;text-align:left;display:block"><b style="font-size:19px">Tu ${w.mes} en resumen</b><div class="mute small">Te quedó ${$0(w.T.neto)} · ${w.logros.length} logros. Toca para verlo.</div></button>`;
  const mx = Math.max(mes.ing, mes.gas, mes.int, 1);
  h += `<div class="card"><div class="sec" style="margin:0 0 10px"><h2>Saldo de ${nm}</h2><b class="num ${mes.neto >= 0 ? 'pos' : 'neg'}" style="font-size:22px">${mes.neto >= 0 ? '+' : '−'}${$m(Math.abs(mes.neto))}</b></div>
    ${barras([{ l: 'Entró', v: mes.ing, c: 'var(--pos)' }, { l: 'Salió', v: mes.gas, c: 'var(--acc)' }, { l: 'Intereses', v: mes.int, c: '#7a1f12' }], mx)}
    <p class="xs mute" style="margin:10px 0 0">Lo que entra − lo que sale − intereses. Pagos de tarjeta y transferencias no cuentan como gasto.</p></div>`;
  const sat = F.saturacion(hoy, F.addD(hoy, 13)), smx = Math.max(1, ...Object.values(sat.dias).map(x => x.m));
  const prox = sat.ev.filter(e => !e.pagado && (e.sale || e.t === 'ingreso' || (e.fuente === 'rec' && e.monto > 0))).slice(0, 3);
  h += `<div class="card"><div class="sec" style="margin:0"><h2>Próximos 14 días</h2><button class="chip" data-act="tab" data-t="deudas">Calendario</button></div>
    <div class="strip" aria-label="Pagos por día">${Array.from({ length: 14 }, (_, i) => { const f = F.addD(hoy, i), x = sat.dias[f]; return `<div class="${x ? 'l' + x.nivel : ''} ${i ? '' : 'hoy'}" title="${x ? esc($0(x.m)) : ''}"><i style="height:${x ? 12 + x.m / smx * 82 : 3}%"></i><span>${F.pd(f).getDate()}</span></div>`; }).join('')}</div>
    <div class="legend"><span><i style="background:var(--pos)"></i>ligero</span><span><i style="background:var(--warn)"></i>medio</span><span><i style="background:var(--acc)"></i>pesado</span></div>
    ${prox.length ? `<div class="lista" style="margin-top:6px">${prox.map(e => evItem(e)).join('')}</div>` : '<p class="small mute">Sin pagos próximos registrados.</p>'}</div>`;
  const sd = F.salud();
  if (sd) h += `<div class="card"><div class="gauge">${ring(sd.score, 100, colorScore(sd.score))}<div><h2 style="margin:0 0 4px">Salud financiera</h2><div class="small mute">${sd.score >= 70 ? 'Vas bien. Cuida que siga así.' : sd.score >= 45 ? 'Hay espacio para mejorar.' : 'Toca hacer ajustes pronto.'}</div></div></div>
    <div class="rows" style="margin-top:12px">${sd.c.map(c => `<div class="brow"><span>${c.k}</span><div class="bar"><i style="width:${c.v / 25 * 100}%;background:${colorScore(c.v * 4)}"></i></div><b class="num">${Math.round(c.v)}/25</b></div>`).join('')}</div>
    ${sd.acciones.length ? `<ul class="small" style="margin:12px 0 0;padding-left:18px">${sd.acciones.map(a => `<li>${esc(a.a)} <span class="mute">(${esc(a.d)})</span></li>`).join('')}</ul>` : ''}</div>`;
  const av = [];
  for (const { t, r } of recMalos()) av.push(`Tu <b>${esc(r.nombre)}</b> se registró el ${F.fCorta(t.fecha)}, pero no cae en esa fecha. <button class="chip" data-act="quitarRecMal" data-id="${esc(t.id)}">Quitar</button>`);
  { const n = S.mov.filter(t => t.tipo === 'gasto' && t.cat === 'otros' && !t.otrosOk).length; if (n) av.push(`Tienes <b>${n}</b> gasto${n === 1 ? '' : 's'} en "Otros". <button class="chip" data-act="revOtros">Revisar</button>`); }
  for (const p of F.presupMes()) if (p.p >= .8) av.push(`<b>${esc(F.catN(p.c))}</b>: llevas ${$0(p.g)} de ${$0(p.lim)} (${pct(p.p)}) del presupuesto.`);
  for (const e of F.eventos(hoy, F.addD(hoy, 3)).filter(e => e.sale)) av.push(`<b>${esc(e.n)}</b> ${e.f === hoy ? 'hoy' : F.fLarga(e.f)}: ${$0(e.monto)}.`);
  for (const d of S.deseos) if (Date.now() - new Date(d.fecha) >= 72 * 36e5) av.push(`Pasaron 72 h desde que quisiste <b>${esc(d.nombre)}</b>. ¿Todavía lo quieres?`);
  if (av.length) h += `<div class="card"><h2>Avisos</h2>${av.slice(0, 6).map(x => `<div class="find aviso"><span class="mk"></span><span class="small">${x}</span></div>`).join('')}</div>`;
  const cs = S.cuentas.filter(a => a.tipo === 'debito' || a.tipo === 'credito');
  h += `<div class="sec"><h2>Cuentas</h2><button class="chip" data-act="tab" data-t="cuentas">Ver todas</button></div>`;
  h += cs.length ? `<div class="hs">${cs.map(a => { const v = sal[a.id] || 0; const cr = a.tipo === 'credito'; return `<button class="acc ${cr ? 'cr' : ''}" data-act="cuenta" data-id="${esc(a.id)}"><span class="small mute">${cr ? 'Crédito' : 'Débito'}</span><b>${esc(a.nombre)}</b><span class="amt">${$m(v)}</span>${cr && +a.limite ? `<div class="bar" style="background:rgb(128 128 128/.3)"><i style="width:${F.clamp(v / a.limite, 0, 1) * 100}%;background:${v / a.limite > .3 ? 'var(--acc)' : 'var(--pos)'}"></i></div><span class="xs mute">${pct(v / a.limite)} usado · pago día ${esc(a.pago || '—')}</span>` : `<span class="xs mute">Disponible</span>`}</button>`; }).join('')}</div>`
    : `<div class="card empty">Aún no tienes cuentas.<div class="btns"><button class="btn pri" data-act="nuevaCuenta" data-tipo="debito">Agregar cuenta</button></div></div>`;
  const ult = ordenMov().slice(0, 8);
  h += `<div class="sec"><h2>Últimos movimientos</h2>${S.mov.length ? '<button class="chip" data-act="todos">Ver todos</button>' : ''}</div><div class="card" style="padding-block:4px">${ult.length ? `<div class="lista">${ult.map(movItem).join('')}</div>` : '<div class="empty">Toca el botón + para registrar tu primer gasto.</div>'}</div>`;
  return h;
};

VIEWS.cuentas = () => {
  const S = F.S, sal = F.saldos(), t = F.totales();
  const grupo = (tipo, titulo, cuerpo) => `<div class="sec"><h2>${titulo}</h2><button class="chip" data-act="nuevaCuenta" data-tipo="${tipo}">${ico('plus')} Agregar</button></div>${cuerpo}`;
  const deb = S.cuentas.filter(a => a.tipo === 'debito'), cre = S.cuentas.filter(a => a.tipo === 'credito'), pre = S.cuentas.filter(a => a.tipo === 'prestamo');
  let h = `<div class="trio" style="margin-top:4px"><div><span>Débito</span><b>${$0(t.deb)}</b></div><div><span>Tarjetas</span><b class="neg">${$0(t.cred)}</b></div><div><span>Préstamos</span><b class="neg">${$0(t.prest)}</b></div></div>`;
  h += grupo('debito', 'Débito y ahorro', deb.length ? `<div class="card" style="padding-block:4px"><div class="lista">${deb.map(a => `<button class="item" data-act="cuenta" data-id="${esc(a.id)}"><span class="dot" style="background:var(--pos)">${ico('bank')}</span><span class="t"><b>${esc(a.nombre)}</b><span>Débito</span></span><b class="num">${$m(sal[a.id])}</b></button>`).join('')}</div></div>` : '<div class="card empty small">Agrega tu cuenta de nómina o ahorro.</div>');
  h += grupo('credito', 'Tarjetas de crédito', cre.length ? cre.map(a => {
    const v = sal[a.id] || 0, u = +a.limite ? v / a.limite : 0, ms = F.msiDe(a.id), corte = +a.corte;
    return `<div class="card"><button class="item" style="padding-top:0" data-act="cuenta" data-id="${esc(a.id)}"><span class="dot" style="background:var(--ink);color:var(--invtx)">${ico('card')}</span><span class="t"><b>${esc(a.nombre)}</b><span>${a.tasa ? esc(a.tasa) + '% anual' : 'Tasa sin capturar'}</span></span><b class="num neg" style="font-size:19px">${$m(v)}</b></button>
      ${+a.limite ? `<div class="bar"><i style="width:${F.clamp(u, 0, 1) * 100}%;background:${u > .7 ? 'var(--acc)' : u > .3 ? 'var(--warn)' : 'var(--pos)'}"></i></div><div class="kv small"><span class="mute">Usado ${pct(u)} de ${$0(a.limite)}</span><span class="mute">Disponible ${$0(a.limite - v)}</span></div>` : ''}
      <div class="kv"><span>Para no generar intereses</span><b>${$m(F.pagoNoInt(a))}</b></div><div class="kv"><span>Pago mínimo aprox.</span><b>${$m(F.pagoMin(a))}</b></div>
      <div class="kv small"><span class="mute">Corte día ${esc(a.corte || '—')} · Pago día ${esc(a.pago || '—')}</span>${corte ? `<span class="pos">Mejor día para comprar: ${corte % 31 + 1 > 28 && corte >= 28 ? 1 : corte + 1}</span>` : ''}</div>
      ${ms.length ? `<hr class="hr"><b class="small">Meses sin intereses</b>${ms.map(x => { const i = F.msiInfo(x); return `<button class="item" data-act="msi" data-id="${esc(x.id)}"><span class="t"><b>${esc(x.desc)}</b><span>${i.pagadas} de ${x.meses} pagados · faltan ${$0(i.pendiente)}</span></span><b class="num">${$0(i.mensual)}/mes</b></button>`; }).join('')}` : ''}
      <div class="btns"><button class="btn" data-act="pagar" data-id="${esc(a.id)}">Registrar pago</button><button class="btn" data-act="nuevoMsi" data-id="${esc(a.id)}">+ Compra a MSI</button></div></div>`;
  }).join('') : '<div class="card empty small">Agrega tus tarjetas con su día de corte y de pago.</div>');
  h += grupo('prestamo', 'Préstamos', pre.length ? pre.map(a => { const v = sal[a.id] || 0, o = +a.montoOriginal; return `<div class="card"><button class="item" style="padding-top:0" data-act="cuenta" data-id="${esc(a.id)}"><span class="dot" style="background:#7a1f12">${ico('coins')}</span><span class="t"><b>${esc(a.nombre)}</b><span>${esc(a.tasa || 0)}% anual · pago día ${esc(a.pago || '—')}</span></span><b class="num neg">${$m(v)}</b></button>${o ? `<div class="bar"><i style="width:${F.clamp(1 - v / o, 0, 1) * 100}%;background:var(--pos)"></i></div><div class="kv small"><span class="mute">Pagado ${pct(1 - v / o)} de ${$0(o)}</span><span class="mute">Mensualidad ${$0(a.pagoMensual)}</span></div>` : `<div class="kv small"><span class="mute">Mensualidad</span><b>${$0(a.pagoMensual)}</b></div>`}<div class="btns"><button class="btn" data-act="pagar" data-id="${esc(a.id)}">Registrar pago</button></div></div>`; }).join('') : '<div class="card empty small">¿Tienes un préstamo personal, de auto o hipoteca? Agrégalo aquí.</div>');
  const act = S.cuentas.filter(a => a.tipo === 'activo');
  h += grupo('activo', 'Activos', act.length ? `<div class="card" style="padding-block:4px"><div class="lista">${act.map(a => `<button class="item" data-act="cuenta" data-id="${esc(a.id)}"><span class="dot" style="background:#55606e">${ico('coins')}</span><span class="t"><b>${esc(a.nombre)}</b><span>Activo · cuenta en tu patrimonio, no en tu saldo</span></span><b class="num">${$0(sal[a.id])}</b></button>`).join('')}</div></div>` : '<div class="card empty small">Auto, casa, terreno… Suman a tu patrimonio, no a tu dinero disponible.</div>');
  h += `<div class="sec"><h2>Metas de ahorro</h2><button class="chip" data-act="meta">${ico('plus')} Nueva</button></div>`;
  h += S.metas.length ? `<div class="card">${S.metas.map(m => { const p = +m.objetivo ? m.ahorrado / m.objetivo : 0; const meses = m.fecha ? Math.max(1, Math.round(F.difDias(F.HOY(), m.fecha) / 30.4)) : 0; return `<button class="item" data-act="meta" data-id="${esc(m.id)}" style="display:block"><div class="kv"><b>${esc(m.nombre)}</b><b>${$0(m.ahorrado)} <span class="mute">/ ${$0(m.objetivo)}</span></b></div><div class="bar"><i style="width:${F.clamp(p, 0, 1) * 100}%;background:var(--pos)"></i></div><div class="xs mute" style="margin-top:4px">${pct(p)}${meses && p < 1 ? ` · aparta ${$0((m.objetivo - m.ahorrado) / meses)} al mes para llegar el ${F.fCorta(m.fecha)}` : ''}</div></button>`; }).join('')}</div>` : '<div class="card empty small">Crea una meta: fondo de emergencia, viaje, enganche…</div>';
  const deben = S.compartidos.filter(c => !c.pagado);
  h += `<div class="sec"><h2>Me deben / Debo</h2><button class="chip" data-act="comp">${ico('plus')} Agregar</button></div>`;
  h += deben.length ? `<div class="card" style="padding-block:4px"><div class="lista">${deben.map(c => `<button class="item" data-act="comp" data-id="${esc(c.id)}"><span class="t"><b>${esc(c.persona)}</b><span>${esc(c.concepto || '')}${c.fecha ? ' · ' + F.fCorta(c.fecha) : ''}</span></span><b class="num ${c.monto > 0 ? 'pos' : 'neg'}">${c.monto > 0 ? 'Te debe ' : 'Debes '}${$0(Math.abs(c.monto))}</b></button>`).join('')}</div></div>` : '<div class="card empty small">Cenas, viajes o préstamos entre amigos.</div>';
  h += `<div class="card"><h2>Importar estado de cuenta</h2><p class="small mute" style="margin:0 0 8px">Sube el CSV o Excel de tu banco y la app registra y clasifica los movimientos, sin duplicar.</p><button class="btn full" data-act="importar">${ico('upload')} Subir archivo</button></div>`;
  return h;
};

VIEWS.deudas = () => {
  const S = F.S, hoy = F.HOY(), ds = F.deudas(), t = F.totales();
  const minT = ds.reduce((s, d) => s + d.min, 0), intMes = F.sumas(F.movRango(F.mesIni(), hoy)).int;
  let h = `<section class="hero"><div class="lbl">Debes en total</div><div class="big neg">${$m(t.deuda)}</div><div class="trio"><div><span>Pagos mínimos/mes</span><b>${$0(minT)}</b></div><div><span>Intereses este mes</span><b class="neg">${$0(intMes)}</b></div><div><span>Deudas</span><b>${ds.length}</b></div></div></section>`;
  if (ds.length) h += `<div class="card scroll"><table><thead><tr><th>Deuda</th><th class="r">Saldo</th><th class="r">Tasa</th><th class="r">Mínimo</th></tr></thead><tbody>${ds.sort((a, b) => b.tasa - a.tasa).map(d => `<tr><td>${esc(d.nombre)}</td><td class="r num">${$0(d.saldo)}</td><td class="r num">${d.tasa}%</td><td class="r num">${$0(d.min)}</td></tr>`).join('')}</tbody></table><button class="btn full" style="margin-top:10px" data-act="irPlan">Ver plan para salir de deudas</button></div>`;
  const { y, m } = cal, d1 = F.iso(new Date(y, m, 1)), d2 = F.iso(new Date(y, m + 1, 0));
  const sat = F.saturacion(d1, d2), [nl, nc] = F.nivelSat(sat.p);
  h += `<div class="card"><div class="sec" style="margin:0 0 10px"><button class="iconbtn" data-act="calMes" data-d="-1" aria-label="Mes anterior">${ico('left')}</button><h2 style="text-transform:capitalize">${F.MESES[m]} ${y}</h2><button class="iconbtn" data-act="calMes" data-d="1" aria-label="Mes siguiente">${ico('chev')}</button></div>
    <div class="gauge" style="margin-bottom:12px"><div class="pc">${pct(sat.p)}</div><div><span class="pill ${nc}">Saturación: ${nl}</span><div class="xs mute" style="margin-top:4px">Pagos del mes ${$0(sat.total)} contra ingreso de ${$0(sat.ing)}</div></div></div>
    <div class="cal">${['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map(x => `<div class="h">${x}</div>`).join('')}${(() => {
      const off = (new Date(y, m, 1).getDay() + 6) % 7; let c = '';
      for (let i = 0; i < off; i++) c += '<button class="x" tabindex="-1" aria-hidden="true"></button>';
      for (let d = 1; d <= F.diasMes(y, m); d++) { const f = F.iso(new Date(y, m, d)), x = sat.dias[f], ev = sat.ev.filter(e => e.f === f); c += `<button class="${x ? 's' + x.nivel : ''} ${f === hoy ? 'hoy' : ''} ${f === cal.sel ? 'sel' : ''}" data-act="calDia" data-f="${f}" aria-label="${d}"><span>${d}</span><span class="ds">${ev.slice(0, 4).map(e => `<i class="ev-${e.t}"></i>`).join('')}</span></button>`; }
      return c;
    })()}</div>
    <div class="legend">${['pago', 'corte', 'ingreso', 'sus', 'fijo', 'rec', 'temp'].map(k => `<span><i class="ev-${k}"></i>${EVC[k]}</span>`).join('')}</div></div>`;
  const evDia = F.eventos(cal.sel, cal.sel); window._evs = evDia;
  h += `<div class="sec"><h2>${F.fLarga(cal.sel)}</h2><button class="chip" data-act="recordatorio" data-f="${cal.sel}">${ico('plus')} Recordatorio</button></div><div class="card" style="padding-block:4px">${evDia.length ? `<div class="lista">${evDia.map((e, i) => evItem(e, true, i)).join('')}</div>` : '<div class="empty small">Nada este día.</div>'}</div>`;
  h += `<div class="btns"><button class="btn pri" data-act="icsTodo">${ico('cal')} Agregar todo a mi calendario</button></div><p class="xs mute">Crea un archivo .ics con tus cortes, pagos, nómina y recordatorios (repetidos cada mes y con aviso un día antes y el mismo día a las 9:00). En iPhone se abre con Calendario.</p>`;
  const rec = S.rec.slice().sort((a, b) => b.monto - a.monto), sus = rec.filter(r => r.sus), susM = sus.reduce((s, r) => s + F.mensualizar(r), 0);
  const FR = { mensual: 'cada mes', quincenal: 'cada quincena', semanal: 'cada semana', anual: 'cada año' };
  h += `<div class="sec"><h2>Recurrentes y suscripciones</h2><button class="chip" data-act="recurrente">${ico('plus')} Nuevo</button></div><div class="card" style="padding-block:4px">${rec.length ? `<div class="lista">${rec.map(r => `<button class="item" data-act="recurrente" data-id="${esc(r.id)}"><span class="dot" style="background:${(F.CAT[r.cat] || F.CAT.otros).c}">${ico((F.CAT[r.cat] || F.CAT.otros).i)}</span><span class="t"><b>${esc(r.nombre)}${r.sus ? ' <span class="pill p-w">suscripción</span>' : ''}</b><span>${FR[r.freq]} · ${r.freq === 'semanal' ? F.DIAS[r.dow] : 'día ' + esc(r.dia) + (r.freq === 'quincenal' ? ' y ' + esc(r.dia2) : '')}${r.auto ? ' · se registra solo' : ''}${(() => { const ev = F.eventos(F.mesIni(), F.mesFin()).filter(e => e.fuente === 'rec' && e.ref === r.id); if (!ev.length) return ''; const np = ev.find(e => !e.pagado); return np ? ` · <span class="warn">pendiente día ${F.pd(np.f).getDate()}</span>` : ` · <span class="pos">${r.tipo === 'ingreso' ? 'cobrado' : 'pagado'} este mes ✓</span>`; })()}</span></span><b class="num ${r.tipo === 'ingreso' ? 'pos' : ''}">${r.tipo === 'ingreso' ? '+' : ''}${$0(r.monto)}</b></button>`).join('')}</div>${sus.length ? `<div class="kv small" style="border-top:1px solid var(--line);padding-top:10px"><span>Suscripciones</span><b>${$0(susM)}/mes · ${$0(susM * 12)}/año</b></div>` : ''}` : '<div class="empty small">Agrega tu nómina, renta, servicios y suscripciones. Se registran solos en su fecha.</div>'}</div>`;
  const p30 = F.eventos(F.addD(hoy, 1), F.addD(hoy, 30)).filter(e => e.monto > 0 && !e.pagado);
  const pend = F.eventos(F.mesIni(), hoy).filter(e => (e.fuente === 'rec' || e.fuente === 'recordatorio') && e.monto > 0 && !e.pagado);
  if (pend.length) h += `<div class="sec"><h2>Pendientes de este mes</h2></div><div class="card" style="padding-block:4px"><div class="lista">${pend.map(e => evItem(e)).join('')}</div></div>`;
  h += `<div class="sec"><h2>Próximos 30 días</h2></div><div class="card" style="padding-block:4px">${p30.length ? `<div class="lista">${p30.map(e => evItem(e)).join('')}</div>` : '<div class="empty small">Sin movimientos programados.</div>'}</div>`;
  return h;
};

VIEWS.analista = () => {
  let h = chips('analista', [['reporte', 'Reporte'], ['deudas', 'Salir de deudas'], ['fechas', 'Fechas'], ['alcanza', '¿Me alcanza?'], ['presup', 'Presupuestos'], ['inflacion', 'Inflación'], ['sat', 'Deducibles SAT']]);
  return h + (AN[sub.analista] || AN.reporte)();
};
const AN = {};
AN.reporte = () => {
  const r = repActual(); window._rep = r;
  const dif = (a, b) => b ? `${a >= b ? '+' : '−'}${pct(Math.abs(a / b - 1))} vs antes` : 'sin periodo previo';
  let h = `<div class="seg" style="margin:4px 0 12px">${Object.entries(F.PER).map(([k, v]) => `<button class="${per === k ? 'on' : ''}" data-act="per" data-v="${k}">${v.l}</button>`).join('')}</div>`;
  if (per === 'rango') h += `<div class="grid2"><div><label class="f" for="rg0">Desde</label><input type="date" id="rg0" data-rango="0" value="${r.d1}"></div><div><label class="f" for="rg1">Hasta</label><input type="date" id="rg1" data-rango="1" value="${r.d2}"></div></div>`;
  h += `<p class="small mute" style="margin:0">Del ${F.fCorta(r.d1)} al ${F.fCorta(r.d2)}</p>`;
  h += `<div class="trio"><div><span>Entró</span><b class="pos">${$0(r.T.ing)}</b><span>${dif(r.T.ing, r.TP.ing)}</span></div><div><span>Salió</span><b class="neg">${$0(r.gastoT)}</b><span>${dif(r.gastoT, r.TP.gas + r.TP.int)}</span></div><div><span>Te quedó</span><b>${$0(r.T.ing - r.gastoT)}</b><span>${r.tasa === null ? '—' : pct(r.tasa) + ' del ingreso'}</span></div></div>`;
  const mx = Math.max(1, ...r.serie.map(s => Math.max(s.g, r.n > 62 ? s.i : 0)));
  h += `<div class="card"><h2>${r.n > 62 ? 'Entradas y salidas por mes' : 'Gasto por día'}</h2><div class="cols">${r.serie.map(s => `<div title="${esc(s.l)}">${r.n > 62 ? `<div style="display:flex;gap:2px;align-items:flex-end;height:100%"><i class="in" style="flex:1;height:${s.i / mx * 100}%"></i><i style="flex:1;height:${s.g / mx * 100}%"></i></div>` : `<i style="height:${s.g / mx * 100}%"></i>`}</div>`).join('')}</div><div class="cols-x">${(r.n > 62 ? r.serie : r.serie.filter((_, i, a) => i === 0 || i === a.length - 1 || i === Math.floor(a.length / 2))).map(s => `<span>${esc(s.l)}</span>`).join('')}</div>${r.n > 62 ? '<div class="legend"><span><i style="background:var(--pos)"></i>Entró</span><span><i style="background:var(--acc)"></i>Salió</span></div>' : ''}</div>`;
  const cmax = r.cats[0] ? r.cats[0].v : 1;
  h += `<div class="card"><h2>¿A dónde se fue el dinero?</h2>${r.cats.length ? barras(r.cats.map(c => ({ l: F.catN(c.c), v: c.v, c: (F.CAT[c.c] || F.CAT.otros).c, txt: `${$0(c.v)} · ${pct(c.p)}` })), cmax) : '<p class="small mute">Sin gastos en el periodo.</p>'}</div>`;
  h += `<div class="card"><h2>Lo que detecté</h2>${r.H.map(x => `<div class="find ${x.nivel}"><span class="mk"></span><span class="small">${esc(x.txt)}</span></div>`).join('')}</div>`;
  h += `<div class="card"><h2>Plan para los próximos días</h2>${r.plan.length ? `<ol class="small" style="margin:0;padding-left:20px;display:grid;gap:8px">${r.plan.map(p => `<li>${esc(p)}</li>`).join('')}</ol>` : '<p class="small mute">Agrega cuentas y movimientos para armar tu plan.</p>'}</div>`;
  h += `<div class="card"><h2>Llévate el reporte</h2><div class="btns"><button class="btn pri" data-act="repDescargar">${ico('down')} Descargar reporte</button><button class="btn" data-act="repIA">${ico('copy')} Copiar para IA</button></div><p class="xs mute">El reporte se descarga como página que puedes guardar en PDF (Compartir › Imprimir › Guardar). "Copiar para IA" copia un mensaje listo con tus números para pegarlo en Claude, ChatGPT o Gemini.</p></div>`;
  return h;
};
AN.deudas = () => {
  const ds = F.deudas();
  if (!ds.length) return '<div class="card empty">No tienes deudas registradas. Si tienes tarjetas o préstamos, agrégalos en Cuentas.</div>';
  const pm = F.promMensual(3), libre = Math.max(0, pm.ing - pm.gas);
  if (extraDeuda === null) extraDeuda = Math.round(libre * .5 / 100) * 100 || 500;
  const A = F.simDeuda(ds, extraDeuda, 'avalancha'), B = F.simDeuda(ds, extraDeuda, 'bola'), M = F.simDeuda(ds, 0, 'avalancha', false);
  const fecha = n => { const d = F.pd(F.addM(F.mesIni(), n)); return `${F.MESC[d.getMonth()]} ${d.getFullYear()}`; };
  const mejor = A.intereses <= B.intereses ? A : B, nom = mejor === A ? 'Avalancha' : 'Bola de nieve';
  let h = `<div class="card"><h2>La salida más rápida: ${nom}</h2><p class="small" style="margin:0 0 10px">Con ${$0(mejor.presupuesto)} al mes para deudas (mínimos + ${$0(extraDeuda)} extra) quedas libre en <b>${mejor.nunca ? 'más de 50 años' : mejor.meses + ' meses (' + fecha(mejor.meses) + ')'}</b> y pagas <b>${$0(mejor.intereses)}</b> de intereses.</p>
    <label class="f" for="extraD">Extra que puedes poner cada mes</label><input type="number" inputmode="decimal" id="extraD" value="${extraDeuda}" min="0" step="100" data-act-input="extraD">
    <p class="xs mute">Sugerido: la mitad de lo que te sobra en promedio (${$0(libre)}/mes).</p></div>`;
  h += `<div class="card scroll"><table><thead><tr><th>Estrategia</th><th class="r">Meses</th><th class="r">Libre en</th><th class="r">Intereses</th></tr></thead><tbody>
    <tr><td><b>Avalancha</b><div class="xs mute">primero la tasa más alta</div></td><td class="r num">${A.nunca ? '600+' : A.meses}</td><td class="r num">${A.nunca ? '—' : fecha(A.meses)}</td><td class="r num">${$0(A.intereses)}</td></tr>
    <tr><td><b>Bola de nieve</b><div class="xs mute">primero el saldo más chico</div></td><td class="r num">${B.nunca ? '600+' : B.meses}</td><td class="r num">${B.nunca ? '—' : fecha(B.meses)}</td><td class="r num">${$0(B.intereses)}</td></tr>
    <tr><td><b>Solo mínimos</b><div class="xs mute">sin extra</div></td><td class="r num">${M.nunca ? '600+' : M.meses}</td><td class="r num">${M.nunca ? 'nunca' : fecha(M.meses)}</td><td class="r num neg">${$0(M.intereses)}</td></tr></tbody></table>
    <p class="small" style="margin:10px 0 0">Ahorras <b class="pos">${$0(Math.max(0, M.intereses - mejor.intereses))}</b> en intereses frente a pagar solo mínimos.</p></div>`;
  h += `<div class="card"><h2>Orden de pago (${nom})</h2><ol class="small" style="margin:0;padding-left:20px;display:grid;gap:8px">${mejor.orden.map(o => `<li><b>${esc(o.nombre)}</b> liquidada en el mes ${o.mes} (${fecha(o.mes)})</li>`).join('')}</ol><p class="xs mute" style="margin-top:10px">Cada mes paga el mínimo de todas; el extra va a la primera de la lista. Al liquidarla, su pago se suma a la siguiente.</p></div>`;
  h += `<div class="card"><h2>Ideas para acelerar</h2><ul class="small" style="margin:0;padding-left:18px;display:grid;gap:6px"><li>Usa aguinaldo, PTU o bonos para abonar a capital de la deuda más cara.</li><li>En préstamos, pide que el pago extra se aplique a <b>capital</b> y reduzca plazo.</li><li>Evita nuevas compras a MSI hasta liquidar las tarjetas con interés.</li><li>Si tu tarjeta cobra más de 50% anual, compara el CAT de un préstamo de consolidación más barato antes de decidir.</li><li>Domicilia al menos el pago para no generar intereses en la tarjeta que más usas.</li></ul></div>`;
  return h;
};
AN.fechas = () => {
  const y = new Date().getFullYear(), m = new Date().getMonth(), q = F.quincenas(y, m), S = F.S;
  let h = `<div class="card"><h2>Carga por quincena</h2>${barras([{ l: '1 al 15', v: q.r[0], c: q.r[0] > .8 ? 'var(--acc)' : q.r[0] > .6 ? 'var(--warn)' : 'var(--pos)', txt: `${$0(q.sq[0])} · ${pct(q.r[0])}` }, { l: '16 a fin', v: q.r[1], c: q.r[1] > .8 ? 'var(--acc)' : q.r[1] > .6 ? 'var(--warn)' : 'var(--pos)', txt: `${$0(q.sq[1])} · ${pct(q.r[1])}` }], Math.max(1, q.r[0], q.r[1]))}<p class="xs mute" style="margin:10px 0 0">${q.unico ? `Cobras una vez al mes (día ${q.cobro}, ${$0(q.iq[0] + q.iq[1])}): pagos de cada quincena contra tu ingreso del mes.` : `Pagos de cada quincena contra lo que te entra en ella (${$0(q.iq[0])} y ${$0(q.iq[1])}).`}</p></div>`;
  h += `<div class="card"><h2>Sugerencias para mover</h2>${q.sug.map(s => `<div class="find aviso"><span class="mk"></span><div class="small"><b>${s.parcial ? `Adelanta ${$0(s.parcial)} de "${esc(s.e.n)}" (${$0(s.e.monto)}, día ${F.pd(s.e.f).getDate()}) al día ${s.dia}.` : `Mueve "${esc(s.e.n)}" (${$0(s.e.monto)}) del día ${F.pd(s.e.f).getDate()} al día ${s.dia}.`}</b><div>${esc(s.como)}</div><div class="mute">${q.unico ? `Cae en la semana antes de tu cobro del día ${q.cobro}; justo después de cobrar es más fácil pagarlo.` : `Quincenas: ${pct(s.antes[0])} / ${pct(s.antes[1])} → ${pct(s.despues[0])} / ${pct(s.despues[1])}`}</div><div class="btns" style="margin-top:6px"><button class="chip" data-act="noMover" data-k="${esc(s.e.ref || s.e.n)}" data-n="${esc(s.e.n)}">No se puede mover</button></div></div></div>`).join('')}${q.apartar ? `<div class="find aviso"><span class="mk"></span><div class="small"><b>Aparta ${$0(q.apartar.monto)} de tu pago del día ${q.apartar.dia}</b> para cubrir los pagos del día ${q.apartar.de} al ${q.apartar.a}. Así no te agarran sin dinero aunque no puedas mover las fechas.</div></div>` : ''}${!q.sug.length && !q.apartar ? `<p class="small" style="margin:0">${q.unico ? `Cobras una vez al mes (día ${q.cobro}) y tus pagos no se juntan antes de esa fecha. No hace falta mover nada.` : 'Tus pagos están bien repartidos entre quincenas. No hace falta mover nada.'}</p>` : ''}${q.fijos.length ? `<p class="xs mute" style="margin:10px 0 0">Marcaste como fijos: ${q.fijos.map(x => esc(x.n)).join(', ')}. <button class="chip" data-act="resetMover">Restablecer</button></p>` : ''}</div>`;
  const prox = F.saturacion(F.HOY(), F.addD(F.HOY(), 45)), pes = Object.entries(prox.dias).filter(([, x]) => x.nivel === 3);
  h += `<div class="card"><h2>Días pesados (próximas 6 semanas)</h2>${pes.length ? pes.map(([f, x]) => `<div class="find alerta"><span class="mk"></span><span class="small"><b>${F.fLarga(f)}</b>: ${x.n} pago${x.n === 1 ? "" : "s"} por ${$0(x.m)} (${pct(x.p)} de tu ingreso) — ${x.ev.map(e => esc(e.n)).join(', ')}</span></div>`).join('') : '<p class="small" style="margin:0">Ningún día concentra demasiados pagos.</p>'}</div>`;
  const cre = S.cuentas.filter(a => a.tipo === 'credito' && a.corte);
  if (cre.length) h += `<div class="card"><h2>Mejor día para comprar con tarjeta</h2><p class="small mute" style="margin:0 0 8px">Comprar el día después del corte te da hasta ~50 días para pagar sin intereses.</p>${cre.map(a => { const dd = (+a.corte % 28) + 1; return `<div class="kv"><span>${esc(a.nombre)}</span><b>Día ${+a.corte >= 28 ? 1 : +a.corte + 1}</b></div>`; }).join('')}</div>`;
  h += `<div class="card small"><h2>Reglas que uso</h2><ul style="margin:0;padding-left:18px;display:grid;gap:6px"><li>Una quincena está cargada si sus pagos pasan de 60% de lo que entra en ella.</li><li>Un día es pesado con 3 pagos o más, o si se lleva 15% o más de tu ingreso mensual.</li><li>Lo ideal: que los pagos grandes caigan 1 o 2 días después de tu nómina.</li></ul></div>`;
  return h;
};
AN.alcanza = () => {
  const S = F.S, r = window._sim || { precio: 6000, meses: 0, cuenta: (S.cuentas.find(a => a.tipo === 'credito') || S.cuentas[0] || {}).id || '' };
  let h = `<form class="card" data-form="sim"><h2>¿Me alcanza?</h2><div class="grid2"><div><label class="f" for="simP">Precio</label><input type="number" inputmode="decimal" id="simP" name="precio" value="${esc(r.precio)}" min="1"></div><div><label class="f" for="simM">Forma de pago</label><select id="simM" name="meses">${[[0, 'De contado'], [3, '3 MSI'], [6, '6 MSI'], [9, '9 MSI'], [12, '12 MSI'], [15, '15 MSI'], [18, '18 MSI'], [24, '24 MSI']].map(([v, l]) => opt(v, l, r.meses)).join('')}</select></div></div><label class="f" for="simC">Con qué cuenta</label><select id="simC" name="cuenta">${cuentasOpt(r.cuenta, a => a.tipo !== 'prestamo')}</select><button class="btn pri full" style="margin-top:12px">Calcular</button></form>`;
  if (window._sim) {
    const ing = F.ingresoMensual() || 1, mens = r.meses ? r.precio / r.meses : r.precio, a = F.cta(r.cuenta), sal = F.saldos();
    const fijos = S.rec.filter(x => x.tipo === 'gasto').reduce((s, x) => s + F.mensualizar(x), 0) + F.deudas().reduce((s, d) => s + d.min, 0);
    const pm = F.promMensual(3), libre = ing - Math.max(fijos, pm.gas);
    const ratio = mens / ing, ok = r.meses ? mens <= libre * .5 && ratio <= .1 : (a && a.tipo === 'debito' ? (sal[a.id] - r.precio) > F.gastoDiario().comp : mens <= libre);
    const medio = !ok && (r.meses ? ratio <= .2 && mens <= libre : true);
    const v = ok ? ['Sí te alcanza', 'p-ok'] : medio ? ['Con cuidado', 'p-w'] : ['Mejor espera', 'p-bad'];
    const sat0 = F.saturacion(F.mesIni(F.addM(F.HOY(), 1)), F.mesFin(F.addM(F.HOY(), 1))).p;
    h += `<div class="card"><div class="gauge"><span class="pill ${v[1]}" style="font-size:17px;padding:6px 14px">${v[0]}</span></div><div style="margin-top:12px">
      <div class="kv"><span>${r.meses ? 'Mensualidad' : 'Pago único'}</span><b>${$m(mens)}</b></div>
      <div class="kv"><span>Porcentaje de tu ingreso mensual</span><b>${pct(ratio)}</b></div>
      <div class="kv"><span>Te sobra al mes (promedio)</span><b>${$0(libre)}</b></div>
      ${a && a.tipo === 'credito' && +a.limite ? `<div class="kv"><span>Uso de ${esc(a.nombre)}</span><b>${pct(sal[a.id] / a.limite)} → ${pct((sal[a.id] + r.precio) / a.limite)}</b></div>` : ''}
      ${a && a.tipo === 'debito' ? `<div class="kv"><span>Saldo de ${esc(a.nombre)}</span><b>${$0(sal[a.id])} → ${$0(sal[a.id] - r.precio)}</b></div>` : ''}
      ${r.meses ? `<div class="kv"><span>Saturación del próximo mes</span><b>${pct(sat0)} → ${pct(sat0 + mens / ing)}</b></div><div class="kv"><span>Comprometido hasta</span><b>${F.fCorta(F.addM(F.HOY(), +r.meses))}</b></div>` : ''}
      </div><p class="xs mute">Regla: una mensualidad nueva no debería pasar de 10% de tu ingreso ni de la mitad de lo que te sobra.</p></div>`;
  }
  const D = S.deseos, hora = (F.ingresoMensual() || 1) / (+S.ajustes.horasMes || 180);
  h += `<div class="sec"><h2>Lista de deseos</h2><button class="chip" data-act="deseo">${ico('plus')} Agregar</button></div><div class="card">${D.length ? D.map(d => { const hrs = (Date.now() - new Date(d.fecha)) / 36e5, listo = hrs >= 72; return `<div class="item" style="display:block"><div class="kv"><b>${esc(d.nombre)}</b><b>${$0(d.precio)}</b></div><div class="xs mute">${Math.round(d.precio / hora)} horas de tu trabajo · ${listo ? 'ya pasaron 72 h: decide con calma' : `espera ${Math.ceil(72 - hrs)} h más`}</div><div class="btns"><button class="btn" data-act="deseoSim" data-id="${esc(d.id)}">¿Me alcanza?</button><button class="btn" data-act="deseoComprar" data-id="${esc(d.id)}" ${listo ? '' : 'disabled'}>Lo compré</button><button class="btn" data-act="deseoNo" data-id="${esc(d.id)}">Ya no lo quiero</button></div></div>`; }).join('') : '<p class="small mute" style="margin:0">Anota lo que se te antoje comprar. La app te pide esperar 72 h y te dice cuántas horas de trabajo cuesta.</p>'}${S.ahorroDeseos ? `<p class="small pos" style="margin:10px 0 0">Te has ahorrado ${$0(S.ahorroDeseos)} por no comprar por impulso.</p>` : ''}</div>`;
  return h;
};
AN.presup = () => {
  const S = F.S, C = F.porCat(F.movRango(F.mesIni(), F.HOY())), pm = F.mesesAtras(3).map(([a, b]) => F.porCat(F.movRango(a, b)));
  return `<div class="card"><h2>Presupuesto mensual por categoría</h2><p class="small mute" style="margin:0 0 6px">Escribe un límite. Te aviso al llegar a 80% y 100%. Entre paréntesis, tu promedio de 3 meses.</p>${F.CG.filter(c => c.id !== 'intereses').map(c => { const lim = +S.presup[c.id] || 0, g = C[c.id] || 0, avg = pm.reduce((s, x) => s + (x[c.id] || 0), 0) / 3, p = lim ? g / lim : 0; return `<div style="padding:10px 0;border-top:1px solid var(--line)"><div class="kv" style="padding:0 0 6px"><span><b>${esc(F.catN(c.id))}</b> <span class="xs mute">(${$0(avg)})</span></span><span class="num small">${$0(g)}${lim ? ' de' : ''}</span></div><div style="display:grid;grid-template-columns:minmax(0,1fr) 7.5em;gap:10px;align-items:center"><div class="bar"><i style="width:${F.clamp(p, 0, 1) * 100}%;background:${p >= 1 ? 'var(--acc)' : p >= .8 ? 'var(--warn)' : c.c}"></i></div><input type="number" inputmode="decimal" min="0" step="100" placeholder="Sin límite" value="${lim || ''}" data-presup="${c.id}" aria-label="Límite ${esc(F.catN(c.id))}"></div></div>`; }).join('')}</div>`;
};
AN.inflacion = () => {
  const inf = F.inflacion();
  if (inf.meses < 4 || !inf.rows.length) return '<div class="card empty">Necesito al menos 4 meses de movimientos para medir tu inflación personal.</div>';
  return `<div class="card"><h2>Tu inflación personal: ${inf.total === null ? '—' : (inf.total >= 0 ? '+' : '') + pct(inf.total)}</h2><p class="small mute" style="margin:0 0 8px">Promedio mensual de los últimos 3 meses contra los 3 anteriores, en gastos básicos.</p><div class="scroll"><table><thead><tr><th>Categoría</th><th class="r">Antes</th><th class="r">Ahora</th><th class="r">Cambio</th></tr></thead><tbody>${inf.rows.map(r => `<tr><td>${esc(F.catN(r.c))}</td><td class="r num">${$0(r.antes)}</td><td class="r num">${$0(r.ahora)}</td><td class="r num ${r.cambio > .05 ? 'neg' : r.cambio < -.05 ? 'pos' : ''}">${r.cambio === null ? 'nuevo' : (r.cambio >= 0 ? '+' : '') + pct(r.cambio)}</td></tr>`).join('')}</tbody></table></div><p class="xs mute" style="margin-top:10px">Si sube más que la inflación oficial (consulta INEGI), revisa marcas, tiendas o consumo.</p></div>`;
};
AN.sat = () => {
  const y = new Date().getFullYear(), d = F.deducibles(y), ing = F.promMensual(6).ing * 12, tope = Math.min(F.UMA * 365 * 5, ing * .15 || Infinity);
  return `<div class="card"><h2>Deducibles ${y}: ${$0(d.total)}</h2><p class="small mute" style="margin:0 0 8px">Gastos que marcaste como deducibles. Al registrar un gasto, abre "Más opciones" y marca "Deducible".</p>${Object.keys(d.porCat).length ? barras(Object.entries(d.porCat).map(([c, v]) => ({ l: F.catN(c), v, c: (F.CAT[c] || F.CAT.otros).c })), Math.max(...Object.values(d.porCat))) : '<p class="small">Aún no marcas gastos deducibles.</p>'}
    <div class="kv" style="margin-top:10px"><span>Tope aproximado de deducciones personales</span><b>${isFinite(tope) ? $0(tope) : '—'}</b></div><p class="xs mute">El menor entre 5 UMA anuales y 15% de tus ingresos (con UMA ${F.UMA}; revisa el valor vigente). Colegiaturas, aportaciones al retiro y algunos gastos tienen reglas propias.</p></div>
    <div class="card small"><h2>Qué suele ser deducible</h2><ul style="margin:0;padding-left:18px;display:grid;gap:6px"><li>Honorarios médicos, dentales, psicólogos y nutriólogos; hospital y análisis.</li><li>Lentes ópticos graduados (con tope).</li><li>Primas de seguros de gastos médicos.</li><li>Colegiaturas de preescolar a bachillerato (con topes por nivel).</li><li>Intereses reales de crédito hipotecario.</li><li>Aportaciones voluntarias al retiro y PPR.</li><li>Gastos funerarios y donativos a donatarias autorizadas.</li></ul><p class="xs mute">Pide factura (CFDI) a tu RFC y paga con tarjeta o transferencia, no en efectivo. No sustituye a un contador.</p></div>
    ${d.L.length ? `<div class="card" style="padding-block:4px"><div class="lista">${d.L.slice().reverse().slice(0, 30).map(movItem).join('')}</div></div>` : ''}`;
};

VIEWS.invertir = () => chips('invertir', [['ruta', 'Tu ruta'], ['503020', '50/30/20'], ['opciones', 'Opciones en México'], ['mias', 'Mis inversiones'], ['nomina', 'Nómina'], ['retos', 'Retos']]) + (INV[sub.invertir] || INV.ruta)();
const INV = {};
INV.ruta = () => {
  const S = F.S, pm = F.promMensual(3), ds = F.deudas(), cara = ds.filter(d => d.tasa >= 20), t = F.totales();
  const fondo = S.metas.filter(x => /emergencia/i.test(x.nombre)).reduce((s, x) => s + (+x.ahorrado || 0), 0), mf = pm.gas ? fondo / pm.gas : 0;
  const pasos = [
    { n: 'Gasta menos de lo que ganas', ok: pm.ing > pm.gas, txt: pm.ing > pm.gas ? `Te sobran ${$0(pm.ing - pm.gas)} al mes en promedio.` : `Gastas ${$0(pm.gas - pm.ing)} más de lo que ganas. Empieza por el Analista.` },
    { n: 'Mini fondo de emergencia (1 mes)', ok: mf >= 1, txt: `Tienes ${mf.toFixed(1)} meses de gastos apartados${fondo ? '' : ' (crea una meta llamada "Fondo de emergencia")'}.` },
    { n: 'Liquida deuda cara (más de 20% anual)', ok: !cara.length, txt: cara.length ? `${cara.map(d => esc(d.nombre)).join(', ')}: ${$0(cara.reduce((s, d) => s + d.saldo, 0))}. Ninguna inversión segura rinde lo que te cobran.` : 'Sin deuda cara. Excelente.' },
    { n: 'Fondo de emergencia completo (3 a 6 meses)', ok: mf >= 3, txt: `Meta: ${$0(pm.gas * 3)} a ${$0(pm.gas * 6)}. Guárdalo en algo líquido y seguro (CETES, BONDDIA o cuenta con rendimiento diario).` },
    { n: 'Retiro: aprovecha lo deducible', ok: false, txt: 'Aportaciones voluntarias a tu Afore o un PPR: bajan tus impuestos y crecen a largo plazo.' },
    { n: 'Invierte a largo plazo', ok: t.inv > 0, txt: 'Con lo anterior listo, invierte cada mes de forma automática en fondos diversificados, a 5 años o más.' }
  ];
  const act = pasos.findIndex(p => !p.ok);
  return `<div class="card"><h2>Tu ruta, paso a paso</h2>${pasos.map((p, i) => `<div class="find ${p.ok ? 'bien' : i === act ? 'alerta' : ''}"><span class="mk"></span><div class="small"><b>${i + 1}. ${p.n}</b> ${p.ok ? '<span class="pill p-ok">Listo</span>' : i === act ? '<span class="pill p-bad">Ahora</span>' : ''}<div>${p.txt}</div></div></div>`).join('')}</div><p class="xs mute">Información educativa general con tus datos. No es asesoría de inversión personalizada; antes de invertir revisa riesgos, comisiones y que la institución esté regulada (CNBV, Condusef).</p>`;
};
INV['503020'] = () => {
  const L = F.movRango(F.addD(F.HOY(), -29), F.HOY()), T = F.sumas(L), C = F.porCat(L), ing = T.ing || F.ingresoMensual();
  let nec = 0, des = 0; for (const [c, v] of Object.entries(C)) { const g = (F.CAT[c] || {}).g; if (g === 'nec' || g === 'deuda') nec += v; else des += v; }
  const pagosDeuda = L.filter(t => t.tipo === 'transfer' && F.cta(t.destino) && F.cta(t.destino).tipo === 'prestamo').reduce((s, t) => s + t.monto, 0); nec += pagosDeuda;
  const aho = Math.max(0, ing - nec - des);
  const row = (l, v, meta, c) => `<div style="padding:10px 0;border-top:1px solid var(--line)"><div class="kv" style="padding:0 0 6px"><b>${l}</b><span class="num">${$0(v)} · ${pct(v / (ing || 1))} <span class="mute">(meta ${pct(meta)} = ${$0(ing * meta)})</span></span></div><div class="bar"><i style="width:${F.clamp(v / (ing || 1), 0, 1) * 100}%;background:${c}"></i></div></div>`;
  return `<div class="card"><h2>Regla 50/30/20 con tus últimos 30 días</h2><p class="small mute" style="margin:0 0 4px">Ingreso considerado: ${$0(ing)}</p>${row('Necesidades', nec, .5, 'var(--blue)')}${row('Gustos', des, .3, 'var(--warn)')}${row('Ahorro y abono a deuda', aho, .2, 'var(--pos)')}
  <p class="small" style="margin:10px 0 0">${nec / (ing || 1) > .5 ? 'Tus necesidades pasan de 50%: revisa renta, servicios y deuda; es donde más se gana a largo plazo. ' : ''}${des / (ing || 1) > .3 ? `Tus gustos pasan de 30%: bajarlos a la meta liberaría ${$0(des - ing * .3)} al mes. ` : ''}${aho / (ing || 1) >= .2 ? '¡Vas en la meta de ahorro!' : `Para llegar a 20% de ahorro te faltan ${$0(ing * .2 - aho)} al mes.`}</p></div><p class="xs mute">Necesidades: súper, vivienda, servicios, transporte, gasolina, salud, educación, intereses y préstamos. Gustos: lo demás.</p>`;
};
INV.opciones = () => {
  const O = [
    ['CETES (Cetesdirecto)', 'Muy bajo', 'Desde 28 días; BONDDIA es diario', 'Desde $100', 'Deuda del gobierno federal. Ideal para fondo de emergencia y metas de corto plazo. Se compra directo en cetesdirecto.com sin comisiones.'],
    ['Cuentas y pagarés con rendimiento', 'Bajo', 'Diario a 1 año', 'Desde $1', 'Bancos y Sofipos ofrecen rendimiento diario. Revisa el seguro: IPAB en bancos (hasta 400 mil UDIS) y Prosofipo en Sofipos (hasta 25 mil UDIS).'],
    ['Afore: aportaciones voluntarias', 'Medio', 'Largo plazo (retiro)', 'Desde $50', 'Puedes aportar desde la app AforeMóvil o en tiendas. Las de largo plazo son deducibles con límites.'],
    ['PPR (Plan Personal de Retiro)', 'Medio', 'Hasta los 65 años', 'Variable', 'Deducible hasta 10% de tu ingreso (con tope). Retirar antes de los 65 tiene penalización fiscal.'],
    ['Fondos de inversión y ETFs', 'Medio a alto', '5 años o más', 'Desde $100 en algunas casas de bolsa', 'Fondos que compran muchas empresas a la vez (por ejemplo, índices amplios). Suben y bajan; la clave es plazo largo, aportar cada mes y comisiones bajas.'],
    ['Acciones individuales y cripto', 'Alto', 'Largo plazo', 'Variable', 'Solo con dinero que no necesites y una parte pequeña de tu portafolio. Pueden perder mucho valor.']
  ];
  return `<div class="card"><h2>Opciones en México</h2><p class="small mute" style="margin:0">De menor a mayor riesgo. Las tasas cambian: consulta la vigente antes de invertir.</p></div>${O.map(o => `<div class="card"><div class="kv" style="padding:0"><b style="font-size:17px">${o[0]}</b><span class="pill ${o[1].startsWith('Muy') || o[1] === 'Bajo' ? 'p-ok' : o[1] === 'Medio' ? 'p-w' : 'p-bad'}">Riesgo ${o[1].toLowerCase()}</span></div><div class="xs mute" style="margin:4px 0 6px">${o[2]} · ${o[3]}</div><div class="small">${o[4]}</div></div>`).join('')}<div class="card small"><h2>Consejos que siempre aplican</h2><ul style="margin:0;padding-left:18px;display:grid;gap:6px"><li>Primero fondo de emergencia y cero deuda cara.</li><li>Automatiza: invierte el mismo monto cada quincena.</li><li>Diversifica y desconfía de rendimientos "garantizados" muy altos.</li><li>Verifica que la institución esté en el padrón de la CNBV o en el SIPRES de Condusef.</li></ul><p class="xs mute">No es asesoría de inversión personalizada.</p></div>`;
};
INV.mias = () => {
  const S = F.S, tot = S.inversiones.reduce((s, i) => s + F.valorInversion(i), 0), apor = S.inversiones.reduce((s, i) => s + F.aportadoInv(i), 0);
  return `<section class="hero"><div class="lbl">Valor de tus inversiones</div><div class="big">${$m(tot)}</div><div class="small ${tot >= apor ? 'pos' : 'neg'}">${tot >= apor ? '+' : '−'}${$0(Math.abs(tot - apor))} sobre lo aportado (${$0(apor)})</div></section>
  <div class="sec"><h2>Inversiones</h2><button class="chip" data-act="inversion">${ico('plus')} Agregar</button></div><div class="card" style="padding-block:4px">${S.inversiones.length ? `<div class="lista">${S.inversiones.map(i => { const v = F.valorInversion(i), a = F.aportadoInv(i); return `<button class="item" data-act="inversion" data-id="${esc(i.id)}"><span class="dot" style="background:var(--blue)">${ico('trend')}</span><span class="t"><b>${esc(i.nombre)}</b><span>Aportado ${$0(a)} · ${i.posiciones && i.posiciones.length ? `${i.posiciones.length} acciones${i.fechaPos ? ' · cierre ' + F.fCorta(i.fechaPos) : ''}${(() => { const v = F.variacion(i); return v ? ` · ${v.dif >= 0 ? '+' : '−'}${(Math.abs(v.pct) * 100).toFixed(2)}% día` : ''; })()}` : i.valorReal !== undefined && i.valorReal !== '' ? 'valor real al ' + F.fCorta(i.fechaValor) : esc(i.tasa || 0) + '% anual estimado'}</span></span><span style="text-align:right"><b class="num">${$0(v)}</b><span class="xs num ${v >= a ? 'pos' : 'neg'}" style="display:block">${v >= a ? '+' : '−'}${$0(Math.abs(v - a))}</span></span></button>`; }).join('')}</div>` : '<div class="empty small">Registra lo que tienes en GBM, CETES, Afore o fondos. Se suma a tu patrimonio en Inicio.</div>'}</div>
  ${(() => { const T = S.inversiones.flatMap(i => i.posiciones || []).sort((a, b) => b.valor - a.valor), t = T.reduce((s, p) => s + (+p.valor || 0), 0); return T.length ? `<div class="card"><h2>Distribución por acción</h2>${barras(T.slice(0, 12).map(p => ({ l: p.ticker, v: p.valor, c: 'var(--blue)', txt: `${$0(p.valor)} · ${pct(p.valor / t)}` })), T[0].valor)}</div>` : ''; })()}
  <div class="card small"><b>¿Cómo registro el dinero que meto o saco?</b><p style="margin:6px 0 0">No es gasto: es un <b>traspaso</b>. Abre la inversión y toca <b>Aportar</b> (de tu débito a la inversión) o <b>Retirar</b>. Tu débito baja o sube, la inversión cambia y tu patrimonio no se mueve. Para que el rendimiento sea exacto, escribe de vez en cuando el <b>valor real</b> que te muestra la app de tu inversión.</p></div>`;
};
INV.nomina = () => {
  const v = window._nom || { bruto: 25000, anios: 2, diasAnio: 180, pend: 0 }, n = F.nomina(v.bruto), ag = F.aguinaldo(v.bruto), fq = F.finiquito(v.bruto, v.anios, v.diasAnio, v.pend);
  return `<form class="card" data-form="nom"><h2>Calculadora de nómina</h2><label class="f" for="nB">Sueldo bruto mensual</label><input type="number" inputmode="decimal" id="nB" name="bruto" value="${v.bruto}"><div class="grid2"><div><label class="f" for="nA">Años trabajando ahí</label><input type="number" inputmode="decimal" id="nA" name="anios" value="${v.anios}" step="0.5"></div><div><label class="f" for="nD">Días trabajados este año</label><input type="number" inputmode="numeric" id="nD" name="diasAnio" value="${v.diasAnio}"></div></div><label class="f" for="nP">Días de sueldo pendientes (finiquito)</label><input type="number" inputmode="numeric" id="nP" name="pend" value="${v.pend}"><button class="btn pri full" style="margin-top:12px">Calcular</button></form>
  <div class="card"><h2>Sueldo neto mensual: ${$0(n.neto)}</h2><div class="kv"><span>Bruto</span><b>${$m(n.bruto)}</b></div><div class="kv"><span>ISR</span><b class="neg">−${$m(n.isr)}</b></div>${n.sub ? `<div class="kv"><span>Subsidio al empleo</span><b class="pos">+${$m(n.sub)}</b></div>` : ''}<div class="kv"><span>IMSS (aprox. 2.75%)</span><b class="neg">−${$m(n.imss)}</b></div><div class="kv"><span>Por quincena</span><b>${$m(n.neto / 2)}</b></div></div>
  <div class="card"><h2>Aguinaldo (15 días): ${$0(ag.neto)}</h2><div class="kv"><span>Bruto</span><b>${$m(ag.bruto)}</b></div><div class="kv"><span>Exento (30 UMA)</span><b>${$m(F.UMA * 30)}</b></div><div class="kv"><span>ISR aprox.</span><b class="neg">−${$m(ag.isr)}</b></div></div>
  <div class="card"><h2>Finiquito aprox.: ${$0(fq.total)}</h2><div class="kv"><span>Sueldo pendiente</span><b>${$m(fq.sal)}</b></div><div class="kv"><span>Aguinaldo proporcional</span><b>${$m(fq.ag)}</b></div><div class="kv"><span>Vacaciones proporcionales (${F.diasVacaciones(v.anios)} días/año)</span><b>${$m(fq.vac)}</b></div><div class="kv"><span>Prima vacacional 25%</span><b>${$m(fq.prima)}</b></div><p class="xs mute">Antes de impuestos. Una liquidación por despido injustificado suma 3 meses e indemnizaciones; consulta a Profedet.</p></div>
  <p class="xs mute">Cálculo aproximado con tablas mensuales de ISR 2025 y UMA ${F.UMA}. La PTU se reparte en mayo; si la recibes, regístrala como ingreso extra.</p>`;
};
INV.retos = () => {
  const S = F.S, r = S.reto52, base = +r.base || 50, hechas = new Set(r.marcadas), tot = [...hechas].reduce((s, w) => s + w * base, 0), meta = base * 1378;
  let racha = 0; for (let i = 0; i < 60; i++) { const f = F.addD(F.HOY(), -i); if (F.S.mov.some(t => t.fecha === f && t.tipo === 'gasto' && t.monto <= F.HORMIGA && ['comida', 'compras', 'entretenimiento', 'otros'].includes(t.cat))) break; racha++; }
  return `<div class="card"><h2>Reto de 52 semanas</h2><p class="small mute" style="margin:0 0 8px">Semana 1 ahorras ${$0(base)}, semana 2 el doble… al final juntas ${$0(meta)}. Toca cada semana que cumplas.</p><div class="kv"><span>Llevas</span><b class="pos">${$0(tot)} de ${$0(meta)}</b></div><div class="bar" style="margin:6px 0 12px"><i style="width:${tot / meta * 100}%;background:var(--pos)"></i></div><div class="g52">${Array.from({ length: 52 }, (_, i) => `<button class="${hechas.has(i + 1) ? 'on' : ''}" data-act="r52" data-w="${i + 1}" aria-label="Semana ${i + 1}">${i + 1}</button>`).join('')}</div><label class="f" for="r52b">Monto base por semana</label><input type="number" inputmode="decimal" id="r52b" value="${base}" data-act-input="r52b"></div>
  <div class="card"><div class="gauge"><div class="pc">${racha}</div><div><h2 style="margin:0">Días sin gastos hormiga</h2><div class="small mute">Sin compras chicas (≤ ${$0(F.HORMIGA)}) en antojos, compras o entretenimiento.</div></div></div><p class="small" style="margin:10px 0 0">${racha >= 7 ? '¡Semana completa! Manda lo que te ahorraste a una meta.' : `Te faltan ${7 - racha} días para completar la semana sin gastos hormiga.`}</p></div>`;
};

/* ---------- Render ---------- */
function render() {
  const S = F.S;
  $('#tabs').innerHTML = TABS.map(t => `<a href="#${t.id}" class="${tab === t.id ? 'on' : ''}" aria-current="${tab === t.id ? 'page' : 'false'}">${ico(t.i)}${t.n}</a>`).join('');
  const t = TABS.find(x => x.id === tab);
  $('#titulo').textContent = S.inicio ? t.n : 'Mis Finanzas';
  const d = new Date(); $('#subtitulo').textContent = `${F.DIAS[d.getDay()]} ${d.getDate()} de ${F.MESES[d.getMonth()]}`;
  $('.fab').hidden = !S.inicio;
  try { $('#view').innerHTML = S.inicio ? VIEWS[tab]() : VIEWS.bienvenida(); }
  catch (e) { console.error(e); $('#view').innerHTML = `<div class="card">Algo falló al mostrar esta sección: ${esc(e.message)}</div>`; }
}
function go(t) { if (!VIEWS[t]) t = 'inicio'; tab = t; if (location.hash.slice(1) !== t) { try { history.replaceState(null, '', '#' + t); } catch (e) { } } render(); window.scrollTo(0, 0); }

/* ---------- Registro rápido ---------- */
let QA = null;
function favoritos(tipo) {
  const m = new Map(), desde = F.addD(F.HOY(), -120);
  for (const t of F.S.mov) { if (t.tipo !== tipo || t.fecha < desde || t.rec || !t.nota) continue; const k = F.norm(t.nota) + '|' + t.cat + '|' + Math.round(t.monto); const x = m.get(k) || { n: 0, t }; x.n++; x.t = t; m.set(k, x); }
  return [...m.values()].filter(x => x.n >= 3).sort((a, b) => b.n - a.n).slice(0, 6).map(x => x.t);
}
function nuevo(pre = {}) {
  const S = F.S, def = S.ajustes.ultimaCuenta && F.cta(S.ajustes.ultimaCuenta) ? S.ajustes.ultimaCuenta : ((S.cuentas.find(a => a.tipo === 'debito') || S.cuentas[0] || {}).id || '');
  QA = { monto: '', tipo: 'gasto', cuenta: def, destino: '', fecha: F.HOY(), nota: '', ded: false, msi: 0, comp: '', compMonto: '', sug: '', ...pre };
  if (QA.tipo === 'transfer' && !QA.destino) QA.destino = (S.cuentas.find(a => F.esDeuda(a) && a.id !== QA.cuenta) || {}).id || '';
  abrir('<div id="qa"></div>', 'qa'); pintarQA();
}
const montoTxt = () => { const v = QA.monto || '0'; const [e, d] = v.split('.'); return '$' + Number(e || 0).toLocaleString('es-MX') + (d !== undefined ? '.' + d : ''); };
function pintarQA() {
  const q = QA, S = F.S, cats = q.tipo === 'ingreso' ? F.CI : F.CG, ac = F.cta(q.cuenta), favs = q.tipo === 'transfer' ? [] : favoritos(q.tipo);
  $('#qa').innerHTML = `<div class="seg">${[['gasto', 'Gasto'], ['ingreso', 'Ingreso'], ['transfer', 'Pago o traspaso']].map(([k, l]) => `<button type="button" class="${q.tipo === k ? 'on' : ''}" data-qa="tipo" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="monto ${q.tipo === 'gasto' ? 'g' : q.tipo === 'ingreso' ? 'i' : ''}" id="qaMonto" aria-live="polite">${montoTxt()}</div>
  ${q.tipo === 'transfer' ? '' : `<div class="chips" style="margin-top:2px" aria-label="Cuenta">${S.cuentas.filter(a => a.tipo === 'debito' || a.tipo === 'credito').map(a => `<button type="button" class="chip ${q.cuenta === a.id ? 'on' : ''}" data-qa="cta" data-v="${esc(a.id)}">${esc(a.nombre)}</button>`).join('')}</div>`}
  ${q.tipo === 'transfer' ? '' : `<form data-form="qaTexto"><input type="text" id="qaTexto" value="${esc(q.texto || '')}" placeholder="Nota: Oxxo, Uber, renta…" autocomplete="off" enterkeyhint="done" aria-label="Nota"></form>`}
  ${q.otros && q.otros.length ? `<div class="chips" style="margin-top:6px"><span class="small mute" style="align-self:center;white-space:nowrap">${q.monto ? '¿Otro total?' : '¿Cuál es el total?'}</span>${q.otros.map(v => `<button type="button" class="chip" data-qa="setm" data-v="${v}">${$m(v)}</button>`).join('')}</div>` : ''}
  ${favs.length ? `<div class="chips" style="margin-top:6px">${favs.map(t => `<button type="button" class="chip" data-qa="fav" data-id="${esc(t.id)}">${esc(t.nota)} ${$0(t.monto)}</button>`).join('')}</div>` : ''}
  ${q.tipo === 'transfer' ? `<div class="grid2"><div><label class="f" for="qaCuenta2">Desde</label><select id="qaCuenta2" data-qf="cuenta">${destinosOpt(q.cuenta, 'Externa / efectivo')}</select></div><div><label class="f" for="qaDestino">Hacia</label><select id="qaDestino" data-qf="destino">${destinosOpt(q.destino)}</select></div></div>${(() => { const d = F.cta(q.destino); return d && d.tipo === 'credito' ? `<div class="btns"><button type="button" class="chip" data-qa="setm" data-v="${F.pagoNoInt(d).toFixed(2)}">No generar intereses ${$0(F.pagoNoInt(d))}</button><button type="button" class="chip" data-qa="setm" data-v="${F.pagoMin(d).toFixed(2)}">Mínimo ${$0(F.pagoMin(d))}</button></div>` : d && d.tipo === 'prestamo' && d.pagoMensual ? `<div class="btns"><button type="button" class="chip" data-qa="setm" data-v="${d.pagoMensual}">Mensualidad ${$0(d.pagoMensual)}</button></div>` : ''; })()}` :
      `<div class="cats">${cats.map(c => `<button type="button" data-qa="cat" data-v="${c.id}" class="${q.sug === c.id ? 'sug' : ''}"><span class="dot" style="background:${c.c}">${ico(c.i)}</span>${c.s || c.n}</button>`).join('')}</div>`}
  <div class="keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map(k => `<button type="button" data-qa="key" data-v="${k}" aria-label="${k === '⌫' ? 'Borrar' : k}">${k}</button>`).join('')}</div>
  ${q.tipo === 'transfer' ? `<button type="button" class="btn pri full" style="margin-top:10px" data-qa="guardarT">Guardar pago</button>` : ''}
  <details class="more"${q.abierto ? ' open' : ''}><summary>Más opciones${q.tipo !== 'transfer' ? ': cuenta, fecha, MSI, compartido' : ': fecha y nota'}</summary>
    ${q.tipo !== 'transfer' ? `<label class="f" for="qaCuenta">Cuenta</label><select id="qaCuenta" data-qf="cuenta">${cuentasOpt(q.cuenta, () => true, 'Sin cuenta / efectivo')}</select>` : ''}
    <div class="grid2"><div><label class="f" for="qaFecha">Fecha</label><input type="date" id="qaFecha" data-qf="fecha" value="${q.fecha}"></div><div><label class="f" for="qaNota">Nota</label><input type="text" id="qaNota" data-qf="nota" value="${esc(q.nota)}" placeholder="Opcional"></div></div>
    ${q.tipo === 'gasto' ? `<label class="check"><input type="checkbox" data-qf="ded" ${q.ded ? 'checked' : ''}> Deducible (SAT)</label>
      ${ac && ac.tipo === 'credito' ? `<label class="f" for="qaMsi">Meses sin intereses</label><select id="qaMsi" data-qf="msi">${[0, 3, 6, 9, 12, 15, 18, 24].map(v => opt(v, v ? v + ' MSI' : 'No, una sola exhibición', q.msi)).join('')}</select>` : ''}
      <div class="grid2"><div><label class="f" for="qaComp">Compartido con</label><input type="text" id="qaComp" data-qf="comp" value="${esc(q.comp)}" placeholder="Nombre"></div><div><label class="f" for="qaCompM">Te debe</label><input type="number" inputmode="decimal" id="qaCompM" data-qf="compMonto" value="${esc(q.compMonto)}" placeholder="$0"></div></div>` : ''}
  </details>
  ${q.tipo !== 'transfer' ? `<div class="btns"><label class="btn" for="qaFoto">${ico('camera')} Escanear ticket</label><input id="qaFoto" type="file" accept="image/*" style="display:none"></div>` : ''}`;
  const foto = $('#qaFoto'); if (foto) foto.onchange = e => { const f = e.target.files[0]; if (f) leerTicket(f); };
  const tx = $('#qaTexto'); if (tx) tx.oninput = () => {
    const v = tx.value; QA.texto = v; if (!v.trim()) { QA.sug = ''; QA.nota = ''; } else {
      const conNum = interpretar(v), p = conNum || interpretar(v + ' 1');
      if (conNum && (!(parseFloat(QA.monto) > 0) || QA.deTexto)) { QA.monto = String(conNum.monto); QA.deTexto = true; } else if (!conNum && QA.deTexto) { QA.monto = ''; QA.deTexto = false; }
      QA.nota = p.nota; QA.cuenta = p.cuenta; QA.fecha = p.fecha;
      QA.sug = catHist(p.nota, QA.tipo) || F.categorizar(p.nota || v, QA.tipo);
      const sc = $('#qaCuenta'); if (sc) sc.value = QA.cuenta;
    }
    const nt = $('#qaNota'); if (nt) nt.value = QA.nota;
    $('#qaMonto').textContent = montoTxt();
    document.querySelectorAll('[data-qa="cta"]').forEach(b => b.classList.toggle('on', b.dataset.v === QA.cuenta));
    document.querySelectorAll('#qa .cats button').forEach(b => b.classList.toggle('sug', b.dataset.v === QA.sug));
  };
}
// Categoría usada antes con la misma nota (o la misma primera palabra): aprende de lo que ya registraste.
function catHist(nota, tipo) {
  const nn = F.norm(nota).trim(), w = nn.split(' ')[0]; if (!nn) return '';
  let parcial = '';
  for (let i = F.S.mov.length - 1; i >= 0; i--) {
    const t = F.S.mov[i]; if (!t.nota || t.tipo === 'transfer' || (t.tipo === 'ingreso') !== (tipo === 'ingreso')) continue;
    const tn = F.norm(t.nota).trim(); if (tn === nn) return t.cat;
    if (!parcial && w.length > 2 && tn.split(' ')[0] === w) parcial = t.cat;
  }
  return parcial;
}
function interpretar(txt) {
  if (!txt || !txt.trim()) return null;
  const n = F.norm(txt), mm = n.match(/(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{1,2}))?/); if (!mm) return null;
  const monto = parseFloat(mm[0].replace(/,/g, '')); if (!(monto > 0)) return null;
  const tipo = F.esIngresoTexto(txt) ? 'ingreso' : 'gasto';
  const sinMonto = txt.replace(/\$?\s*\d[\d,]*(\.\d{1,2})?/, ' ').replace(/^\s*\+/, '').replace(/\s+/g, ' ').trim();
  const ac = F.S.cuentas.find(a => n.includes(F.norm(a.nombre)));
  let nota = sinMonto; if (ac) nota = nota.replace(new RegExp(ac.nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '').trim();
  nota = nota.replace(/\b(ayer|con|en)\s*$/i, '').trim();
  return { monto, tipo, cat: catHist(nota, tipo) || F.categorizar(sinMonto || txt, tipo), cuenta: ac ? ac.id : QA.cuenta, nota: nota.charAt(0).toUpperCase() + nota.slice(1), fecha: /\bayer\b/.test(n) ? F.addD(F.HOY(), -1) : QA.fecha };
}
function guardarQA(cat, o = {}) {
  const S = F.S, q = { ...QA, ...o }, monto = Math.round(parseFloat(q.monto) * 100) / 100;
  if (!(monto > 0)) { const el = $('#qaMonto'); if (el) { el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], 240); } toast('Primero escribe el monto'); return; }
  let tipo = q.tipo; if (tipo === 'gasto' && cat === 'intereses') tipo = 'interes';
  { // Confirmación antes de guardar; aviso extra si es un ingreso en tarjeta de crédito.
    const ac = F.cta(q.cuenta), tc = ac && ac.tipo === 'credito' && tipo === 'ingreso', nota = String(q.nota || '').trim();
    const msg = `${tc ? `⚠️ Vas a registrar un INGRESO en tu tarjeta de crédito ${ac.nombre}. Normalmente los ingresos van a tu cuenta de débito.\n\n` : ''}¿Seguro que quieres guardar este ${tipo === 'ingreso' ? 'ingreso' : 'gasto'}?\n\n${$m(monto)} · ${F.catN(cat)}\nCuenta: ${ac ? ac.nombre : 'Efectivo'}${nota ? '\nNota: ' + nota : ''}`;
    if (!confirm(msg)) return;
  }
  const t = { id: F.uid(), fecha: q.fecha || F.HOY(), tipo, monto, cat, cuenta: q.cuenta || '', nota: String(q.nota || '').trim() }, extra = [];
  if (q.ded && tipo !== 'ingreso') t.ded = true;
  if (q.link) Object.assign(t, q.link);
  const ac = F.cta(t.cuenta);
  if (+q.msi > 0 && ac && ac.tipo === 'credito' && tipo === 'gasto') { const m = { id: F.uid(), cuenta: ac.id, desc: t.nota || F.catN(cat), total: monto, meses: +q.msi, inicio: t.fecha.slice(0, 7) }; S.msi.push(m); t.msi = m.id; extra.push(['msi', m.id]); }
  if (q.comp && +q.compMonto > 0) { const c = { id: F.uid(), persona: q.comp.trim(), monto: +q.compMonto, concepto: t.nota || F.catN(cat), fecha: F.addD(F.HOY(), 7) }; S.compartidos.push(c); extra.push(['compartidos', c.id]); }
  S.mov.push(t); if (t.cuenta) S.ajustes.ultimaCuenta = t.cuenta;
  cerrar(); cambio();
  toast(`${tipo === 'ingreso' ? 'Ingreso' : 'Gasto'} ${$m(monto)} · ${F.catN(cat)}`, () => { const S = F.S; S.mov = S.mov.filter(x => x.id !== t.id); for (const [k, v] of extra) S[k] = S[k].filter(x => x.id !== v); cambio(); });
}
function guardarTransfer() {
  const S = F.S, q = QA, monto = Math.round(parseFloat(q.monto) * 100) / 100;
  if (!(monto > 0)) { toast('Primero escribe el monto'); return; }
  if (!q.destino || q.destino === q.cuenta) { toast('Elige una cuenta destino distinta'); return; }
  const d = F.cta(q.destino), t = { id: F.uid(), fecha: q.fecha || F.HOY(), tipo: 'transfer', monto, cuenta: q.cuenta || '', destino: q.destino, nota: q.nota || (String(q.destino).startsWith('inv:') ? 'Aporte a ' + F.nombreCuenta(q.destino) : String(q.cuenta).startsWith('inv:') ? 'Retiro de ' + F.nombreCuenta(q.cuenta) : !d || d.tipo === 'debito' ? 'Transferencia' : 'Pago ' + d.nombre) };
  const partes = F.partirPago(d, t.fecha, monto, t.id); S.mov.push(t, ...partes); cerrar(); cambio();
  toast(`${t.nota}: ${$m(monto)}`, () => { F.S.mov = F.S.mov.filter(x => x.id !== t.id && x.liga !== t.id); cambio(); });
}
const TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js', TESS_LANG = 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/spa@1.0.0/4.0.0_best_int';
async function cargarImg(file) {
  // <img> respeta la orientación de la foto del iPhone (EXIF); así no se lee de lado.
  const url = URL.createObjectURL(file), img = new Image(); img.src = url;
  try { await img.decode(); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  return img;
}
function lienzo(img, lado, binario, giro = 0) {
  const w0 = img.naturalWidth, h0 = img.naturalHeight, k = Math.min(2, lado / Math.max(w0, h0)), W = Math.round(w0 * k), H = Math.round(h0 * k);
  const c = document.createElement('canvas'); c.width = giro % 180 ? H : W; c.height = giro % 180 ? W : H;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.translate(c.width / 2, c.height / 2); x.rotate(giro * Math.PI / 180); x.drawImage(img, -W / 2, -H / 2, W, H); x.setTransform(1, 0, 0, 1, 0, 0);
  const cw = c.width, ch = c.height, d = x.getImageData(0, 0, cw, ch), p = d.data, n = cw * ch, g = new Float32Array(n), hist = new Array(256).fill(0);
  for (let i = 0; i < n; i++) { const v = Math.round(p[i * 4] * .299 + p[i * 4 + 1] * .587 + p[i * 4 + 2] * .114); g[i] = v; hist[v]++; }
  let lo = 0, hi = 255, acc = 0;
  for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc > n * .02) { lo = i; break; } } acc = 0;
  for (let i = 255; i >= 0; i--) { acc += hist[i]; if (acc > n * .02) { hi = i; break; } }
  const r = 255 / Math.max(1, hi - lo);
  for (let i = 0; i < n; i++) g[i] = F.clamp((g[i] - lo) * r, 0, 255);
  let out = g;
  if (binario) { // Umbral adaptativo (Bradley): cada punto se compara con el promedio de su zona; aguanta sombras.
    const I = new Float64Array((cw + 1) * (ch + 1)), s2 = Math.max(8, Math.round(cw / 16)), t = .15; out = new Float32Array(n);
    for (let y = 0; y < ch; y++) { let fila = 0; for (let xx = 0; xx < cw; xx++) { fila += g[y * cw + xx]; I[(y + 1) * (cw + 1) + xx + 1] = I[y * (cw + 1) + xx + 1] + fila; } }
    for (let y = 0; y < ch; y++) for (let xx = 0; xx < cw; xx++) {
      const x1 = Math.max(0, xx - s2), x2 = Math.min(cw - 1, xx + s2), y1 = Math.max(0, y - s2), y2 = Math.min(ch - 1, y + s2), cnt = (x2 - x1 + 1) * (y2 - y1 + 1);
      const sum = I[(y2 + 1) * (cw + 1) + x2 + 1] - I[y1 * (cw + 1) + x2 + 1] - I[(y2 + 1) * (cw + 1) + x1] + I[y1 * (cw + 1) + x1];
      out[y * cw + xx] = g[y * cw + xx] * cnt <= sum * (1 - t) ? 0 : 255;
    }
  }
  for (let i = 0; i < n; i++) p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = out[i];
  x.putImageData(d, 0, 0); return c;
}
let _ocr = null;
async function ocr() {
  if (_ocr) return _ocr;
  await script(TESS);
  _ocr = Tesseract.createWorker('spa', 1, { langPath: TESS_LANG }).catch(e => { _ocr = null; throw e; });
  return _ocr;
}
async function leerTicket(file) {
  toast('Leyendo ticket…');
  try {
    const img = await cargarImg(file), w = await ocr(), votos = new Map(), lineas = new Map(), kw = new Map(), pas = new Map(), sumaOk = new Set(); let info = null;
    const confirmado = v => (lineas.get(v) || 0) >= 2 || sumaOk.has(v) || (kw.get(v) || 0) >= 2 || ((kw.get(v) || 0) >= 1 && (pas.get(v) || 0) >= 2);
    const claro = () => { const o = [...votos].sort((a, b) => b[1] - a[1]); return o.length && o[0][1] >= 7 && confirmado(o[0][0]) && (o.length < 2 || o[0][1] >= o[1][1] * 1.5); };
    // Lecturas: normal, con umbral adaptativo (sombras) y, si no aparece un total, la foto girada.
    const pasadas = [[2000, false, 0, '3'], [2400, true, 0, '6'], [2000, false, 0, '4'], [2000, true, 90, '3'], [2000, true, 270, '3']];
    for (const [k, [lado, bin, giro, psm]] of pasadas.entries()) {
      if (k === 3 && votos.size && [...votos.values()].some(v => v >= 7)) break;
      if (k) toast(k < 3 ? 'Revisando el total…' : 'Probando la foto girada…');
      await w.setParameters({ tessedit_pageseg_mode: psm });
      const lz = lienzo(img, lado, bin, giro), { data } = await w.recognize(lz);
      const p = F.parseTicket(data.text || '');
      for (const [v, sc] of p.cands) { votos.set(v, (votos.get(v) || 0) + sc); if (sc >= 7) kw.set(v, (kw.get(v) || 0) + 1); }
      for (const [v, n] of p.veces) { lineas.set(v, Math.max(lineas.get(v) || 0, n)); pas.set(v, (pas.get(v) || 0) + 1); }
      p.suma.forEach(v => sumaOk.add(v));
      // Relectura fina: en las líneas del total, recorto la parte derecha (donde va el monto), la agrando y leo solo números.
      const clave = (data.lines || []).filter(l => /t[o0]ta[l1i]|pagad|a pagar|importe|visa|master|amex|d[eé]bito|cr[eé]dito|tarjeta/i.test(l.text)).slice(0, 4);
      if (clave.length) {
        await w.setParameters({ tessedit_pageseg_mode: '7', tessedit_char_whitelist: '0123456789.,' });
        for (const l of clave) {
          const b = l.bbox, x0 = b.x0 + (b.x1 - b.x0) * .45, hh = b.y1 - b.y0, sc = Math.min(4, 90 / Math.max(10, hh));
          const c = document.createElement('canvas'); c.width = Math.round((b.x1 - x0 + 16) * sc); c.height = Math.round((hh + 12) * sc);
          const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(lz, x0 - 8, b.y0 - 6, b.x1 - x0 + 16, hh + 12, 0, 0, c.width, c.height);
          const t = (await w.recognize(c)).data.text || '';
          const vs = (t.replace(/\s/g, '').match(/\d{1,3}(?:,\d{3})*\.\d{2}|\d+[.,]\d{2}/g) || []).map(x => parseFloat(x.replace(/,(?=\d{3})/g, '').replace(',', '.'))).filter(v => v > 0 && v < 100000);
          if (vs.length) votos.set(vs[vs.length - 1], (votos.get(vs[vs.length - 1]) || 0) + (/sub/i.test(l.text) ? 4 : 8));
        }
        await w.setParameters({ tessedit_char_whitelist: '' });
      }
      if (!info || (p.marca && !info.marca)) info = { ...p, fecha: p.fecha || (info && info.fecha) }; else if (!info.fecha && p.fecha) info.fecha = p.fecha;
      if (claro()) break;
    }
    const orden = [...votos].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
    if (!orden.length) throw new Error('sin total');
    const seguro = orden[0][1] >= 7 && confirmado(orden[0][0]);
    Object.assign(QA, { tipo: 'gasto', monto: seguro ? String(orden[0][0]) : '', nota: info.tienda, sug: info.cat, abierto: true, otros: orden.slice(seguro ? 1 : 0, 4).map(o => o[0]) }, info.fecha ? { fecha: info.fecha } : {});
    pintarQA();
    toast(seguro ? `${info.tienda}: ${$m(orden[0][0])}. Si no es, toca otro monto o escríbelo.` : 'No estoy seguro del total: elige uno de los montos de arriba o escríbelo.');
  } catch (e) { toast('No pude leer el total. Toma la foto de frente, con buena luz y solo el ticket; o escribe el monto.'); }
}

/* ---------- Formularios de entidades ---------- */
function formCuenta(id, tipoNuevo) {
  const a = id ? F.cta(id) : { tipo: tipoNuevo || 'debito', nombre: '' }, sal = id ? F.saldos()[id] : 0, t = a.tipo;
  const movs = id ? ordenMov().filter(x => x.cuenta === id || x.destino === id).slice(0, 15) : [];
  abrir(`<h2>${id ? esc(a.nombre) : 'Nueva cuenta'}</h2><form data-form="cuenta" data-id="${esc(id || '')}">
    ${id ? (F.esDeuda(a) ? '' : `<label class="f" for="cT">Tipo</label><select id="cT" name="tipo">${opt('debito', 'Débito / ahorro', t)}${opt('activo', 'Activo (auto, casa…)', t)}</select>`) : `<label class="f" for="cT">Tipo</label><select id="cT" name="tipo" data-retipo="1">${opt('debito', 'Débito / ahorro', t)}${opt('credito', 'Tarjeta de crédito', t)}${opt('prestamo', 'Préstamo', t)}${opt('activo', 'Activo (auto, casa…)', t)}</select>`}
    <label class="f" for="cN">Nombre</label><input type="text" id="cN" name="nombre" required value="${esc(a.nombre)}" placeholder="${t === 'credito' ? 'Ej. Tarjeta Oro' : t === 'prestamo' ? 'Ej. Crédito auto' : t === 'activo' ? 'Ej. Carro' : 'Ej. Débito nómina'}">
    <label class="f" for="cS">${t === 'debito' ? 'Saldo actual' : t === 'activo' ? 'Valor estimado' : 'Lo que debes hoy'}</label><input type="number" inputmode="decimal" step="0.01" id="cS" name="saldo" value="${id ? (Math.round(sal * 100) / 100) : ''}" placeholder="0">
    ${t === 'credito' ? `<div class="grid2"><div><label class="f" for="cL">Límite</label><input type="number" inputmode="decimal" id="cL" name="limite" value="${esc(a.limite || '')}"></div><div><label class="f" for="cR">Tasa anual %</label><input type="number" inputmode="decimal" id="cR" name="tasa" value="${esc(a.tasa || '')}" placeholder="Ej. 55"></div><div><label class="f" for="cC">Día de corte</label><input type="number" inputmode="numeric" min="1" max="31" id="cC" name="corte" value="${esc(a.corte || '')}"></div><div><label class="f" for="cP">Día límite de pago</label><input type="number" inputmode="numeric" min="1" max="31" id="cP" name="pago" value="${esc(a.pago || '')}"></div></div>` : ''}
    ${t === 'prestamo' ? `<div class="grid2"><div><label class="f" for="cO">Monto original</label><input type="number" inputmode="decimal" id="cO" name="montoOriginal" value="${esc(a.montoOriginal || '')}"></div><div><label class="f" for="cR">Tasa anual %</label><input type="number" inputmode="decimal" id="cR" name="tasa" value="${esc(a.tasa || '')}"></div><div><label class="f" for="cM">Pago mensual</label><input type="number" inputmode="decimal" id="cM" name="pagoMensual" value="${esc(a.pagoMensual || '')}"></div><div><label class="f" for="cP">Día de pago</label><input type="number" inputmode="numeric" min="1" max="31" id="cP" name="pago" value="${esc(a.pago || '')}"></div></div><label class="f" for="cAu">Pago automático cada mes</label><select id="cAu" name="autoDesde">${opt('', 'No, lo registro yo', a.autoDesde || '')}${F.S.cuentas.filter(x => x.tipo === 'debito').map(x => opt(x.id, 'Sí, desde ' + x.nombre, a.autoDesde || '')).join('')}</select><p class="xs mute">En su día de pago se registra solo el pago, y la deuda baja solo por el capital (se descuentan intereses y seguro).</p><div class="grid2"><div><label class="f" for="cSg">Seguro mensual incluido</label><input type="number" inputmode="decimal" id="cSg" name="seguroMes" value="${esc(a.seguroMes || '')}"></div><div><label class="f" for="cCa">Seguro anual que se suma</label><input type="number" inputmode="decimal" id="cCa" name="cargoAnual" value="${esc(a.cargoAnual || '')}"></div><div><label class="f" for="cCm">Mes del seguro anual</label><select id="cCm" name="cargoMes">${opt('', '—', String(a.cargoMes || ''))}${F.MESES.map((m, i) => opt(String(i + 1), m, String(a.cargoMes || ''))).join('')}</select></div><div><label class="f" for="cCd">Cambia la mensualidad desde</label><input type="month" id="cCd" name="cambioDesde" value="${esc(a.cambioDesde || '')}"></div><div><label class="f" for="cCp">Nueva mensualidad</label><input type="number" inputmode="decimal" id="cCp" name="cambioPago" value="${esc(a.cambioPago || '')}"></div><div><label class="f" for="cCs">Nuevo seguro mensual</label><input type="number" inputmode="decimal" id="cCs" name="cambioSeguro" value="${esc(a.cambioSeguro || '')}"></div></div><p class="xs mute">La tasa debe ser la anual con IVA (como en tu tabla de amortización).</p>` : ''}
    <button class="btn pri full" style="margin-top:14px">Guardar</button></form>
    ${id ? `<p class="xs mute">Si cambias el saldo, la app ajusta la cuenta para que coincida con tu banco sin borrar movimientos.</p><div class="btns">${F.esDeuda(a) ? `<button class="btn" data-act="pagar" data-id="${esc(id)}">Registrar pago</button>` : `<button class="btn" data-act="nuevo" data-cuenta="${esc(id)}">Registrar movimiento</button>`}<button class="btn red" data-act="borrarCuenta" data-id="${esc(id)}" data-confirm="1">Eliminar cuenta</button></div>
    <div class="sec"><h2>Movimientos</h2>${movs.length ? `<button class="chip" data-act="movCuenta" data-id="${esc(id)}">Ver todos (${F.S.mov.filter(x => x.cuenta === id || x.destino === id).length})</button>` : ''}</div><div class="card" style="padding-block:4px">${movs.length ? `<div class="lista">${movs.map(movItem).join('')}</div>` : '<div class="empty small">Sin movimientos.</div>'}</div>` : ''}`);
}
let VC = null, volverCuenta = null;
function efectoEn(t, a) {
  const d = t.tipo === 'transfer' ? (t.cuenta === a.id ? -t.monto : 0) + (t.destino === a.id ? t.monto : 0) : t.tipo === 'ingreso' ? t.monto : -t.monto;
  return F.esDeuda(a) ? -d : d;
}
function inicioCorte(a) {
  const h = new Date(), c = +a.corte; if (!c) return F.mesIni();
  let y = h.getFullYear(), m = h.getMonth(); if (h.getDate() <= F.clampDia(y, m, c)) { m--; if (m < 0) { m = 11; y--; } }
  return F.addD(F.iso(new Date(y, m, F.clampDia(y, m, c))), 1);
}
function verMovCuenta(id) {
  const a = F.cta(id); if (!a) return;
  VC = VC && VC.id === id ? VC : { id, per: a.tipo === 'credito' && a.corte ? 'corte' : 'mes', q: '', banco: '' };
  const deuda = F.esDeuda(a);
  const s = abrir(`<h2>${esc(a.nombre)}</h2>
    <div class="seg" style="margin-bottom:8px">${[...(a.corte ? [['corte', 'Desde corte']] : []), ['mes', 'Este mes'], ['pasado', 'Mes pasado'], ['todo', 'Todo']].map(([k, l]) => `<button type="button" class="${VC.per === k ? 'on' : ''}" data-vc="${k}">${l}</button>`).join('')}</div>
    <div class="grid2"><div><label class="f" for="vcQ">Buscar</label><input type="search" id="vcQ" value="${esc(VC.q)}" placeholder="Nota o monto"></div><div><label class="f" for="vcB">${deuda ? 'Deuda' : 'Saldo'} según tu banco</label><input type="number" inputmode="decimal" step="0.01" id="vcB" value="${esc(VC.banco)}" placeholder="Opcional"></div></div>
    <div id="vcRes"></div>
    <div class="btns"><button class="btn" data-act="cuenta" data-id="${esc(id)}">Ajustar saldo a mi banco</button></div>`);
  s.querySelectorAll('[data-vc]').forEach(b => b.onclick = () => { VC.per = b.dataset.vc; verMovCuenta(id); });
  $('#vcQ', s).oninput = e => { VC.q = e.target.value; pintarVC(a); };
  $('#vcB', s).oninput = e => { VC.banco = e.target.value; pintarVC(a); };
  pintarVC(a);
}
function pintarVC(a) {
  const deuda = F.esDeuda(a), hoy = F.HOY();
  // Saldo corrido en orden cronológico, igual que F.saldos()
  const todos = F.S.mov.filter(t => t.cuenta === a.id || t.destino === a.id).map((t, i) => ({ t, i })).sort((x, y) => x.t.fecha < y.t.fecha ? -1 : x.t.fecha > y.t.fecha ? 1 : x.i - y.i);
  let run = +a.base || 0; const filas = todos.map(({ t }) => { const e = efectoEn(t, a); run += e; return { t, e, despues: run }; });
  const ini = VC.per === 'corte' ? inicioCorte(a) : VC.per === 'mes' ? F.mesIni() : VC.per === 'pasado' ? F.addM(F.mesIni(), -1) : '0000';
  const fin = VC.per === 'pasado' ? F.mesFin(F.addM(F.mesIni(), -1)) : '9999';
  const enPer = filas.filter(f => f.t.fecha >= ini && f.t.fecha <= fin);
  const antes = filas.filter(f => f.t.fecha < ini), saldoIni = antes.length ? antes[antes.length - 1].despues : (+a.base || 0);
  const n = F.norm(VC.q), vis = enPer.filter(f => !n || F.norm(`${f.t.nota} ${F.catN(f.t.cat)} ${f.t.monto}`).includes(n)).reverse();
  const sube = enPer.filter(f => f.e > 0).reduce((x, f) => x + f.e, 0), baja = enPer.filter(f => f.e < 0).reduce((x, f) => x - f.e, 0);
  const actual = F.saldos()[a.id] || 0, banco = VC.banco === '' ? null : num(VC.banco), dif = banco === null ? 0 : Math.round((actual - banco) * 100) / 100;
  const sosp = new Set(); if (dif) for (const f of filas) if (Math.abs(Math.abs(f.e) - Math.abs(dif)) < .015) sosp.add(f.t.id);
  const dup = new Set(); const k = new Map(); for (const f of filas) { const key = f.t.fecha + '|' + f.t.monto; if (k.has(key)) { dup.add(f.t.id); dup.add(k.get(key)); } else k.set(key, f.t.id); }
  const L = deuda ? ['Cargos', 'Pagos y abonos'] : ['Entró', 'Salió'];
  $('#vcRes').innerHTML = `<div class="card">
      <div class="kv"><span>${deuda ? 'Deuda' : 'Saldo'} al inicio${VC.per === 'todo' ? ' (saldo inicial)' : ' del periodo'}</span><b>${$m(VC.per === 'todo' ? +a.base || 0 : saldoIni)}</b></div>
      <div class="kv"><span>${L[0]}</span><b class="${deuda ? 'neg' : 'pos'}">+${$m(sube)}</b></div>
      <div class="kv"><span>${L[1]}</span><b class="${deuda ? 'pos' : 'neg'}">−${$m(baja)}</b></div>
      <div class="kv" style="border-top:1px solid var(--line);padding-top:8px"><span><b>${deuda ? 'Deuda' : 'Saldo'} en la app hoy</b></span><b>${$m(actual)}</b></div>
      ${banco !== null ? `<div class="kv"><span>Diferencia con tu banco</span><b class="${dif ? 'neg' : 'pos'}">${dif ? (dif > 0 ? '+' : '−') + $m(Math.abs(dif)) : 'Cuadra'}</b></div>${dif ? `<p class="xs mute" style="margin:4px 0 0">${dif > 0 ? 'La app tiene de más' : 'A la app le falta'} ${$m(Math.abs(dif))}. ${sosp.size ? `Marqué ${sosp.size} movimiento(s) de ese monto: revisa si están duplicados${dif > 0 ? '' : ' o mal registrados'}.` : 'No hay un movimiento de ese monto exacto; busca uno que falte registrar o un monto mal escrito.'}</p>` : ''}` : ''}
    </div>
    <p class="small mute" style="margin:6px 0">${vis.length} movimientos${VC.per !== 'todo' ? ` desde ${F.fCorta(ini)}` : ''}. Toca uno para corregirlo.</p>
    <div class="card" style="padding-block:4px"><div class="lista">${vis.map(({ t, e, despues }) => { const c = F.CAT[t.cat] || F.CAT.otros, tr = t.tipo === 'transfer', marca = sosp.has(t.id) ? 'background:color-mix(in srgb,var(--warn) 22%,transparent);' : '';
      return `<button class="item" style="${marca}" data-act="movDeCuenta" data-id="${esc(t.id)}" data-cuenta="${esc(a.id)}"><span class="dot" style="background:${tr ? '#55606e' : c.c}">${ico(tr ? 'swap' : c.i)}</span><span class="t"><b>${esc(t.nota || (tr ? 'Transferencia' : F.catN(t.cat)))}</b><span>${F.fCorta(t.fecha)} · ${tr ? 'pago/traspaso' : esc(F.catN(t.cat))}${dup.has(t.id) ? ' · ¿repetido?' : ''}${sosp.has(t.id) ? ' · revisar' : ''}</span></span><span style="text-align:right"><b class="num ${(e > 0) !== deuda ? 'pos' : ''}">${e > 0 ? '+' : '−'}${$m(Math.abs(e))}</b><span class="xs mute num" style="display:block">${$m(despues)}</span></span></button>`; }).join('') || '<div class="empty small">Sin movimientos en este periodo.</div>'}</div></div>`;
}
function formMov(id) {
  const t = F.S.mov.find(x => x.id === id); if (!t) return;
  abrir(`<h2>Editar movimiento</h2><form data-form="mov" data-id="${esc(id)}">
    <div class="grid2"><div><label class="f" for="mT">Tipo</label><select id="mT" name="tipo">${opt('gasto', 'Gasto', t.tipo)}${opt('ingreso', 'Ingreso', t.tipo)}${opt('interes', 'Interés/comisión', t.tipo)}${opt('transfer', 'Pago/transferencia', t.tipo)}</select></div><div><label class="f" for="mM">Monto</label><input type="number" inputmode="decimal" step="0.01" id="mM" name="monto" value="${t.monto}"></div></div>
    ${t.tipo === 'transfer' ? `<div class="grid2"><div><label class="f" for="mC">Desde</label><select id="mC" name="cuenta">${destinosOpt(t.cuenta, 'Externa')}</select></div><div><label class="f" for="mD">Hacia</label><select id="mD" name="destino">${destinosOpt(t.destino)}</select></div></div>` :
      `<label class="f" for="mK">Categoría</label><select id="mK" name="cat">${catOpt(t.cat, t.tipo === 'ingreso' ? 'ingreso' : 'gasto')}</select><label class="f" for="mC">Cuenta</label><select id="mC" name="cuenta">${cuentasOpt(t.cuenta, () => true, 'Sin cuenta')}</select>`}
    <div class="grid2"><div><label class="f" for="mF">Fecha</label><input type="date" id="mF" name="fecha" value="${t.fecha}"></div><div><label class="f" for="mN">Nota</label><input type="text" id="mN" name="nota" value="${esc(t.nota)}"></div></div>
    ${t.tipo !== 'ingreso' && t.tipo !== 'transfer' ? `<label class="check"><input type="checkbox" name="ded" ${t.ded ? 'checked' : ''}> Deducible (SAT)</label>` : ''}
    <button class="btn pri full" style="margin-top:12px">Guardar cambios</button></form><div class="btns"><button class="btn red" data-act="borrarMov" data-id="${esc(id)}" data-confirm="1">Eliminar</button><button class="btn" data-act="cerrar">Cancelar</button></div>`);
}
function recMalos(rid) {
  const out = [];
  for (const t of F.S.mov) { if (!t.rec || (rid && t.rec !== rid)) continue; const r = F.S.rec.find(x => x.id === t.rec); const f = t.recF || t.fecha; if (r && !F.ocurr(r, f, f).length) out.push({ t, r }); }
  return out;
}
function formRec(id) {
  const r = id ? F.S.rec.find(x => x.id === id) : { tipo: 'gasto', freq: 'mensual', dia: new Date().getDate(), dia2: 30, dow: 1, mes: 1, auto: true, cat: 'servicios', cuenta: F.S.ajustes.ultimaCuenta };
  const t = r.tipo;
  abrir(`<h2>${id ? 'Editar recurrente' : 'Nuevo recurrente'}</h2><form data-form="rec" data-id="${esc(id || '')}">
    <div class="seg" style="margin-bottom:6px">${[['gasto', 'Gasto'], ['ingreso', 'Ingreso']].map(([k, l]) => `<button type="button" class="${t === k ? 'on' : ''}" data-act="recTipo" data-v="${k}" data-id="${esc(id || '')}">${l}</button>`).join('')}</div><input type="hidden" name="tipo" value="${t}">
    <label class="f" for="rN">Nombre</label><input type="text" id="rN" name="nombre" required value="${esc(r.nombre || '')}" placeholder="${t === 'ingreso' ? 'Nómina' : 'Netflix, renta, luz…'}">
    <div class="grid2"><div><label class="f" for="rM">Monto</label><input type="number" inputmode="decimal" id="rM" name="monto" required value="${esc(r.monto || '')}"></div><div><label class="f" for="rK">Categoría</label><select id="rK" name="cat">${catOpt(r.cat, t)}</select></div></div>
    <label class="f" for="rC">Cuenta</label><select id="rC" name="cuenta">${cuentasOpt(r.cuenta, () => true, 'Sin cuenta')}</select>
    <div class="grid2"><div><label class="f" for="rF">Frecuencia</label><select id="rF" name="freq">${opt('mensual', 'Mensual', r.freq)}${opt('quincenal', 'Quincenal', r.freq)}${opt('semanal', 'Semanal', r.freq)}${opt('anual', 'Anual', r.freq)}</select></div><div><label class="f" for="rD">Día del mes</label><input type="number" inputmode="numeric" min="1" max="31" id="rD" name="dia" value="${esc(r.dia)}"></div>
    <div><label class="f" for="rD2">2º día (quincenal)</label><input type="number" inputmode="numeric" min="1" max="31" id="rD2" name="dia2" value="${esc(r.dia2 || 30)}"></div><div><label class="f" for="rW">Día de semana (semanal)</label><select id="rW" name="dow">${F.DIAS.map((d, i) => opt(i, d, r.dow)).join('')}</select></div>
    <div><label class="f" for="rMe">Mes (anual)</label><select id="rMe" name="mes">${F.MESES.map((m, i) => opt(i + 1, m, r.mes)).join('')}</select></div></div>
    ${t === 'gasto' ? `<label class="check"><input type="checkbox" name="sus" ${r.sus ? 'checked' : ''}> Es una suscripción</label>` : ''}
    <label class="check"><input type="checkbox" name="auto" ${r.auto ? 'checked' : ''}> Registrarlo solo en su fecha</label>
    ${id ? recMalos(id).map(({ t }) => `<div class="find aviso"><span class="mk"></span><span class="small">Se registró el ${F.fCorta(t.fecha)} por ${$0(t.monto)} fuera de su fecha. <button type="button" class="chip" data-act="quitarRecMal" data-id="${esc(t.id)}">Quitar</button></span></div>`).join('') : ''}
    <button class="btn pri full" style="margin-top:6px">Guardar</button></form>${id ? `<div class="btns"><button class="btn red" data-act="borrarRec" data-id="${esc(id)}" data-confirm="1">Eliminar</button></div>` : ''}`);
}
function formSimple(kind, id) {
  const S = F.S, cfg = {
    meta: { arr: 'metas', t: 'meta de ahorro', f: [['nombre', 'Nombre', 'text', 'Fondo de emergencia'], ['objetivo', 'Objetivo', 'number'], ['ahorrado', 'Ahorrado hoy', 'number'], ['fecha', 'Fecha meta (opcional)', 'date']] },
    comp: { arr: 'compartidos', t: 'deuda entre amigos', f: [['persona', 'Persona', 'text', 'Ana'], ['concepto', 'Concepto', 'text', 'Cena'], ['monto', 'Monto', 'number'], ['dir', 'Dirección', 'select', [['1', 'Me debe a mí'], ['-1', 'Yo le debo']]], ['fecha', 'Fecha para cobrar/pagar', 'date']] },
    inversion: { arr: 'inversiones', t: 'inversión', f: [['nombre', 'Nombre', 'text', 'CETES 28 días'], ['tipo', 'Tipo', 'select', [['CETES', 'CETES'], ['Pagaré', 'Pagaré / cuenta'], ['Afore', 'Afore'], ['PPR', 'PPR'], ['Fondo/ETF', 'Fondo / ETF'], ['Acciones', 'Acciones'], ['Otro', 'Otro']]], ['monto', 'Monto invertido (sin contar aportes)', 'number'], ['origen', '¿De dónde salió el dinero?', 'select', [['', 'Ya lo tenía (no mover cuentas)'], ...S.cuentas.filter(a => a.tipo === 'debito').map(a => [a.id, 'De ' + a.nombre + ' (registra el traspaso)'])]], ['fecha', 'Fecha en que lo metiste', 'date'], ['tasa', 'Rendimiento anual estimado %', 'number'], ['valorReal', 'Valor real hoy (opcional, si no capturas acciones)', 'number'], ['efectivo', 'Efectivo sin invertir (opcional)', 'number']] },
    deseo: { arr: 'deseos', t: 'deseo', f: [['nombre', '¿Qué quieres comprar?', 'text', 'Audífonos'], ['precio', 'Precio', 'number']] },
    recordatorio: { arr: 'recordatorios', t: 'recordatorio', f: [['titulo', 'Qué', 'text', 'Pagar tenencia'], ['fecha', 'Fecha', 'date'], ['monto', 'Monto (opcional)', 'number'], ['mensual', 'Repetir cada mes', 'check']] },
    msi: { arr: 'msi', t: 'compra a MSI', f: [['desc', 'Qué compraste', 'text', 'Laptop'], ['total', 'Total', 'number'], ['meses', 'Meses', 'select', [3, 6, 9, 12, 15, 18, 24].map(v => [v, v + ' meses'])], ['inicio', 'Mes de compra', 'month'], ['cuenta', 'Tarjeta', 'select', S.cuentas.filter(a => a.tipo === 'credito').map(a => [a.id, a.nombre])]] }
  }[kind];
  const x = id ? S[cfg.arr].find(y => y.id === id) || {} : (window._pre || {});
  window._pre = null;
  const val = k => k === 'dir' ? (x.monto < 0 ? '-1' : '1') : k === 'monto' && kind === 'comp' && x.monto ? Math.abs(x.monto) : x[k] ?? '';
  abrir(`<h2>${id ? (kind === 'inversion' ? esc(x.nombre || 'Inversión') : 'Editar ' + cfg.t) : 'Nueva ' + cfg.t}</h2>${kind === 'inversion' && id ? seccionAcciones(x) + '<div class="sec"><h2>Datos de la inversión</h2></div>' : ''}<form data-form="simple" data-kind="${kind}" data-id="${esc(id || '')}">${cfg.f.map(([k, l, ty, ex]) => ty === 'select' ? `<label class="f" for="s_${k}">${l}</label><select id="s_${k}" name="${k}">${ex.map(([v, t]) => opt(v, t, val(k))).join('')}</select>` : ty === 'check' ? `<label class="check"><input type="checkbox" name="${k}" ${x[k] ? 'checked' : ''}> ${l}</label>` : `<label class="f" for="s_${k}">${l}</label><input id="s_${k}" name="${k}" type="${ty}" ${ty === 'number' ? 'inputmode="decimal" step="0.01"' : ''} value="${esc(val(k))}" ${ex ? `placeholder="${esc(ex)}"` : ''} ${k === 'nombre' || k === 'persona' || k === 'titulo' || k === 'desc' ? 'required' : ''}>`).join('')}
    ${kind === 'msi' && !id ? '<label class="check"><input type="checkbox" name="registrar" checked> Registrar la compra como gasto en la tarjeta</label>' : ''}
    <button class="btn pri full" style="margin-top:12px">Guardar</button></form>
    ${id ? `<div class="btns">${kind === 'meta' ? `<button class="btn" data-act="aportar" data-id="${esc(id)}">Aportar</button>` : ''}${kind === 'inversion' ? `<button class="btn" data-act="invAportar" data-id="${esc(id)}">Aportar</button><button class="btn" data-act="invRetirar" data-id="${esc(id)}">Retirar</button>` : ''}${kind === 'comp' ? `<button class="btn" data-act="compPagado" data-id="${esc(id)}">Ya quedó saldado</button>` : ''}<button class="btn red" data-act="borrarSimple" data-kind="${kind}" data-id="${esc(id)}" data-confirm="1">Eliminar</button></div>` : ''}`);
  const cap = document.getElementById('posFotos'); if (cap) cap.onchange = e => leerPortafolio(id, [...e.target.files]);
}
const ARR = { meta: 'metas', comp: 'compartidos', inversion: 'inversiones', deseo: 'deseos', recordatorio: 'recordatorios', msi: 'msi' };

/* ---------- Acciones dentro de una inversión ---------- */
function seccionAcciones(i) {
  const P = (i.posiciones || []).slice().sort((a, b) => b.valor - a.valor), tot = P.reduce((s, p) => s + (+p.valor || 0), 0), v = F.valorInversion(i), ap = F.aportadoInv(i);
  const m = F.mercado(), va = F.variacion(i), ult = (i.cierres || [])[(i.cierres || []).length - 1], vivo = i.vivo && i.vivo.fecha === m.hoy ? i.vivo : null;
  const cierreCard = ult || vivo ? `<div class="card"><div class="kv" style="padding:0"><span><b>Cierre ${ult ? 'del ' + F.fCorta(ult.fecha) : ''}</b> <span class="pill ${m.abierto ? 'p-w' : 'p-ok'}">${m.abierto ? 'Mercado abierto' : 'Mercado cerrado'}</span></span><b class="num" style="font-size:19px">${ult ? $m(ult.valor) : '—'}</b></div>
    ${va ? `<div class="kv small"><span class="mute">Contra el cierre del ${F.fCorta(va.de)}</span><b class="${va.dif >= 0 ? 'pos' : 'neg'}">${va.dif >= 0 ? '+' : '−'}${$m(Math.abs(va.dif))} (${va.dif >= 0 ? '+' : '−'}${(Math.abs(va.pct) * 100).toFixed(2)}%)</b></div>` : ''}
    ${vivo ? `<div class="kv small" style="border-top:1px solid var(--line);padding-top:8px"><span>En vivo a las ${esc(vivo.hora)}</span><b>${$m(vivo.valor)}${ult ? ` <span class="${vivo.valor >= ult.valor ? 'pos' : 'neg'}">(${vivo.valor >= ult.valor ? '+' : '−'}${$0(Math.abs(vivo.valor - ult.valor))})</span>` : ''}</b></div><div class="btns"><button class="btn" data-act="vivoCierre" data-inv="${esc(i.id)}">Usar como cierre de hoy</button></div>` : ''}
    ${!m.abierto && ult && ult.fecha < m.fechaCierre ? `<p class="xs warn" style="margin:6px 0 0">Ya cerró el mercado del ${F.fCorta(m.fechaCierre)}: sube tu captura para fijar el cierre.</p>` : m.abierto ? '<p class="xs mute" style="margin:6px 0 0">El cierre queda fijo hasta el siguiente día hábil. El mercado cierra a las 3:00 pm (CDMX).</p>' : ''}</div>` : '';
  return `${cierreCard}<div class="sec" style="margin-top:4px"><h2>Mis acciones</h2><button class="chip" data-act="posEditar" data-inv="${esc(i.id)}">${ico('plus')} Agregar</button></div>
  <div class="card" style="padding-block:4px">${P.length ? `<div class="lista">${P.map(p => `<button class="item" data-act="posEditar" data-inv="${esc(i.id)}" data-id="${esc(p.id)}" style="display:block"><div class="kv" style="padding:0"><b>${esc(p.ticker)} <span class="xs mute">${esc(p.cantidad)} título${p.cantidad == 1 ? '' : 's'}</span></b><b class="num">${$m(p.valor)}</b></div><div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;margin-top:4px"><div class="bar"><i style="width:${tot ? p.valor / tot * 100 : 0}%;background:var(--blue)"></i></div><span class="xs mute num">${pct(tot ? p.valor / tot : 0)}</span></div>${p.nombre || +p.costo ? `<div class="xs mute" style="margin-top:2px">${esc(p.nombre || '')}${+p.costo ? ` · pagaste ${$0(p.costo)} · <span class="${p.valor >= p.costo ? 'pos' : 'neg'}">${p.valor >= p.costo ? '+' : '−'}${$0(Math.abs(p.valor - p.costo))}</span>` : ''}</div>` : ''}</button>`).join('')}</div>
    <div class="kv" style="border-top:1px solid var(--line);padding-top:10px"><span>Acciones</span><b>${$m(tot)}</b></div>${+i.efectivo ? `<div class="kv"><span>Efectivo</span><b>${$m(i.efectivo)}</b></div>` : ''}<div class="kv"><span>Valor total</span><b>${$m(v)}</b></div><div class="kv"><span>Contra lo aportado (${$0(ap)})</span><b class="${v >= ap ? 'pos' : 'neg'}">${v >= ap ? '+' : '−'}${$m(Math.abs(v - ap))}</b></div>${i.fechaPos ? `<p class="xs mute" style="margin:2px 0 8px">Actualizado el ${F.fLarga(i.fechaPos)}.</p>` : ''}`
    : '<div class="empty small">Agrega cada acción o fondo que tienes, o súbelas desde capturas de tu app de inversión.</div>'}</div>
  <div class="btns"><label class="btn pri" for="posFotos">${ico('camera')} Actualizar desde capturas</label><input id="posFotos" type="file" accept="image/*" multiple style="display:none"></div>
  <p class="xs mute">Toma captura de tu portafolio en la app de GBM (Nacional y SIC). Puedes subir varias a la vez; antes de guardar revisas lo que leí.</p>`;
}
function formPos(invId, posId) {
  const i = F.S.inversiones.find(x => x.id === invId), p = posId ? (i.posiciones || []).find(x => x.id === posId) : {};
  abrir(`<h2>${posId ? esc(p.ticker) : 'Nueva acción'}</h2><form data-form="pos" data-inv="${esc(invId)}" data-id="${esc(posId || '')}">
    <div class="grid2"><div><label class="f" for="pT">Emisora</label><input type="text" id="pT" name="ticker" required value="${esc(p.ticker || '')}" placeholder="FUNO 11" autocapitalize="characters"></div><div><label class="f" for="pC">Títulos</label><input type="number" inputmode="decimal" step="any" id="pC" name="cantidad" value="${esc(p.cantidad ?? '')}"></div></div>
    <label class="f" for="pN">Nombre (opcional)</label><input type="text" id="pN" name="nombre" value="${esc(p.nombre || '')}">
    <div class="grid2"><div><label class="f" for="pV">Valor actual total</label><input type="number" inputmode="decimal" step="0.01" id="pV" name="valor" required value="${esc(p.valor ?? '')}"></div><div><label class="f" for="pK">Lo que pagaste (opcional)</label><input type="number" inputmode="decimal" step="0.01" id="pK" name="costo" value="${esc(p.costo ?? '')}"></div></div>
    <button class="btn pri full" style="margin-top:12px">Guardar</button></form>${posId ? `<div class="btns"><button class="btn red" data-act="posBorrar" data-inv="${esc(invId)}" data-id="${esc(posId)}" data-confirm="1">Eliminar</button></div>` : ''}`);
}
async function leerPortafolio(invId, files) {
  if (!files.length) return;
  const todas = new Map(); let fecha = '';
  try {
    const w = await ocr();
    await w.setParameters({ tessedit_pageseg_mode: '3', tessedit_char_whitelist: '' });
    for (const [k, f] of files.entries()) {
      toast(`Leyendo captura ${k + 1} de ${files.length}…`);
      const img = await cargarImg(f), { data } = await w.recognize(lienzo(img, 2000, false));
      const r = F.parsePortafolio(data.text || ''); if (r.fecha) fecha = r.fecha;
      for (const p of r.pos) todas.set(F.tickerKey(p.ticker), p);
    }
  } catch (e) { toast('No pude leer las capturas. Revisa tu conexión la primera vez o agrega las acciones a mano.'); return; }
  const lista = [...todas.values()];
  if (!lista.length) { toast('No encontré acciones en esas capturas. Agrégalas a mano con "Agregar".'); return; }
  window._posImp = { invId, lista, fecha: fecha || F.HOY() };
  const i = F.S.inversiones.find(x => x.id === invId), faltan = (i.posiciones || []).filter(p => !todas.has(F.tickerKey(p.ticker)));
  const mk = F.mercado();
  abrir(`<h2>Revisa tus acciones</h2>${mk.abierto ? `<div class="card small" style="margin-top:0"><b>El mercado está abierto (${mk.hora})</b><div class="mute">Estos precios cambian. Se guardan como valor en vivo y tu cierre fijo no se toca. El cierre se fija con una captura después de las 3:00 pm.</div><label class="check" style="margin-bottom:0"><input type="checkbox" name="forzar" form="fPosImp"> Guardarlo como cierre de hoy de todos modos</label></div>` : `<p class="small pos" style="margin-top:0">Mercado cerrado: se guarda como cierre del ${F.fLarga(mk.fechaCierre)}.</p>`}<p class="small mute" style="margin-top:0">Leí ${lista.length} posiciones por ${$m(lista.reduce((s, p) => s + p.valor, 0))}. Corrige lo que haga falta.</p>
    <form data-form="posImp" id="fPosImp">${lista.map((p, k) => `<div class="card" style="padding:10px 12px;margin:8px 0"><label class="check" style="margin:0 0 6px"><input type="checkbox" name="u_${k}" checked> <b>Usar</b></label>
      <div class="grid2"><div><label class="f" for="it${k}">Emisora</label><input type="text" id="it${k}" name="t_${k}" value="${esc(p.ticker)}"></div><div><label class="f" for="ic${k}">Títulos</label><input type="number" inputmode="decimal" step="any" id="ic${k}" name="c_${k}" value="${esc(p.cantidad)}"></div></div>
      <label class="f" for="iv${k}">Valor total</label><input type="number" inputmode="decimal" step="0.01" id="iv${k}" name="v_${k}" value="${esc(p.valor)}"><input type="hidden" name="n_${k}" value="${esc(p.nombre)}"></div>`).join('')}
    ${faltan.length ? `<label class="check"><input type="checkbox" name="quitar"> Quitar las que no aparecen en las capturas (${faltan.map(p => esc(p.ticker)).join(', ')})</label>` : ''}
    <button class="btn pri full" style="margin-top:8px">Guardar acciones</button></form>`);
}

/* ---------- Importar estado de cuenta ---------- */
let IMP = null;
function parseCSV(text) {
  const first = text.split(/\r?\n/)[0] || '', del = [',', ';', '\t', '|'].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === del) { row.push(cur); cur = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
const MN = { ene: 1, jan: 1, feb: 2, mar: 3, abr: 4, apr: 4, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12, dec: 12 };
function parseFecha(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number' || /^\d{5}(\.\d+)?$/.test(String(v).trim())) { const d = new Date(Math.round((+v - 25569) * 864e5)); return `${d.getUTCFullYear()}-${F.pad(d.getUTCMonth() + 1)}-${F.pad(d.getUTCDate())}`; }
  const s = F.norm(String(v).trim());
  let m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/); if (m) return `${m[1]}-${F.pad(+m[2])}-${F.pad(+m[3])}`;
  m = s.match(/^(\d{1,2})[-\/. ]+([a-z]{3,}|\d{1,2})[-\/. ]+(\d{2,4})/);
  if (m) { const mes = /\d/.test(m[2]) ? +m[2] : MN[m[2].slice(0, 3)]; if (!mes || mes > 12) return null; const y = m[3].length === 2 ? 2000 + +m[3] : +m[3]; return `${y}-${F.pad(mes)}-${F.pad(+m[1])}`; }
  return null;
}
function parseMonto(v) {
  if (typeof v === 'number') return v; let s = String(v || '').trim(); if (!s) return 0;
  const neg = /^\(.*\)$/.test(s) || /^-|-$|\s-/.test(s) || /^\$?\s*-/.test(s);
  s = s.replace(/[^\d.,]/g, '');
  if (/,\d{1,2}$/.test(s) && (s.includes('.') || !/,\d{3}/.test(s))) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, '');
  const n = parseFloat(s) || 0; return neg ? -n : n;
}
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', PDFW = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
async function lineasPDF(buf, password) {
  await script(PDFJS); pdfjsLib.GlobalWorkerOptions.workerSrc = PDFW;
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(buf.slice(0)), password: password || undefined }).promise;
  const L = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const tc = await (await doc.getPage(n)).getTextContent(), rows = [];
    for (const i of tc.items) {
      if (!i.str || !i.str.trim()) continue;
      const it = { s: i.str.replace(/\s+/g, ' ').trim(), x: i.transform[4], y: i.transform[5], w: i.width || 0 };
      const r = rows.find(r => Math.abs(r.y - it.y) <= 3); if (r) r.it.push(it); else rows.push({ y: it.y, it: [it] });
    }
    rows.sort((a, b) => b.y - a.y).forEach(r => L.push(r.it.sort((a, b) => a.x - b.x)));
  }
  return L;
}
const MESES_RE = 'ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic|jan|apr|aug|dec';
const RE_FECHA = new RegExp(`^(\\d{1,2})(?:[\\/\\-.]\\s?|\\s)(\\d{1,2}|(?:${MESES_RE})[a-z]*\\.?)(?:[\\/\\-.]\\s?(\\d{4}|\\d{2})(?!\\d)|\\s(\\d{4})(?![\\d.,]))?`);
const RE_MONTO = /\(?[-+]?\s?\$?\s?\d{1,3}(?:,\d{3})*\.\d{2}\)?(?:\s?(?:cr|-)(?![a-z]))?/gi;
const RE_IGNORAR = /saldo (anterior|inicial|final|promedio|al corte)|^total|total de|pago minimo|pago para no generar|limite de credito|fecha limite|resumen|subtotal|comisiones cobradas|intereses cobrados|iva de/;
function filasDePDF(L) {
  const txt = L.map(l => l.map(i => i.s).join(' ')), todo = txt.join('\n');
  const anios = (todo.match(/\b20\d{2}\b/g) || []).reduce((m, y) => (m[y] = (m[y] || 0) + 1, m), {});
  const anioDoc = +(Object.entries(anios).sort((a, b) => b[1] - a[1])[0] || [new Date().getFullYear()])[0];
  const lim = F.addD(F.HOY(), 31);
  let cols = null; const out = []; let ult = null, cont = 0;
  const mesN = m => /\d/.test(m) ? +m : MN[F.norm(m).slice(0, 3)];
  L.forEach((items, k) => {
    const n = F.norm(txt[k]);
    const kw = { C: /cargo|retiro|debito|egreso/, A: /abono|deposito|credito|ingreso/, S: /saldo/ };
    const hits = Object.keys(kw).filter(c => kw[c].test(n));
    if (!RE_FECHA.test(n) && !n.match(RE_MONTO) && (hits.length >= 2 || (/fecha/.test(n) && hits.length))) {
      cols = [];
      for (const it of items) { const s = F.norm(it.s); for (const c of Object.keys(kw)) if (kw[c].test(s)) cols.push({ c, x: it.x + it.w / 2 }); }
      if (!cols.length) cols = null; ult = null; return;
    }
    const m = n.match(RE_FECHA);
    if (!m) {
      if (ult && cont < 2 && !RE_IGNORAR.test(n) && !n.match(RE_MONTO) && n.length < 80) { ult.desc += ' ' + txt[k].trim(); cont++; }
      else ult = null;
      return;
    }
    const mes = mesN(m[2]), dia = +m[1]; if (!mes || mes > 12 || dia < 1 || dia > 31) { ult = null; return; }
    const ya = m[3] || m[4]; let y = ya ? (ya.length === 2 ? 2000 + +ya : +ya) : anioDoc, fecha = `${y}-${F.pad(mes)}-${F.pad(dia)}`;
    if (!ya && fecha > lim) fecha = `${y - 1}-${F.pad(mes)}-${F.pad(dia)}`;
    if (RE_IGNORAR.test(n)) { ult = null; return; }
    // Montos con su posición horizontal
    const montos = []; let quitar = [];
    items.forEach(it => { let r; RE_MONTO.lastIndex = 0; while ((r = RE_MONTO.exec(it.s))) { const centro = it.x + it.w * ((r.index + r[0].length / 2) / Math.max(1, it.s.length)); const raw = r[0], neg = /^\(|-|cr/i.test(raw.replace(/^\s+/, '')) && !/^\+/.test(raw.trim()); montos.push({ v: parseMonto(raw.replace(/cr|-|\(|\)|\+/gi, '')), neg, x: centro }); quitar.push(raw); } });
    if (!montos.length) { ult = null; return; }
    let desc = txt[k].replace(/^\s*\d{1,2}(?:[\/\-.]\s?|\s)(?:\d{1,2}|[a-záéíóú]{3,}\.?)(?:[\/\-.]\s?\d{2,4}|\s\d{4}(?![\d.,]))?\s*/i, '');
    desc = desc.replace(/^\d{1,2}(?:[\/\-.]\s?|\s)(?:\d{1,2}|[a-záéíóú]{3,}\.?)(?:[\/\-.]\s?\d{2,4})?\s+/i, '');
    for (const q of quitar) desc = desc.replace(q, ' ');
    desc = desc.replace(/\s+/g, ' ').trim();
    let cargo = 0, abono = 0;
    if (cols) {
      for (const mo of montos) { const c = cols.reduce((b, x) => Math.abs(x.x - mo.x) < Math.abs(b.x - mo.x) ? x : b); if (c.c === 'C' && !cargo) cargo = mo.v; else if (c.c === 'A' && !abono) abono = mo.v; }
      if (!cargo && !abono) { const mo = montos[0]; if (mo.neg) abono = mo.v; else cargo = mo.v; }
    } else {
      const mo = montos[0];
      if (mo.neg || /\b(deposito|abono|su pago|pago recibido|spei recibido|transferencia recibida|nomina|devolucion|bonificacion)\b/.test(F.norm(desc))) abono = mo.v; else cargo = mo.v;
    }
    if (!cargo && !abono) { ult = null; return; }
    ult = { fecha, desc, cargo, abono }; cont = 0; out.push(ult);
  });
  return [['Fecha', 'Descripción', 'Cargo', 'Abono'], ...out.map(r => [r.fecha, r.desc, r.cargo ? r.cargo.toFixed(2) : '', r.abono ? r.abono.toFixed(2) : ''])];
}
function pedirPwd(nombre, mala) {
  return new Promise(ok => {
    $('#impPaso').innerHTML = `<form id="pdfPwd" class="card"><label class="f" for="pwdIn">${mala ? 'Contraseña incorrecta para' : 'Contraseña de'} <b>${esc(nombre)}</b></label><input type="text" id="pwdIn" autocomplete="off" autocapitalize="off" placeholder="Contraseña del PDF" required><p class="xs mute">Suele ser tu RFC, fecha de nacimiento o parte de tu número de cliente. No se guarda.</p><div class="btns"><button class="btn pri">Abrir PDF</button><button type="button" class="btn" id="pwdSkip">Saltar este archivo</button></div></form>`;
    $('#pdfPwd').onsubmit = ev => { ev.preventDefault(); ok($('#pwdIn').value); };
    $('#pwdSkip').onclick = () => ok(null);
  });
}
async function leerArchivo(f, cuentaDef) {
  let rows, credito = false;
  if (/\.pdf$/i.test(f.name) || f.type === 'application/pdf') {
    const buf = await f.arrayBuffer(); let pwd, L, mala = false;
    for (;;) {
      try { L = await lineasPDF(buf, pwd); break; }
      catch (err) { if (!err || err.name !== 'PasswordException') throw err; pwd = await pedirPwd(f.name, mala || err.code === 2); if (pwd === null) throw new Error('saltado'); mala = true; }
    }
    if (!L.length) throw new Error('sintexto');
    credito = /tarjeta de credito|fecha de corte|pago minimo|pago para no generar/.test(F.norm(L.map(l => l.map(i => i.s).join(' ')).join(' ')));
    rows = filasDePDF(L); if (rows.length < 2) throw new Error('sinmov');
  } else if (/\.xlsx?$/i.test(f.name)) { await script('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'); const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' }); rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' }); }
  else rows = parseCSV(await f.text());
  rows = rows.map(r => r.map(c => typeof c === 'string' ? c.trim() : c));
  let h = rows.slice(0, 20).findIndex(r => r.some(c => /fecha|date/i.test(String(c)))); if (h < 0) h = 0;
  const head = rows[h].map(String), find = re => head.findIndex(c => re.test(F.norm(c)));
  const cc = credito && F.S.cuentas.find(a => a.tipo === 'credito'), cr = cc || F.cta(cuentaDef) || F.S.cuentas[0] || {};
  const L = { nombre: f.name, head, data: rows.slice(h + 1).filter(r => r.some(c => String(c).trim())), cF: find(/fecha|date/), cD: find(/descrip|concepto|detalle|movimiento|referencia|establec/), cM: find(/^monto|importe|cantidad|amount/), cC: find(/cargo|retiro|debito|egreso/), cA: find(/abono|deposito|credito|ingreso/), cuenta: cr.id || '', posGasto: cr.tipo === 'credito' };
  if (L.cC >= 0 || L.cA >= 0) L.cM = L.cM >= 0 && L.cC < 0 ? L.cM : -1;
  return L;
}
const MSG_IMP = { sintexto: 'parece un escaneo o foto, sin texto que leer. Pide al banco el PDF digital o el CSV.', sinmov: 'no tiene movimientos que yo reconozca. Prueba con el CSV o Excel del banco.', red: 'necesita internet la primera vez (lector de PDF o Excel).', saltado: 'lo saltaste porque tiene contraseña.' };
function importar() {
  IMP = null;
  const s = abrir(`<h2>Importar estados de cuenta</h2><p class="small mute">Elige uno o varios archivos PDF, CSV o Excel de tus bancos. Revisas la vista previa antes de guardar. Nada sale de tu teléfono.</p><input type="file" id="impFile" multiple accept=".csv,.txt,.xlsx,.xls,.pdf,text/csv,application/pdf"><div id="impPaso"></div>`);
  $('#impFile', s).onchange = async e => {
    const files = [...e.target.files]; if (!files.length) return;
    const def = (F.cta(F.S.ajustes.ultimaCuenta) || F.S.cuentas[0] || {}).id || '';
    IMP = { lotes: [], errores: [] };
    for (const [k, f] of files.entries()) {
      $('#impPaso').innerHTML = `<p class="small mute">Leyendo ${k + 1} de ${files.length}: ${esc(f.name)}…</p>`;
      try { IMP.lotes.push(await leerArchivo(f, def)); }
      catch (err) { IMP.errores.push(`${f.name}: ${MSG_IMP[err && err.message] || 'no pude leerlo; prueba exportarlo como CSV.'}`); }
    }
    pintarImp();
  };
}
// Revisar "Otros": la app sugiere la categoría (historial o palabras clave) y tú confirmas.
function sugOtros(t) {
  const nn = F.norm(t.nota || '').trim(), w = nn.split(' ')[0]; if (!nn) return '';
  let parcial = '';
  for (let i = F.S.mov.length - 1; i >= 0; i--) { const x = F.S.mov[i]; if (x === t || !x.nota || x.tipo !== 'gasto' || !x.cat || x.cat === 'otros') continue; const xn = F.norm(x.nota).trim(); if (xn === nn) return x.cat; if (!parcial && w.length > 2 && xn.split(' ')[0] === w) parcial = x.cat; }
  if (parcial) return parcial; const c = F.categorizar(t.nota, 'gasto'); return c && c !== 'otros' ? c : '';
}
function recatOtros(id, v) {
  const S = F.S, t = S.mov.find(x => x.id === id); if (!t || !v || v === 'otros') return; const n = F.norm(t.nota || '');
  const af = S.mov.filter(x => x.tipo === 'gasto' && x.cat === 'otros' && (x.id === t.id || (n && F.norm(x.nota || '') === n))); af.forEach(x => { x.cat = v; if (v === 'intereses') x.tipo = 'interes'; });
  F.invalidar(); F.guardar(); render(); pintarOtros();
  toast(`${af.length} movimiento${af.length === 1 ? '' : 's'} → ${F.catN(v)}`, () => { af.forEach(x => { x.cat = 'otros'; x.tipo = 'gasto'; }); F.invalidar(); F.guardar(); render(); pintarOtros(); });
}
function pintarOtros() {
  const L = F.S.mov.filter(t => t.tipo === 'gasto' && t.cat === 'otros' && !t.otrosOk).sort((a, b) => a.fecha < b.fecha ? 1 : -1).slice(0, 150), conSug = L.filter(t => sugOtros(t)).length;
  const html = `<h2>Revisar "Otros"</h2><p class="small mute">Te sugiero la categoría de cada gasto. Confirma con ✓ Sí, o toca "Es Otros" si de verdad va ahí. Los que tengan la misma nota se cambian juntos.</p>${conSug > 1 ? `<button class="btn pri full" data-act="otrosTodas">✓ Aceptar todas las sugerencias (${conSug})</button>` : ''}<div class="card" style="padding-block:4px;margin-top:10px"><div class="lista">${L.map(t => { const c = sugOtros(t); return `<div class="item" style="flex-wrap:wrap"><span class="t"><b>${esc(t.nota || 'Sin nota')}</b><span>${F.fLarga(t.fecha)} · ${$m(t.monto)}</span></span><div style="flex-basis:100%;display:flex;gap:6px;flex-wrap:wrap;align-items:center">${c ? `<span class="small">¿Es <b>${esc(F.catN(c))}</b>?</span><button class="chip" data-act="otrosSi" data-id="${esc(t.id)}" data-v="${c}">✓ Sí</button>` : ''}<button class="chip" data-act="otrosOk" data-id="${esc(t.id)}">Es Otros</button><select data-recat="${esc(t.id)}" style="max-width:45%" aria-label="Elegir otra categoría">${opt('otros', c ? 'Otra…' : 'Elegir categoría…', 'otros')}${F.CG.filter(x => x.id !== 'otros').map(x => opt(x.id, F.catN(x.id), '')).join('')}</select></div></div>`; }).join('') || '<div class="empty small">Listo: no quedan gastos por revisar en Otros.</div>'}</div></div>`;
  const q = document.querySelector('.sheet #revO'); if (q) q.innerHTML = html; else abrir(`<div id="revO">${html}</div>`);
}
// "PAGO TARJETA BBVA", "TRASPASO A FONDO…": si el texto nombra otra de tus cuentas, es un pago/traspaso, no un gasto.
const GENERICAS = new Set(['tc', 'tdc', 'tarjeta', 'credito', 'cuenta', 'debito', 'de', 'la', 'el', 'mx', 'mexico', 'ahorro', 'nomina']);
const palabrasCta = a => F.norm(a.nombre).split(/[^a-z0-9]+/).filter(w => w.length >= 2 && !GENERICAS.has(w));
// La palabra clave (pago, traspaso…) debe estar FUERA del nombre de la cuenta: "Mercado Pago" no cuenta como "pago".
function ctaEnTexto(desc, excluir) {
  const n = F.norm(desc), KW = /\b(pago|abono|traspaso|transferencia|spei)\b/;
  const cand = F.S.cuentas.filter(a => a.id !== excluir && a.tipo !== 'activo').map(a => { const ws = palabrasCta(a); if (!ws.length || !ws.some(w => new RegExp('\\b' + w + '\\b').test(n))) return null; const resto = n.replace(new RegExp('\\b(' + ws.join('|') + ')\\b', 'g'), ' '); return KW.test(resto) ? { a, pago: /\b(pago|abono)\b/.test(resto) } : null; }).filter(Boolean);
  if (!cand.length) return null;
  return (cand.find(c => c.pago && F.esDeuda(c.a)) || cand.find(c => !F.esDeuda(c.a)) || cand[0]).a;
}
function ctaViejo(desc, excluir) {
  const n = F.norm(desc); if (!/\b(pago|abono|traspaso|transferencia|spei)\b/.test(n)) return null;
  return F.S.cuentas.find(a => a.id !== excluir && a.tipo !== 'activo' && palabrasCta(a).some(w => new RegExp('\\b' + w + '\\b').test(n))) || null;
}
function filasImp() {
  const S = F.S, keys = new Set(S.mov.map(t => t.imp || `${t.fecha}|${Math.round(t.monto * 100)}|${F.norm(t.nota).slice(0, 24)}`)), out = [];
  let dup = 0;
  for (const I of IMP.lotes) {
    const ac = F.cta(I.cuenta); I.n = 0;
    for (const r of I.data) {
      const fecha = parseFecha(r[I.cF]); if (!fecha) continue;
      const desc = String(r[I.cD] ?? '').replace(/\s+/g, ' ').trim();
      let tipo, monto;
      if (I.cM >= 0) { const v = parseMonto(r[I.cM]); if (!v) continue; const gasto = I.posGasto ? v > 0 : v < 0; tipo = gasto ? 'gasto' : 'ingreso'; monto = Math.abs(v); }
      else { const c = Math.abs(parseMonto(r[I.cC])), a = Math.abs(parseMonto(r[I.cA])); if (c) { tipo = 'gasto'; monto = c; } else if (a) { tipo = 'ingreso'; monto = a; } else continue; }
      const key = `${fecha}|${Math.round(monto * 100)}|${F.norm(desc).slice(0, 24)}`;
      if (keys.has(key)) { dup++; continue; } keys.add(key); I.n++;
      // El mismo pago puede venir en el estado del débito y en el de la tarjeta: se cuenta una sola vez.
      const gemelo = (dest, conCuenta) => [...S.mov, ...out].find(t => t.tipo === 'transfer' && t.destino === dest && Math.abs(t.monto - monto) < .01 && Math.abs(F.difDias(t.fecha, fecha)) <= 3 && (conCuenta ? !!t.cuenta : !t.cuenta) && !t._merge);
      if (F.esDeuda(ac) && tipo === 'ingreso') { if (gemelo(ac.id, true)) { dup++; I.n--; continue; } out.push({ id: F.uid(), fecha, tipo: 'transfer', monto, cuenta: '', destino: ac.id, nota: desc || 'Pago recibido', imp: key }); }
      else if (tipo === 'gasto' && !F.esDeuda(ac) && ctaEnTexto(desc, I.cuenta)) { const dst = ctaEnTexto(desc, I.cuenta).id, g = gemelo(dst, false); out.push({ id: F.uid(), fecha, tipo: 'transfer', monto, cuenta: I.cuenta, destino: dst, nota: desc.slice(0, 60), imp: key, ...(g ? { _merge: g.id } : {}) }); }
      else { const cat = F.categorizar(desc, tipo); out.push({ id: F.uid(), fecha, tipo: cat === 'intereses' && tipo === 'gasto' ? 'interes' : tipo, monto, cat, cuenta: I.cuenta, nota: desc.slice(0, 60), imp: key }); }
    }
  }
  return { out, dup };
}
function pintarImp() {
  const { out, dup } = filasImp();
  const lote = (I, l) => { const colOpt = sel => opt(-1, '—', sel) + I.head.map((h, i) => opt(i, h || 'Columna ' + (i + 1), sel)).join(''), sel = (k, lab) => `<div><label class="f" for="i${k}${l}">${lab}</label><select id="i${k}${l}" data-imp="${k}" data-l="${l}">${colOpt(I[k])}</select></div>`;
    return `<div class="card"><div class="kv" style="padding:0 0 4px"><b style="overflow-wrap:anywhere">${esc(I.nombre)}</b><span class="num small">${I.n} nuevos</span></div>
      <label class="f" for="iC${l}">Cuenta</label><select id="iC${l}" data-imp="cuenta" data-l="${l}">${cuentasOpt(I.cuenta)}</select>
      ${I.cM >= 0 ? `<label class="check"><input type="checkbox" data-imp="posGasto" data-l="${l}" ${I.posGasto ? 'checked' : ''}> Los montos positivos son gastos (común en tarjetas)</label>` : ''}
      <details class="more"><summary>Columnas</summary><div class="grid2">${sel('cF', 'Fecha')}${sel('cD', 'Descripción')}${sel('cM', 'Monto (una columna)')}${sel('cC', 'Cargos')}${sel('cA', 'Abonos')}</div></details></div>`; };
  $('#impPaso').innerHTML = `${IMP.errores.map(x => `<p class="neg small">${esc(x)}</p>`).join('')}${IMP.lotes.map(lote).join('')}
    <p class="small"><b>${out.length}</b> movimientos nuevos${IMP.lotes.length > 1 ? ` de ${IMP.lotes.length} archivos` : ''}${dup ? `, ${dup} repetidos se omiten` : ''}.</p>
    ${out.length ? `<div class="card" style="padding-block:4px"><div class="lista">${out.slice(0, 6).map(movItem).join('')}</div></div>` : ''}
    <button class="btn pri full" data-act="impOk" ${out.length ? '' : 'disabled'}>Importar ${out.length}</button>`;
}

/* ---------- Calendario .ics ---------- */
const md = d => +d > 28 ? -1 : +d;
const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const fold = l => { const o = []; while (l.length > 70) { o.push(l.slice(0, 70)); l = ' ' + l.slice(70); } o.push(l); return o.join('\r\n'); };
function proxDia(d) { for (let i = 0; i < 62; i++) { const f = F.addD(F.HOY(), i), x = F.pd(f); if (x.getDate() === F.clampDia(x.getFullYear(), x.getMonth(), d)) return f; } return F.HOY(); }
function icsCal(items) {
  const st = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mis Finanzas//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Mis finanzas'];
  for (const e of items) {
    L.push('BEGIN:VEVENT', `UID:${e.id}@mis-finanzas`, `DTSTAMP:${st}`, `DTSTART;VALUE=DATE:${e.f.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${F.addD(e.f, 1).replace(/-/g, '')}`, fold(`SUMMARY:${icsEsc(e.n)}`));
    if (e.d) L.push(fold(`DESCRIPTION:${icsEsc(e.d)}`));
    if (e.r) L.push('RRULE:' + e.r);
    L.push('BEGIN:VALARM', 'ACTION:DISPLAY', fold(`DESCRIPTION:${icsEsc(e.n)}`), 'TRIGGER:-PT15H', 'END:VALARM', 'BEGIN:VALARM', 'ACTION:DISPLAY', fold(`DESCRIPTION:${icsEsc(e.n)}`), 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT');
  }
  L.push('END:VCALENDAR'); return L.join('\r\n') + '\r\n';
}
const BYD = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
function icsRec(r) {
  const f = F.ocurr(r, F.HOY(), F.addD(F.HOY(), 400))[0]; if (!f) return null;
  const rr = r.freq === 'mensual' ? `FREQ=MONTHLY;BYMONTHDAY=${md(r.dia)}` : r.freq === 'quincenal' ? `FREQ=MONTHLY;BYMONTHDAY=${[...new Set([md(r.dia), md(r.dia2 || 30)])].join(',')}` : r.freq === 'semanal' ? `FREQ=WEEKLY;BYDAY=${BYD[+r.dow]}` : `FREQ=YEARLY;BYMONTH=${+r.mes};BYMONTHDAY=${+r.dia}`;
  return { id: 'r' + r.id, f, n: `${r.tipo === 'ingreso' ? 'Ingreso: ' : ''}${r.nombre} ${$0(r.monto)}`, d: r.sus ? 'Suscripción. ¿La sigues usando?' : '', r: rr };
}
function icsCuenta(a, cual) {
  if (cual === 'corte') return { id: 'c' + a.id, f: proxDia(a.corte), n: `Corte ${a.nombre}`, d: 'Desde mañana tus compras se pagan hasta el siguiente periodo.', r: `FREQ=MONTHLY;BYMONTHDAY=${md(a.corte)}` };
  return { id: 'p' + a.id, f: proxDia(a.pago), n: `Pagar ${a.nombre}`, d: a.tipo === 'credito' ? `Para no generar intereses: aprox. ${$0(F.pagoNoInt(a))}` : `Mensualidad ${$0(a.pagoMensual)}`, r: `FREQ=MONTHLY;BYMONTHDAY=${md(a.pago)}` };
}
function icsTodo() {
  const S = F.S, it = [];
  for (const a of S.cuentas) { if (a.tipo === 'credito' && a.corte) it.push(icsCuenta(a, 'corte')); if (F.esDeuda(a) && a.pago) it.push(icsCuenta(a, 'pago')); }
  for (const r of S.rec) { const x = icsRec(r); if (x) it.push(x); }
  for (const x of S.recordatorios) if (x.mensual || x.fecha >= F.HOY()) it.push({ id: 'n' + x.id, f: x.fecha, n: x.titulo + (+x.monto ? ' ' + $0(x.monto) : ''), r: x.mensual ? `FREQ=MONTHLY;BYMONTHDAY=${md(F.pd(x.fecha).getDate())}` : '' });
  for (const c of S.compartidos) if (!c.pagado && c.fecha) it.push({ id: 'm' + c.id, f: c.fecha, n: `${c.monto > 0 ? 'Cobrar a' : 'Pagar a'} ${c.persona} ${$0(Math.abs(c.monto))}`, d: c.concepto || '' });
  return it;
}
function icsDeEvento(e) {
  const S = F.S;
  if (e.fuente === 'cuenta') { const a = F.cta(e.ref); return a ? icsCuenta(a, e.t === 'corte' ? 'corte' : 'pago') : null; }
  if (e.fuente === 'rec') { const r = S.rec.find(x => x.id === e.ref); return r ? icsRec(r) : null; }
  return { id: 'e' + F.uid(), f: e.f, n: e.n + (e.monto ? ' ' + $0(e.monto) : '') };
}

/* ---------- Reporte para descargar y para IA ---------- */
function reporteMD(r) {
  const S = F.S, t = F.totales();
  return [`# Reporte financiero · ${F.PER[r.k].l}`, `Del ${F.fLarga(r.d1)} al ${F.fLarga(r.d2)} (MXN)`, '',
    '## Resumen', `- Entró: ${$m(r.T.ing)}`, `- Salió: ${$m(r.T.gas)}`, `- Intereses y comisiones: ${$m(r.T.int)}`, `- Te quedó: ${$m(r.T.ing - r.gastoT)}${r.tasa !== null ? ` (${pct(r.tasa)} del ingreso)` : ''}`,
    `- Saldo en débito: ${$m(t.deb)} · Deuda total: ${$m(t.deuda)} · Patrimonio neto: ${$m(t.neto)}`, '',
    '## A dónde se fue el dinero', ...r.cats.map(c => `- ${F.catN(c.c)}: ${$m(c.v)} (${pct(c.p)})${c.cambio !== null ? `, ${c.cambio >= 0 ? '+' : ''}${pct(c.cambio)} vs periodo anterior` : ''}`), '',
    '## Lo que detecté', ...r.H.map(h => `- ${h.txt}`), '', '## Plan para los próximos días', ...r.plan.map((p, i) => `${i + 1}. ${p}`), '',
    '## Deudas', ...F.deudas().map(d => `- ${d.nombre}: ${$m(d.saldo)} al ${d.tasa}% anual, pago mínimo ${$m(d.min)}`), '',
    `_Generado por Mis Finanzas el ${F.fLarga(F.HOY())}._`].join('\n');
}
function reporteHTML(r) {
  const md = reporteMD(r).split('\n').map(l => l.startsWith('# ') ? `<h1>${esc(l.slice(2))}</h1>` : l.startsWith('## ') ? `<h2>${esc(l.slice(3))}</h2>` : l.startsWith('- ') ? `<li>${esc(l.slice(2))}</li>` : /^\d+\. /.test(l) ? `<li class="n">${esc(l.replace(/^\d+\. /, ''))}</li>` : l ? `<p>${esc(l.replace(/_/g, ''))}</p>` : '').join('\n');
  const cats = r.cats.map(c => `<tr><td>${esc(F.catN(c.c))}</td><td><div style="background:${(F.CAT[c.c] || F.CAT.otros).c};height:10px;border-radius:5px;width:${Math.max(2, c.p * 100)}%"></div></td><td style="text-align:right">${esc($m(c.v))}</td></tr>`).join('');
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Reporte financiero</title><style>body{font:15px/1.5 -apple-system,system-ui,sans-serif;max-width:720px;margin:24px auto;padding:0 16px;color:#141210}h1{font-size:30px;letter-spacing:-.02em;margin-bottom:4px}h2{font-size:19px;margin-top:28px;border-bottom:1px solid #ddd;padding-bottom:4px}li{margin:4px 0}table{width:100%;border-collapse:collapse}td{padding:5px 4px;border-bottom:1px solid #eee}td:nth-child(2){width:45%}@media print{body{margin:0}}</style></head><body>${md}<h2>Gráfica por categoría</h2><table>${cats}</table></body></html>`;
}
function promptIA(r) {
  const S = F.S, sal = F.saldos(), hoy = F.HOY();
  const datos = {
    moneda: 'MXN', fecha: hoy, periodo: { tipo: F.PER[r.k].l, desde: r.d1, hasta: r.d2 },
    totales: { ingresos: r.T.ing, gastos: r.T.gas, intereses: r.T.int, quedo: +(r.T.ing - r.gastoT).toFixed(2), periodoAnterior: r.TP },
    gastoPorCategoria: Object.fromEntries(r.cats.map(c => [F.catN(c.c), +c.v.toFixed(2)])),
    cuentas: S.cuentas.map(a => ({ nombre: a.nombre, tipo: a.tipo, saldo: +(sal[a.id] || 0).toFixed(2), limite: a.limite, tasaAnual: a.tasa, diaCorte: a.corte, diaPago: a.pago, pagoMensual: a.pagoMensual })),
    mesesSinIntereses: S.msi.map(x => { const i = F.msiInfo(x); return { compra: x.desc, total: x.total, meses: x.meses, restantes: i.rest, mensualidad: +i.mensual.toFixed(2) }; }).filter(x => x.restantes > 0),
    recurrentes: S.rec.map(x => ({ nombre: x.nombre, tipo: x.tipo, monto: x.monto, frecuencia: x.freq, suscripcion: !!x.sus })),
    proximos30dias: F.eventos(hoy, F.addD(hoy, 30)).filter(e => e.monto).map(e => ({ fecha: e.f, que: e.n, monto: +e.monto.toFixed(2) })),
    metas: S.metas.map(m => ({ nombre: m.nombre, objetivo: m.objetivo, ahorrado: m.ahorrado })),
    hallazgosDeLaApp: r.H.map(h => h.txt),
    movimientos: F.movRango(r.d1, r.d2).slice().sort((a, b) => a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : 0).map(t => [t.fecha, t.tipo, +t.monto.toFixed(2), t.tipo === 'transfer' ? 'transferencia' : F.catN(t.cat), t.nota || ''])
  };
  return `Actúa como mi analista de finanzas personales en México. Con los datos de abajo (JSON, montos en MXN):
1. Dime en qué se fue mi dinero y qué patrones ves.
2. Detecta fugas, gastos hormiga, suscripciones y riesgos (intereses, uso de tarjetas, fechas saturadas).
3. Dame un plan concreto para los próximos 15 días y para el próximo mes, con montos.
4. Propón cómo salir de mis deudas lo más rápido posible y si conviene mover alguna fecha de pago.
Responde en español, claro y con viñetas. Formato de "movimientos": [fecha, tipo, monto, categoría, nota].

${JSON.stringify(datos)}`;
}

/* ---------- Ajustes ---------- */
function ajustes() {
  const a = F.S.ajustes;
  abrir(`<h2>Ajustes</h2><form data-form="ajustes"><label class="f" for="aI">Ingreso mensual neto</label><input type="number" inputmode="decimal" id="aI" name="ingresoMensual" value="${+a.ingresoMensual || ''}" placeholder="Automático: ${$0(F.ingresoMensual())}">
    <div class="grid2"><div><label class="f" for="aN">Días de nómina</label><input type="text" id="aN" name="diasNomina" value="${esc((a.diasNomina || []).join(', '))}" placeholder="15, 30"></div><div><label class="f" for="aH">Horas de trabajo al mes</label><input type="number" inputmode="numeric" id="aH" name="horasMes" value="${esc(a.horasMes)}"></div></div>
    <button class="btn pri full" style="margin-top:12px">Guardar</button></form>
    <div class="sec"><h2>Tus datos</h2></div><p class="small mute" style="margin-top:0">Se guardan solo en este dispositivo. Haz un respaldo de vez en cuando y guárdalo en Archivos o iCloud.</p>
    <div class="btns"><button class="btn" data-act="respaldo">${ico('down')} Respaldo</button><label class="btn" for="restFile">${ico('upload')} Restaurar</label><input type="file" id="restFile" accept=".json,application/json" style="display:none"></div>
    <div class="btns"><button class="btn" data-act="cargarEjemplo" data-confirm="1">Cargar datos de ejemplo</button><button class="btn red" data-act="borrarTodo" data-confirm="1">Borrar todo</button></div>
    <div class="card small"><b>Instalar en tu iPhone</b><ol style="margin:6px 0 0;padding-left:20px"><li>Abre la app en Safari.</li><li>Toca Compartir › "Agregar a pantalla de inicio".</li><li>Para registrar rápido, crea un Atajo que abra esta dirección con <code>?nuevo=gasto</code> al final y asígnalo al botón de acción.</li></ol></div>`);
  $('#restFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (!d || !Array.isArray(d.cuentas) || !Array.isArray(d.mov)) throw 0; F.set(d); F.S.inicio = true; cerrar(); cambio(); toast('Respaldo restaurado'); } catch (err) { toast('Ese archivo no es un respaldo válido'); } };
}

/* ---------- Acciones ---------- */
const ACT = {
  nuevo: d => nuevo(d.cuenta ? { cuenta: d.cuenta } : {}), ajustes, cerrar,
  tab: d => go(d.t), sub: d => { sub[d.k] = d.v; render(); }, per: d => { per = d.v; render(); },
  todos: () => { const s = abrir(`<h2>Movimientos</h2><input type="search" id="buscar" placeholder="Buscar por nota, categoría o monto"><div class="card" style="padding-block:4px"><div class="lista" id="lt"></div></div>`); const pinta = q => { const n = F.norm(q); $('#lt', s).innerHTML = ordenMov().filter(t => !n || F.norm(`${t.nota} ${F.catN(t.cat)} ${t.monto}`).includes(n)).slice(0, 200).map(movItem).join('') || '<div class="empty">Sin resultados</div>'; }; pinta(''); $('#buscar', s).oninput = e => pinta(e.target.value); },
  pagarEv: d => {
    const S = F.S;
    if (d.fuente === 'rec') { const r = S.rec.find(x => x.id === d.ref); if (!r) return; nuevo({ tipo: r.tipo, monto: String(r.monto), nota: r.nombre, sug: r.cat, ...(F.cta(r.cuenta) ? { cuenta: r.cuenta } : {}), link: { rec: r.id, recF: d.f } }); }
    else { const x = S.recordatorios.find(y => y.id === d.ref); if (!x) return; nuevo({ tipo: 'gasto', monto: String(x.monto), nota: x.titulo, sug: F.categorizar(x.titulo, 'gasto'), link: { recd: x.id, recF: d.f } }); }
    toast('Revisa monto y cuenta, y toca la categoría marcada para guardar.');
  },
  posEditar: d => formPos(d.inv, d.id),
  vivoCierre: d => { const i = F.S.inversiones.find(x => x.id === d.inv), v = i.vivo; if (!v) return; i.posiciones = i.posiciones || [];
    for (const q of v.pos) { const key = F.tickerKey(q.ticker); let p = i.posiciones.find(x => F.tickerKey(x.ticker) === key); if (!p) { p = { id: F.uid(), costo: '' }; i.posiciones.push(p); } Object.assign(p, { ticker: q.ticker, cantidad: q.cantidad, valor: q.valor, nombre: p.nombre || q.nombre }); }
    F.fijarCierre(i, v.fecha); cambio(); formSimple('inversion', i.id); toast('Cierre de hoy guardado'); },
  posBorrar: d => { const i = F.S.inversiones.find(x => x.id === d.inv); i.posiciones = (i.posiciones || []).filter(p => p.id !== d.id); cambio(); formSimple('inversion', d.inv); toast('Acción eliminada'); },
  invAportar: d => { const deb = F.S.cuentas.find(a => a.tipo === 'debito'); nuevo({ tipo: 'transfer', cuenta: deb ? deb.id : '', destino: 'inv:' + d.id }); },
  invRetirar: d => { const deb = F.S.cuentas.find(a => a.tipo === 'debito'); nuevo({ tipo: 'transfer', cuenta: 'inv:' + d.id, destino: deb ? deb.id : '' }); },
  editMov: d => { volverCuenta = null; formMov(d.id); }, movCuenta: d => verMovCuenta(d.id), movDeCuenta: d => { volverCuenta = d.cuenta; formMov(d.id); }, cuenta: d => formCuenta(d.id), nuevaCuenta: d => formCuenta(null, d.tipo),
  quitarRecMal: d => { const S = F.S, t = S.mov.find(x => x.id === d.id); if (!t) return; S.mov = S.mov.filter(x => x.id !== d.id); cerrar(); cambio(); toast('Registro quitado', () => { F.S.mov.push(t); cambio(); }); },
  borrarMov: d => { const S = F.S, t = S.mov.find(x => x.id === d.id), lig = S.mov.filter(x => x.liga === d.id); S.mov = S.mov.filter(x => x.id !== d.id && x.liga !== d.id); if (t && t.msi) S.msi = S.msi.filter(x => x.id !== t.msi); cerrar(); cambio(); toast('Movimiento eliminado', () => { F.S.mov.push(t, ...lig); cambio(); }); if (volverCuenta) { const c = volverCuenta; volverCuenta = null; verMovCuenta(c); } },
  borrarCuenta: d => { const S = F.S; S.cuentas = S.cuentas.filter(a => a.id !== d.id); S.mov = S.mov.filter(t => t.cuenta !== d.id && t.destino !== d.id); S.msi = S.msi.filter(x => x.cuenta !== d.id); cerrar(); cambio(); toast('Cuenta eliminada'); },
  pagar: d => { const a = F.cta(d.id); const deb = F.S.cuentas.find(x => x.tipo === 'debito'); nuevo({ tipo: 'transfer', destino: d.id, cuenta: deb ? deb.id : '', monto: a ? String(Math.round((a.tipo === 'credito' ? F.pagoNoInt(a) : +a.pagoMensual || 0) * 100) / 100 || '') : '' }); },
  nuevoMsi: d => { window._pre = { cuenta: d.id, inicio: F.HOY().slice(0, 7), meses: 12 }; formSimple('msi'); }, msi: d => formSimple('msi', d.id),
  meta: d => formSimple('meta', d.id), comp: d => formSimple('comp', d.id), inversion: d => formSimple('inversion', d.id), deseo: d => formSimple('deseo', d.id),
  recordatorio: d => { window._pre = { fecha: d.f || F.HOY() }; formSimple('recordatorio'); },
  recurrente: d => formRec(d.id),
  recTipo: d => { const f = $('form[data-form="rec"]'); const r = d.id ? F.S.rec.find(x => x.id === d.id) : null; if (r) { r.tipo = d.v; r.cat = d.v === 'ingreso' ? 'nomina' : 'servicios'; formRec(d.id); } else { formRec(); const nf = $('form[data-form="rec"]'); nf.tipo.value = d.v; $$('[data-act="recTipo"]').forEach(b => b.classList.toggle('on', b.dataset.v === d.v)); nf.cat.innerHTML = catOpt(d.v === 'ingreso' ? 'nomina' : 'servicios', d.v); } },
  borrarRec: d => { F.S.rec = F.S.rec.filter(x => x.id !== d.id); cerrar(); cambio(); },
  quitarDup: d => { const ids = new Set(String(d.ids).split(',')), quit = F.S.mov.filter(t => ids.has(t.id)); F.S.mov = F.S.mov.filter(t => !ids.has(t.id)); cambio(); toast(`Quité ${quit.length} registro${quit.length === 1 ? '' : 's'} repetido${quit.length === 1 ? '' : 's'}`, () => { F.S.mov.push(...quit); cambio(); }); },
  revOtros: () => pintarOtros(),
  otrosSi: d => recatOtros(d.id, d.v),
  otrosOk: d => { const S = F.S, t = S.mov.find(x => x.id === d.id); if (!t) return; const n = F.norm(t.nota || ''), af = S.mov.filter(x => x.tipo === 'gasto' && x.cat === 'otros' && !x.otrosOk && (x.id === t.id || (n && F.norm(x.nota || '') === n))); af.forEach(x => x.otrosOk = true); F.guardar(); render(); pintarOtros(); toast('Se queda en Otros', () => { af.forEach(x => delete x.otrosOk); F.guardar(); render(); pintarOtros(); }); },
  otrosTodas: () => { const S = F.S, cambios = []; for (const t of S.mov.filter(x => x.tipo === 'gasto' && x.cat === 'otros' && !x.otrosOk)) { const c = sugOtros(t); if (c) cambios.push([t, c]); } for (const [t, c] of cambios) { t.cat = c; if (c === 'intereses') t.tipo = 'interes'; } F.invalidar(); F.guardar(); render(); pintarOtros(); toast(`${cambios.length} gasto${cambios.length === 1 ? '' : 's'} recategorizado${cambios.length === 1 ? '' : 's'}`, () => { for (const [t] of cambios) { t.cat = 'otros'; t.tipo = 'gasto'; } F.invalidar(); F.guardar(); render(); pintarOtros(); }); },
  quitarRecd: d => { const S = F.S, i = S.recordatorios.findIndex(x => x.id === d.ref); if (i < 0) return; const [x] = S.recordatorios.splice(i, 1); cambio(); toast('Recordatorio quitado', () => { F.S.recordatorios.splice(i, 0, x); cambio(); }); },
  borrarSimple: d => { const k = ARR[d.kind]; F.S[k] = F.S[k].filter(x => x.id !== d.id); cerrar(); cambio(); },
  compPagado: d => { const c = F.S.compartidos.find(x => x.id === d.id); if (c) c.pagado = true; cerrar(); cambio(); toast('Marcado como saldado'); },
  aportar: d => { const m = F.S.metas.find(x => x.id === d.id); abrir(`<h2>Aportar a ${esc(m.nombre)}</h2><form data-form="aportar" data-id="${esc(d.id)}"><label class="f" for="apM">Monto</label><input type="number" inputmode="decimal" id="apM" name="monto" required autofocus><label class="f" for="apC">Sacarlo de (opcional, registra una transferencia)</label><select id="apC" name="cuenta">${cuentasOpt('', a => a.tipo === 'debito', 'No mover dinero')}</select><label class="f" for="apD">Hacia</label><select id="apD" name="destino">${cuentasOpt('', a => a.tipo === 'debito', '—')}</select><button class="btn pri full" style="margin-top:12px">Aportar</button></form>`); },
  calMes: d => { cal.m += +d.d; if (cal.m < 0) { cal.m = 11; cal.y--; } if (cal.m > 11) { cal.m = 0; cal.y++; } cal.sel = F.iso(new Date(cal.y, cal.m, 1)); render(); },
  calDia: d => { cal.sel = d.f; render(); const el = $('#view .sec h2'); },
  icsTodo: () => { const it = icsTodo(); if (!it.length) { toast('Aún no hay fechas para exportar'); return; } exportar({ nombre: 'mis-finanzas.ics', contenido: icsCal(it), mime: 'text/calendar', titulo: 'Agregar a mi calendario', nota: `${it.length} eventos que se repiten, con aviso un día antes y el mismo día a las 9:00. En iPhone toca Descargar o Compartir y elige Calendario › Agregar todo.` }); },
  icsUno: d => { const e = (window._evs || [])[+d.i]; const x = e && icsDeEvento(e); if (!x) return; exportar({ nombre: 'evento.ics', contenido: icsCal([x]), mime: 'text/calendar', titulo: 'Agregar a mi calendario', nota: e.n }); },
  irPlan: () => { sub.analista = 'deudas'; go('analista'); },
  noMover: d => { const a = F.S.ajustes; a.noMover = (a.noMover || []).filter(x => x.k !== d.k).concat({ k: d.k, n: d.n }); cambio(); toast(`"${d.n}" queda fijo`); },
  resetMover: () => { F.S.ajustes.noMover = []; cambio(); },
  repDescargar: () => { const r = window._rep || repActual(); const s = abrir(`<h2>Descargar reporte</h2><p class="small mute">Página: ábrela y usa Compartir › Imprimir › Guardar como PDF. Markdown: texto para notas o documentos.</p><div class="btns"><button class="btn pri" id="rH">Página (PDF)</button><button class="btn" id="rM">Markdown</button></div>`); $('#rH', s).onclick = () => exportar({ nombre: `reporte-${r.d2}.html`, contenido: reporteHTML(r), mime: 'text/html', titulo: 'Reporte (página)' }); $('#rM', s).onclick = () => exportar({ nombre: `reporte-${r.d2}.md`, contenido: reporteMD(r), mime: 'text/markdown', titulo: 'Reporte (Markdown)' }); },
  repIA: async () => { const r = window._rep || repActual(), p = promptIA(r), ok = await copiar(p); const cabe = encodeURIComponent(p).length < 7000, q = cabe ? '?q=' + encodeURIComponent(p) : ''; abrir(`<h2>${ok ? 'Copiado para tu IA' : 'Copia este mensaje'}</h2><p class="small">${ok ? 'Ya está en tu portapapeles. Abre tu IA y pégalo.' : 'Selecciona y copia el texto.'}</p><div class="btns"><a class="btn pri" href="https://claude.ai/new${q}" target="_blank" rel="noopener">Abrir Claude</a><a class="btn" href="https://chatgpt.com/${q}" target="_blank" rel="noopener">Abrir ChatGPT</a><button class="btn" id="iaTxt">${ico('down')} Guardar .txt</button></div><p class="xs mute">${cabe ? 'Los enlaces abren la IA con el mensaje ya escrito.' : `El mensaje es largo (${p.length.toLocaleString('es-MX')} caracteres), así que los enlaces abren la IA vacía: mantén presionado y pega; va completo. O adjunta el .txt.`} Revisa qué datos compartes; no incluye números de cuenta.</p><textarea readonly>${esc(p)}</textarea>`); $('#iaTxt').onclick = () => exportar({ nombre: `finanzas-${r.d1}-a-${r.d2}.txt`, contenido: p, mime: 'text/plain', titulo: 'Mensaje para IA' }); },
  deseoSim: d => { const x = F.S.deseos.find(y => y.id === d.id); window._sim = { precio: x.precio, meses: 0, cuenta: (F.S.cuentas.find(a => a.tipo === 'debito') || {}).id || '' }; render(); window.scrollTo(0, 0); },
  deseoComprar: d => { const x = F.S.deseos.find(y => y.id === d.id); F.S.deseos = F.S.deseos.filter(y => y.id !== d.id); F.guardar(); render(); nuevo({ monto: String(x.precio), nota: x.nombre, sug: F.categorizar(x.nombre, 'gasto') }); },
  deseoNo: d => { const x = F.S.deseos.find(y => y.id === d.id); F.S.deseos = F.S.deseos.filter(y => y.id !== d.id); F.S.ahorroDeseos = (+F.S.ahorroDeseos || 0) + (+x.precio || 0); cambio(); toast(`Te ahorraste ${$0(x.precio)}`); },
  r52: d => { const r = F.S.reto52, w = +d.w; r.marcadas = r.marcadas.includes(w) ? r.marcadas.filter(x => x !== w) : r.marcadas.concat(w); cambio(); },
  wrapped: () => { const w = F.wrapped(); if (!w) return; F.S.wrappedVisto = w.key; F.guardar(); abrir(`<div class="card wrapped"><div class="mute small">Resumen de ${w.mes}</div><div class="big" style="color:#fff">${w.T.neto >= 0 ? '+' : '−'}${$0(Math.abs(w.T.neto))}</div><div>Te quedó ${pct(w.tasa)} de lo que entró</div></div>
    <div class="kv"><span>Entró</span><b>${$m(w.T.ing)}</b></div><div class="kv"><span>Salió</span><b>${$m(w.T.gas + w.T.int)}</b></div><div class="kv"><span>Abonaste a deudas</span><b>${$m(w.pagada)}</b></div>${w.top ? `<div class="kv"><span>Donde más gastaste</span><b>${esc(F.catN(w.top[0]))} ${$0(w.top[1])}</b></div>` : ''}${w.mejor ? `<div class="kv"><span>Mejor mejora</span><b class="pos">${esc(F.catN(w.mejor.c))} −${$0(-w.mejor.d)}</b></div>` : ''}${w.peor ? `<div class="kv"><span>Lo que más subió</span><b class="neg">${esc(F.catN(w.peor.c))} +${$0(w.peor.d)}</b></div>` : ''}
    <h2 style="margin-top:16px">Logros</h2>${w.logros.length ? w.logros.map(l => `<div class="find bien"><span class="mk"></span><span>${esc(l)}</span></div>`).join('') : '<p class="small mute">Este mes no hubo logros. El siguiente sí.</p>'}<button class="btn pri full" data-act="cerrar" style="margin-top:12px">Listo</button>`); render(); },
  respaldo: () => exportar({ nombre: `respaldo-finanzas-${F.HOY()}.json`, contenido: JSON.stringify(F.S), mime: 'application/json', titulo: 'Respaldo de tus datos', nota: 'Guárdalo en Archivos o iCloud. Para recuperarlo usa Ajustes › Restaurar.' }),
  cargarEjemplo: () => { F.ejemplo(); F.guardar(); cerrar(); go('inicio'); toast('Datos de ejemplo cargados'); },
  empezar: () => { F.S.inicio = true; F.guardar(); render(); formCuenta(null, 'debito'); },
  borrarEjemplo: () => { F.set(F.base()); F.S.inicio = true; F.guardar(); go('inicio'); formCuenta(null, 'debito'); },
  borrarTodo: () => { F.set(F.base()); F.guardar(); cerrar(); go('inicio'); toast('Datos borrados'); },
  importar,
  impOk: () => { const { out: todo } = filasImp(), out = []; for (const x of todo) { const g = x._merge && F.S.mov.find(t => t.id === x._merge); if (g) g.cuenta = x.cuenta; else { delete x._merge; out.push(x); } } F.S.mov.push(...out);  cerrar(); cambio(); toast(`${out.length} movimientos importados`, () => { const ids = new Set(out.map(x => x.id)); F.S.mov = F.S.mov.filter(x => !ids.has(x.id)); cambio(); }); }
};
const FORM = {
  qaTexto: () => { const t = $('#qaTexto'); if (t) t.blur(); },
  cuenta: (fd, f) => {
    const S = F.S, id = f.dataset.id, g = k => fd.get(k); let a = id ? F.cta(id) : null;
    if (!a) { a = { id: F.uid(), tipo: g('tipo') || 'debito', base: 0 }; S.cuentas.push(a); }
    if (id && !F.esDeuda(a) && ['debito', 'activo'].includes(g('tipo'))) a.tipo = g('tipo');
    a.nombre = String(g('nombre') || '').trim() || 'Cuenta';
    for (const k of ['limite', 'tasa', 'corte', 'pago', 'pagoMensual', 'montoOriginal', 'seguroMes', 'cargoAnual', 'cambioPago', 'cambioSeguro']) if (fd.has(k)) a[k] = num(g(k)) || '';
    for (const k of ['cargoMes', 'cambioDesde']) if (fd.has(k)) a[k] = g(k) || '';
    if (fd.has('autoDesde')) { const v = g('autoDesde') || ''; if (v && v !== a.autoDesde) a.autoUlt = F.HOY(); a.autoDesde = v; }
    F.invalidar(); if (fd.has('saldo')) F.ajustarSaldo(a.id, num(g('saldo')));
    if (!S.ajustes.ultimaCuenta) S.ajustes.ultimaCuenta = a.id;
    cerrar(); cambio(); toast(id ? 'Cuenta actualizada' : 'Cuenta agregada');
  },
  mov: (fd, f) => {
    const t = F.S.mov.find(x => x.id === f.dataset.id); if (!t) return;
    t.tipo = fd.get('tipo'); t.monto = num(fd.get('monto')); t.fecha = fd.get('fecha') || t.fecha; t.nota = fd.get('nota') || ''; t.cuenta = fd.get('cuenta') || '';
    if (t.tipo === 'transfer') { if (fd.has('destino')) t.destino = fd.get('destino'); if (!t.destino) { toast('Una transferencia necesita destino: edita de nuevo'); } }
    else { if (fd.has('cat')) t.cat = fd.get('cat'); delete t.destino; if (t.tipo === 'ingreso' && !F.CI.find(c => c.id === t.cat)) t.cat = 'otros_ing'; if (t.tipo !== 'ingreso' && F.CI.find(c => c.id === t.cat)) t.cat = 'otros'; }
    if (fd.get('ded')) t.ded = true; else delete t.ded;
    cerrar(); cambio(); toast('Movimiento actualizado'); if (volverCuenta) { const c = volverCuenta; volverCuenta = null; verMovCuenta(c); }
  },
  rec: (fd, f) => {
    const S = F.S, id = f.dataset.id; let r = id ? S.rec.find(x => x.id === id) : null;
    if (!r) { r = { id: F.uid(), ultimo: F.HOY(), desde: F.HOY() }; S.rec.push(r); }
    Object.assign(r, { tipo: fd.get('tipo'), nombre: String(fd.get('nombre')).trim(), monto: num(fd.get('monto')), cat: fd.get('cat'), cuenta: fd.get('cuenta'), freq: fd.get('freq'), dia: +fd.get('dia') || 1, dia2: +fd.get('dia2') || 30, dow: +fd.get('dow'), mes: +fd.get('mes'), sus: !!fd.get('sus'), auto: !!fd.get('auto') });
    const n = F.procesarRec(), sig = F.ocurr(r, F.addD(F.HOY(), 1), F.addD(F.HOY(), 400))[0]; cerrar(); cambio(); toast(n ? `Guardado y registrado ${n} vez hoy` : `Recurrente guardado${sig ? (r.auto ? ' · se registra el ' : ' · próximo: ') + F.fCorta(sig) : ''}`);
  },
  simple: (fd, f) => {
    const S = F.S, kind = f.dataset.kind, k = ARR[kind], id = f.dataset.id; let x = id ? S[k].find(y => y.id === id) : null;
    const nuevoObj = !x; if (!x) { x = { id: F.uid() }; S[k].push(x); }
    for (const [key, v] of fd.entries()) { if (key === 'dir' || key === 'registrar' || key === 'origen') continue; x[key] = key === 'valorReal' ? (v === '' ? '' : num(v)) : key === 'efectivo' ? (v === '' ? '' : num(v)) : ['objetivo', 'ahorrado', 'monto', 'tasa', 'precio', 'total', 'meses'].includes(key) ? num(v) : v; }
    if (kind === 'recordatorio') x.mensual = !!fd.get('mensual');
    if (kind === 'comp') x.monto = Math.abs(x.monto) * (+fd.get('dir') || 1);
    if (kind === 'deseo' && nuevoObj) x.fecha = new Date().toISOString();
    if (kind === 'inversion') {
      if (!x.fecha) x.fecha = F.HOY();
      x.fechaValor = x.valorReal === '' || x.valorReal === undefined ? '' : F.HOY();
      const org = fd.get('origen');
      if (org && +x.monto > 0) { S.mov.push({ id: F.uid(), fecha: x.fecha, tipo: 'transfer', monto: +x.monto, cuenta: org, destino: 'inv:' + x.id, nota: 'Aporte a ' + x.nombre }); x.monto = 0; }
    }
    if (kind === 'msi') { if (!x.inicio) x.inicio = F.HOY().slice(0, 7); if (nuevoObj && fd.get('registrar') && x.cuenta) S.mov.push({ id: F.uid(), fecha: x.inicio === F.HOY().slice(0, 7) ? F.HOY() : x.inicio + '-01', tipo: 'gasto', monto: x.total, cat: F.categorizar(x.desc, 'gasto') === 'otros' ? 'compras' : F.categorizar(x.desc, 'gasto'), cuenta: x.cuenta, nota: `${x.desc} a ${x.meses} MSI`, msi: x.id }); }
    cerrar(); cambio(); toast('Guardado');
  },
  pos: (fd, f) => {
    const i = F.S.inversiones.find(x => x.id === f.dataset.inv); i.posiciones = i.posiciones || [];
    let p = f.dataset.id ? i.posiciones.find(x => x.id === f.dataset.id) : null; if (!p) { p = { id: F.uid() }; i.posiciones.push(p); }
    Object.assign(p, { ticker: String(fd.get('ticker')).trim().toUpperCase(), nombre: String(fd.get('nombre') || '').trim(), cantidad: num(fd.get('cantidad')), valor: num(fd.get('valor')), costo: fd.get('costo') === '' ? '' : num(fd.get('costo')) });
    { const m = F.mercado(); F.fijarCierre(i, m.abierto ? m.hoy : m.fechaCierre); } cambio(); formSimple('inversion', i.id); toast('Acción guardada');
  },
  posImp: fd => {
    const P = window._posImp; if (!P) return; const i = F.S.inversiones.find(x => x.id === P.invId), m = F.mercado();
    if (m.abierto && !fd.get('forzar')) {
      const pos = P.lista.map((_, k) => fd.get('u_' + k) ? { ticker: String(fd.get('t_' + k) || '').trim().toUpperCase(), cantidad: num(fd.get('c_' + k)), valor: num(fd.get('v_' + k)), nombre: fd.get('n_' + k) || '' } : null).filter(Boolean);
      i.vivo = { fecha: m.hoy, hora: m.hora, pos, valor: pos.reduce((t, p) => t + p.valor, 0) + (+i.efectivo || 0) };
      window._posImp = null; cambio(); formSimple('inversion', i.id); toast('Mercado abierto: guardé el valor en vivo. Se fija con tu captura después de las 3:00 pm.'); return;
    }
    i.posiciones = i.posiciones || [];
    const vistos = new Set();
    P.lista.forEach((_, k) => {
      if (!fd.get('u_' + k)) return;
      const ticker = String(fd.get('t_' + k) || '').trim().toUpperCase(), key = F.tickerKey(ticker); if (!key) return; vistos.add(key);
      let p = i.posiciones.find(x => F.tickerKey(x.ticker) === key); if (!p) { p = { id: F.uid(), costo: '' }; i.posiciones.push(p); }
      Object.assign(p, { ticker, cantidad: num(fd.get('c_' + k)), valor: num(fd.get('v_' + k)), nombre: p.nombre || fd.get('n_' + k) || '' });
    });
    if (fd.get('quitar')) i.posiciones = i.posiciones.filter(p => vistos.has(F.tickerKey(p.ticker)));
    F.fijarCierre(i, m.abierto ? m.hoy : m.fechaCierre); window._posImp = null; cambio(); formSimple('inversion', i.id); toast(`Cierre del ${F.fCorta(i.fechaPos)} guardado: ${vistos.size} acciones`);
  },
  aportar: (fd, f) => { const m = F.S.metas.find(x => x.id === f.dataset.id), v = num(fd.get('monto')); if (!(v > 0)) return; m.ahorrado = (+m.ahorrado || 0) + v; const c = fd.get('cuenta'), d = fd.get('destino'); if (c && d && c !== d) F.S.mov.push({ id: F.uid(), fecha: F.HOY(), tipo: 'transfer', monto: v, cuenta: c, destino: d, nota: 'Aporte a ' + m.nombre }); cerrar(); cambio(); toast(`Aportaste ${$0(v)} a ${m.nombre}`); },
  sim: fd => { window._sim = { precio: num(fd.get('precio')) || 0, meses: +fd.get('meses') || 0, cuenta: fd.get('cuenta') }; render(); },
  nom: fd => { window._nom = { bruto: num(fd.get('bruto')), anios: num(fd.get('anios')), diasAnio: F.clamp(num(fd.get('diasAnio')), 0, 365), pend: num(fd.get('pend')) }; render(); },
  ajustes: fd => { const a = F.S.ajustes; a.ingresoMensual = num(fd.get('ingresoMensual')); a.diasNomina = String(fd.get('diasNomina') || '').split(/[,\s]+/).map(Number).filter(x => x >= 1 && x <= 31); a.horasMes = num(fd.get('horasMes')) || 180; cerrar(); cambio(); toast('Ajustes guardados'); }
};

document.addEventListener('click', e => {
  const q = e.target.closest('[data-qa]');
  if (q && QA) {
    const v = q.dataset.v;
    switch (q.dataset.qa) {
      case 'tipo': QA.tipo = v; QA.sug = ''; if (v === 'transfer' && !QA.destino) QA.destino = (F.S.cuentas.find(a => F.esDeuda(a) && a.id !== QA.cuenta) || F.S.cuentas.find(a => a.id !== QA.cuenta) || {}).id || ''; pintarQA(); break;
      case 'key': { QA.deTexto = false; let m = QA.monto; if (v === '⌫') m = m.slice(0, -1); else if (v === '.') { if (!m.includes('.')) m = (m || '0') + '.'; } else { if (m.includes('.') && m.split('.')[1].length >= 2) break; if (m.replace('.', '').length >= 9) break; m = m === '0' ? v : m + v; } QA.monto = m; $('#qaMonto').textContent = montoTxt(); break; }
      case 'setm': QA.monto = String(+v); $('#qaMonto').textContent = montoTxt(); break;
      case 'cat': guardarQA(v); break;
      case 'fav': { const t = F.S.mov.find(x => x.id === q.dataset.id); if (t) guardarQA(t.cat, { monto: String(t.monto), nota: t.nota, cuenta: t.cuenta || QA.cuenta, tipo: t.tipo === 'interes' ? 'gasto' : t.tipo }); break; }
      case 'texto': FORM.qaTexto(); break;
      case 'cta': QA.cuenta = v; pintarQA(); break;
      case 'guardarT': guardarTransfer(); break;
    }
    return;
  }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const f = ACT[b.dataset.act]; if (!f) return;
  if (b.dataset.confirm && !b.dataset.armed) { b.dataset.armed = '1'; const txt = b.textContent; b.textContent = 'Toca otra vez para confirmar'; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = txt; } }, 3500); return; }
  e.preventDefault(); f(b.dataset, b, e);
});
document.addEventListener('submit', e => { const f = e.target, h = FORM[f.dataset.form]; if (h) { e.preventDefault(); h(new FormData(f), f); } });
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.qf && QA) { const k = el.dataset.qf; QA[k] = el.type === 'checkbox' ? el.checked : el.value; if (k === 'cuenta' || k === 'destino') { QA.abierto = !!el.closest('details'); pintarQA(); } return; }
  if (el.dataset.imp && IMP) { const k = el.dataset.imp, L = IMP.lotes[+el.dataset.l]; L[k] = el.type === 'checkbox' ? el.checked : k === 'cuenta' ? el.value : +el.value; if (k === 'cuenta') { const a = F.cta(el.value); L.posGasto = !!(a && a.tipo === 'credito'); } pintarImp(); return; }
  if (el.dataset.rango) { if (el.value) RANGO[+el.dataset.rango] = el.value; render(); return; }
  if (el.dataset.recat) { recatOtros(el.dataset.recat, el.value); return; }
  if (el.dataset.presup) { const v = num(el.value); if (v > 0) F.S.presup[el.dataset.presup] = v; else delete F.S.presup[el.dataset.presup]; F.guardar(); render(); return; }
  if (el.dataset.actInput === 'extraD') { extraDeuda = Math.max(0, num(el.value)); render(); return; }
  if (el.dataset.actInput === 'r52b') { F.S.reto52.base = Math.max(1, num(el.value)); cambio(); return; }
  if (el.dataset.retipo) { const f = el.form; formCuenta(null, el.value); const nf = $('form[data-form="cuenta"]'); if (nf && f) nf.nombre.value = f.nombre.value; }
});
window.addEventListener('hashchange', () => { const t = location.hash.slice(1); if (t !== tab && VIEWS[t]) go(t); });

/* ---------- Arranque ---------- */
F.cargar();
// Una sola vez: pagos a tus tarjetas/cuentas que quedaron como gasto (p. ej. importados) pasan a ser pagos/traspasos.
// Convertir un gasto en pago a tu tarjeta/cuenta no debe mover los saldos que ya cuadraste: se compensa el saldo base del destino.
const compensaMig = t => { const d = F.cta(t.destino); if (!d) return; d.base = (+d.base || 0) + (F.esDeuda(d) ? +t.monto : -t.monto); t.mig = 1; };
if (!F.S.ajustes.migPagos) { let n = 0; for (const t of F.S.mov) { if (t.tipo !== 'gasto' || t.rec || t.msi || F.esDeuda(F.cta(t.cuenta))) continue; const d = ctaEnTexto(t.nota || '', t.cuenta); if (d) { t.tipo = 'transfer'; t.destino = d.id; delete t.cat; compensaMig(t); n++; } } F.S.ajustes.migPagos = 1; F.S.ajustes.migPagos2 = 1; F.invalidar(); if (n) setTimeout(() => toast(`Corregí ${n} pago${n === 1 ? '' : 's'} a tus cuentas que estaban como gasto`), 800); }
// Datos de la tabla de amortización del crédito del auto (una vez): tasa con IVA, seguro, seguro anual y nueva mensualidad.
if (!F.S.ajustes.prest1) { for (const a of F.S.cuentas) { if (a.tipo !== 'prestamo' || +a.pago !== 18 || Math.abs(+a.pagoMensual - 4556.33) > 10 || a.seguroMes) continue; Object.assign(a, { tasa: 12.57, pagoMensual: 4556.33, seguroMes: 261.25, cargoAnual: 13810.4, cargoMes: '4', cambioDesde: '2027-05', cambioPago: 5841.14, cambioSeguro: 315.34 }); F.invalidar(); const v = F.saldos()[a.id]; if (Math.abs(v - 201747.92) < 1.5) F.ajustarSaldo(a.id, 201747.92); } F.S.ajustes.prest1 = 1; F.invalidar(); }
// Pago automático de préstamos: se activa una vez desde tu primera cuenta de débito (se cambia en la tarjeta del préstamo).
if (!F.S.ajustes.autoPrest) { const deb = F.S.cuentas.find(x => x.tipo === 'debito'), L = F.S.cuentas.filter(a => a.tipo === 'prestamo' && +a.pagoMensual > 0 && a.pago && !('autoDesde' in a)); if (deb) for (const a of L) { a.autoDesde = deb.id; a.autoUlt = F.HOY(); } F.S.ajustes.autoPrest = 1; if (deb && L.length) setTimeout(() => toast(`Activé el pago automático de ${L.map(a => a.nombre).join(', ')} desde ${deb.nombre}. Puedes cambiar la cuenta en el préstamo.`), 2600); }
// Reparación 3: la regla vieja confundía "Mercado Pago" con un pago. Revisa cada pago que se convirtió desde un gasto; si con la regla corregida no es pago (o es a otra cuenta), lo regresa sin mover saldos. Antes guarda una copia.
if (!F.S.ajustes.migPagos3) {
  if (F.S.ajustes.migPagos) try { localStorage.setItem('finanzas-personales-v1-antes-reparar', JSON.stringify(F.S)); } catch (e) { }
  let n = 0;
  for (const t of F.S.mov) {
    if (t.tipo !== 'transfer' || 'cat' in t || t.autoP || String(t.cuenta).startsWith('inv:') || String(t.destino).startsWith('inv:')) continue;
    const src = F.cta(t.cuenta), d = F.cta(t.destino); if (!d || (t.cuenta && (!src || F.esDeuda(src))) || (!t.cuenta && F.esDeuda(d))) continue;
    if (/^(Transferencia|Aporte a |Retiro de )/.test(t.nota || '') || t.nota === 'Pago ' + d.nombre) continue;
    const v = ctaViejo(t.nota || '', t.cuenta); if (!v || v.id !== d.id) continue;
    const ok = t.cuenta ? ctaEnTexto(t.nota || '', t.cuenta) : null; if (ok && ok.id === d.id) continue;
    if (t.mig) d.base = (+d.base || 0) - (F.esDeuda(d) ? +t.monto : -t.monto);
    delete t.destino; delete t.mig; const c = F.categorizar(t.nota || '', 'gasto'); t.cat = c; t.tipo = c === 'intereses' ? 'interes' : 'gasto';
    if (ok) { t.tipo = 'transfer'; t.destino = ok.id; delete t.cat; compensaMig(t); }
    n++;
  }
  F.S.ajustes.migPagos3 = 1; F.invalidar(); if (n) setTimeout(() => toast(`Reparé ${n} movimiento${n === 1 ? '' : 's'} que se habían tomado como pago a una cuenta`), 1600);
}
// Reparación: la primera versión de la migración no compensaba y descuadraba los saldos de tarjetas y cuentas destino.
if (!F.S.ajustes.migPagos2) { for (const t of F.S.mov) { if (t.tipo !== 'transfer' || t.mig || !t.cuenta || 'cat' in t || String(t.cuenta).startsWith('inv:') || String(t.destino).startsWith('inv:')) continue; const d = F.cta(t.destino), src = F.cta(t.cuenta); if (!d || !src || F.esDeuda(src) || t.nota === 'Pago ' + d.nombre || t.nota === 'Transferencia' || /^Aporte a /.test(t.nota || '')) continue; const m = ctaEnTexto(t.nota || '', t.cuenta); if (m && m.id === d.id) compensaMig(t); } F.S.ajustes.migPagos2 = 1; F.invalidar(); }
if (pagosPrestamo()) setTimeout(() => toast('Tu pago del carro ya se descontó del préstamo'), 3400);
F.procesarRec(); F.guardar();
const h0 = location.hash.slice(1); if (VIEWS[h0] && h0 !== 'bienvenida') tab = h0;
render();
const p = new URLSearchParams(location.search).get('nuevo') || (/^#nuevo-(gasto|ingreso)$/.test(location.hash) ? location.hash.slice(7) : '');
if (p && F.S.inicio) nuevo({ tipo: p === 'ingreso' ? 'ingreso' : 'gasto' });
document.addEventListener('visibilitychange', () => { if (!document.hidden && F.procesarRec()) cambio(); });
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) { try { navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { } }
}
