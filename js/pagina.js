const RL = {};
{
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)], raiz = document.documentElement;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, chico = matchMedia('(max-width: 899px)');
  Object.assign(RL, { $, $$, quieto, ico: (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`, pausa: (ms) => new Promise((r) => setTimeout(r, quieto ? Math.min(ms, 60) : ms)), soles: (n) => 'S/ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) });
  const caja = $('#aviso'); let reloj = 0;
  RL.aviso = (t) => { caja.textContent = t; caja.classList.add('ver'); clearTimeout(reloj); reloj = setTimeout(() => caja.classList.remove('ver'), 3600); };
  RL.calla = () => caja.classList.remove('ver');
  RL.copia = async (t, ok) => {
    try { await navigator.clipboard.writeText(t); RL.aviso(ok); } catch { const a = document.createElement('textarea'); a.value = t; a.className = 'oculto'; document.body.append(a); a.select(); const bien = document.execCommand('copy'); a.remove(); RL.aviso(bien ? ok : 'El navegador no dejó copiar. Selecciona el texto y cópialo a mano.'); }
  };
  RL.mueve = (filas, cambio, ms = 480) => { const antes = new Map(filas.map((f) => [f, f.getBoundingClientRect().top])); cambio(); if (quieto) return; let k = 0; for (const [f, a] of antes) { const y = a - f.getBoundingClientRect().top; if (f.isConnected && Math.abs(y) > 1) f.animate([{ transform: `translateY(${y}px)` }, { transform: 'none' }], { duration: ms, delay: k++ * 24, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'backwards' }); } };

  /* ---------- entradas ---------- */
  $$('.pru-cabeza>*,.pru-indice button,.pru-mesa,.otros-cabeza>*,.ot-lista,.hab-cabeza>*,.hab-lista,.hab-uso,.enc-pide>*,.enc-sale,.experiencia>h2,.puesto figure,.puesto>div>*,.for-cabeza,.idiomas li,.carrera,.con-texto>*,.contacto form>*,.pie-nombre,.pie-fila>*,html:not(.con-escena) .fija').forEach((e) => { e.classList.add('entra'); e.style.setProperty('--d', Math.min(5, [...e.parentElement.children].indexOf(e)) * 70 + 'ms'); });
  const ve = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vio'); ve.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' }); $$('.entra').forEach((e) => ve.observe(e));

  /* ---------- barra ---------- */
  const barra = $('#barra'), abre = $('.abre-menu'); let y0 = scrollY;
  const cierra = () => { barra.classList.remove('abierta'); abre.setAttribute('aria-expanded', 'false'); };
  abre.onclick = () => abre.setAttribute('aria-expanded', String(barra.classList.toggle('abierta')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && barra.classList.contains('abierta')) { cierra(); abre.focus(); } });
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) < 6) return; barra.classList.toggle('fuera', y > y0 && y > 140 && !barra.classList.contains('abierta')); barra.classList.toggle('con-fondo', y > sec.offsetHeight - innerHeight * 1.15); y0 = y; }, { passive: true });
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const d = $(a.getAttribute('href')); if (!d) return; e.preventDefault(); cierra(); if (a.dataset.demo) RL.demo(+a.dataset.demo); if (a.dataset.motivo) RL.motivo(a.dataset.motivo); const paso = cuadros.indexOf(d); if (paso > 0) { RL.irAPaso(paso); history.replaceState(null, '', a.getAttribute('href')); return; } const lejos = Math.abs(d.getBoundingClientRect().top) > innerHeight * 3; d.scrollIntoView({ behavior: quieto || lejos ? 'instant' : 'smooth' }); history.replaceState(null, '', a.getAttribute('href')); if (a.classList.contains('saltar')) { d.tabIndex = -1; d.focus({ preventScroll: true }); } });

  /* ---------- escena 3D ---------- */
  const cuadros = $$('.cuadro'), guia = $('#guia'), sec = $('.escenario'), U = cuadros.length - 1, PASOS = U + 1; // U: último cuadro; después la cámara entra en la pantalla
  //           cámara        mira         giro  abre  celular            capas flujo barras lado  sube
  const P = (c, m, giro, cel, expl, flujo, bar, lado, sube) => ({ cx: c[0], cy: c[1], cz: c[2], mx: m[0], my: m[1], mz: m[2], giro, abre: 1, px: cel[0], py: cel[1], pz: cel[2], pg: cel[3], expl, flujo, bar, lado, sube });
  const SIN = [1.9, -2.4, 1.5, -0.5];
  const grande = [
    P([0, 2.0, 9.5], [0, 0.95, 0], -0.36, SIN, 0, 0, 0, 0.2, -0.15), P([0, 1.9, 9.4], [0, 0.98, 0], 2.66, SIN, 0, 0, 0, 0.225, 0), P([0, 2.0, 9.1], [0, 1.1, 0.2], 0.55, SIN, 1, 0, 0, 0.205, 0.02),
    P([0, 1.7, 8.9], [0, 0.95, 0], -0.22, [1.46, 0.86, 1.45, -0.3], 0, 0, 0, 0.165, 0), P([0, 1.75, 8.9], [0, 0.95, 0], -0.52, [1.5, 0.86, 1.35, -0.42], 0, 0, 0, 0.165, 0), P([0, 2.3, 10], [0, 1.25, 0], -0.12, SIN, 0, 1, 0, 0.19, 0), P([0, 3.5, 8], [0, 0.8, 0], -0.5, SIN, 0, 0, 1, 0.17, 0)];
  const lejos = (q, k, sube) => ({ ...q, cx: q.mx + (q.cx - q.mx) * k, cy: q.my + (q.cy - q.my) * k, cz: q.mz + (q.cz - q.mz) * k, lado: 0, sube });
  // en vertical la laptop va arriba y el texto abajo; en tablet se acerca más
  const dentro = (q) => ({ ...q, lado: 0, sube: 0, bar: 0 }); // último paso: la cámara entra en la pantalla
  const vertical = (r) => { const k = Math.min(1, Math.max(0.72, 0.46 / r)), G = grande, L = [{ ...lejos(G[0], 1.72 * k, 0.15), giro: -0.3 }, { ...lejos(G[1], 2.1 * k, 0.2), giro: 2.82 }, { ...lejos(G[2], 2.02 * k, 0.2), giro: 0.46, mx: -0.08 }, { ...lejos(G[3], 1.92 * k, 0.2), px: 1.05 }, { ...lejos(G[4], 1.92 * k, 0.2), giro: -0.36, px: 1.05 }, lejos(G[5], 1.72 * k, 0.17), { ...lejos(G[6], 2.08 * k, 0.2), giro: -0.42 }]; L.forEach((q) => { if (q.py < 0) q.py = -4; }); return [...L, dentro(L[U])]; };
  const ancha = (r) => { const x = Math.min(0.6, Math.max(0, r - 1.62)), y = Math.max(0, 1.6 - r); return [{ ...grande[0], lado: 0.2 + x * 0.09 - y * 0.04, sube: -0.15 - x * 0.05, cz: 9.5 + x * 2 + y * 2.4 }, ...grande.slice(1), dentro(grande[U])]; };
  let hechas = [], clave = ''; let razon = 1; const posesDe = (m) => { const r = razon, c = m + '|' + r.toFixed(3); if (c !== clave) { clave = c; hechas = m ? vertical(r) : ancha(r); } return hechas; };
  const PANT = ['academica', 'academica', 'academica', 'fiscal', 'portal', 'grade', 'reporte'], CEL = { 3: 'fiscalcel', 4: 'movil' }, vitrina = ['academica', 'fiscal', 'liga', 'portal', 'analizador'];
  const nombres = ['Sobre mí', 'Gestión Académica', 'Plataforma Fiscal', 'Portales', 'GRADE', 'Power BI'];
  let escena = null, avance = 0, activo = -1, cerca = true, vuelta = 0;
  const fijo = $('.fijo'), tramo = () => (sec.offsetHeight - fijo.offsetHeight) / (U + 0.85); // un paso mide lo mismo aunque el celular esconda su barra
  const progreso = () => tope((scrollY - sec.offsetTop) / tramo(), 0, PASOS), tope = (x, a, b) => Math.min(b, Math.max(a, x));
  const irA = (i) => scrollTo({ top: sec.offsetTop + i * tramo(), behavior: quieto ? 'instant' : 'smooth' });
  RL.irAPaso = (i) => { if (!escena) { cuadros[i].scrollIntoView({ behavior: 'instant' }); return; } const lejos = Math.abs(scrollY - sec.offsetTop - i * tramo()) > innerHeight * 3; if (lejos) scrollTo({ top: sec.offsetTop + i * tramo(), behavior: 'instant' }); else irA(i); };
  function marca() {
    avance = progreso(); const i = Math.round(Math.min(avance, U)); escena.meta(Math.min(avance, PASOS));
    cuadros.forEach((c, k) => { const va = k === i && avance < U + 0.45; c.classList.toggle('va', va); c.classList.toggle('pasado', k < i || (k === U && avance >= U + 0.45)); c.inert = !va; });
    guia.classList.toggle('va', avance > 0.5 && avance < U + 0.45); guia.inert = !(avance > 0.5 && avance < U + 0.45);
    $$('button', guia).forEach((b, k) => { (k === i - 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); b.firstElementChild.style.setProperty('--p', tope(avance - k - 0.5, 0, 1)); });
    if (i !== activo) { activo = i; if (i) escena.pon(PANT[i]); else { vuelta = 0; escena.pon(PANT[0]); } if (CEL[i]) escena.ponCel(CEL[i]); }
    if (avance > U + 0.2) escena.pon('academica'); else if (activo === U) escena.pon('reporte');
  }
  async function enciende() {
    if (quieto || !window.Escena) { raiz.classList.remove('con-escena'); return false; }
    try {
      const archivo = location.protocol === 'file:'; if (archivo) await new Promise((ok, mal) => { const s = document.createElement('script'); s.src = 'js/respaldo-local.js'; s.onload = ok; s.onerror = mal; document.head.append(s); });
      await Promise.all(['750 30px "Mona Sans"', '600 30px "Mona Sans"'].map((f) => document.fonts.load(f)));
      razon = fijo.clientWidth / fijo.clientHeight;
      escena = window.Escena($('#escena'), { ruta: (n) => (archivo ? RESPALDO[n] : `img/p-${n}.webp`), poses: posesDe, movil: () => chico.matches || razon < 0.9 });
    } catch (e) { console.warn('Sin escena 3D:', e.message || e); raiz.classList.remove('con-escena'); return false; }
    guia.innerHTML = nombres.map((n, i) => `<button type="button" data-i="${i + 1}" aria-label="${n}"><i></i>${n}</button>`).join(''); guia.onclick = (e) => { const b = e.target.closest('button'); if (b) irA(+b.dataset.i); };
    RL.escena = escena; escena.pon(PANT[0]); escena.meta(progreso()); marca(); requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('listo')));
    addEventListener('scroll', marca, { passive: true });
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) addEventListener('pointermove', (e) => escena.puntero((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1), { passive: true });
    new IntersectionObserver(([e]) => { const antes = cerca; cerca = e.isIntersecting; if (cerca && !antes) gira(); }).observe(sec);
    let w = innerWidth, h = innerHeight; addEventListener('resize', () => { if (innerWidth === w && Math.abs(innerHeight - h) < 130) return; w = innerWidth; h = innerHeight; razon = fijo.clientWidth / fijo.clientHeight; escena.mide(); marca(); });
    let previo = performance.now(), corriendo = false;
    const gira = () => { if (!corriendo) { corriendo = true; previo = performance.now(); requestAnimationFrame(paso); } };
    const paso = (t) => { if (!cerca || document.hidden) { corriendo = false; return; } const dt = Math.min(0.05, (t - previo) / 1000); previo = t; escena.cuadro(dt); if (activo === 0) { vuelta += dt; if (vuelta > 5.4) escena.pon(vitrina[Math.floor((vuelta - 5.4) / 3.6 + 1) % vitrina.length]); } requestAnimationFrame(paso); };
    document.addEventListener('visibilitychange', () => { if (!document.hidden && cerca) gira(); });
    if (avance > 0.6) escena.salta(progreso()); else escena.abre(); gira();
    ['academica', 'fiscal', 'fiscalcel', 'portal', 'movil', 'grade', 'reporte', 'liga', 'analizador'].forEach((n, i) => setTimeout(() => escena.dame(n), 900 + i * 180));
    return true;
  }
  enciende().then((si) => { const d = location.hash && $(location.hash), k = d ? cuadros.indexOf(d) : -1; if (si && k > 0) scrollTo({ top: sec.offsetTop + k * tramo(), behavior: 'instant' }); else if (d) d.scrollIntoView({ behavior: 'instant' }); if (!si) $$('.cuadro').forEach((c) => { c.inert = false; }); });

  /* ---------- sistemas de prueba: pestañas ---------- */
  const tabs = $$('[role=tab]');
  const elige = (i, foco) => { tabs.forEach((t, k) => { const si = k === i; t.setAttribute('aria-selected', String(si)); t.tabIndex = si ? 0 : -1; const p = $('#' + t.getAttribute('aria-controls')); if (si && p.hidden) { p.hidden = false; if (!quieto) p.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.23,1,.32,1)' }); } else if (!si) p.hidden = true; }); if (foco) tabs[i].focus(); };
  RL.demo = (i) => elige(i);
  tabs.forEach((t, i) => { t.onclick = () => { elige(i); if (chico.matches) $('.pru-mesa').scrollIntoView({ behavior: quieto ? 'instant' : 'smooth', block: 'start' }); }; t.onkeydown = (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); elige((i + d + tabs.length) % tabs.length, true); } }; });

  /* ---------- fotos que se deslizan al bajar ---------- */
  if (!quieto) { const f = $$('.puesto figure img,.formacion figure img'); let pide = 0; const mira = () => { pide = 0; f.forEach((i) => { const r = i.parentElement.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) return; const t = tope((innerHeight - r.top) / (innerHeight + r.height), 0, 1); i.style.transform = `translate3d(0,${-t * (i.offsetHeight - r.height)}px,0)`; }); }; addEventListener('scroll', () => { pide ||= requestAnimationFrame(mira); }, { passive: true }); mira(); }

  /* ---------- contacto ---------- */
  const forma = $('#forma'), salida = $('#forma-lista'), carta = $('#carta'), QUE = { 'Un puesto de trabajo': 'Te escribo por un puesto de trabajo.', 'Un proyecto': 'Tengo un proyecto y quiero contártelo.', 'Una consulta': 'Tengo una consulta.' }; let motivo = '', conCV = false;
  $('#f-que').innerHTML = Object.keys(QUE).map((x) => `<button type="button" aria-pressed="false" data-x="${x}">${x}</button>`).join('');
  const val = (n) => forma.elements[n].value.trim();
  const texto = () => { const n = val('nombre'), e = val('empresa'); return [`Hola, Ramiro.${n ? ` Soy ${n}${e ? `, de ${e}` : ''}.` : ''}`, motivo ? QUE[motivo] : 'Te escribo por…', conCV ? RL.resultado : '', val('mas')].filter(Boolean).join('\n'); };
  const pinta = () => { carta.textContent = texto(); salida.innerHTML = ''; $$('#f-que button').forEach((b) => b.setAttribute('aria-pressed', String(motivo === b.dataset.x))); };
  RL.motivo = (m) => { motivo = m; conCV = true; $('#e-que').textContent = ''; pinta(); };
  $('#f-que').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; motivo = motivo === b.dataset.x ? '' : b.dataset.x; if (motivo !== 'Un puesto de trabajo') conCV = false; $('#e-que').textContent = ''; pinta(); };
  const cn = forma.elements.nombre, en = $('#e-nombre'), revisa = () => { const mal = cn.value.trim().length < 2; en.textContent = mal ? 'Escribe tu nombre para saber a quién responder.' : ''; if (mal) { cn.setAttribute('aria-invalid', 'true'); cn.setAttribute('aria-describedby', 'e-nombre'); } else { cn.removeAttribute('aria-invalid'); cn.removeAttribute('aria-describedby'); } return !mal; };
  cn.addEventListener('blur', () => { if (cn.value) revisa(); });
  forma.addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) revisa(); pinta(); });
  const wa = (t) => `https://wa.me/${CONTACTO.whatsapp}${t ? '?text=' + encodeURIComponent(t) : ''}`, celular = CONTACTO.whatsapp.replace(/^51(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3');
  forma.addEventListener('submit', (e) => {
    e.preventDefault(); const bien = revisa(); $('#e-que').textContent = motivo ? '' : 'Marca un motivo.'; if (!motivo) { $('#f-que button').focus(); return; } if (!bien) { cn.focus(); return; }
    const t = texto(); salida.innerHTML = `<strong>Tu mensaje está listo</strong>${CONTACTO.whatsapp ? `<a class="boton" target="_blank" rel="noopener" href="${wa(t)}">Enviar por WhatsApp</a>` : ''}${CONTACTO.correo ? `<a class="boton claro" href="mailto:${CONTACTO.correo}?subject=${encodeURIComponent(motivo)}&body=${encodeURIComponent(t)}">Enviar por correo</a>` : ''}<button class="boton oscuro" type="button">Copiar</button>`; $('button', salida).onclick = () => RL.copia(t, 'Mensaje copiado.');
  });
  $('#directo').innerHTML = [[CONTACTO.correo, 'Correo', `mailto:${CONTACTO.correo}`, CONTACTO.correo.replace('@', '<wbr>@')], [CONTACTO.whatsapp, 'WhatsApp', wa(''), celular], [CONTACTO.github, 'GitHub', CONTACTO.github, CONTACTO.github.split('/').pop()], [CONTACTO.linkedin, 'LinkedIn', CONTACTO.linkedin, 'Ramiro La Rosa']].filter(([v]) => v).map(([, n, h, v]) => `<div><dt>${n}</dt><dd><a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${v}</a></dd></div>`).join('');
  pinta();
}
