'use strict';
/* Núcleo: utilidades, datos y cálculos (sin interfaz). */
var F = (function () {
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const pd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const HOY = () => iso(new Date());
const addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d); };
const addM = (s, n) => { const d = pd(s); const day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(day, diasMes(d.getFullYear(), d.getMonth()))); return iso(d); };
const diasMes = (y, m) => new Date(y, m + 1, 0).getDate();
const clampDia = (y, m, d) => Math.min(Math.max(1, +d || 1), diasMes(y, m));
const difDias = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESC = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const nf = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const nf0 = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
const $m = n => nf.format(+n || 0);
const $0 = n => nf0.format(Math.round(+n || 0));
const pct = n => isFinite(n) ? Math.round(n * 100) + '%' : '—';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const fCorta = s => { const d = pd(s); return `${d.getDate()} ${MESC[d.getMonth()]}`; };
const fLarga = s => { const d = pd(s); return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* Categorías */
const CG = [
  { id: 'super', n: 'Súper', i: 'cart', c: '#2e7d5b', g: 'nec' },
  { id: 'comida', n: 'Comida fuera', i: 'fork', c: '#d9822b', g: 'des' },
  { id: 'transporte', n: 'Transporte', i: 'car', c: '#3b6fd8', g: 'nec' },
  { id: 'gasolina', n: 'Gasolina', i: 'fuel', c: '#5b5bd6', g: 'nec' },
  { id: 'vivienda', n: 'Vivienda', i: 'home', c: '#8a5a44', g: 'nec' },
  { id: 'servicios', n: 'Servicios', i: 'bolt', c: '#b08a00', g: 'nec' },
  { id: 'salud', n: 'Salud', i: 'heart', c: '#d6455d', g: 'nec' },
  { id: 'educacion', n: 'Educación', i: 'book', c: '#2a8fa0', g: 'nec' },
  { id: 'entretenimiento', n: 'Entretenimiento', s: 'Ocio', i: 'film', c: '#9b4dca', g: 'des' },
  { id: 'compras', n: 'Compras', i: 'bag', c: '#c8371e', g: 'des' },
  { id: 'suscripciones', n: 'Suscripciones', s: 'Suscripción', i: 'repeat', c: '#6d6d75', g: 'des' },
  { id: 'viajes', n: 'Viajes', i: 'plane', c: '#1f9e89', g: 'des' },
  { id: 'cuidado', n: 'Cuidado personal', s: 'Cuidado', i: 'smile', c: '#c2569b', g: 'des' },
  { id: 'regalos', n: 'Regalos', i: 'gift', c: '#e0567a', g: 'des' },
  { id: 'intereses', n: 'Intereses y comisiones', s: 'Intereses', i: 'percent', c: '#7a1f12', g: 'deuda' },
  { id: 'otros', n: 'Otros', i: 'dots', c: '#857d74', g: 'des' }
];
const CI = [
  { id: 'nomina', n: 'Nómina', i: 'briefcase', c: '#16794a' },
  { id: 'extra', n: 'Extra / freelance', s: 'Extra', i: 'coins', c: '#2e9e6a' },
  { id: 'ventas', n: 'Ventas', i: 'tag', c: '#1f9e89' },
  { id: 'rendimientos', n: 'Rendimientos', i: 'trend', c: '#1f56c9' },
  { id: 'otros_ing', n: 'Otros ingresos', s: 'Otros', i: 'dots', c: '#5f7f6b' }
];
const CAT = Object.fromEntries([...CG, ...CI].map(c => [c.id, c]));
const catN = id => (CAT[id] ? CAT[id].n.replace(/­/g, '') : 'Sin categoría');
const KW = [
  ['intereses', 'interes intereses comision comisiones anualidad recargo'],
  ['suscripciones', 'netflix spotify disney hbo max prime youtube icloud apple_music gym gimnasio chatgpt claude suscripcion membresia xbox game_pass crunchyroll paramount vix'],
  ['gasolina', 'gasolina gasolinera pemex gas_station magna premium diesel'],
  ['compras', 'amazon mercado_libre liverpool ropa zapatos tienda shein coppel palacio sears tenis'],
  ['super', 'super supermercado walmart soriana chedraui costco sams bodega_aurrera aurrera mercado despensa heb comer superama city_market oxxo'],
  ['comida', 'cafe starbucks restaurante comida cena desayuno almuerzo tacos taco pizza uber_eats rappi didi_food antojo botana hamburguesa sushi torta tortas helado cerveza'],
  ['transporte', 'uber didi taxi metro metrobus camion estacionamiento caseta peaje tren autobus'],
  ['vivienda', 'renta hipoteca mantenimiento predial'],
  ['servicios', 'luz cfe agua internet telmex izzi totalplay megacable celular telcel at&t gas recarga telefono'],
  ['salud', 'farmacia doctor medico dentista hospital consulta medicina medicamento laboratorio analisis optica psicologo'],
  ['educacion', 'colegiatura escuela curso libro libros universidad inscripcion clase clases'],
  ['entretenimiento', 'cine concierto bar fiesta juego steam playstation boletos antro teatro'],
  ['viajes', 'vuelo hotel airbnb viaje aeromexico volaris viva_aerobus vivaaerobus booking'],
  ['cuidado', 'corte barberia peluqueria unas spa cosmeticos perfume'],
  ['regalos', 'regalo regalos cumpleanos'],
  ['nomina', 'nomina sueldo quincena salario'],
  ['extra', 'freelance extra bono honorarios proyecto comision_ganada'],
  ['ventas', 'venta vendi ventas'],
  ['rendimientos', 'rendimiento rendimientos cetes dividendos'],
  ['otros_ing', 'ingreso me_pagaron deposito reembolso cobre devolucion transferencia_recibida']
].map(([c, w]) => [c, w.split(' ').map(x => new RegExp('(^|[^a-z0-9])' + x.replace(/_/g, ' ').replace(/[.*+?^${}()|[\]\\&]/g, '\\$&') + '($|[^a-z0-9])'))]);
const ING_IDS = new Set(CI.map(c => c.id));
function categorizar(texto, tipo) {
  const n = norm(texto);
  for (const [c, rs] of KW) {
    if (tipo && (tipo === 'ingreso') !== ING_IDS.has(c)) continue;
    if (rs.some(r => r.test(n))) return c;
  }
  return tipo === 'ingreso' ? 'otros_ing' : 'otros';
}
function esIngresoTexto(texto) {
  const n = norm(texto);
  if (/^\s*\+/.test(texto)) return true;
  for (const [c, rs] of KW) if (ING_IDS.has(c) && rs.some(r => r.test(n))) return true;
  return false;
}

/* Estado */
const KEY = 'finanzas-personales-v1';
const base = () => ({ v: 1, ajustes: { ingresoMensual: 0, diasNomina: [15, 30], horasMes: 180, ultimaCuenta: '' }, cuentas: [], mov: [], msi: [], rec: [], recordatorios: [], presup: {}, metas: [], compartidos: [], inversiones: [], deseos: [], reto52: { base: 50, marcadas: [] }, ahorroDeseos: 0, wrappedVisto: '', inicio: false, ejemplo: false });
let S = base();
function cargar() {
  try { const t = localStorage.getItem(KEY); if (t) { S = Object.assign(base(), JSON.parse(t)); S.ajustes = Object.assign(base().ajustes, S.ajustes); } } catch (e) { S = base(); }
  return S;
}
function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
function set(nuevo) { S = Object.assign(base(), nuevo); S.ajustes = Object.assign(base().ajustes, S.ajustes); invalidar(); }

let _sal = null;
const invalidar = () => { _sal = null; };
const cta = id => S.cuentas.find(a => a.id === id);
function saldos() {
  if (_sal) return _sal;
  const m = {};
  for (const a of S.cuentas) m[a.id] = +a.base || 0;
  const ap = (id, d) => { const a = cta(id); if (!a) return; m[id] += esDeuda(a) ? -d : d; };
  for (const t of S.mov) {
    if (t.tipo === 'transfer') { ap(t.cuenta, -t.monto); ap(t.destino, t.monto); }
    else ap(t.cuenta, t.tipo === 'ingreso' ? t.monto : -t.monto);
  }
  return (_sal = m);
}
function ajustarSaldo(id, nuevo) { const a = cta(id); if (!a) return; const act = saldos()[id] || 0; a.base = (+a.base || 0) + (+nuevo - act); invalidar(); }
const esDeuda = a => !!a && (a.tipo === 'credito' || a.tipo === 'prestamo');
function totales() {
  const s = saldos(); let deb = 0, cred = 0, prest = 0, lim = 0, act = 0;
  for (const a of S.cuentas) { const v = s[a.id] || 0; if (a.tipo === 'debito') deb += v; else if (a.tipo === 'credito') { cred += v; lim += +a.limite || 0; } else if (a.tipo === 'activo') act += v; else prest += v; }
  const inv = S.inversiones.reduce((x, i) => x + valorInversion(i), 0);
  return { deb, cred, prest, act, deuda: cred + prest, lim, inv, neto: deb + act - cred - prest + inv };
}

/* Movimientos */
const movRango = (d1, d2) => S.mov.filter(t => t.fecha >= d1 && t.fecha <= d2);
function sumas(list) {
  let ing = 0, gas = 0, int = 0;
  for (const t of list) { if (t.tipo === 'ingreso') ing += t.monto; else if (t.tipo === 'gasto') gas += t.monto; else if (t.tipo === 'interes') int += t.monto; }
  return { ing, gas, int, neto: ing - gas - int };
}
function porCat(list) {
  const m = {};
  for (const t of list) if (t.tipo === 'gasto' || t.tipo === 'interes') m[t.cat || 'otros'] = (m[t.cat || 'otros'] || 0) + t.monto;
  return m;
}
const mesIni = (s = HOY()) => s.slice(0, 7) + '-01';
const mesFin = (s = HOY()) => { const d = pd(s); return iso(new Date(d.getFullYear(), d.getMonth() + 1, 0)); };
function mesesAtras(n) { const r = []; for (let i = n; i >= 1; i--) { const s = addM(mesIni(), -i); r.push([s, mesFin(s)]); } return r; }
function promMensual(n = 3) {
  const ms = mesesAtras(n).map(([a, b]) => sumas(movRango(a, b)));
  const con = ms.filter(x => x.ing || x.gas);
  if (!con.length) {
    // Sin meses cerrados: no extrapolar el mes en curso (al inicio del mes lo multiplicaría ×4).
    const s = sumas(movRango(mesIni(), HOY()));
    const fijos = S.rec.filter(x => x.tipo === 'gasto').reduce((a, x) => a + mensualizar(x), 0);
    const ingR = +S.ajustes.ingresoMensual > 0 ? +S.ajustes.ingresoMensual : S.rec.filter(x => x.tipo === 'ingreso').reduce((a, x) => a + mensualizar(x), 0);
    return { ing: ingR || s.ing, gas: fijos || (s.gas + s.int) };
  }
  return { ing: con.reduce((x, y) => x + y.ing, 0) / con.length, gas: con.reduce((x, y) => x + y.gas + y.int, 0) / con.length };
}
const mensualizar = r => r.freq === 'quincenal' ? 2 * r.monto : r.freq === 'semanal' ? r.monto * 52 / 12 : r.freq === 'anual' ? r.monto / 12 : +r.monto;
function ingresoMensual() {
  if (+S.ajustes.ingresoMensual > 0) return +S.ajustes.ingresoMensual;
  const r = S.rec.filter(x => x.tipo === 'ingreso').reduce((s, x) => s + mensualizar(x), 0);
  if (r > 0) return r;
  return promMensual(3).ing;
}

/* MSI */
function msiInfo(x, ref) {
  const [y, m] = x.inicio.split('-').map(Number); const n = ref ? pd(ref) : new Date();
  const trans = (n.getFullYear() - y) * 12 + (n.getMonth() + 1 - m);
  const pagadas = clamp(trans, 0, x.meses), rest = x.meses - pagadas, mensual = x.total / x.meses;
  return { mensual, pagadas, rest, pendiente: rest * mensual, fin: addM(x.inicio + '-01', x.meses) };
}
const msiDe = id => S.msi.filter(x => x.cuenta === id && msiInfo(x).rest > 0);
// Si el saldo capturado es menor que lo pendiente de MSI dadas de alta sin movimiento, el banco no lo incluye: se suma.
function saldoTC(a) { const s = saldos()[a.id] || 0, pend = msiDe(a.id).filter(x => !S.mov.some(t => t.msi === x.id)).reduce((t, x) => t + msiInfo(x).pendiente, 0); return s > 0 && s + 1 < pend ? s + pend : s; }
function pagoNoInt(a, ref) { const s = saldoTC(a); const fut = msiDe(a.id).reduce((t, x) => { const i = msiInfo(x, ref && ref > HOY() ? ref : undefined); return t + Math.max(0, i.rest - 1) * i.mensual; }, 0); return Math.max(0, s - fut); }
function pagoMin(a) {
  const s = Math.max(0, a.tipo === 'credito' ? saldoTC(a) : saldos()[a.id] || 0); if (!s) return 0;
  if (a.tipo === 'prestamo') return Math.min(+a.pagoMensual || s * .05, s);
  const ms = msiDe(a.id).map(msiInfo); const mens = ms.reduce((t, i) => t + i.mensual, 0), pend = ms.reduce((t, i) => t + i.pendiente, 0);
  return Math.min(s, Math.max(mens + .05 * Math.max(0, s - pend), Math.min(s, 250)));
}

/* Recurrentes */
function ocurr(r, d1, d2) {
  const out = []; const d = pd(d1), end = pd(d2); let guard = 0;
  while (d <= end && guard++ < 800) {
    const y = d.getFullYear(), m = d.getMonth(), dd = d.getDate(); let ok = false;
    if (r.freq === 'mensual') ok = dd === clampDia(y, m, r.dia);
    else if (r.freq === 'quincenal') ok = dd === clampDia(y, m, r.dia) || dd === clampDia(y, m, r.dia2 || 30);
    else if (r.freq === 'semanal') ok = d.getDay() === +r.dow;
    else if (r.freq === 'anual') ok = m === (+r.mes || 1) - 1 && dd === clampDia(y, m, r.dia);
    if (ok) out.push(iso(d));
    d.setDate(dd + 1);
  }
  return out;
}
function procesarRec() {
  const hoy = HOY(); let n = 0;
  for (const r of S.rec) {
    if (!r.auto) { r.ultimo = hoy; continue; }
    const desde = r.ultimo ? addD(r.ultimo, 1) : hoy;
    if (desde > hoy) continue;
    for (const f of ocurr(r, desde, hoy)) { S.mov.push({ id: uid(), fecha: f, tipo: r.tipo, monto: +r.monto, cat: r.cat, cuenta: r.cuenta || '', nota: r.nombre, rec: r.id }); n++; }
    r.ultimo = hoy;
  }
  // Préstamos con pago automático: cada mes, en su día de pago, registra el pago con su desglose (intereses, seguro y cargo anual).
  for (const a of S.cuentas) {
    if (a.tipo !== 'prestamo' || !a.autoDesde || !(+a.pagoMensual > 0) || !a.pago || !cta(a.autoDesde)) continue;
    const desde = a.autoUlt ? addD(a.autoUlt, 1) : hoy;
    if (desde <= hoy) for (const f of ocurr({ freq: 'mensual', dia: +a.pago }, desde, hoy)) {
      if (pagadoCta(a, f) > 0) continue;
      _sal = null; const deuda = Math.max(0, saldos()[a.id] || 0); if (!(deuda > 0.01)) continue;
      const pr = paramPrest(a, f), int = r2(deuda * (+a.tasa || 0) / 1200), pago = r2(Math.min(pr.pago, deuda + int + pr.seg));
      const t = { id: uid(), fecha: f, tipo: 'transfer', monto: pago, cuenta: a.autoDesde, destino: a.id, nota: 'Pago ' + a.nombre, autoP: a.id };
      const partes = partirPago(a, f, pago, t.id); S.mov.push(t, ...partes); _sal = null; n++;
    }
    a.autoUlt = hoy;
  }
  if (n) invalidar();
  return n;
}

/* Calendario y saturación */
const TEMP = [
  { m: 0, d: 31, n: 'Predial: aprovecha el descuento (según municipio)' },
  { m: 2, d: 31, n: 'Tenencia o refrendo (según estado)' },
  { m: 3, d: 30, n: 'Declaración anual SAT' },
  { m: 4, d: 30, n: 'PTU: fecha límite de pago de empresas' },
  { m: 7, d: 15, n: 'Regreso a clases: útiles y colegiaturas' },
  { m: 10, d: 13, n: 'Buen Fin (aprox.): compra con lista y presupuesto' },
  { m: 11, d: 20, n: 'Aguinaldo: fecha límite de pago' }
];
// Lo que ya pagaste a una tarjeta o préstamo en el ciclo de esa fecha de pago (después del corte, o ±3 semanas en préstamos).
// Próxima fecha de pago de la tarjeta (hoy o después). Después de esa, solo se proyectan las mensualidades de MSI.
function proxPagoTC(a) { const h = pd(HOY()); let y = h.getFullYear(), m = h.getMonth(); let f = iso(new Date(y, m, clampDia(y, m, a.pago))); if (f < HOY()) { m++; if (m > 11) { m = 0; y++; } f = iso(new Date(y, m, clampDia(y, m, a.pago))); } return f; }
const r2 = x => Math.round(x * 100) / 100;
// Mensualidad y seguro vigentes del préstamo en esa fecha (pueden cambiar desde cierto mes).
function paramPrest(a, f) { const c = a.cambioDesde && String(f).slice(0, 7) >= a.cambioDesde; return { pago: +(c && +a.cambioPago ? a.cambioPago : a.pagoMensual) || 0, seg: +(c && a.cambioSeguro !== '' && a.cambioSeguro != null ? a.cambioSeguro : a.seguroMes) || 0 }; }
// Desglose de un pago a préstamo: intereses (saldo × tasa) y seguro suben la deuda; el resto del pago baja el capital. En el mes del cargo anual se suma ese cargo.
function partirPago(a, f, monto, liga) {
  if (!a || a.tipo !== 'prestamo') return [];
  _sal = null; const deuda = Math.max(0, saldos()[a.id] || 0), pr = paramPrest(a, f), int = r2(deuda * (+a.tasa || 0) / 1200), out = [];
  if (int > 0) out.push({ id: uid(), fecha: f, tipo: 'interes', monto: int, cat: 'intereses', cuenta: a.id, nota: 'Intereses ' + a.nombre, liga });
  if (pr.seg > 0) out.push({ id: uid(), fecha: f, tipo: 'gasto', monto: r2(pr.seg), cat: 'transporte', cuenta: a.id, nota: 'Seguro ' + a.nombre, liga });
  const y = String(f).slice(0, 4), resta = deuda + int + pr.seg - monto;
  if (+a.cargoAnual > 0 && +String(f).slice(5, 7) === +a.cargoMes && resta > 0.01 && !S.mov.some(x => x.cuenta === a.id && x.cargoA === y)) out.push({ id: uid(), fecha: f, tipo: 'gasto', monto: r2(+a.cargoAnual), cat: 'transporte', cuenta: a.id, nota: 'Seguro anual ' + a.nombre, liga, cargoA: y });
  return out;
}
function pagadoCta(a, f) {
  let ini, fin;
  if (a.tipo === 'credito' && a.corte) { const p = pd(f); ini = iso(new Date(p.getFullYear(), p.getMonth(), clampDia(p.getFullYear(), p.getMonth(), a.corte))); if (ini >= f) ini = addM(ini, -1); fin = addM(ini, 1); }
  else { ini = addD(f, -20); fin = addD(f, 11); }
  return S.mov.reduce((t, x) => t + (x.tipo === 'transfer' && x.destino === a.id && x.fecha > ini && x.fecha < fin ? +x.monto : 0), 0);
}
function eventos(d1, d2) {
  const ev = []; const sal = saldos();
  const pag = new Set(); for (const t of S.mov) { if (t.rec) pag.add('r' + t.rec + '|' + (t.recF || t.fecha)); if (t.recd) pag.add('d' + t.recd + '|' + t.recF); }
  const d = pd(d1), e = pd(d2); let g = 0;
  while (d <= e && g++ < 800) {
    const y = d.getFullYear(), m = d.getMonth(), dd = d.getDate(), f = iso(d);
    for (const a of S.cuentas) {
      if (a.tipo === 'credito') {
        if (a.corte && dd === clampDia(y, m, a.corte)) ev.push({ f, t: 'corte', n: `Corte ${a.nombre}`, monto: 0, sale: false, ref: a.id, fuente: 'cuenta' });
        if (a.pago && dd === clampDia(y, m, a.pago)) { const pg = pagadoCta(a, f); if (pg) ev.push({ f, t: 'pago', n: `Pago ${a.nombre}`, monto: pg, sale: false, carga: true, pagado: true, ref: a.id, fijo: true, fuente: 'cuenta' }); else if ((sal[a.id] || 0) > 0) { const p = proxPagoTC(a) < f ? msiDe(a.id).reduce((t, x) => { const i = msiInfo(x, f); return t + (i.rest > 0 ? i.mensual : 0); }, 0) : pagoNoInt(a, f); ev.push({ f, t: 'pago', n: `Pago ${a.nombre}`, monto: p, sale: p > 0, porDefinir: !p && proxPagoTC(a) < f, ref: a.id, fijo: true, fuente: 'cuenta' }); } }
      } else if (a.tipo === 'prestamo' && a.pago && dd === clampDia(y, m, a.pago)) {
        const pg = pagadoCta(a, f);
        if (pg) ev.push({ f, t: 'pago', n: `Pago ${a.nombre}`, monto: pg, sale: false, carga: true, pagado: true, ref: a.id, fijo: true, fuente: 'cuenta' });
        else if ((sal[a.id] || 0) > 0) ev.push({ f, t: 'pago', n: `Pago ${a.nombre}`, monto: Math.min(+a.pagoMensual || 0, sal[a.id]), sale: true, ref: a.id, fijo: true, fuente: 'cuenta' });
      }
    }
    for (const x of S.recordatorios) {
      const xd = pd(x.fecha);
      if (x.fecha === f || (x.mensual && xd <= d && dd === clampDia(y, m, xd.getDate()))) { const pg = pag.has('d' + x.id + '|' + f), dup = S.mov.filter(t => t.recd === x.id && t.recF === f).slice(1).map(t => t.id); ev.push({ f, t: 'rec', n: x.titulo, monto: +x.monto || 0, sale: +x.monto > 0 && !pg, carga: +x.monto > 0, pagado: pg, dup, ref: x.id, fuente: 'recordatorio' }); }
    }
    for (const t of TEMP) if (t.m === m && t.d === dd) ev.push({ f, t: 'temp', n: t.n, monto: 0, sale: false, fuente: 'temp' });
    d.setDate(dd + 1);
  }
  // Movimientos capturados a mano (sin ligar al recurrente) que corresponden a una fecha programada: cuentan como cobrado/pagado.
  const usados = new Set(), sueltos = S.mov.filter(t => !t.rec && !t.recd && (t.tipo === 'ingreso' || t.tipo === 'gasto') && t.fecha >= addD(d1, -6) && t.fecha <= addD(d2, 6));
  const empata = (r, f) => { const tipo = r.tipo === 'ingreso' ? 'ingreso' : 'gasto', rm = +r.monto || 0; const t = sueltos.find(t => !usados.has(t.id) && t.tipo === tipo && Math.abs(difDias(f, t.fecha)) <= 5 && rm > 0 && (Math.abs(t.monto / rm - 1) <= .1 || (t.cat === r.cat && Math.abs(t.monto / rm - 1) <= .4))); if (t) usados.add(t.id); return t || null; };
  // Un recurrente recién creado no tiene pendientes de fechas anteriores a cuando lo diste de alta.
  for (const r of S.rec) for (const f of ocurr(r, r.desde && r.desde > d1 ? r.desde : d1, d2)) {
    const c = cta(r.cuenta);
    // Repetidos: más de un registro ligado a la misma fecha, o uno ligado más otro capturado a mano.
    const lig = S.mov.filter(t => t.rec === r.id && (t.recF || t.fecha) === f), dup = lig.slice(1).map(t => t.id);
    if (lig.length) { const m = empata(r, f); if (m) dup.push(m.id); }
    const pg = lig.length > 0 || !!empata(r, f);
    ev.push({ f, t: r.tipo === 'ingreso' ? 'ingreso' : (r.sus ? 'sus' : 'fijo'), n: r.nombre, monto: +r.monto, sale: r.tipo !== 'ingreso' && (!c || c.tipo === 'debito') && !pg, carga: r.tipo !== 'ingreso' && (!c || c.tipo === 'debito'), pagado: pg, dup, ref: r.id, fuente: 'rec', enTarjeta: c && c.tipo === 'credito' });
  }
  for (const t of sueltos) if (t.tipo === 'ingreso' && !usados.has(t.id) && t.fecha >= d1 && t.fecha <= d2) ev.push({ f: t.fecha, t: 'ingreso', n: t.nota || catN(t.cat), monto: +t.monto, sale: false, pagado: true, ref: t.id, fuente: 'mov' });
  for (const c of S.compartidos) if (!c.pagado && c.fecha && c.fecha >= d1 && c.fecha <= d2) ev.push({ f: c.fecha, t: c.monto > 0 ? 'cobro' : 'pago', n: (c.monto > 0 ? 'Cobrar a ' : 'Pagar a ') + c.persona, monto: Math.abs(c.monto), sale: c.monto < 0, ref: c.id, fuente: 'comp' });
  return ev.sort((a, b) => a.f < b.f ? -1 : a.f > b.f ? 1 : 0);
}
function saturacion(d1, d2) {
  const ev = eventos(d1, d2), ing = ingresoMensual() || 1, dias = {};
  for (const e of ev) if (e.sale || e.carga) { const x = dias[e.f] || (dias[e.f] = { m: 0, n: 0, ev: [] }); x.m += e.monto; x.n++; x.ev.push(e); }
  for (const k in dias) { const x = dias[k]; x.p = x.m / ing; x.nivel = x.p >= .15 || x.n >= 3 ? 3 : x.p >= .06 || x.n >= 2 ? 2 : 1; }
  const total = Object.values(dias).reduce((s, x) => s + x.m, 0);
  return { ev, dias, total, p: total / ing, ing };
}
const nivelSat = p => p < .5 ? ['Ligero', 'p-ok'] : p < .75 ? ['Moderado', 'p-w'] : p < .9 ? ['Apretado', 'p-bad'] : ['Saturado', 'p-bad'];
function quincenas(y, m) {
  const d1 = iso(new Date(y, m, 1)), d2 = iso(new Date(y, m + 1, 0)), dm = diasMes(y, m);
  const ev = eventos(d1, d2), ing = ingresoMensual();
  const q = f => pd(f).getDate() <= 15 ? 0 : 1;
  const iq = [0, 0], sq = [0, 0], ingE = ev.filter(e => e.t === 'ingreso' && e.fuente !== 'mov');
  ingE.forEach(e => iq[q(e.f)] += e.monto);
  if (!iq[0] && !iq[1]) { iq[0] = iq[1] = ing / 2; }
  const sale = ev.filter(e => e.sale || e.carga); sale.forEach(e => sq[q(e.f)] += e.monto);
  // Pagos que marcaste como "no se puede mover": se saltan y se propone otro.
  const fijos = S.ajustes.noMover || [], libre = e => !fijos.some(x => x.k === (e.ref || e.n));
  const como = e => e.fijo ? (cta(e.ref) && cta(e.ref).tipo === 'credito' ? 'Paga la tarjeta por adelantado ese día (siempre se puede) o pide a tu banco cambiar la fecha.' : 'Pide a tu acreedor cambiar la fecha de pago o adelanta el pago.') : 'Cambia la fecha de cargo o domiciliación con el proveedor.';
  // Si solo una quincena recibe ingreso (cobras una vez al mes), ambas se miden contra el ingreso del mes.
  const unico = !iq[0] !== !iq[1], tot = iq[0] + iq[1] || 1, den = unico ? [tot, tot] : [iq[0] || 1, iq[1] || 1];
  const r = [sq[0] / den[0], sq[1] / den[1]], sug = [];
  let pesada = r[0] >= r[1] ? 0 : 1, apartar = null, cobro = null;
  if (unico) {
    // Lo apretado es la semana antes de cobrar: sugiere pasar esos pagos al día siguiente del cobro.
    cobro = Math.min(...ingE.map(e => pd(e.f).getDate()));
    const antes = e => { let df = cobro - pd(e.f).getDate(); if (df <= 0) df += dm; return df >= 1 && df <= 7; };
    const cand = sale.filter(e => e.monto > 0 && antes(e)).sort((a, b) => b.monto - a.monto);
    for (const e of cand.filter(libre)) { if (sug.length >= 3) break; sug.push({ e, dia: Math.min(cobro + 1, dm), como: como(e) }); }
    const resto = cand.filter(e => !libre(e)).reduce((t, e) => t + e.monto, 0);
    if (!sug.length && resto > 0) apartar = { monto: resto, dia: cobro, de: Math.max(1, cobro - 7), a: cobro - 1 };
  } else {
    const ligera = 1 - pesada;
    if (r[pesada] > .55 && r[pesada] - r[ligera] > .15) {
      const ingD = ingE.filter(e => q(e.f) === ligera).map(e => pd(e.f).getDate());
      const objetivo = ingD.length ? Math.min(ingD[0] + 1, dm) : (ligera === 0 ? 2 : 17);
      const cand = sale.filter(e => q(e.f) === pesada && e.monto > 0 && libre(e)).sort((a, b) => b.monto - a.monto);
      const s = sq.slice();
      for (const e of cand) {
        if (sug.length >= 3) break;
        const ns = s.slice(); ns[pesada] -= e.monto; ns[ligera] += e.monto;
        const nr = [ns[0] / den[0], ns[1] / den[1]];
        if (nr[ligera] > nr[pesada] + .1) {
          // Una tarjeta se puede adelantar en parte: propone solo lo que empareja las quincenas.
          if (!(cta(e.ref) && cta(e.ref).tipo === 'credito')) continue;
          const x = Math.floor((s[pesada] / den[pesada] - s[ligera] / den[ligera]) / (1 / den[pesada] + 1 / den[ligera]) / 100) * 100; if (x < 500) continue;
          const ps = s.slice(); ps[pesada] -= x; ps[ligera] += x; s[0] = ps[0]; s[1] = ps[1];
          sug.push({ e, dia: objetivo, parcial: x, antes: r.slice(), despues: [ps[0] / den[0], ps[1] / den[1]], como: 'Haz un pago anticipado por esa parte; el resto lo pagas en tu fecha normal.' }); continue;
        }
        s[0] = ns[0]; s[1] = ns[1];
        sug.push({ e, dia: objetivo, antes: r.slice(), despues: nr, como: como(e) });
      }
      if (!sug.length) { const falta = sq[pesada] - .55 * den[pesada]; if (falta > 0) apartar = { monto: falta, dia: ingD.length ? ingD[0] : (ligera === 0 ? 1 : 16), de: pesada === 0 ? 1 : 16, a: pesada === 0 ? 15 : dm }; }
    }
  }
  return { iq, sq, r, pesada, sug, apartar, unico, cobro, fijos };
}
function proxNomina() {
  const e = eventos(addD(HOY(), 1), addD(HOY(), 45)).find(x => x.t === 'ingreso' && !x.pagado);
  if (e) return e.f;
  const dn = (S.ajustes.diasNomina || []).map(Number).filter(Boolean);
  for (let i = 1; i <= 40 && dn.length; i++) { const f = addD(HOY(), i), d = pd(f); if (dn.some(x => clampDia(d.getFullYear(), d.getMonth(), x) === d.getDate())) return f; }
  return mesFin();
}
const esFondo = a => !!a && a.tipo === 'debito' && /emergencia/i.test(a.nombre || '');
function gastoDiario() {
  const prox = proxNomina(), hoy = HOY(), dias = Math.max(1, difDias(hoy, prox));
  const comp = eventos(hoy, addD(prox, -1)).filter(e => e.sale).reduce((s, e) => s + e.monto, 0);
  const s = saldos(), deb = S.cuentas.filter(a => a.tipo === 'debito' && !esFondo(a)).reduce((x, a) => x + (s[a.id] || 0), 0);
  return { prox, dias, comp, deb, libre: deb - comp, diario: (deb - comp) / dias };
}

/* Deudas */
function deudas() {
  const s = saldos();
  return S.cuentas.filter(a => esDeuda(a) && (s[a.id] || 0) > 1).map(a => ({ id: a.id, nombre: a.nombre, tipo: a.tipo, saldo: s[a.id], tasa: +a.tasa || 0, min: Math.max(1, pagoMin(a)) }));
}
function simDeuda(lista, extra, metodo, rollover = true) {
  const ds = lista.map(d => ({ ...d })); let mes = 0, int = 0; const orden = [];
  const presupuesto = lista.reduce((s, d) => s + d.min, 0) + (+extra || 0);
  while (ds.some(d => d.saldo > .5) && mes < 600) {
    mes++;
    for (const d of ds) if (d.saldo > .5) { const i = d.saldo * d.tasa / 1200; d.saldo += i; int += i; }
    let disp = rollover ? presupuesto : ds.filter(d => d.saldo > .5).reduce((s, d) => s + d.min, 0) + (+extra || 0);
    for (const d of ds) if (d.saldo > .5) { const p = Math.min(d.min, d.saldo, disp); d.saldo -= p; disp -= p; }
    const act = ds.filter(d => d.saldo > .5).sort(metodo === 'avalancha' ? (a, b) => b.tasa - a.tasa || a.saldo - b.saldo : (a, b) => a.saldo - b.saldo);
    for (const d of act) { if (disp <= 0) break; const p = Math.min(disp, d.saldo); d.saldo -= p; disp -= p; }
    for (const d of ds) if (d.saldo <= .5 && !orden.find(o => o.id === d.id)) orden.push({ id: d.id, nombre: d.nombre, mes });
  }
  return { meses: mes, intereses: int, orden, nunca: mes >= 600, presupuesto };
}

/* Salud financiera */
function salud() {
  if (!S.mov.length && !S.cuentas.length) return null;
  const m = promMensual(3), ing = ingresoMensual() || m.ing; const t = totales();
  const tasa = ing ? (ing - m.gas) / ing : 0;
  const util = t.lim ? t.cred / t.lim : 0;
  const pagos = deudas().reduce((s, d) => s + d.min, 0), dti = ing ? pagos / ing : 1;
  const fondoMeta = S.metas.filter(x => /emergencia/i.test(x.nombre)).reduce((s, x) => s + (+x.ahorrado || 0), 0);
  const sl = saldos(), fondoCtas = S.cuentas.filter(esFondo).reduce((x, a) => x + (sl[a.id] || 0), 0);
  const fondo = fondoMeta || fondoCtas || Math.max(0, t.deb);
  const meses = m.gas ? fondo / m.gas : 0;
  const c = [
    { k: 'Ahorro', v: clamp(tasa / .2, 0, 1) * 25, d: `Ahorras ${pct(tasa)} de tu ingreso`, a: 'Aparta al menos 10% el día de tu nómina, antes de gastar.' },
    { k: 'Uso de crédito', v: util <= .3 ? 25 : util >= .9 ? 0 : 25 * (.9 - util) / .6, d: `Usas ${pct(util)} de tus líneas`, a: 'Baja el uso de tus tarjetas a menos de 30% del límite.' },
    { k: 'Deuda vs ingreso', v: dti <= .2 ? 25 : dti >= .5 ? 0 : 25 * (.5 - dti) / .3, d: `Tus pagos de deuda son ${pct(dti)} del ingreso`, a: 'Liquida primero la deuda con mayor tasa para liberar flujo.' },
    { k: 'Fondo de emergencia', v: clamp(meses / 3, 0, 1) * 25, d: `Cubres ${meses.toFixed(1)} meses de gastos`, a: 'Junta 3 meses de gastos en una cuenta separada con rendimiento.' }
  ];
  const score = Math.round(c.reduce((s, x) => s + x.v, 0));
  return { score, c, acciones: c.slice().sort((a, b) => a.v - b.v).slice(0, 2).filter(x => x.v < 22), tasa, util, dti, meses };
}

/* Inversiones */
// Traspasos hacia/desde una inversión usan el id "inv:<id>" como cuenta destino u origen.
function aportesInv(i) {
  const k = 'inv:' + i.id;
  return S.mov.filter(t => t.tipo === 'transfer' && (t.destino === k || t.cuenta === k)).map(t => ({ fecha: t.fecha, monto: t.destino === k ? +t.monto : -t.monto }));
}
const aportadoInv = i => (+i.monto || 0) + aportesInv(i).reduce((s, a) => s + a.monto, 0);
function valorInversion(i) {
  const r = (+i.tasa || 0) / 100, crece = (m, f) => m * Math.pow(1 + r, Math.max(0, difDias(f || HOY(), HOY()) / 365));
  const ap = aportesInv(i);
  if (i.posiciones && i.posiciones.length) return i.posiciones.reduce((t, p) => t + (+p.valor || 0), 0) + (+i.efectivo || 0) + ap.filter(x => x.fecha > (i.fechaPos || '')).reduce((t, x) => t + x.monto, 0);
  if (i.valorReal !== undefined && i.valorReal !== '' && i.fechaValor) return +i.valorReal + ap.filter(a => a.fecha > i.fechaValor).reduce((s, a) => s + crece(a.monto, a.fecha), 0);
  return crece(+i.monto || 0, i.fecha) + ap.reduce((s, a) => s + crece(a.monto, a.fecha), 0);
}
function nombreCuenta(id) {
  if (!id) return '';
  if (String(id).startsWith('inv:')) { const i = S.inversiones.find(x => 'inv:' + x.id === id); return i ? i.nombre : 'Inversión'; }
  const a = cta(id); return a ? a.nombre : '';
}

/* Reporte del analista */
const PER = { semana: { n: 7, l: 'Semana' }, quincena: { n: 15, l: 'Quincena' }, mes: { n: 30, l: 'Mes' }, seis: { n: 182, l: '6 meses' }, rango: { n: 30, l: 'Fechas' } };
const HORMIGA = 150;
function reporte(k, a, b) {
  let n = PER[k].n, d2 = HOY(), d1 = addD(d2, -(n - 1));
  if (k === 'rango' && a && b) { d1 = a < b ? a : b; d2 = a < b ? b : a; n = difDias(d1, d2) + 1; }
  const p2 = addD(d1, -1), p1 = addD(p2, -(n - 1));
  const L = movRango(d1, d2), P = movRango(p1, p2), T = sumas(L), TP = sumas(P), C = porCat(L), CP = porCat(P);
  const gastoT = T.gas + T.int, factor = 30 / n;
  const cats = Object.entries(C).map(([c, v]) => ({ c, v, p: gastoT ? v / gastoT : 0, prev: CP[c] || 0, cambio: CP[c] ? v / CP[c] - 1 : null })).sort((a, b) => b.v - a.v);
  const H = [], plan = [];
  const ing = T.ing, tasa = ing ? (ing - gastoT) / ing : null;
  if (!L.length) H.push({ nivel: 'aviso', txt: 'No hay movimientos en este periodo. Registra tus gastos con el botón + para obtener un análisis.' });
  if (ing && gastoT > ing) H.push({ nivel: 'alerta', txt: `Gastaste ${$0(gastoT - ing)} más de lo que entró (${pct(gastoT / ing)} de tus ingresos).` });
  else if (tasa !== null && tasa < .1 && ing) H.push({ nivel: 'aviso', txt: `Solo te quedó ${pct(tasa)} de lo que entró. La meta sana es 20% o más.` });
  else if (tasa !== null && ing) H.push({ nivel: 'bien', txt: `Te quedó ${pct(tasa)} de lo que entró: ${$0(ing - gastoT)}.` });
  if (cats[0]) H.push({ nivel: cats[0].p > .35 ? 'aviso' : 'info', txt: `${catN(cats[0].c)} se llevó ${pct(cats[0].p)} de tus gastos (${$0(cats[0].v)}).` });
  for (const c of cats) if (c.cambio !== null && c.cambio > .25 && c.v - c.prev > 300 && c.c !== 'intereses') H.push({ nivel: 'aviso', txt: `${catN(c.c)} subió ${pct(c.cambio)} contra el periodo anterior (+${$0(c.v - c.prev)}).` });
  for (const c of cats) if (c.cambio !== null && c.cambio < -.2 && c.prev - c.v > 300) H.push({ nivel: 'bien', txt: `Bajaste ${catN(c.c)} ${pct(-c.cambio)} (−${$0(c.prev - c.v)}).` });
  const horm = L.filter(t => t.tipo === 'gasto' && t.monto <= HORMIGA && !['servicios', 'vivienda', 'salud', 'educacion'].includes(t.cat));
  const hT = horm.reduce((s, t) => s + t.monto, 0);
  if (horm.length >= 4 && (hT > 400 || (ing && hT / ing > .03))) H.push({ nivel: 'aviso', txt: `Gastos hormiga: ${horm.length} compras chicas (≤ ${$0(HORMIGA)}) suman ${$0(hT)}, unos ${$0(hT * factor)} al mes.` });
  if (T.int > 0) H.push({ nivel: 'alerta', txt: `Pagaste ${$0(T.int)} en intereses y comisiones. Es dinero que no te compró nada.` });
  const sal = saldos();
  for (const a of S.cuentas.filter(a => a.tipo === 'credito' && +a.limite)) { const u = (sal[a.id] || 0) / a.limite; if (u > .3) H.push({ nivel: u > .7 ? 'alerta' : 'aviso', txt: `${a.nombre} está al ${pct(u)} de su límite; arriba de 30% afecta tu historial en Buró.` }); }
  const subs = S.rec.filter(r => r.sus && r.tipo === 'gasto'), subsM = subs.reduce((s, r) => s + mensualizar(r), 0), im = ingresoMensual();
  if (subs.length) H.push({ nivel: im && subsM / im > .05 ? 'aviso' : 'info', txt: `Tienes ${subs.length} suscripciones por ${$0(subsM)} al mes (${$0(subsM * 12)} al año).` });
  const stream = subs.filter(r => /netflix|disney|hbo|max|prime|paramount|vix|star|apple_tv|crunchyroll/i.test(r.nombre));
  if (stream.length >= 3) H.push({ nivel: 'aviso', txt: `${stream.length} plataformas de streaming a la vez. Rota: deja una o dos y cambia cada mes.` });
  const finde = L.filter(t => t.tipo === 'gasto' && [0, 5, 6].includes(pd(t.fecha).getDay()) && !t.rec).reduce((s, t) => s + t.monto, 0);
  const vari = L.filter(t => t.tipo === 'gasto' && !t.rec).reduce((s, t) => s + t.monto, 0);
  if (vari > 1000 && finde / vari > .5) H.push({ nivel: 'aviso', txt: `${pct(finde / vari)} de tu gasto variable ocurre de viernes a domingo.` });
  const pm = presupMes();
  for (const p of pm) if (p.p >= 1) H.push({ nivel: 'alerta', txt: `Te pasaste del presupuesto de ${catN(p.c)}: ${$0(p.g)} de ${$0(p.lim)}.` });
  // Plan para los próximos días
  const dias = Math.min(n, 15), gd = gastoDiario();
  const prox = eventos(d2, addD(d2, dias)).filter(e => e.sale && !e.pagado);
  if (prox.length) plan.push(`En los próximos ${dias} días tienes ${prox.length} pago${prox.length === 1 ? "" : "s"} por ${$0(prox.reduce((s, e) => s + e.monto, 0))}: ${prox.slice(0, 4).map(e => `${e.n} (${fCorta(e.f)}, ${$0(e.monto)})`).join('; ')}.`);
  if (S.cuentas.some(a => a.tipo === 'debito')) plan.push(gd.diario > 0 ? `Para llegar a tu próxima nómina (${fLarga(gd.prox)}) puedes gastar hasta ${$0(gd.diario)} al día, ya descontando ${$0(gd.comp)} de pagos.` : `Tus pagos antes de la próxima nómina (${$0(gd.comp)}) superan tu saldo en débito. Prioriza tarjetas y préstamos; pospón gastos variables.`);
  if (horm.length >= 4) plan.push(`Pon un tope de ${$0(Math.max(100, hT * factor / 4 * .6))} por semana para antojos y cafés; ahorrarías unos ${$0(hT * factor * .4)} al mes.`);
  const top = cats.find(c => !['vivienda', 'intereses', 'educacion'].includes(c.c));
  if (top) plan.push(`Recorta 10% en ${catN(top.c)}: liberas ${$0(top.v * factor * .1)} al mes.`);
  if (T.int > 0) plan.push('Paga el total para no generar intereses (no solo el mínimo) en la fecha límite de cada tarjeta.');
  const ds = deudas(); if (ds.length) { const t = ds.slice().sort((a, b) => b.tasa - a.tasa)[0]; plan.push(`Cualquier peso extra va a ${t.nombre} (${t.tasa}% anual), tu deuda más cara.`); }
  const meta = S.metas.find(x => +x.ahorrado < +x.objetivo); if (meta && ing > gastoT) plan.push(`Manda ${$0((ing - gastoT) * .5 * factor)} al mes a tu meta "${meta.nombre}".`);
  const q = quincenas(new Date().getFullYear(), new Date().getMonth()); if (q.sug.length) plan.push(q.unico ? `Tienes pagos en la semana antes de tu cobro del día ${q.cobro}. Revisa "Fechas" para moverlos.` : `Tu ${q.pesada ? 'segunda' : 'primera'} quincena está más cargada (${pct(q.r[q.pesada])} del ingreso). Revisa "Fechas" para mover pagos.`);
  // Serie
  let serie = [];
  if (k === 'seis') serie = mesesAtras(5).concat([[mesIni(), HOY()]]).map(([a, b]) => { const s = sumas(movRango(a, b)); return { l: MESC[pd(a).getMonth()], g: s.gas + s.int, i: s.ing }; });
  else if (n > 62) for (let m = mesIni(d1); m <= d2; m = addM(m, 1)) { const x = m < d1 ? d1 : m, y = mesFin(m) > d2 ? d2 : mesFin(m), s = sumas(movRango(x, y)); serie.push({ l: MESC[pd(m).getMonth()], g: s.gas + s.int, i: s.ing }); }
  else for (let i = 0; i < n; i++) { const f = addD(d1, i), s = sumas(L.filter(t => t.fecha === f)); serie.push({ l: String(pd(f).getDate()), g: s.gas + s.int, i: s.ing }); }
  return { k, n, d1, d2, p1, p2, T, TP, gastoT, cats, H, plan, serie, horm: { n: horm.length, t: hT }, tasa };
}
function presupMes() {
  const C = porCat(movRango(mesIni(), HOY()));
  return Object.entries(S.presup).filter(([, v]) => +v > 0).map(([c, lim]) => ({ c, lim: +lim, g: C[c] || 0, p: (C[c] || 0) / +lim })).sort((a, b) => b.p - a.p);
}
function inflacion() {
  const M = mesesAtras(6).map(([a, b]) => porCat(movRango(a, b)));
  const tiene = M.filter(x => Object.keys(x).length).length;
  const cs = ['super', 'gasolina', 'servicios', 'comida', 'transporte', 'vivienda'];
  const avg = (arr, c) => arr.reduce((s, x) => s + (x[c] || 0), 0) / arr.length;
  const rows = cs.map(c => { const a = avg(M.slice(0, 3), c), b = avg(M.slice(3), c); return { c, antes: a, ahora: b, cambio: a ? b / a - 1 : null }; }).filter(r => r.antes || r.ahora);
  const tA = rows.reduce((s, r) => s + r.antes, 0), tB = rows.reduce((s, r) => s + r.ahora, 0);
  return { rows, total: tA ? tB / tA - 1 : null, meses: tiene };
}
function deducibles(y = new Date().getFullYear()) {
  const L = S.mov.filter(t => t.ded && t.fecha.startsWith(String(y)) && t.tipo !== 'ingreso');
  const m = {}; L.forEach(t => m[t.cat] = (m[t.cat] || 0) + t.monto);
  return { L, porCat: m, total: L.reduce((s, t) => s + t.monto, 0) };
}
function wrapped() {
  const ini = addM(mesIni(), -1), fin = mesFin(ini), L = movRango(ini, fin);
  if (L.length < 3) return null;
  const T = sumas(L), C = porCat(L), CP = porCat(movRango(addM(ini, -1), mesFin(addM(ini, -1))));
  const pagada = L.filter(t => t.tipo === 'transfer' && esDeuda(cta(t.destino))).reduce((s, t) => s + t.monto, 0);
  const dif = Object.keys({ ...C, ...CP }).map(c => ({ c, d: (C[c] || 0) - (CP[c] || 0) })).filter(x => x.c !== 'intereses').sort((a, b) => a.d - b.d);
  const logros = [];
  const tasa = T.ing ? T.neto / T.ing : 0;
  if (tasa >= .2) logros.push('Ahorraste 20% o más'); else if (tasa >= .1) logros.push('Ahorraste más de 10%');
  if (!T.int) logros.push('Cero intereses pagados');
  if (pagada > 0) logros.push(`Abonaste ${$0(pagada)} a deudas`);
  const dReg = new Set(L.map(t => t.fecha)).size; if (dReg >= 20) logros.push(`Registraste ${dReg} días del mes`);
  const pres = Object.entries(S.presup).filter(([c, v]) => +v > 0 && (C[c] || 0) <= +v).length; if (pres) logros.push(`${pres} presupuestos cumplidos`);
  return { key: ini.slice(0, 7), mes: MESES[pd(ini).getMonth()], T, tasa, pagada, mejor: dif[0] && dif[0].d < 0 ? dif[0] : null, peor: dif.length && dif[dif.length - 1].d > 0 ? dif[dif.length - 1] : null, logros, top: Object.entries(C).sort((a, b) => b[1] - a[1])[0] };
}

/* Nómina México (aprox. tablas mensuales ISR 2025, art. 96 LISR) */
const ISR = [[0.01, 0, .0192], [746.05, 14.32, .064], [6332.06, 371.83, .1088], [11128.02, 893.63, .16], [12935.83, 1182.88, .1792], [15487.72, 1640.18, .2136], [31236.50, 5004.12, .2352], [49233.01, 9236.89, .30], [93993.91, 22665.17, .32], [125325.21, 32691.18, .34], [375975.62, 117912.32, .35]];
const UMA = 113.14;
function isrMensual(b) { let r = ISR[0]; for (const x of ISR) if (b >= x[0]) r = x; return Math.max(0, r[1] + (b - r[0]) * r[2]); }
function nomina(bruto) {
  const isr = isrMensual(bruto), sub = bruto <= 10171 ? Math.min(isr, UMA * 30.4 * .138) : 0, imss = bruto * .0275;
  return { bruto, isr, sub, imss, neto: bruto - isr + sub - imss };
}
function aguinaldo(bruto, dias = 15) { const g = bruto / 30 * dias, ex = UMA * 30, grav = Math.max(0, g - ex); const isr = isrMensual(bruto + grav) - isrMensual(bruto); return { bruto: g, isr, neto: g - isr }; }
const diasVacaciones = anios => anios < 1 ? 12 : anios <= 5 ? 10 + 2 * Math.ceil(anios) : 20 + 2 * Math.ceil((anios - 5) / 5);
function finiquito(bruto, anios, diasAnio, diasPend) {
  const dia = bruto / 30, ag = dia * 15 * diasAnio / 365, vac = dia * diasVacaciones(anios) * diasAnio / 365, prima = vac * .25, sal = dia * diasPend;
  return { sal, ag, vac, prima, total: sal + ag + vac + prima };
}

/* Lectura de tickets (texto que devuelve el OCR) */
const MARCAS = [
  [/oxxo\s*gas/, 'OXXO Gas', 'gasolina'], [/pemex/, 'Pemex', 'gasolina'], [/g\s*500/, 'G500', 'gasolina'], [/shell/, 'Shell', 'gasolina'], [/mobil/, 'Mobil', 'gasolina'], [/arco\b/, 'Arco', 'gasolina'], [/gasolinera|estacion de servicio/, 'Gasolinera', 'gasolina'],
  [/burger\s*k|whopper|king\s*pollo/, 'Burger King', 'comida'], [/big\s*mac|mc\s*flurry|mc\s*trio|cajita feliz/, "McDonald's", 'comida'], [/frappuccino/, 'Starbucks', 'comida'], [/mc\s*donald/, "McDonald's", 'comida'], [/\bkfc\b|kentucky/, 'KFC', 'comida'], [/starbucks/, 'Starbucks', 'comida'], [/domino/, "Domino's", 'comida'], [/little\s*caesar/, 'Little Caesars', 'comida'], [/carl.?s\s*jr/, "Carl's Jr", 'comida'], [/subway/, 'Subway', 'comida'], [/\bvips\b/, 'Vips', 'comida'], [/sanborns/, 'Sanborns', 'comida'], [/\btoks\b/, 'Toks', 'comida'], [/italian\s*coffee/, 'Italian Coffee', 'comida'], [/cafe\s*punta\s*del\s*cielo/, 'Punta del Cielo', 'comida'], [/wings\s*army/, 'Wings Army', 'comida'], [/pizza\s*hut/, 'Pizza Hut', 'comida'], [/popeyes/, 'Popeyes', 'comida'], [/el\s*pollo\s*loco/, 'El Pollo Loco', 'comida'],
  [/farmacias?\s*guadalajara/, 'Farmacias Guadalajara', 'salud'], [/similares/, 'Farmacias Similares', 'salud'], [/del\s*ahorro/, 'Farmacias del Ahorro', 'salud'], [/benavides/, 'Farmacias Benavides', 'salud'], [/san\s*pablo/, 'Farmacia San Pablo', 'salud'], [/yza\b/, 'Farmacias Yza', 'salud'],
  [/cinepolis/, 'Cinépolis', 'entretenimiento'], [/cinemex/, 'Cinemex', 'entretenimiento'],
  [/liverpool/, 'Liverpool', 'compras'], [/coppel/, 'Coppel', 'compras'], [/elektra/, 'Elektra', 'compras'], [/home\s*depot/, 'Home Depot', 'compras'], [/palacio\s*de\s*hierro/, 'Palacio de Hierro', 'compras'], [/suburbia/, 'Suburbia', 'compras'], [/sears/, 'Sears', 'compras'], [/zara\b/, 'Zara', 'compras'], [/office\s*depot/, 'Office Depot', 'compras'], [/best\s*buy/, 'Best Buy', 'compras'], [/miniso/, 'Miniso', 'compras'], [/del\s*sol\b/, 'Del Sol', 'compras'],
  [/oxxo/, 'OXXO', 'super'], [/7\s*-?\s*eleven|seven\s*eleven|7\s*eleven/, '7-Eleven', 'super'], [/circle\s*k/, 'Circle K', 'super'], [/\bextra\b.*tienda|tiendas?\s*extra/, 'Tiendas Extra', 'super'], [/kiosko/, 'Kiosko', 'super'], [/six\b.*tienda|tiendas?\s*six/, 'Six', 'super'],
  [/bodega\s*aurrera|aurrera/, 'Bodega Aurrera', 'super'], [/wal\s*-?\s*mart/, 'Walmart', 'super'], [/soriana/, 'Soriana', 'super'], [/chedraui/, 'Chedraui', 'super'], [/\bh\s*-?\s*e\s*-?\s*b\b/, 'HEB', 'super'], [/costco/, 'Costco', 'super'], [/sam.?s\s*club|\bsams\b/, "Sam's Club", 'super'], [/la\s*comer|fresko|city\s*market|sumesa/, 'La Comer', 'super'], [/superama/, 'Superama', 'super'], [/calimax/, 'Calimax', 'super'], [/alsuper/, 'Alsuper', 'super'], [/casa\s*ley|\bley\b/, 'Casa Ley', 'super'], [/merco\b/, 'Merco', 'super'], [/smart\b/, 'S-Mart', 'super']
];
const MES_TK = { ene: 1, jan: 1, feb: 2, mar: 3, abr: 4, apr: 4, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12, dec: 12 };
function parseTicket(txt) {
  const lines = String(txt || '').split(/\n/).map(s => s.trim()).filter(Boolean);
  const nums = s => (s.replace(/\s/g, '').match(/\$?\d{1,3}(?:[,.]\d{3})*[.,]\d{2}(?!\d)|\$?\d+[.,]\d{2}(?!\d)/g) || []).map(x => parseFloat(x.replace('$', '').replace(/[,.](?=\d{3}(\D|$))/g, '').replace(',', '.'))).filter(n => n > 0 && n < 100000);
  // 1) Total: cada monto suma puntos según la línea donde aparece y cuántas veces se repite
  const cand = new Map(), add = (v, x) => cand.set(v, (cand.get(v) || 0) + x), veces = new Map(), suma = new Set();
  for (const l of lines) {
    const n = norm(l).replace(/0(?=[a-z])|(?<=[a-z])0/g, 'o');
    const v = nums(l); if (!v.length) continue;
    if (/cambio|efectivo|recibido|su pago|ahorr|descuento|desc\.|i\.?v\.?a|ieps|puntos|propina sugerida|articulos|piezas|\bcant\b/.test(n) && !/total a pagar/.test(n)) continue;
    const p = /sub\s*-?\s*t[o0]ta[l1i]/.test(n) ? 3 : /t[o0]ta[l1i]|a pagar|importe total/.test(n) ? 8 : /pagad[oa]|monto|importe|venta/.test(n) ? 6 : /visa|master|amex|debito|credito|tarjeta|tdd|tdc|banamex|bbva|santander|banorte/.test(n) ? 6 : 0;
    v.forEach((x, k) => { add(x, 1 + (k === v.length - 1 ? p : p / 3)); veces.set(x, (veces.get(x) || 0) + 1); });
  }
  // Si un monto es la suma de los productos que aparecen antes, casi seguro es el total.
  { const vistos = []; for (const l of lines) { const v = nums(l); if (!v.length) continue; const last = v[v.length - 1], tot = Math.round(vistos.reduce((a, b) => a + b, 0) * 100) / 100;
    if (vistos.length >= 2 && Math.abs(tot - last) < .015) { add(last, 8); suma.add(last); } else if (!cand.has(last) || cand.get(last) < 3) vistos.push(last); } }
  // "$331" a veces se lee "5331" u "8331": si el número sin su primer dígito también aparece, gana ese.
  for (const [v, sc] of [...cand]) { const e = String(Math.floor(v)); if (e.length >= 3 && /^[58]/.test(e)) { const w = Math.round((v - +e[0] * 10 ** (e.length - 1)) * 100) / 100; if (cand.has(w)) { add(w, sc); veces.set(w, (veces.get(w) || 0) + (veces.get(v) || 0)); cand.delete(v); } } }
  const cands = [...cand].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const monto = cands.length ? cands[0][0] : 0;
  // 2) Tienda: marcas conocidas; si no, la primera línea con letras que no sea publicidad
  const todo = norm(lines.join(' ')), junto = todo.replace(/[^a-z0-9]/g, '');
  let tienda = '', cat = '';
  for (const [re, nombre, c] of MARCAS) if (re.test(todo) || re.test(junto)) { tienda = nombre; cat = c; break; }
  if (!tienda) {
    const pistas = [['comida', /papas|pepsi|coca|refresco|sandwich|hamburguesa|combo|comedor|para llevar|mesero|propina|alsea|restaurant/], ['gasolina', /litros|\blts?\b|magna|premium|diesel/], ['salud', /farmacia|medicamento|tabletas|capsulas|\bmg\b/], ['super', /abarrotes|\bkg\b|\bpza\b|leche|huevo|tortilla|despensa/]];
    const h = pistas.find(([, re]) => re.test(todo)); cat = h ? h[0] : categorizar(todo, 'gasto');
    tienda = cat && cat !== 'otros' ? 'Ticket de ' + catN(cat).toLowerCase() : 'Ticket';
  }
  // 3) Fecha del ticket (solo si es razonable: últimos 4 meses)
  let fecha = '';
  const ok = (y, m, d) => { y = y < 100 ? 2000 + y : y; if (m < 1 || m > 12 || d < 1 || d > 31) return ''; const f = `${y}-${pad(m)}-${pad(d)}`; return f <= HOY() && f >= addD(HOY(), -120) ? f : ''; };
  const t = norm(lines.join('\n'));
  const pats = [
    [/(20\d{2})[-\/.](\d{1,2})[-\/.](\d{1,2})/g, m => ok(+m[1], +m[2], +m[3])],
    [/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/g, m => ok(+m[3], +m[2], +m[1])],
    [/\b(\d{1,2})[\s\/\-.]*(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic|jan|apr|aug|dec)[a-z]*\.?[\s\/\-.']*(\d{2,4})\b/g, m => ok(+m[3], MES_TK[m[2]], +m[1])],
    [/\b(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic|jan|apr|aug|dec)[a-z]*\.?\s*(\d{1,2})[\s,'’\/\-]+(\d{2,4})\b/g, m => ok(+m[3], MES_TK[m[1]], +m[2])]
  ];
  for (const [re, f] of pats) { let m; while (!fecha && (m = re.exec(t))) fecha = f(m); if (fecha) break; }
  return { monto, cands, veces, suma, tienda, marca: !!MARCAS.find(m => m[1] === tienda), cat: cat || categorizar(tienda, 'gasto'), fecha };
}

/* Lectura de capturas del portafolio (GBM y similares) */
function parsePortafolio(txt) {
  const L = String(txt || '').split(/\n/).map(x => x.trim()).filter(Boolean), pos = [];
  const esPal = t => /^[A-Z][A-Z0-9&]*\*?$/.test(t), esSerie = t => /^[A-Z0-9]{1,2}$/.test(t);
  L.forEach((l, k) => {
    const m = l.match(/\$\s?([\d,]+\.\d{2})\s?M?X?N?/i); if (!m) return;
    if (/%/.test(l.slice(0, m.index))) return;
    const valor = parseFloat(m[1].replace(/,/g, '')); if (!(valor > 0)) return;
    let tk = l.slice(0, m.index).split(/\s+/).filter(Boolean);
    while (tk.length && /^[•*·e.:x★_]+$/.test(tk[tk.length - 1])) tk.pop();
    if (!tk.length || !/^\d+([.,]\d+)?$/.test(tk[tk.length - 1])) return;
    const cantidad = parseFloat(tk.pop().replace(',', '.'));
    while (tk.length && /^[•*·x★_]+$/.test(tk[tk.length - 1])) tk.pop();
    if (!tk.length) return;
    let u = tk[tk.length - 1].replace(/_\*$/, ''), ticker = '';
    if (esSerie(u) && tk.length > 1 && esPal(tk[tk.length - 2]) && tk[tk.length - 2].length >= 2) ticker = tk[tk.length - 2] + ' ' + u;
    else if (esPal(u) && u.replace('*', '').length >= 1 && !/^\d+$/.test(u)) ticker = u;
    if (!ticker) return;
    let nombre = (L[k + 1] || '').replace(/\s+\S{0,2}\s*[-+]?\d+[.,]\d+\s?%.*$/, '').replace(/\.{2,}.*$/, '').trim();
    while (/^\S+\s/.test(nombre) && !/^[A-Z0-9&.,]{2,}$/.test(nombre.split(' ')[0])) nombre = nombre.replace(/^\S+\s+/, '');
    if (/\$|%|actualizada|estimaci/i.test(nombre) || nombre.replace(/[^A-Za-z]/g, '').length < 5) nombre = '';
    pos.push({ ticker, nombre: nombre.slice(0, 40), cantidad, valor });
  });
  const f = String(txt).match(/(\d{2})\/(\d{2})\/(20\d{2})/);
  return { pos, fecha: f ? `${f[3]}-${f[2]}-${f[1]}` : '' };
}
// Mercado de capitales (BMV y SIC): lunes a viernes de 8:30 a 15:00, hora de CDMX.
function mercado(now = new Date()) {
  const P = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(now).map(x => [x.type, x.value]));
  const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(P.weekday), h = +P.hour % 24, mi = +P.minute, min = h * 60 + mi, habil = dow >= 1 && dow <= 5;
  const hoy = `${P.year}-${P.month}-${P.day}`, abierto = habil && min >= 510 && min < 900;
  let f = hoy; if (!habil || min < 900) { do { f = addD(f, -1); } while ([0, 6].includes(pd(f).getDay())); }
  return { abierto, hoy, fechaCierre: f, hora: `${h}:${pad(mi)}` };
}
function fijarCierre(i, fecha) {
  const valor = (i.posiciones || []).reduce((t, p) => t + (+p.valor || 0), 0) + (+i.efectivo || 0);
  i.cierres = (i.cierres || []).filter(c => c.fecha !== fecha); i.cierres.push({ fecha, valor, pos: (i.posiciones || []).map(p => [p.ticker, +p.valor || 0]) });
  i.cierres.sort((a, b) => a.fecha < b.fecha ? -1 : 1); if (i.cierres.length > 400) i.cierres = i.cierres.slice(-400);
  i.fechaPos = fecha; i.vivo = null;
}
function variacion(i) { const c = i.cierres || []; if (c.length < 2) return null; const a = c[c.length - 2], b = c[c.length - 1]; return { de: a.fecha, a: b.fecha, dif: b.valor - a.valor, pct: a.valor ? b.valor / a.valor - 1 : 0 }; }
const tickerKey = t => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

/* Datos de ejemplo */
function ejemplo() {
  S = base(); S.inicio = true; S.ejemplo = true; invalidar();
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ri = (a, b) => Math.round(a + rnd() * (b - a));
  const A = o => { const a = { id: uid(), base: 0, ...o }; S.cuentas.push(a); return a.id; };
  const deb = A({ tipo: 'debito', nombre: 'Débito nómina' });
  const aho = A({ tipo: 'debito', nombre: 'Cuenta de ahorro' });
  const oro = A({ tipo: 'credito', nombre: 'Tarjeta Oro', limite: 40000, corte: 5, pago: 25, tasa: 56 });
  const dig = A({ tipo: 'credito', nombre: 'Tarjeta Digital', limite: 15000, corte: 12, pago: 2, tasa: 68 });
  const pre = A({ tipo: 'prestamo', nombre: 'Préstamo personal', tasa: 32, pagoMensual: 2650, pago: 28, montoOriginal: 60000 });
  const ini = addM(mesIni(), -6), hoy = HOY();
  const R = (o) => S.rec.push({ id: uid(), auto: true, ultimo: addD(ini, -1), freq: 'mensual', tipo: 'gasto', ...o });
  R({ nombre: 'Nómina', tipo: 'ingreso', monto: 14500, cat: 'nomina', cuenta: deb, freq: 'quincenal', dia: 15, dia2: 30 });
  R({ nombre: 'Renta', monto: 8500, cat: 'vivienda', cuenta: deb, dia: 1 });
  R({ nombre: 'Internet', monto: 599, cat: 'servicios', cuenta: deb, dia: 10 });
  R({ nombre: 'Celular', monto: 349, cat: 'servicios', cuenta: oro, dia: 20 });
  R({ nombre: 'Gimnasio', monto: 650, cat: 'suscripciones', cuenta: deb, dia: 3, sus: true });
  R({ nombre: 'Netflix', monto: 299, cat: 'suscripciones', cuenta: dig, dia: 8, sus: true });
  R({ nombre: 'Disney+', monto: 219, cat: 'suscripciones', cuenta: dig, dia: 8, sus: true });
  R({ nombre: 'HBO Max', monto: 199, cat: 'suscripciones', cuenta: dig, dia: 16, sus: true });
  R({ nombre: 'Spotify', monto: 129, cat: 'suscripciones', cuenta: dig, dia: 14, sus: true });
  procesarRec();
  const M = (fecha, tipo, monto, cat, cuenta, nota, extra) => S.mov.push({ id: uid(), fecha, tipo, monto, cat, cuenta, nota, ...extra });
  const T = (fecha, monto, cuenta, destino, nota) => S.mov.push({ id: uid(), fecha, tipo: 'transfer', monto, cuenta, destino, nota });
  const cafes = ['Café', 'Starbucks', 'Café y pan', 'Antojo OXXO'], comidas = ['Tacos', 'Comida con amigos', 'Sushi', 'Uber Eats', 'Torta', 'Pizza'];
  for (let f = ini; f <= hoy; f = addD(f, 1)) {
    const d = pd(f), dow = d.getDay(), dd = d.getDate(), ago = difDias(f, hoy);
    if (rnd() < .55) M(f, 'gasto', ri(45, 85), 'comida', rnd() < .6 ? dig : deb, cafes[ri(0, 3)]);
    if (rnd() < (dow >= 5 || dow === 0 ? .6 : .22)) M(f, 'gasto', ri(140, 520), 'comida', dig, comidas[ri(0, 5)]);
    if (rnd() < .3) M(f, 'gasto', ri(65, 190), 'transporte', deb, 'Uber');
    if (dow === 6) M(f, 'gasto', ri(900, 1700) * (ago < 75 ? 1.12 : 1), 'super', oro, 'Súper semanal');
    if (dow === 1) M(f, 'gasto', ri(700, 880) * (ago < 75 ? 1.08 : 1), 'gasolina', oro, 'Gasolina');
    if (dow === 5 && rnd() < .55) M(f, 'gasto', ri(250, 900), 'entretenimiento', dig, rnd() < .5 ? 'Cine' : 'Bar');
    if (rnd() < .07) M(f, 'gasto', ri(300, 1900), 'compras', oro, rnd() < .5 ? 'Amazon' : 'Ropa');
    if (rnd() < .025) M(f, 'gasto', ri(450, 900), 'salud', deb, rnd() < .5 ? 'Consulta médica' : 'Dentista', { ded: true });
    if (rnd() < .03) M(f, 'gasto', ri(150, 420), 'cuidado', deb, 'Corte de pelo');
    if (dd === 25) T(f, 9000, deb, oro, 'Pago Tarjeta Oro');
    if (dd === 2) T(f, 3600, deb, dig, 'Pago Tarjeta Digital');
    if (dd === 28) T(f, 2650, deb, pre, 'Pago préstamo');
    if (dd === 16 || dd === 1) T(f, 1500, deb, aho, 'Ahorro quincenal');
    if (dd === 6 && ago < 70) M(f, 'interes', ri(320, 460), 'intereses', oro, 'Intereses Tarjeta Oro');
  }
  const fl = addM(hoy, -2); M(fl, 'ingreso', 3500, 'extra', deb, 'Proyecto freelance');
  const lap = addM(mesIni(), -4); M(addD(lap, 9), 'gasto', 18000, 'compras', oro, 'Laptop a 12 MSI', { msi: 'm1' });
  S.msi.push({ id: 'm1', cuenta: oro, desc: 'Laptop', total: 18000, meses: 12, inicio: lap.slice(0, 7) });
  invalidar();
  ajustarSaldo(deb, 7850); ajustarSaldo(aho, 18500); ajustarSaldo(oro, 21400); ajustarSaldo(dig, 3950); ajustarSaldo(pre, 38300);
  S.metas = [{ id: uid(), nombre: 'Fondo de emergencia', objetivo: 75000, ahorrado: 18500 }, { id: uid(), nombre: 'Viaje a Oaxaca', objetivo: 20000, ahorrado: 6000, fecha: addM(hoy, 5) }];
  S.compartidos = [{ id: uid(), persona: 'Ana', monto: 650, concepto: 'Cena de cumpleaños', fecha: addD(hoy, 3) }, { id: uid(), persona: 'Luis', monto: -1200, concepto: 'Boletos del concierto', fecha: addD(hoy, 10) }];
  S.inversiones = [{ id: uid(), nombre: 'CETES 28 días', tipo: 'CETES', monto: 10000, tasa: 7, fecha: addM(hoy, -5) }];
  S.deseos = [{ id: uid(), nombre: 'Audífonos inalámbricos', precio: 4500, fecha: new Date(Date.now() - 30 * 36e5).toISOString() }, { id: uid(), nombre: 'Silla de oficina', precio: 6800, fecha: new Date(Date.now() - 80 * 36e5).toISOString() }];
  S.presup = { comida: 3500, entretenimiento: 1500, compras: 2500, transporte: 2000, super: 6500 };
  S.recordatorios = [{ id: uid(), titulo: 'Renovar seguro del auto', fecha: addD(hoy, 18), monto: 7800 }];
  S.reto52 = { base: 50, marcadas: Array.from({ length: 20 }, (_, i) => i + 1) };
  S.ajustes.ultimaCuenta = deb;
  invalidar();
  return S;
}

return { esDeuda, esFondo, mercado, fijarCierre, variacion, parsePortafolio, tickerKey, aportesInv, aportadoInv, nombreCuenta, parseTicket, pad, iso, pd, HOY, addD, addM, diasMes, clampDia, difDias, MESES, MESC, DIAS, $m, $0, pct, esc, norm, uid, fCorta, fLarga, clamp, CG, CI, CAT, catN, categorizar, esIngresoTexto, cargar, guardar, set, get S() { return S; }, invalidar, cta, saldos, ajustarSaldo, totales, movRango, sumas, porCat, mesIni, mesFin, mesesAtras, promMensual, mensualizar, ingresoMensual, msiInfo, msiDe, pagoNoInt, partirPago, paramPrest, pagoMin, ocurr, procesarRec, eventos, saturacion, nivelSat, quincenas, proxNomina, gastoDiario, deudas, simDeuda, salud, valorInversion, PER, HORMIGA, reporte, presupMes, inflacion, deducibles, wrapped, nomina, aguinaldo, finiquito, diasVacaciones, UMA, ejemplo, base, KEY };
})();
