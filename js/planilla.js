/* Automatización financiera: quita repetidos, corrige formatos, aparta lo incompleto y suma por mes. El cálculo es real. */
{
  const { $, $$, pausa, soles } = RL, raiz = $('#demo-planilla');
  const base = [['MV-006', 'Marzo', 'S/ 4,015.00'], ['MV-001', 'Enero', '1250.00'], ['MV-003', 'Febrero', '1890'], ['MV-005', 'Marzo', ''], ['MV-008', 'abril', '2750'], ['MV-003', 'Febrero', '1890'], ['MV-002', ' enero', 'S/ 2,480.50'], ['MV-007', 'MARZO', '960.75'], ['MV-004', 'Febrero', '3120.00']];
  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  raiz.innerHTML = `<div class="demo-cabeza"><b>Gastos del periodo</b><small>Datos de ejemplo</small></div><div class="plan"><div><table><thead><tr><th scope="col">Código</th><th scope="col">Mes</th><th scope="col">Monto</th></tr></thead><tbody></tbody></table><div class="plan-botones"><button class="boton" type="button" id="plan-ir">Limpiar y sumar</button><button class="boton suave" type="button" id="plan-otra">Volver a empezar</button></div></div><div class="plan-rep"><p class="plan-total" id="plan-total" role="status">Sin reporte todavía</p><div class="plan-barras" id="plan-barras"></div><p id="plan-nota">Hay filas repetidas, montos mal escritos y un dato que falta. Puedes cambiar cualquier celda.</p></div></div>`;
  const cuerpo = $('tbody', raiz), ir = $('#plan-ir'), total = $('#plan-total'), nota = $('#plan-nota'), zona = $('#plan-barras'), inicial = nota.textContent; let turno = 0;
  const filas = () => { cuerpo.innerHTML = base.map((_, k) => `<tr>${['Código', 'Mes', 'Monto'].map((n) => `<td><input aria-label="${n}, fila ${k + 1}" autocomplete="off" spellcheck="false"></td>`).join('')}</tr>`).join(''); [...cuerpo.rows].forEach((r, k) => $$('input', r).forEach((x, j) => { x.value = base[k][j]; })); };
  const monto = (t) => { const s = t.replace(/S\/\.?|[,\s]/gi, ''); return s === '' || Number.isNaN(Number(s)) || Number(s) < 0 ? NaN : Number(s); }, mes = (t) => { const s = t.trim().toLowerCase(), m = s === 'septiembre' ? 'Setiembre' : s.charAt(0).toUpperCase() + s.slice(1); return meses.includes(m) ? m : ''; };
  async function limpia() {
    const mio = ++turno, sigue = () => mio === turno; ir.disabled = true; zona.innerHTML = '';
    const datos = [...cuerpo.rows].map((tr) => { tr.className = ''; const [a, b, c] = $$('input', tr); return { tr, a, b, c, cod: a.value.trim().toUpperCase(), mes: mes(b.value), monto: monto(c.value), va: true }; }), vistos = new Set(); let rep = 0, vac = 0, arr = 0;
    nota.textContent = 'Buscando filas repetidas…'; for (const d of datos) { const k = [d.cod, d.mes, d.monto].join('|'); if (d.cod && vistos.has(k)) { d.va = false; rep++; d.tr.className = 'repetida'; } vistos.add(k); }
    await pausa(560); if (!sigue()) return; nota.textContent = 'Corrigiendo meses y montos…';
    for (const d of datos.filter((x) => x.va)) { if (!d.mes || Number.isNaN(d.monto)) { d.va = false; vac++; d.tr.className = 'vacia'; if (!d.c.value.trim()) d.c.placeholder = 'Sin monto'; continue; } if (d.b.value !== d.mes || /[^\d.]/.test(d.c.value)) { arr++; d.tr.className = 'bien'; await pausa(110); if (!sigue()) return; } d.a.value = d.cod; d.b.value = d.mes; d.c.value = d.monto.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    await pausa(520); if (!sigue()) return;
    const buenas = datos.filter((d) => d.va).sort((p, q) => meses.indexOf(p.mes) - meses.indexOf(q.mes) || p.cod.localeCompare(q.cod)), malas = datos.filter((d) => !d.va); RL.mueve(datos.map((d) => d.tr), () => cuerpo.append(...buenas.map((d) => d.tr), ...malas.map((d) => d.tr)), 560);
    const suma = new Map(); buenas.forEach((d) => suma.set(d.mes, (suma.get(d.mes) || 0) + d.monto)); const v = [...suma.values()], t = v.reduce((a, b) => a + b, 0), max = Math.max(...v);
    await pausa(320); if (!sigue()) return; ir.disabled = false;
    if (!t) { total.textContent = 'Sin datos que sumar'; nota.textContent = 'No quedó ninguna fila con mes y monto válidos. Escribe al menos una y vuelve a intentar.'; return; }
    zona.innerHTML = [...suma].map(([m, x], i) => `<div><i style="--h:${x / max};--i:${i}"${x === max ? ' class="max"' : ''}></i><span>${m}</span><b>${soles(x).slice(3)}</b></div>`).join('');
    const s = (n, u, p) => `${n} ${n === 1 ? u : p}`; nota.textContent = `${s(rep, 'fila repetida', 'filas repetidas')}, ${s(arr, 'corregida', 'corregidas')} y ${vac ? s(vac, 'apartada porque le falta un dato', 'apartadas porque les falta un dato') : 'ninguna apartada'}.`;
    if (RL.quieto) { total.textContent = 'Total ' + soles(t); return; } const t0 = performance.now(); (function paso(n) { if (!sigue()) return; const e = Math.min(1, Math.max(0, (n - t0) / 1000)); total.textContent = 'Total ' + soles(t * (1 - (1 - e) ** 4)); if (e < 1) requestAnimationFrame(paso); })(t0);
  }
  ir.onclick = limpia; $('#plan-otra').onclick = () => { turno++; ir.disabled = false; filas(); zona.innerHTML = ''; total.textContent = 'Sin reporte todavía'; nota.textContent = inicial; };
  cuerpo.addEventListener('input', (e) => { e.target.closest('tr').className = ''; }); cuerpo.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); limpia(); } }); filas();
}
