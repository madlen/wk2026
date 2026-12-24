'use strict';

const state = {
  unlocked: false,
  view: 'bewertung',
  ratings: {},
  comments: {},
  otherActions: [],
  ranking: new Set(),
  rankingDone: false,
  commentFilter: 'alle',
  dezentralWho: '',
  expanded: new Set(),
  demoNoteShown: false
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function allQuestions() {
  const out = [];
  SECTIONS.forEach((sec) => sec.questions.forEach((q) => out.push({ section: sec, q })));
  return out;
}

function qKey(q) {
  return q.perWahlkreis ? q.id + ' :: ' + state.dezentralWho : q.id;
}

function questionTitle(ref) {
  return `<span class="q-text">${esc(ref.q.text)}</span>`;
}

function countComments(qid) {
  const list = state.comments[qid] || [];
  return list.reduce((n, c) => n + 1 + c.replies.length, 0);
}

/* ---------- rating widgets ---------- */

function scaleLabelHtml(label) {
  return esc(label).replace('nicht', '<strong>nicht</strong>').replace('Übertrifft', '<strong>Übertrifft</strong>');
}

function scaleRow() {
  return `<div class="scale scale-static">` +
    SCALE.map((s) => `<button type="button" class="scale-btn" disabled tabindex="-1"><span class="scale-num">${s.value}</span><span class="scale-label">${scaleLabelHtml(s.label)}</span></button>`).join('') +
    `</div>`;
}

function ratingButtons(qid) {
  const current = state.ratings[qid];
  return `<div class="scale" role="radiogroup" aria-label="Bewertung">` +
    SCALE.map((s) => `<button type="button" class="scale-btn compact${current === s.value ? ' active' : ''}" data-rate="${qid}" data-value="${s.value}" aria-pressed="${current === s.value}" aria-label="${s.value} – ${esc(s.label)}" title="${esc(s.label)}"><span class="scale-num">${s.value}</span></button>`).join('') +
    `</div>`;
}

function commentThread(qid) {
  const list = state.comments[qid] || [];
  if (!list.length) return `<p class="comments-empty">Noch keine veröffentlichten Kommentare.</p>`;
  return list.map((c) => commentCard(qid, c, 0)).join('');
}

function commentCard(qid, c, depth) {
  const replies = (c.replies || []).map((r) => commentCard(qid, r, depth + 1)).join('');
  return `<article class="comment${depth ? ' nested' : ''}">
    <header><span class="comment-name">${esc(c.name)}</span><span class="comment-meta">veröffentlichter Kommentar</span></header>
    <p class="comment-text">${esc(c.text)}</p>
    <div class="comment-actions">
      ${depth === 0 ? `<button type="button" class="link-btn" data-reply-toggle="${qid}" data-cid="${c.id}">Antworten</button>` : ''}
    </div>
    <div class="reply-form hidden" id="reply-${c.id}">
      <form data-reply-form="${qid}" data-cid="${c.id}">
        <input type="text" name="name" placeholder="Vor- und Nachname" required>
        <textarea name="text" rows="2" placeholder="Dein Kommentar zu diesem Beitrag" required></textarea>
        <button type="submit" class="btn btn-small">Antwort veröffentlichen</button>
      </form>
    </div>
    ${replies}
  </article>`;
}

function commentForm(qid) {
  return `<div class="comment-form hidden" id="comment-form-${qid}">
    <form data-comment-form="${qid}">
      <input type="text" name="name" placeholder="Vor- und Nachname" required>
      <textarea name="text" rows="3" placeholder="Dein Kommentar zu diesem Beitrag" required></textarea>
      <label class="checkbox"><input type="checkbox" name="ok" required> Ich bin damit einverstanden, dass mein Kommentar mit meinem Namen veröffentlicht wird.</label>
      <button type="submit" class="btn btn-small">Kommentar veröffentlichen</button>
    </form>
  </div>`;
}

function questionBlock(ref) {
  const { q, section } = ref;
  const key = qKey(q);
  const imgHtml = (src) => `<img class="question-img" src="${esc(src)}" alt="Plakat: ${esc(q.text)}">`;
  const img = q.image
    ? imgHtml(q.image)
    : q.images && q.images.length
    ? `<div class="question-imgs">${q.images.map(imgHtml).join('')}${q.imagePlaceholder ? `<div class="img-placeholder" aria-hidden="true"><span>Platzhalter</span>Bild des Formats einfügen</div>` : ''}</div>`
    : section.imagePlaceholder && q.image !== false
    ? `<div class="img-placeholder" aria-hidden="true"><span>Platzhalter</span>Bild des Formats einfügen</div>`
    : '';
  const link = q.link
    ? `<a class="q-link" href="${esc(q.link.url)}" target="_blank" rel="noopener">${esc(q.link.label)} ↗</a>`
    : '';
  const freetext = q.freetextLabel
    ? `<input type="text" class="freetext" placeholder="${esc(q.freetextLabel)}" aria-label="${esc(q.freetextLabel)}">`
    : '';
  const subtext = q.subtext
    ? `<p class="q-subtext">${esc(q.subtext)}</p>`
    : q.subtextLink
    ? `<p class="q-subtext"><a href="${esc(q.subtextLink)}" target="_blank" rel="noopener">${esc(q.subtextLink)}</a></p>`
    : '';
  if (q.perWahlkreis && !state.dezentralWho) {
    return `<div class="question" id="${q.id}">
    <div class="question-head">
      <h4 class="question-title">${questionTitle(ref)}</h4>
      ${subtext}
      ${link}
      ${freetext}
      <p class="comments-empty">Bitte wähl zuerst aus, für welche:n Direktkandidat:in Du bewerten und kommentieren möchtest.</p>
    </div>
  </div>`;
  }
  const count = countComments(key);
  const imageCount = (q.image ? 1 : 0) + (q.images ? q.images.length : 0);
  const stacked = imageCount >= 3;
  return `<div class="question" id="${q.id}">
    <div class="question-head">
      <h4 class="question-title">${questionTitle(ref)}</h4>
      ${subtext}
      ${link}
      ${freetext}
    </div>
    <div class="question-body${stacked ? ' question-body-stacked' : ''}">
      <div class="question-media">${img}</div>
      <div class="question-rate">
        ${ratingButtons(key)}
        <div class="comment-toggle-row">
          <button type="button" class="link-btn" data-comments-toggle="${key}">${count ? `💬 Kommentare (${count})` : '💬 Kommentieren'}</button>
        </div>
        <div class="comments-area hidden" id="comments-${key}">
          <div class="comments-list" data-list="${key}">${commentThread(key)}</div>
          ${count ? `<div class="comment-open-row"><button type="button" class="link-btn" data-comment-open="${key}">Kommentieren</button></div>` : ''}
          ${commentForm(key)}
        </div>
      </div>
    </div>
  </div>`;
}

function sectionCounter(sec) {
  const rated = sec.questions.filter((q) => state.ratings[qKey(q)]).length;
  return `(${rated}/${sec.questions.length})`;
}

function sectionBlock(sec) {
  let lastGroup = null;
  let lastSub = null;
  let selectorShown = false;
  const parts = [];
  sec.questions.forEach((q) => {
    if (q.subsection && q.subsection !== lastSub) {
      parts.push(`<h3 class="group-title subsection-title">${esc(q.subsection)}</h3>`);
      if (sec.subsectionIntros && sec.subsectionIntros[q.subsection]) {
        parts.push(`<p class="section-intro">${esc(sec.subsectionIntros[q.subsection])}</p>`);
      }
      lastSub = q.subsection;
    } else if (!q.subsection) {
      lastSub = null;
    }
    if (q.group && q.group !== lastGroup) {
      parts.push(`<h3 class="group-title">${esc(q.group)}</h3>`);
      lastGroup = q.group;
    } else if (!q.group) {
      lastGroup = null;
    }
    if (sec.wahlkreisSelectorGroup && q.group === sec.wahlkreisSelectorGroup && !selectorShown) {
      selectorShown = true;
      parts.push(`<div class="wahlkreis-select-wrap"><label class="filter-label" for="wahlkreis-select">Für welche:n Direktkandidat:in möchtest Du bewerten und kommentieren?
        <select id="wahlkreis-select" data-wahlkreis-select>
          <option value=""${state.dezentralWho ? '' : ' selected'}>Bitte auswählen</option>
          ${WAHLKREISE.map((w) => `<option value="${esc(w)}"${state.dezentralWho === w ? ' selected' : ''}>${esc(w)}</option>`).join('')}
        </select>
      </label></div>`);
    }
    parts.push(questionBlock({ q, section: sec }));
  });
  const other = sec.otherActions ? otherActionsBlock() : '';
  const open = state.expanded.has(sec.id);
  return `<section class="cd-section" id="section-${sec.id}">
    <h2 class="section-toggle-h"><button type="button" class="section-toggle" data-section-toggle="${sec.id}" aria-expanded="${open}" aria-controls="section-body-${sec.id}">
      <span class="bars" aria-hidden="true"></span>
      <span class="section-toggle-title">${esc(sec.title)}</span>
      <span class="section-count" data-section-count="${sec.id}">${sectionCounter(sec)}</span>
      <span class="section-arrow" aria-hidden="true">${open ? '▾' : '▸'}</span>
    </button></h2>
    <div class="section-body${open ? '' : ' hidden'}" id="section-body-${sec.id}">
      <p class="section-intro">${esc(sec.intro)}</p>
      ${scaleRow()}
      ${parts.join('')}
      ${other}
    </div>
  </section>`;
}

function otherActionsBlock() {
  const entries = state.otherActions.map((e) => `<li><strong>${esc(e.name)}</strong> · ${esc(e.wahlkreis)}<p>${esc(e.feedback)}</p></li>`).join('');
  return `<div class="other-actions">
    <h3 class="group-title">Hast Du an anderen Aktionen teilgenommen?</h3>
    <p>Dann teile Dein Feedback mit uns.</p>
    <form data-other-form>
      <input type="text" name="name" placeholder="Name der Aktion *" required>
      <select name="wahlkreis" required>
        <option value="" disabled selected>Wahlkreis wählen *</option>
        ${WAHLKREISE.map((w) => `<option value="${esc(w)}">${esc(w)}</option>`).join('')}
      </select>
      <textarea name="feedback" rows="3" placeholder="Dein Feedback zu dieser Aktion *" required></textarea>
      <button type="submit" class="btn btn-small">Feedback absenden</button>
    </form>
    <ul class="other-list">${entries}</ul>
  </div>`;
}

/* ---------- comments overview ---------- */

function renderOverview() {
  const rows = [];
  allQuestions().forEach((ref) => {
    if (ref.q.perWahlkreis) {
      Object.keys(state.comments)
        .filter((k) => k.startsWith(ref.q.id + ' :: '))
        .forEach((k) => {
          const who = k.slice(ref.q.id.length + 4);
          (state.comments[k] || []).forEach((c) => rows.push({ ref, c, key: k, who }));
        });
    } else {
      (state.comments[ref.q.id] || []).forEach((c) => rows.push({ ref, c, key: ref.q.id }));
    }
  });
  const filtered = state.commentFilter === 'alle'
    ? rows
    : rows.filter((r) => r.ref.section.id === state.commentFilter);
  const options = ['<option value="alle">Alle Themenbereiche</option>']
    .concat(SECTIONS.map((s) => `<option value="${s.id}"${state.commentFilter === s.id ? ' selected' : ''}>${esc(s.title)}</option>`))
    .join('');
  const list = filtered.length
    ? filtered.map((r) => `<div class="overview-item">
        <header><span class="q-group">${esc(r.ref.section.title)}</span><span class="q-text">${esc(r.ref.q.text)}</span>${r.who ? `<span class="q-who">${esc(r.who)}</span>` : ''}</header>
        ${commentCard(r.key, r.c, 0)}
      </div>`).join('')
    : '<p class="comments-empty">Keine veröffentlichten Kommentare in diesem Themenbereich.</p>';
  return `<div class="section-head"><span class="bars" aria-hidden="true"></span><h2>Übersicht der veröffentlichten Kommentare</h2></div>
    <p class="section-intro">Alle veröffentlichten Kommentare zu den Fragen – inklusive Bewertungen und Antworten.</p>
    <label class="filter-label">Filtern nach Themenbereich:
      <select id="comment-filter">${options}</select>
    </label>
    <div class="overview-list">${list}</div>`;
}

/* ---------- ranking ---------- */

function renderRanking() {
  if (state.rankingDone) {
    const chosen = RANKING_TOPICS.filter((t) => state.ranking.has(t.id));
    return `<div class="confirm-panel">
      <img src="assets/sonnenblume-gelb.svg" alt="" class="confirm-flower">
      <h2>Danke, Deine Auswahl wurde erfasst!</h2>
      <p>Die folgenden von Dir gewählten Workshop-Vorschläge fließen in das Ranking ein. Erreichen sie unter allen abgegeben Stimmen die Mehrheit, werden sie im Rahmen der Break-Outs behandelt:</p>
      <ul class="confirm-list">${chosen.map((t) => `<li>${esc(t.title)}</li>`).join('')}</ul>
      <button type="button" class="btn btn-outline" data-ranking-reset>Auswahl ändern</button>
    </div>`;
  }
  const count = state.ranking.size;
  const cards = RANKING_TOPICS.map((t) => {
    const active = state.ranking.has(t.id);
    const disabled = !active && count >= 2;
    return `<button type="button" class="rank-card${active ? ' active' : ''}${disabled ? ' disabled' : ''}" data-rank="${t.id}" aria-pressed="${active}" ${disabled ? 'disabled' : ''}>
      <span class="rank-check" aria-hidden="true">✓</span>
      <span class="rank-title">${esc(t.title)}</span>
      <span class="rank-desc">${esc(t.desc)}</span>
    </button>`;
  }).join('');
  return `<div class="section-head"><span class="bars" aria-hidden="true"></span><h2>Ranking</h2></div>
    <p class="section-intro">Als Kreisvorstand organisieren wir im Anschluss einen Workshop mit 2 interaktiven Break-Out Sessions. Ziel: gemeinsam neue Ideen für künftige Wahlkämpfe erarbeiten. Wähle dazu bis zu zwei Optionen aus.</p>
    <p class="rank-count"><strong>${count}</strong> von 2 Themen ausgewählt</p>
    <div class="rank-grid">${cards}</div>
    <button type="button" class="btn" data-ranking-submit ${count === 0 ? 'disabled' : ''}>Auswahl bestätigen</button>`;
}

/* ---------- mounting ---------- */

function renderBewertung() {
  const demoNote = state.demoNoteShown ? '' :
    `<div class="demo-note">Statischer Entwurf: Eingaben werden nicht gespeichert und nur lokal in dieser Ansicht angezeigt.</div>`;
  return demoNote +
    `<div class="scale-legend">
      <h3>Skala zur Beantwortung der Fragen</h3>
      ${scaleRow()}
      <p>Zu jeder Frage kann ein Kommentar (mit Name) veröffentlicht werden. Veröffentlichte Kommentare können ebenfalls kommentiert werden.</p>
    </div>` +
    SECTIONS.map(sectionBlock).join('');
}

function setView(view) {
  state.view = view;
  document.querySelectorAll('.view').forEach((v) => v.classList.add('hidden'));
  const el = document.getElementById('view-' + view);
  el.classList.remove('hidden');
  if (view === 'bewertung') el.innerHTML = renderBewertung();
  if (view === 'kommentare') el.innerHTML = renderOverview();
  if (view === 'ranking') el.innerHTML = renderRanking();
  document.querySelectorAll('#main-nav a').forEach((a) => {
    const active = a.dataset.view === view;
    a.classList.toggle('active', active);
    a.setAttribute('aria-current', active ? 'page' : 'false');
  });
  window.scrollTo({ top: 0 });
}

function refreshQuestion(key) {
  const baseId = key.split(' :: ')[0];
  const ref = allQuestions().find((r) => r.q.id === baseId);
  const el = document.querySelector('.question#' + CSS.escape(baseId));
  if (!ref || !el) return;
  const area = el.querySelector('.comments-area');
  const wasOpen = area ? !area.classList.contains('hidden') : false;
  el.outerHTML = questionBlock(ref);
  if (wasOpen) {
    const freshArea = document.querySelector('.question#' + CSS.escape(baseId) + ' .comments-area');
    if (freshArea) freshArea.classList.remove('hidden');
  }
}

function refreshRanking() {
  document.getElementById('view-ranking').innerHTML = renderRanking();
}

function updateSectionCounter(key) {
  const baseId = key.split(' :: ')[0];
  const sec = SECTIONS.find((s) => s.questions.some((q) => q.id === baseId));
  if (!sec) return;
  const el = document.querySelector('[data-section-count="' + sec.id + '"]');
  if (el) el.textContent = sectionCounter(sec);
}

/* ---------- events ---------- */

function findComment(qid, cid) {
  const list = state.comments[qid] || [];
  for (const c of list) {
    if (c.id === cid) return c;
    for (const r of c.replies) if (r.id === cid) return r;
  }
  return null;
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

document.addEventListener('click', (e) => {
  if (e.target.classList && e.target.classList.contains('question-img')) {
    const lb = document.getElementById('lightbox');
    const img = lb.querySelector('img');
    img.src = e.target.src;
    img.alt = e.target.alt;
    lb.classList.remove('hidden');
    return;
  }
  if (e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')) {
    closeLightbox();
    return;
  }
  const t = e.target.closest('[data-rate],[data-comments-toggle],[data-comment-open],[data-reply-toggle],[data-rank],[data-ranking-submit],[data-ranking-reset],[data-goto-question],[data-section-toggle],#main-nav a');
  if (!t) return;

  if (t.matches('#main-nav a')) {
    e.preventDefault();
    setView(t.dataset.view);
    return;
  }
  if (t.dataset.sectionToggle) {
    const id = t.dataset.sectionToggle;
    const open = !state.expanded.has(id);
    if (open) state.expanded.add(id); else state.expanded.delete(id);
    document.getElementById('section-body-' + id).classList.toggle('hidden', !open);
    t.setAttribute('aria-expanded', String(open));
    t.querySelector('.section-arrow').textContent = open ? '▾' : '▸';
    return;
  }
  if (t.dataset.rate) {
    const { rate: qid, value } = t.dataset;
    state.ratings[qid] = state.ratings[qid] === Number(value) ? null : Number(value);
    refreshQuestion(qid);
    updateSectionCounter(qid);
    return;
  }
  if (t.dataset.commentsToggle) {
    const qid = t.dataset.commentsToggle;
    const area = document.getElementById('comments-' + qid);
    const willShow = area.classList.contains('hidden');
    area.classList.toggle('hidden');
    if (countComments(qid) === 0) {
      document.getElementById('comment-form-' + qid).classList.toggle('hidden', !willShow);
    }
    return;
  }
  if (t.dataset.commentOpen) {
    document.getElementById('comment-form-' + t.dataset.commentOpen).classList.remove('hidden');
    return;
  }
  if (t.dataset.replyToggle) {
    const card = t.closest('.comment');
    const form = card && card.querySelector('.reply-form');
    if (form) form.classList.toggle('hidden');
    return;
  }
  if (t.dataset.rank) {
    const id = t.dataset.rank;
    if (state.ranking.has(id)) state.ranking.delete(id);
    else if (state.ranking.size < 2) state.ranking.add(id);
    refreshRanking();
    return;
  }
  if (t.dataset.rankingSubmit !== undefined) {
    state.rankingDone = true;
    refreshRanking();
    return;
  }
  if (t.hasAttribute('data-ranking-reset')) {
    state.rankingDone = false;
    refreshRanking();
    return;
  }
  if (t.dataset.gotoQuestion) {
    setView('bewertung');
    const target = document.getElementById(t.dataset.gotoQuestion);
    if (target) {
      const area = target.querySelector('.comments-area');
      if (area) area.classList.remove('hidden');
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

document.addEventListener('submit', (e) => {
  const form = e.target;
  if (form.matches('[data-comment-form]')) {
    e.preventDefault();
    const qid = form.dataset.commentForm;
    const name = form.elements.namedItem('name').value.trim();
    const text = form.elements.namedItem('text').value.trim();
    (state.comments[qid] = state.comments[qid] || []).unshift({
      id: 'c' + Math.random().toString(36).slice(2, 9),
      name, text, replies: []
    });
    form.reset();
    refreshQuestion(qid);
    return;
  }
  if (form.matches('[data-reply-form]')) {
    e.preventDefault();
    const parent = findComment(form.dataset.replyForm, form.dataset.cid);
    if (parent) {
      parent.replies.push({
        id: 'c' + Math.random().toString(36).slice(2, 9),
        name: form.elements.namedItem('name').value.trim(),
        text: form.elements.namedItem('text').value.trim()
      });
    }
    if (state.view === 'kommentare') setView('kommentare');
    else refreshQuestion(form.dataset.replyForm);
    return;
  }
  if (form.matches('[data-other-form]')) {
    e.preventDefault();
    state.otherActions.push({
      name: form.elements.namedItem('name').value.trim(),
      wahlkreis: form.elements.namedItem('wahlkreis').value,
      feedback: form.elements.namedItem('feedback').value.trim()
    });
    const sec = SECTIONS.find((s) => s.otherActions);
    document.querySelector('#section-' + sec.id + ' .other-actions').outerHTML = otherActionsBlock();
  }
});

document.addEventListener('change', (e) => {
  if (e.target.matches('[data-wahlkreis-select]')) {
    state.dezentralWho = e.target.value;
    const view = document.getElementById('view-bewertung');
    const y = window.scrollY;
    view.innerHTML = renderBewertung();
    window.scrollTo(0, y);
    return;
  }
  if (e.target.id === 'comment-filter') {
    state.commentFilter = e.target.value;
    document.getElementById('view-kommentare').innerHTML = renderOverview();
  }
});

/* ---------- access gate ---------- */

document.getElementById('gate-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const code = document.getElementById('gate-code').value.trim();
  if (code.length < 4) {
    document.getElementById('gate-error').textContent = 'Bitte gib einen gültigen Zugangscode ein (Demo: mind. 4 Zeichen).';
    return;
  }
  state.unlocked = true;
  document.getElementById('gate').classList.add('hidden');
  document.body.classList.add('unlocked');
  setView('info');
});

DEMO_COMMENTS.forEach((d) => {
  (state.comments[d.qid] = state.comments[d.qid] || []).push({
    id: 'demo-' + d.qid + '-' + Math.random().toString(36).slice(2, 6),
    name: d.name, text: d.text,
    replies: d.replies.map((r) => ({ id: 'r' + Math.random().toString(36).slice(2, 8), name: r.name, text: r.text }))
  });
});
