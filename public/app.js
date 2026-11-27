// Hilo — interfaz
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app');
let me = null, ai = false;

async function api(path, method = 'GET', body) {
  const r = await fetch('/api' + path, { method, headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'Algo ha fallado.'), { status: r.status });
  return j;
}
const fecha = (ts) => new Date(ts).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
const hace = (ts) => { const d = Math.floor((Date.now() - ts) / 864e5); return d <= 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`; };
const msg = (el, text, ok) => { el.innerHTML = text ? `<div class="${ok ? 'okmsg' : 'err'}">${esc(text)}</div>` : ''; };
const guard = (btn, fn) => btn.addEventListener('click', async (e) => { e.preventDefault(); btn.disabled = true; try { await fn(); } finally { btn.disabled = false; } });

// Reproductor de audio/vídeo adjunto a una lección (los datos vienen validados del servidor).
function mediaHTML(m) {
  if (!m) return '';
  if (m.kind === 'youtube') return `<div class="media-frame"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.id)}" title="Vídeo" allow="encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div>`;
  if (m.kind === 'audio') return `<audio class="media" controls preload="none" src="${esc(m.url)}"></audio>`;
  if (m.kind === 'video') return `<video class="media" controls preload="none" src="${esc(m.url)}"></video>`;
  return `<p><a class="btn ghost small" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">▶ Abrir material</a></p>`;
}

// ---------- cuestionarios (compartidos por profesor y alumno) ----------
function quizHTML(qs, idp) {
  return qs.map((q, i) => `<div class="q" data-i="${i}"><b>${i + 1}.</b> ${esc(q.q)}
    ${q.kind === 'gap' ? `<input data-gap="${i}" placeholder="Escribe la palabra" autocomplete="off">`
      : q.options.map((o, k) => `<label class="opt"><input type="radio" name="${idp}${i}" value="${k}">${esc(o)}</label>`).join('')}
    <div class="fb muted"></div></div>`).join('');
}
const collect = (root, qs) => qs.map((q, i) => q.kind === 'gap' ? $(`[data-gap="${i}"]`, root).value : ($(`input[name$="${i}"]:checked`, $$('.q', root)[i])?.value ?? null));
function showResult(root, out) {
  $$('.q', root).forEach((el, i) => {
    el.classList.add(out.detail[i].ok ? 'good' : 'bad');
    $('.fb', el).textContent = out.detail[i].ok ? '¡Correcto!' : `Respuesta correcta: ${out.detail[i].correct}`;
  });
}

// ---------- vista del alumno (enlace del grupo, sin registro) ----------
async function studentView(token) {
  let data;
  try { data = await api('/s/' + token); } catch (e) { app.innerHTML = `<main><div class="card"><h2>Enlace no válido</h2><p>${esc(e.message)} Pide a tu profesor un enlace nuevo.</p></div></main>`; return; }
  const name = localStorage.getItem('hilo-alumno') || '';
  app.innerHTML = `<div class="student-top"><a class="brand" href="/s/${esc(token)}"><img src="/logo.svg" alt="">Hilo</a></div>
  <main><h1>${esc(data.course.title)}</h1><p class="muted"><span class="badge">${esc(data.course.level)}</span> Grupo: ${esc(data.group)}</p>
  ${data.course.descr ? `<p>${esc(data.course.descr)}</p>` : ''}
  <div class="card"><label for="nm">Tu nombre (para que tu profesor vea tu progreso)</label><input id="nm" value="${esc(name)}" maxlength="60" placeholder="Nombre y apellido"></div>
  ${data.units.map((u) => `<div class="card unit"><h3>${esc(u.title)}</h3>${u.resources.map((r) => `<div class="res-s" data-id="${r.id}"><h3 style="margin-top:14px">${r.type === 'exercise' ? '✏️' : '📖'} ${esc(r.title)}</h3>
    ${r.type === 'lesson' ? `<div class="lesson-body">${esc(r.body)}</div>${mediaHTML(r.media)}` : `<div class="quiz">${quizHTML(r.questions, 'r' + r.id + '_')}</div><button class="btn menta check">Comprobar</button><span class="res-out muted"></span>`}</div>`).join('')}</div>`).join('')}
  ${data.exams.length ? `<h2>Tests</h2>${data.exams.map((e) => `<div class="card exam" data-id="${e.id}"><h3>📝 ${esc(e.title)}</h3><div class="quiz">${quizHTML(e.questions, 'e' + e.id + '_')}</div><button class="btn check">Enviar test</button><span class="res-out muted"></span></div>`).join('')}` : ''}
  </main>`;
  $('#nm').addEventListener('input', (e) => localStorage.setItem('hilo-alumno', e.target.value));
  const wire = (box, kind, ref, qs) => guard($('.check', box), async () => {
    const student = $('#nm').value.trim();
    const out = $('.res-out', box);
    if (!student) { out.textContent = ' Escribe tu nombre arriba primero.'; $('#nm').focus(); return; }
    try {
      const r = await api(`/s/${token}/submit`, 'POST', { student, kind, ref, answers: collect($('.quiz', box), qs) });
      showResult($('.quiz', box), r); out.textContent = ` Resultado: ${r.score} de ${r.total}`;
    } catch (e) { out.textContent = ' ' + e.message; }
  });
  data.units.forEach((u) => u.resources.filter((r) => r.type === 'exercise').forEach((r) => wire($(`.res-s[data-id="${r.id}"]`), 'exercise', r.id, r.questions)));
  data.exams.forEach((e) => wire($(`.exam[data-id="${e.id}"]`), 'exam', e.id, e.questions));
}

// ---------- esqueleto del profesor ----------
const NAV = [['#/', 'Cursos'], ['#/grupos', 'Grupos'], ['#/tests', 'Tests'], ['#/favoritos', 'Favoritos'], ['#/avisos', 'Avisos']];
function shell(html, active) {
  app.innerHTML = `<header class="top"><a class="brand" href="#/"><img src="/logo.svg" alt="">Hilo</a>
    <nav>${NAV.map(([h, t]) => `<a href="${h}" class="${h === active ? 'on' : ''}">${t}</a>`).join('')}</nav>
    <span class="who">${esc(me.name)} · <a href="#" id="out" style="color:#A9E8D3">Salir</a></span></header><main>${html}</main>`;
  $('#out').addEventListener('click', async (e) => { e.preventDefault(); await api('/logout', 'POST'); me = null; render(); });
}

function authView() {
  app.innerHTML = `<main><div class="hero"><img src="/logo.svg" width="48" alt=""><h1>Hilo</h1><p>Tu método, tejido paso a paso. Crea cursos de inglés, compártelos con un enlace y mira cómo avanza cada alumno, sin papeleo.</p></div>
  <div class="card auth"><div class="tabs"><button class="btn" id="t-in">Entrar</button><button class="btn ghost" id="t-up">Crear cuenta</button></div>
  <form id="f"><div id="nm-w" hidden><label for="n">Tu nombre</label><input id="n" autocomplete="name"></div>
  <label for="e">Correo</label><input id="e" type="email" autocomplete="email" required>
  <label for="p">Contraseña <span class="muted">(8 caracteres o más)</span></label><input id="p" type="password" autocomplete="current-password" required>
  <div id="m"></div><p><button class="btn" id="go">Entrar</button></p></form></div></main>`;
  let up = false;
  const mode = (u) => { up = u; $('#nm-w').hidden = !u; $('#go').textContent = u ? 'Crear mi cuenta' : 'Entrar'; $('#t-in').className = 'btn' + (u ? ' ghost' : ''); $('#t-up').className = 'btn' + (u ? '' : ' ghost'); };
  $('#t-in').onclick = () => mode(false); $('#t-up').onclick = () => mode(true);
  $('#f').addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await api(up ? '/register' : '/login', 'POST', { name: $('#n').value, email: $('#e').value, password: $('#p').value }); await boot(); location.hash = '#/'; }
    catch (er) { msg($('#m'), er.message); }
  });
}

// ---------- cursos ----------
async function coursesView() {
  const cs = await api('/courses');
  shell(`<div class="spread"><h1>Mis cursos</h1></div>
  <div class="grid">${cs.map((c) => `<a class="course" href="#/curso/${c.id}"><span class="badge">${esc(c.level)}</span><h3 style="margin-top:8px">${esc(c.title)}</h3><p class="muted">${esc(c.descr)}</p><p class="muted">${c.units} unidades · ${c.resources} recursos</p></a>`).join('')}</div>
  <div class="card" style="margin-top:20px"><h2>Nuevo curso</h2><div class="row"><div class="grow"><label for="ct">Título</label><input id="ct" maxlength="100" placeholder="Inglés para reuniones"></div>
  <div><label for="cl">Nivel</label><select id="cl">${['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => `<option>${l}</option>`).join('')}</select></div></div>
  <label for="cd">Descripción (opcional)</label><input id="cd" maxlength="300"><div id="m"></div><p><button class="btn" id="cc">Crear curso</button></p></div>`, '#/');
  guard($('#cc'), async () => { try { const r = await api('/courses', 'POST', { title: $('#ct').value, level: $('#cl').value, descr: $('#cd').value }); location.hash = '#/curso/' + r.id; } catch (e) { msg($('#m'), e.message); } });
}

async function courseView(id) {
  const c = await api('/courses/' + id);
  const qForm = () => `<div class="q-edit card" style="background:var(--crema)"><label>Pregunta (para un hueco usa ___)</label><input class="qq"><div class="row"><div><label>Tipo</label><select class="qk"><option value="choice">Opción múltiple</option><option value="gap">Rellenar hueco</option></select></div></div>
    <div class="qc"><label>Opciones (una por línea, la correcta primero)</label><textarea class="qo" rows="3"></textarea></div>
    <div class="qg" hidden><label>Respuesta correcta</label><input class="qa"></div><button class="btn ghost small rm" type="button">Quitar</button></div>`;
  shell(`<p><a href="#/">← Mis cursos</a></p><div class="spread"><div><span class="badge">${esc(c.level)}</span><h1>${esc(c.title)}</h1><p class="muted">${esc(c.descr)}</p></div><button class="btn ghost small" id="del">Borrar curso</button></div>
  ${c.units.map((u) => `<div class="card unit"><h3>${esc(u.title)}</h3>${u.resources.map((r) => `<div class="res"><div style="flex:1">${r.type === 'exercise' ? '✏️' : '📖'} <b>${esc(r.title)}</b>${r.type === 'lesson' ? `<div class="lesson-body">${esc(r.body)}</div>${mediaHTML(r.media)}` : `<div class="muted">${r.data.length} preguntas autocorregidas</div>`}</div>
    <div class="row"><button class="btn ghost small fav" data-id="${r.id}">${r.fav ? '★' : '☆'}</button><button class="btn ghost small rdel" data-id="${r.id}">Quitar</button></div></div>`).join('') || '<p class="muted">Todavía no hay recursos.</p>'}
    <details style="margin-top:12px"><summary class="btn ghost small" style="display:inline-block">+ Añadir recurso</summary><div class="newres" data-unit="${u.id}">
      <label>Título</label><input class="rt" maxlength="120"><label>Tipo</label><select class="rtype"><option value="lesson">Lección (texto)</option><option value="exercise">Ejercicio (preguntas)</option></select>
      <div class="lessonf"><label>Texto de la lección</label><textarea class="rb" rows="5"></textarea>
        <label>Audio o vídeo (opcional)</label><input class="rmedia" placeholder="Pega un enlace https:// de audio, vídeo o YouTube"><p class="muted" style="margin-top:4px">Se mostrará como reproductor dentro de la lección.</p></div>
      <div class="exf" hidden><div class="qs"></div><div class="row"><button class="btn ghost small addq" type="button">+ Pregunta</button>
        ${ai ? `<button class="btn menta small aibtn" type="button">✨ Crear con IA</button>` : '<span class="muted">La IA se activa cuando conectas Claude en tu servidor.</span>'}</div>
        <div class="aibox" hidden><label>Tema o texto (ej. "pedir comida en un restaurante")</label><textarea class="aitopic" rows="3"></textarea><div class="row"><div><label>Preguntas</label><input class="ain" type="number" value="6" min="1" max="15" style="width:90px"></div></div><button class="btn small aigo" type="button">Generar</button></div></div>
      <div class="rm-msg"></div><p><button class="btn small saveres">Guardar recurso</button></p></div></details></div>`).join('')}
  <div class="card"><h3>Nueva unidad</h3><div class="row"><input id="un" class="grow" maxlength="100" placeholder="Ej. Viajes y aeropuertos"><button class="btn" id="ua">Añadir unidad</button></div><div id="m"></div></div>`, '#/');

  guard($('#del'), async () => { if (confirm('¿Borrar este curso con todo su contenido? No se puede deshacer.')) { await api('/courses/' + id, 'DELETE'); location.hash = '#/'; } });
  guard($('#ua'), async () => { try { await api(`/courses/${id}/units`, 'POST', { title: $('#un').value }); courseView(id); } catch (e) { msg($('#m'), e.message); } });
  $$('.fav').forEach((b) => guard(b, async () => { const r = await api(`/resources/${b.dataset.id}/fav`, 'POST'); b.textContent = r.fav ? '★' : '☆'; }));
  $$('.rdel').forEach((b) => guard(b, async () => { if (confirm('¿Quitar este recurso?')) { await api('/resources/' + b.dataset.id, 'DELETE'); courseView(id); } }));
  $$('.newres').forEach((box) => {
    const addQ = (q) => {
      const d = document.createElement('div'); d.innerHTML = qForm(); const el = d.firstElementChild; $('.qs', box).append(el);
      const kind = (k) => { $('.qc', el).hidden = k === 'gap'; $('.qg', el).hidden = k !== 'gap'; };
      $('.qk', el).onchange = (e) => kind(e.target.value); $('.rm', el).onclick = () => el.remove();
      if (q) { $('.qq', el).value = q.q; $('.qk', el).value = q.kind; kind(q.kind); if (q.kind === 'gap') $('.qa', el).value = q.answer; else $('.qo', el).value = [q.options[q.answer], ...q.options.filter((_, i) => i !== q.answer)].join('\n'); }
    };
    $('.rtype', box).onchange = (e) => { const ex = e.target.value === 'exercise'; $('.lessonf', box).hidden = ex; $('.exf', box).hidden = !ex; if (ex && !$('.qs', box).children.length) addQ(); };
    $('.addq', box).onclick = () => addQ();
    const aib = $('.aibtn', box); if (aib) { aib.onclick = () => { $('.aibox', box).hidden = !$('.aibox', box).hidden; };
      guard($('.aigo', box), async () => { const m = $('.rm-msg', box); msg(m, 'Pensando… puede tardar un minuto.', true);
        try { const r = await api('/ai/exercise', 'POST', { topic: $('.aitopic', box).value, level: c.level, count: $('.ain', box).value }); $('.qs', box).innerHTML = ''; r.questions.forEach(addQ); msg(m, `La IA ha preparado ${r.questions.length} preguntas. Revísalas antes de guardar.`, true); }
        catch (e) { msg(m, e.message); } }); }
    guard($('.saveres', box), async () => {
      const type = $('.rtype', box).value; const m = $('.rm-msg', box);
      const questions = type === 'exercise' ? $$('.q-edit', box).map((el) => { const kind = $('.qk', el).value; const q = $('.qq', el).value;
        if (kind === 'gap') return { kind, q, answer: $('.qa', el).value }; const o = $('.qo', el).value.split('\n').map((s) => s.trim()).filter(Boolean); return { kind, q, options: o, answer: 0 }; }) : undefined;
      try { await api(`/units/${box.dataset.unit}/resources`, 'POST', { type, title: $('.rt', box).value, body: $('.rb', box).value, media: $('.rmedia', box)?.value, questions }); courseView(id); } catch (e) { msg(m, e.message); }
    });
  });
}

// ---------- grupos y progreso ----------
async function groupsView() {
  const [gs, cs] = await Promise.all([api('/groups'), api('/courses')]);
  shell(`<h1>Grupos</h1><p class="muted">Cada grupo tiene un enlace para tus alumnos. No necesitan cuenta.</p>
  ${gs.map((g) => `<a class="course" style="margin-bottom:12px" href="#/grupo/${g.id}"><div class="spread"><div><h3>${esc(g.name)}</h3><span class="muted">${esc(g.ctitle)} · ${g.alumnos} alumnos</span></div>${g.alertas ? `<span class="badge warn">${g.alertas} aviso${g.alertas > 1 ? 's' : ''}</span>` : '<span class="badge ok">Todo en marcha</span>'}</div></a>`).join('') || '<div class="card muted">Aún no tienes grupos.</div>'}
  <div class="card"><h2>Nuevo grupo</h2>${cs.length ? `<div class="row"><div class="grow"><label for="gn">Nombre</label><input id="gn" maxlength="80" placeholder="Equipo de ventas · martes"></div>
  <div class="grow"><label for="gc">Curso</label><select id="gc">${cs.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select></div></div><div id="m"></div><p><button class="btn" id="gg">Crear grupo</button></p>` : '<p>Crea primero un curso.</p>'}</div>`, '#/grupos');
  if (cs.length) guard($('#gg'), async () => { try { const r = await api('/groups', 'POST', { name: $('#gn').value, course: Number($('#gc').value) }); location.hash = '#/grupo/' + r.id; } catch (e) { msg($('#m'), e.message); } });
}
async function groupView(id) {
  const d = await api(`/groups/${id}/progress`);
  const link = `${location.origin}/s/${d.group.token}`;
  shell(`<p><a href="#/grupos">← Grupos</a></p><div class="spread"><h1>${esc(d.group.name)}</h1><button class="btn ghost small" id="del">Borrar grupo</button></div>
  <div class="card"><h3>Enlace para alumnos</h3><p class="copy" id="lk">${esc(link)}</p><button class="btn menta small" id="cp">Copiar enlace</button></div>
  <div class="card"><h3>Progreso del grupo</h3>${d.students.length ? `<table><tr><th>Alumno</th><th>Media</th><th>Intentos</th><th>Última vez</th><th>Aviso</th></tr>${d.students.map((s) => `<tr><td>${esc(s.student)}</td><td><div class="row"><div class="bar grow"><i style="width:${s.media}%"></i></div>${s.media}%</div></td><td>${s.intentos}</td><td>${hace(s.ultima)}</td><td>${s.alerta === 'inactivo' ? '<span class="badge warn">Sin entrar 7+ días</span>' : s.alerta === 'refuerzo' ? '<span class="badge warn">Necesita refuerzo</span>' : '<span class="badge ok">Bien</span>'}</td></tr>`).join('')}</table>` : '<p class="muted">Nadie ha entrado todavía. Comparte el enlace.</p>'}</div>
  ${d.recent.length ? `<div class="card"><h3>Actividad reciente</h3>${d.recent.map((r) => `<div class="res"><span>${esc(r.student)} · ${r.kind === 'exam' ? 'test' : 'ejercicio'}</span><span>${r.score}/${r.total} · ${fecha(r.ts)}</span></div>`).join('')}</div>` : ''}`, '#/grupos');
  $('#cp').onclick = async () => { await navigator.clipboard?.writeText(link); $('#cp').textContent = '¡Copiado!'; };
  guard($('#del'), async () => { if (confirm('¿Borrar el grupo y su progreso?')) { await api('/groups/' + id, 'DELETE'); location.hash = '#/grupos'; } });
}

// ---------- tests, favoritos, avisos ----------
async function testsView() {
  const [es, cs] = await Promise.all([api('/exams'), api('/courses')]);
  shell(`<h1>Tests</h1><p class="muted">Genera un test al azar con las preguntas de los ejercicios de tu curso. Tus alumnos lo ven en el enlace de su grupo y se corrige solo.</p>
  ${es.map((e) => `<div class="card spread"><div><b>📝 ${esc(e.title)}</b><div class="muted">${esc(e.ctitle)} · ${e.n} preguntas · ${fecha(e.ts)}</div></div><button class="btn ghost small ed" data-id="${e.id}">Borrar</button></div>`).join('')}
  <div class="card"><h2>Generar test</h2>${cs.length ? `<div class="row"><div class="grow"><label for="tt">Título</label><input id="tt" maxlength="100" value="Test de repaso"></div><div class="grow"><label for="tc">Curso</label><select id="tc">${cs.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select></div><div><label for="tn">Preguntas</label><input id="tn" type="number" min="1" max="40" value="10" style="width:100px"></div></div><div id="m"></div><p><button class="btn" id="tg">Generar test</button></p>` : '<p>Crea primero un curso con ejercicios.</p>'}</div>`, '#/tests');
  $$('.ed').forEach((b) => guard(b, async () => { await api('/exams/' + b.dataset.id, 'DELETE'); testsView(); }));
  if (cs.length) guard($('#tg'), async () => { try { await api('/exams/generate', 'POST', { title: $('#tt').value, course: Number($('#tc').value), count: Number($('#tn').value) }); testsView(); } catch (e) { msg($('#m'), e.message); } });
}
async function favsView() {
  const f = await api('/favorites');
  shell(`<h1>Favoritos</h1>${f.map((r) => `<a class="course" style="margin-bottom:10px" href="#/curso/${r.course}"><b>${r.type === 'exercise' ? '✏️' : '📖'} ${esc(r.title)}</b><div class="muted">${esc(r.ctitle)}</div></a>`).join('') || '<div class="card muted">Marca con ☆ los recursos que uses más y aparecerán aquí.</div>'}
  <div class="card"><h3>Buscar en mis recursos</h3><input id="q" placeholder="Escribe una palabra…"><div id="sr"></div></div>`, '#/favoritos');
  let t; $('#q').addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(async () => { const q = e.target.value.trim(); if (!q) { $('#sr').innerHTML = ''; return; }
    const r = await api('/search?q=' + encodeURIComponent(q)); $('#sr').innerHTML = r.map((x) => `<div class="res"><a href="#/curso/${x.course}">${esc(x.title)}</a><span class="muted">${esc(x.ctitle)}</span></div>`).join('') || '<p class="muted">Sin resultados.</p>'; }, 250); });
}
async function newsView() {
  const [n, rep] = await Promise.all([api('/news'), api('/report')]);
  shell(`<h1>Avisos</h1><div class="card"><h3>Informe de esta semana</h3><pre class="report">${esc(rep.text)}</pre><p class="muted">Cada semana se guarda aquí un informe nuevo automáticamente.</p></div>
  ${n.map((x) => `<div class="card"><div class="spread"><h3>${esc(x.title)}</h3><span class="muted">${fecha(x.ts)}</span></div><pre class="report" style="background:none;padding:0">${esc(x.body)}</pre></div>`).join('')}
  <div class="card"><h3>Anotar un aviso</h3><input id="nt" maxlength="100" placeholder="Título"><label for="nb">Texto</label><textarea id="nb" rows="3"></textarea><div id="m"></div><p><button class="btn" id="na">Guardar aviso</button></p></div>`, '#/avisos');
  guard($('#na'), async () => { try { await api('/news', 'POST', { title: $('#nt').value, body: $('#nb').value }); newsView(); } catch (e) { msg($('#m'), e.message); } });
}

// ---------- arranque ----------
async function boot() { const r = await api('/me'); me = r.user; ai = r.ai; }
async function render() {
  const sm = location.pathname.match(/^\/s\/([^/]+)/);
  if (sm) return studentView(sm[1]);
  if (!me) return authView();
  const h = location.hash || '#/'; let m;
  try {
    if (h === '#/') await coursesView();
    else if ((m = h.match(/^#\/curso\/(\d+)$/))) await courseView(m[1]);
    else if (h === '#/grupos') await groupsView();
    else if ((m = h.match(/^#\/grupo\/(\d+)$/))) await groupView(m[1]);
    else if (h === '#/tests') await testsView();
    else if (h === '#/favoritos') await favsView();
    else if (h === '#/avisos') await newsView();
    else location.hash = '#/';
  } catch (e) { if (e.status === 401) { me = null; authView(); } else shell(`<div class="err">${esc(e.message)}</div>`, ''); }
}
addEventListener('hashchange', render);
await boot(); render();
