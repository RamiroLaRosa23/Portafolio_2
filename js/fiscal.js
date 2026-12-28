/* Plataforma Fiscal: evaluación corta, corrección al momento y reporte por tema */
{
  const { $, $$, ico } = RL, raiz = $('#demo-fiscal');
  const P = [
    ['Ministerio Público', 'Según la Constitución, ¿quién conduce desde su inicio la investigación del delito?', ['El Poder Judicial', 'El Ministerio Público', 'El Congreso'], 1, 'Lo dice el artículo 159 de la Constitución, entre las funciones del Ministerio Público.'],
    ['Medidas', 'El fiscal pide prisión preventiva para una persona investigada. ¿Quién la decide?', ['El juez', 'El mismo fiscal', 'La Policía'], 0, 'El fiscal la solicita y el juez resuelve, después de escuchar a las partes.'],
    ['Garantías', 'Una persona está siendo investigada y aún no hay sentencia. ¿Cómo se la considera?', ['Culpable', 'Inocente', 'Sentenciada'], 1, 'Se presume su inocencia mientras una sentencia no declare su responsabilidad.'],
    ['Evidencia', '¿Qué registro demuestra que una evidencia no fue alterada desde que se recogió?', ['La acusación', 'La cadena de custodia', 'La denuncia'], 1, 'La cadena de custodia anota quién tuvo la evidencia, cuándo y en qué estado.'],
    ['Ministerio Público', 'Terminada la investigación, hay base suficiente para ir a juicio. ¿Qué formula el fiscal?', ['La acusación', 'La sentencia', 'Un indulto'], 0, 'El fiscal formula la acusación. La sentencia le corresponde al juez.']];
  let q = 0, r = [];
  raiz.innerHTML = `<div class="demo-cabeza"><b>Evaluación de Proceso Penal</b><span id="fis-va" role="status"></span><small>Contenido de ejemplo</small></div><div class="fis-avance" id="fis-avance" aria-hidden="true"></div><div class="fis" id="fis"></div>`;
  const c = $('#fis'), avance = () => { $('#fis-avance').innerHTML = P.map((_, i) => `<i class="${i < r.length ? (r[i] ? 'si' : 'no') : i === q ? 'ya' : ''}"></i>`).join(''); };
  function pinta() {
    avance();
    if (q < P.length) { const [t, p, o] = P[q]; $('#fis-va').textContent = `Pregunta ${q + 1} de ${P.length}`; c.innerHTML = `<p class="tema">${t}</p><p class="preg" tabindex="-1">${p}</p><div class="opc">${o.map((x, k) => `<button type="button" data-o="${k}">${x}</button>`).join('')}</div><div class="resp" role="status"></div>`; return; }
    const temas = [...new Set(P.map((x) => x[0]))].map((t) => { const s = P.flatMap((x, i) => (x[0] === t ? [r[i]] : [])); return [t, s.filter(Boolean).length, s.length]; }), bien = r.filter(Boolean).length, falta = temas.filter(([, b, n]) => b < n).map(([t]) => t);
    $('#fis-va').textContent = 'Reporte listo';
    c.innerHTML = `<p class="nota-final" tabindex="-1">${bien * 4} de 20</p><ul class="fis-rep">${temas.map(([t, b, n]) => `<li><span>${t}</span><div><i style="--p:${b / n}"></i></div><span>${b} de ${n}</span></li>`).join('')}</ul><p>${falta.length ? `Conviene repasar: ${falta.join(', ')}.` : 'Dominas los cuatro temas.'}</p><button class="boton" type="button" data-otra>Rendir otra vez</button>`;
  }
  c.addEventListener('click', (e) => {
    const o = e.target.closest('[data-o]');
    if (o) { const k = +o.dataset.o, ok = k === P[q][3]; r[q] = ok; avance(); $$('[data-o]', c).forEach((b, i) => { b.disabled = true; b.innerHTML = `<span>${P[q][2][i]}</span>` + (i === P[q][3] ? ico('check') : i === k ? ico('x') : ''); b.classList.toggle('buena', i === P[q][3]); b.classList.toggle('mala', i === k && !ok); }); $('.resp', c).innerHTML = `<p><b>${ok ? 'Correcto.' : 'No es esa.'}</b> ${P[q][4]}</p><button class="boton" type="button" data-sig>${q < P.length - 1 ? 'Siguiente' : 'Ver mi nota'}</button>`; $('[data-sig]', c).focus({ preventScroll: true }); return; }
    if (e.target.closest('[data-sig]')) q++; else if (e.target.closest('[data-otra]')) { q = 0; r = []; } else return;
    pinta(); if (!RL.quieto) c.animate([{ opacity: 0, transform: 'translateX(22px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.23,1,.32,1)' }); $('.preg,.nota-final', c).focus({ preventScroll: true });
  });
  pinta();
}
