/* Otros proyectos, habilidades y línea de tiempo */
{
  const { $, $$ } = RL;

  /* ---------- otros proyectos: uno abierto a la vez, con su pantalla ---------- */
  const items = $$('#ot-lista>li');
  RL.abreProyecto = (n) => items.forEach((li, i) => { const si = i === n; li.classList.toggle('antes', li.classList.contains('abierta') && !si); li.classList.toggle('abierta', si); $('button', li).setAttribute('aria-expanded', String(si)); });
  items.forEach((li, i) => { $('button', li).onclick = () => { if (!li.classList.contains('abierta')) RL.abreProyecto(i); }; });

  /* ---------- habilidades: tablero de tecnologías; al elegir una salen los proyectos donde la usó ---------- */
  const lista = $('#hab-lista'), uso = $('#hab-uso'), pila = $('#pila'), capas = $$('#capas button'), todas = HABILIDADES.flatMap(([, l]) => l), logo = (n) => n === '.NET' ? `<svg viewBox="-4 -4 32 32" aria-hidden="true"><path fill-rule="evenodd" d="M-4-4h32v32h-32z${LOGOS[n]}"/></svg>` : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGOS[n]}"/></svg>`, cuantos = (n) => `${n} ${n === 1 ? 'proyecto' : 'proyectos'}`;
  lista.innerHTML = HABILIDADES.map(([g, l]) => `<div class="hab-fila" style="--n:${l.length}"><h3>${g}</h3>${l.map(([n, , p = []]) => `<button type="button" aria-pressed="false">${logo(n)}<b>${n}</b>${p.length ? `<span>${cuantos(p.length)}</span>` : ''}</button>`).join('')}</div>`).join('');
  const palabras = $$('button', lista), OTROS = ['analizador', 'silferbooks', 'faresoft'], FOTO = { analizador: ['img/Proyectos/analizador_cv.png', 1891, 922], silferbooks: ['img/Proyectos/silferbooks.png', 1902, 929], faresoft: ['img/Proyectos/faresoft.png', 1889, 939], academica: ['img/Proyectos/sga.png', 1900, 925], portales: ['img/Proyectos/portal-institucional.png', 1891, 938] };
  const separa = (c) => { capas.forEach((b, i) => b.setAttribute('aria-pressed', String(i === c))); if (c === null || c === undefined) delete pila.dataset.capa; else pila.dataset.capa = c; palabras.forEach((b, i) => b.classList.toggle('apagada', c !== null && c !== undefined && todas[i][1] !== c)); };
  const chico = matchMedia('(max-width:899px)'); let elegida = 0;
  const ubica = () => { if (chico.matches) palabras[elegida].closest('.hab-fila').after(uso); else lista.after(uso); }; chico.addEventListener('change', ubica); // en el celular el detalle sale debajo de la palabra
  const muestra = (k) => {
    elegida = k; ubica(); const [n, , p = []] = todas[k], r = p.length - 1; palabras.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
    uso.innerHTML = `<div class="uso-cabeza">${logo(n)}<div><b>${n}</b><p>${p.length ? 'La usé en ' + cuantos(p.length) : 'Está en mi CV, sin un proyecto asociado en esta página.'}</p></div></div>${p.length ? `<ul${r === 1 ? ' class="dos"' : ''} style="--c:${r % 3 === 0 ? 3 : Math.max(1, Math.min(2, r))}">${p.map((x) => { const [ruta, ancho, alto] = FOTO[x] || [`img/m-${PANTALLA[x]}.webp`, 880, 550]; return `<li><button type="button" data-p="${x}"><img src="${ruta}" width="${ancho}" height="${alto}" loading="lazy" alt=""><span>${PROYECTOS[x].replace('AsistenciaApp', 'Asistencia<wbr>App')}</span></button></li>`; }).join('')}</ul>` : ''}`;
  };
  palabras.forEach((b, k) => { b.onclick = () => { separa(null); muestra(k); const c = todas[k][1]; if (c === 0 || c === 1 || c === 2) pila.dataset.capa = c; }; });
  capas.forEach((b, i) => { b.onclick = () => separa(b.getAttribute('aria-pressed') === 'true' ? null : i); });
  uso.onclick = (e) => { const b = e.target.closest('[data-p]'); if (!b) return; const o = OTROS.indexOf(b.dataset.p); if (o >= 0) { RL.abreProyecto(o); $('#otros').scrollIntoView({ behavior: 'instant' }); } else RL.irAPaso({ academica: 2, fiscal: 3, portales: 4, grade: 5 }[b.dataset.p]); };
  muestra(todas.findIndex(([n]) => n === 'Laravel'));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); pila.classList.add('abierta'); } }, { threshold: 0.35 }).observe(pila);

  const meses = () => { const h = new Date(); return (h.getFullYear() - 2024) * 12 + h.getMonth() - 8; }, anios = (m) => { const a = Math.floor(m / 12), r = m % 12; return `${a} ${a === 1 ? 'año' : 'años'}${r ? ` y ${r} ${r === 1 ? 'mes' : 'meses'}` : ''}`; };
  /* ---------- línea de tiempo ---------- */
  const DE = 2024, HOY = new Date(), HA = Math.max(2027, HOY.getFullYear() + 1), pos = (a, m) => ((a + (m - 1) / 12 - DE) / (HA - DE)) * 100, hoy = pos(HOY.getFullYear(), HOY.getMonth() + 1 + HOY.getDate() / 31);
  $('#lineas').innerHTML = `<div class="li-anios">${Array.from({ length: HA - DE }, (_, i) => `<span>${DE + i}</span>`).join('')}</div>${[['Silfersystem', pos(2024, 9), hoy, 'trabajo'], ['GRADE', pos(2026, 7), pos(2026, 8), 'corto']].map(([n, a, b, c], i) => `<div class="li-fila ${c}" style="--i:${i}"><i style="left:${a}%;width:${b - a}%"></i><b style="${c === 'corto' ? `right:${100 - a}%` : `left:${a}%`}">${n}</b></div>`).join('')}`;
  $('#tiempo').textContent = `, ${anios(meses())}`;
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); $('#lineas').classList.add('vio'); } }, { threshold: 0.4 }).observe($('#lineas'));

  /* ---------- formación e idiomas: la sección entera pasa al idioma elegido ---------- */
  const forma = $('#formacion'), lenguas = $$('[data-lengua]', forma), textos = $$('[data-t]', forma);
  lenguas.forEach((b) => { b.onclick = () => {
    const l = b.dataset.lengua; if ((forma.lang || 'es') === l) return;
    forma.lang = l; lenguas.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    textos.forEach((e, i) => { e.textContent = LENGUAS[l][e.dataset.t]; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) e.animate([{ opacity: 0, transform: 'translateY(.35em)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay: i * 25, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }); });
  }; });
}
