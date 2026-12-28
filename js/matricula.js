/* Gestión Académica: horario sin cruces, matrícula, pago y constancia */
{
  const { $, $$, aviso } = RL, raiz = $('#demo-matricula'), dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], horas = ['8:00', '10:00', '12:00'], tope = 16, alumnos = ['Lucía Paredes', 'Diego Rojas', 'Camila Torres'];
  const cursos = [['Matemática I', 4, ['0-0', '2-0']], ['Programación', 4, ['0-1', '3-1']], ['Base de Datos', 4, ['2-0', '4-1']], ['Estadística', 3, ['1-1', '3-0']], ['Contabilidad', 3, ['3-1', '4-2']], ['Comunicación', 3, ['1-0', '2-2']], ['Inglés', 2, ['4-0']]];
  const estado = alumnos.map(() => ({ sel: [], paso: 'arma' })); let a = 0;
  raiz.innerHTML = `<div class="demo-cabeza"><b>Matrículas 2026</b><label class="oculto" for="mat-al">Estudiante</label><select id="mat-al">${alumnos.map((n, i) => `<option value="${i}">${n}</option>`).join('')}</select><small>Datos de ejemplo</small></div>
  <div class="mat"><div class="mat-cursos" role="group" aria-label="Cursos disponibles"></div><div class="mat-lado"><table class="horario"><caption class="oculto">Horario armado</caption><thead><tr><td></td>${dias.map((d) => `<th scope="col">${d}</th>`).join('')}</tr></thead><tbody>${horas.map((h, y) => `<tr><th scope="row">${h}</th>${dias.map((_, x) => `<td data-c="${x}-${y}"></td>`).join('')}</tr>`).join('')}</tbody></table><div class="mat-pie" id="mat-pie"></div></div></div>`;
  const lista = $('.mat-cursos', raiz), pie = $('#mat-pie'), creditos = (s) => s.sel.reduce((t, i) => t + cursos[i][1], 0), choca = (s, i) => s.sel.find((j) => j !== i && cursos[j][2].some((c) => cursos[i][2].includes(c)));
  function pinta(nuevo = -1) {
    const s = estado[a], fijo = s.paso !== 'arma', cr = creditos(s);
    lista.innerHTML = cursos.map(([n, c], i) => `<button type="button" data-i="${i}" aria-pressed="${s.sel.includes(i)}"${fijo ? ' disabled' : ''}><b>${n}</b><span>${c} créditos</span></button>`).join('');
    $$('[data-c]', raiz).forEach((t) => { t.innerHTML = ''; });
    s.sel.forEach((i) => cursos[i][2].forEach((c) => { $(`[data-c="${c}"]`, raiz).innerHTML = `<i class="${i === nuevo ? 'cae' : ''}">${cursos[i][0]}</i>`; }));
    pie.innerHTML = s.paso === 'arma' ? `<p><b>${cr} de ${tope} créditos</b><span>${s.sel.length ? 'Toca un curso marcado para quitarlo.' : 'Elige cursos para llenar el horario.'}</span></p><button class="boton" type="button" data-ac="matricula"${s.sel.length ? '' : ' disabled'}>Matricular</button>`
      : s.paso === 'pago' ? `<p><b>Matrícula registrada, por pagar</b><span>${s.sel.length} ${s.sel.length === 1 ? 'curso' : 'cursos'}, ${cr} créditos.</span></p><button class="boton suave" type="button" data-ac="cambia">Cambiar cursos</button><button class="boton" type="button" data-ac="paga">Registrar pago</button>`
      : `<div class="constancia"><b>Constancia de matrícula</b><p>${alumnos[a]}: ${s.sel.map((i) => cursos[i][0]).join(', ')}. ${cr} créditos, pago registrado.</p><button class="boton suave" type="button" data-ac="copia">Copiar constancia</button><button class="boton" type="button" data-ac="sigue">${estado.some((e) => e.paso !== 'fin') ? 'Siguiente estudiante' : 'Empezar de nuevo'}</button></div>`;
  }
  lista.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, s = estado[a]; RL.calla();
    if (s.sel.includes(i)) { s.sel = s.sel.filter((x) => x !== i); pinta(); } else {
      const c = choca(s, i);
      if (c !== undefined) { aviso(`${cursos[i][0]} se cruza con ${cursos[c][0]}. Quita uno para poner el otro.`); if (!RL.quieto) b.animate([{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); return; }
      if (creditos(s) + cursos[i][1] > tope) { aviso(`Con ${cursos[i][0]} pasarías de ${tope} créditos.`); return; }
      s.sel.push(i); pinta(i);
    }
    $(`[data-i="${i}"]`, lista).focus({ preventScroll: true });
  });
  pie.addEventListener('click', (e) => {
    const ac = e.target.closest('[data-ac]')?.dataset.ac, s = estado[a]; if (!ac) return; RL.calla();
    if (ac === 'copia') { RL.copia('Constancia de matrícula. ' + $('.constancia p', pie).textContent, 'Constancia copiada.'); return; }
    if (ac === 'matricula') s.paso = 'pago'; if (ac === 'cambia') s.paso = 'arma'; if (ac === 'paga') s.paso = 'fin';
    if (ac === 'sigue') { let n = estado.findIndex((x) => x.paso !== 'fin'); if (n < 0) { estado.forEach((x) => { x.sel = []; x.paso = 'arma'; }); n = 0; } a = n; $('#mat-al').value = a; }
    pinta(); ($('.boton:not(.suave):not([disabled])', pie) || $('button', lista)).focus({ preventScroll: true });
  });
  $('#mat-al').onchange = (e) => { a = +e.target.value; pinta(); };
  estado[0].sel = [0, 3]; pinta();
}
