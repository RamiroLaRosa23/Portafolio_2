/* Otros proyectos, habilidades, comparador de puestos y línea de tiempo */
{
  const { $, $$, quieto, ico } = RL;

  /* ---------- otros proyectos: uno abierto a la vez, con su pantalla ---------- */
  const items = $$('#ot-lista>li');
  RL.abreProyecto = (n) => items.forEach((li, i) => { const si = i === n; li.classList.toggle('antes', li.classList.contains('abierta') && !si); li.classList.toggle('abierta', si); $('button', li).setAttribute('aria-expanded', String(si)); });
  items.forEach((li, i) => { $('button', li).onclick = () => { if (!li.classList.contains('abierta')) RL.abreProyecto(i); }; });

  /* ---------- habilidades: tablero de tecnologías; al elegir una salen los proyectos donde la usó ---------- */
  const lista = $('#hab-lista'), uso = $('#hab-uso'), pila = $('#pila'), capas = $$('#capas button'), todas = HABILIDADES.flatMap(([, l]) => l), logo = (n) => n === '.NET' ? `<svg viewBox="-4 -4 32 32" aria-hidden="true"><path fill-rule="evenodd" d="M-4-4h32v32h-32z${LOGOS[n]}"/></svg>` : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGOS[n]}"/></svg>`, cuantos = (n) => `${n} ${n === 1 ? 'proyecto' : 'proyectos'}`;
  lista.innerHTML = HABILIDADES.map(([g, l]) => `<div class="hab-fila" style="--n:${l.length}"><h3>${g}</h3>${l.map(([n, , p = []]) => `<button type="button" aria-pressed="false">${logo(n)}<b>${n}</b>${p.length ? `<span>${cuantos(p.length)}</span>` : ''}</button>`).join('')}</div>`).join('') + '<a class="hab-reto" href="#encaje"><b>¿Encajo en tu puesto?</b><span>Compara tu aviso con mi CV</span></a>';
  const palabras = $$('button', lista), OTROS = ['analizador', 'liga', 'asistencia', 'silferbooks', 'faresoft'];
  const separa = (c) => { capas.forEach((b, i) => b.setAttribute('aria-pressed', String(i === c))); if (c === null || c === undefined) delete pila.dataset.capa; else pila.dataset.capa = c; palabras.forEach((b, i) => b.classList.toggle('apagada', c !== null && c !== undefined && todas[i][1] !== c)); };
  const chico = matchMedia('(max-width:899px)'); let elegida = 0;
  const ubica = () => { if (chico.matches) palabras[elegida].closest('.hab-fila').after(uso); else lista.after(uso); }; chico.addEventListener('change', ubica); // en el celular el detalle sale debajo de la palabra
  const muestra = (k) => {
    elegida = k; ubica(); const [n, , p = []] = todas[k], r = p.length - 1; palabras.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
    uso.innerHTML = `<div class="uso-cabeza">${logo(n)}<div><b>${n}</b><p>${p.length ? 'La usé en ' + cuantos(p.length) : 'Está en mi CV, sin un proyecto asociado en esta página.'}</p></div></div>${p.length ? `<ul${r === 1 ? ' class="dos"' : ''} style="--c:${r % 3 === 0 ? 3 : Math.max(1, Math.min(2, r))}">${p.map((x) => `<li><button type="button" data-p="${x}"><img src="img/m-${PANTALLA[x]}.webp" width="880" height="550" alt=""><span>${PROYECTOS[x].replace('AsistenciaApp', 'Asistencia<wbr>App')}</span></button></li>`).join('')}</ul>` : ''}`;
  };
  palabras.forEach((b, k) => { b.onclick = () => { separa(null); muestra(k); const c = todas[k][1]; if (c === 0 || c === 1 || c === 2) pila.dataset.capa = c; }; });
  capas.forEach((b, i) => { b.onclick = () => separa(b.getAttribute('aria-pressed') === 'true' ? null : i); });
  uso.onclick = (e) => { const b = e.target.closest('[data-p]'); if (!b) return; const o = OTROS.indexOf(b.dataset.p); if (o >= 0) { RL.abreProyecto(o); $('#otros').scrollIntoView({ behavior: 'instant' }); } else RL.irAPaso({ academica: 2, fiscal: 3, portales: 4, grade: 5 }[b.dataset.p]); };
  muestra(todas.findIndex(([n]) => n === 'Laravel'));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); pila.classList.add('abierta'); } }, { threshold: 0.35 }).observe(pila);

  /* ---------- ¿encajo en tu puesto? Busca palabras del aviso en el CV ---------- */
  const T = (n, r) => [n, r], SI = [
    T('TypeScript', /\btypescript\b/i), T('JavaScript', /\b(javascript|js|es6)\b/i), T('PHP', /\bphp\b/i), T('Python', /\bpython\b/i), T('C#', /\bc#|\bc sharp\b/i), T('HTML', /\bhtml5?\b/i), T('CSS', /\bcss3?\b/i), T('React', /\breact(\.?js)?\b/i), T('Laravel', /\blaravel\b/i), T('Node.js', /\bnode(\.?js)?\b/i), T('NestJS', /\bnest(\.?js)?\b/i), T('.NET', /\.net\b/i), T('Streamlit', /\bstreamlit\b/i), T('MySQL', /\bmysql\b/i), T('SQL Server', /\bsql server\b/i), T('SQL', /\bsql\b/i), T('Pandas', /\bpandas\b/i), T('Power BI', /\bpower ?bi\b/i), T('Excel', /\bexcel\b/i), T('LangChain', /\blangchain\b/i), T('Google Gemini', /\bgemini\b/i), T('WordPress', /\bwordpress\b/i), T('GitHub', /\bgithub\b/i), T('Git', /\bgit\b/i), T('Visual Studio Code', /\b(visual studio code|vs ?code)\b/i), T('Postman', /\bpostman\b/i), T('Docker', /\bdocker\b/i), T('Unity', /\bunity\b/i), T('Full stack', /\bfull[ -]?stack\b/i), T('Inglés avanzado', /\b(ingl[eé]s|english)\b/i), T('Italiano básico', /\bitaliano\b/i), T('Español nativo', /\b(español|spanish)\b/i), T('Ingeniería de Sistemas', /\bingenier[ií]a (de|en) (sistemas|inform[aá]tica|software)|\bingeniero (de|en) (sistemas|inform[aá]tica)/i), T('Título profesional', /\btitulad[oa]s?\b|\bt[ií]tulo profesional\b/i)
  ], NO = [T('React Native', /\breact native\b/i), T('Java', /\bjava\b/i), T('Angular', /\bangular\b/i), T('Vue', /\bvue(\.?js)?\b/i), T('Next.js', /\bnext(\.?js)\b/i), T('Svelte', /\bsvelte\b/i), T('Tailwind', /\btailwind\b/i), T('Bootstrap', /\bbootstrap\b/i), T('jQuery', /\bjquery\b/i), T('Django', /\bdjango\b/i), T('Flask', /\bflask\b/i), T('FastAPI', /\bfastapi\b/i), T('Spring', /\bspring( boot)?\b/i), T('Ruby', /\bruby\b/i), T('Go', /\bgolang\b|\bGo\b/), T('Rust', /\brust\b/i), T('Kotlin', /\bkotlin\b/i), T('Swift', /\bswift\b/i), T('Flutter', /\bflutter\b/i), T('PostgreSQL', /\bpostgres(ql)?\b/i), T('MongoDB', /\bmongo(db)?\b/i), T('Oracle', /\boracle\b/i), T('Redis', /\bredis\b/i), T('Firebase', /\bfirebase\b/i), T('AWS', /\baws\b/i), T('Azure', /\bazure\b/i), T('Google Cloud', /\b(google cloud|gcp)\b/i), T('Kubernetes', /\bkubernetes\b/i), T('Linux', /\blinux\b/i), T('CI/CD', /\bci ?\/ ?cd\b/i), T('GitLab', /\bgitlab\b/i), T('Jira', /\bjira\b/i), T('Scrum', /\bscrum\b/i), T('Figma', /\bfigma\b/i), T('Tableau', /\btableau\b/i), T('SAP', /\bsap\b/i), T('Power Automate', /\bpower automate\b/i), T('VBA', /\bvba\b/i), T('TensorFlow', /\btensorflow\b/i), T('PyTorch', /\bpytorch\b/i), T('GraphQL', /\bgraphql\b/i), T('Symfony', /\bsymfony\b/i), T('CodeIgniter', /\bcodeigniter\b/i), T('Portugués', /\bportugu[eé]s\b/i), T('Francés', /\bfranc[eé]s\b/i), T('Alemán', /\balem[aá]n\b/i)];
  const meses = () => { const h = new Date(); return (h.getFullYear() - 2024) * 12 + h.getMonth() - 8; }, anios = (m) => { const a = Math.floor(m / 12), r = m % 12; return `${a} ${a === 1 ? 'año' : 'años'}${r ? ` y ${r} ${r === 1 ? 'mes' : 'meses'}` : ''}`; };
  RL.compara = (t) => {
    let s = t; const no = NO.filter(([, r]) => r.test(s)).map(([n]) => n); s = s.replace(/react native/gi, ' ');
    let si = SI.filter(([, r]) => r.test(s)).map(([n]) => n); if (si.includes('SQL') && (si.includes('SQL Server') || si.includes('MySQL')) && !/\bsql\b(?! server)/i.test(s)) si = si.filter((x) => x !== 'SQL');
    const a = s.match(/(\d+)\s*(?:\+|a \d+)?\s*años?\s+(?:\S+\s+){0,3}?(?:experiencia|desarroll|trabaj|program)|experiencia\D{0,30}?(\d+)\s*años?/i); if (a) { const pide = +(a[1] || a[2]), tengo = meses(); (tengo >= pide * 12 ? si : no).push(`${pide} ${pide === 1 ? 'año' : 'años'} de experiencia`); }
    return { si, no };
  };
  const campo = $('#enc-texto'), sale = $('#enc-sale'), EJ = 'Buscamos desarrollador full stack con 2 años de experiencia. Requisitos: Laravel, React, MySQL y Git. Deseable: AWS e inglés avanzado.';
  const compara = (e) => {
    const t = campo.value.trim(); if (!t) { RL.aviso('Pega primero el aviso o usa el ejemplo.'); campo.focus(); return; }
    const { si, no } = RL.compara(t), n = si.length + no.length;
    if (!n) { sale.innerHTML = '<p class="enc-num">0</p><p class="entrada">No reconocí tecnologías ni idiomas en ese texto. Prueba con la lista de requisitos.</p>'; return; }
    sale.innerHTML = `<p class="enc-num">${si.length} de ${n}</p>${si.length ? `<h3>Está en mi CV</h3><ul>${si.map((x, i) => `<li class="si" style="--i:${i}">${ico('check')}${x}</li>`).join('')}</ul>` : ''}${no.length ? `<h3>No está en mi CV</h3><ul>${no.map((x, i) => `<li style="--i:${si.length + i}">${x}</li>`).join('')}</ul>` : ''}${si.length ? '<a class="boton" href="#contacto" data-motivo="Un puesto de trabajo">Escribirme por este puesto</a>' : ''}`;
    RL.resultado = si.length && t !== EJ ? `Comparé el puesto con tu CV y coinciden ${si.length} de ${n} requisitos: ${si.join(', ')}.` : ''; if (e && matchMedia('(max-width:899px)').matches) sale.scrollIntoView({ behavior: quieto ? 'instant' : 'smooth', block: 'center' });
  };
  $('#enc-ir').onclick = compara; const otro = $('#enc-ejemplo');
  otro.onclick = () => { if (campo.value.trim() === EJ) { campo.value = ''; campo.focus(); } else { campo.value = EJ; compara(true); } rotula(); };
  const rotula = () => { otro.textContent = campo.value.trim() === EJ ? 'Borrar y pegar el mío' : 'Usar un ejemplo'; }; campo.oninput = rotula;
  campo.value = EJ; rotula(); compara(); // empieza resuelto con un aviso de ejemplo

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
