(function () {
  const d = DU.store.get(), t = DU.t, esc = DU.esc, tr = DU.tr;
  const main = DU.$('#main');
  const roles = d.roles.filter((r) => r.open);
  const picked = new Set(roles.length ? [roles[0].id] : []);
  main.innerHTML = `
  ${DU.oldHeaders(d) ? `  <section class="hero"><div class="hero-media"><img class="zoom" src="${DU.esc(DU.pic('volunteer.hero', 'assets/img/community.jpg'))}" alt=""></div><div class="hero-shade"></div>
    <div class="container hero-inner"><span class="eyebrow">${DU.x('volunteer.1', 'Volunteer · No experience needed')}</span><h1 class="display" style="font-size:clamp(60px,11vw,168px);line-height:.86">${DU.x('volunteer.2', 'Join')}<br>the crew</h1><p class="lead">${DU.x('volunteer.3', 'Dallas United is built by its people. Give a few hours on matchday and be part of the club from the inside.')}</p><div class="row"><a class="btn btn-gold" href="#join">Sign up to help ${DU.icon('arrow')}</a></div></div></section>` : DU.titleHero(d, 'volunteer.thT', 'Join the crew', `<p class="th-sub">${DU.x('volunteer.3', 'Dallas United is built by its people. Give a few hours on matchday and be part of the club from the inside.')}</p><div class="th-x"><a class="v2-btn v2-btn-p" href="#join">Sign up to help</a></div>`, false, 'volunteer')}
  <section class="bg-white reveal"><div class="container section-tight grid-fit" style="--min:220px;--gap:28px">${[['01', DU.x('volunteer.a1', 'Free entry'), DU.x('volunteer.a2', 'Free entry to every match you help at, plus a free entry for a friend each season.')], ['02', DU.x('volunteer.a3', 'Crew shirt'), DU.x('volunteer.a4', 'An official crew shirt you can only get by volunteering.')], ['03', DU.x('volunteer.a5', 'Meet the squad'), DU.x('volunteer.a6', 'End-of-season party with the players and staff.')], ['04', DU.x('volunteer.a7', 'Count it'), DU.x('volunteer.a8', 'Volunteer hours letter for school, college or your résumé.')]].map(([n, h, p]) => `<div class="perk"><span class="steps-num">${n}</span><strong style="font-size:20px">${h}</strong><span class="text">${p}</span></div>`).join('')}</div></section>
  <section class="container section reveal"><h2 class="serif h2">${DU.x('volunteer.4', 'Pick your role')}</h2><p class="lead text" style="margin:8px 0 26px">${DU.x('volunteer.5', 'Tap the ones you’d like. You can pick more than one.')}</p><div class="vr-g" data-roles></div></section>
  <section id="join" class="bg-navy"><div class="container section" data-box>
    <form class="stack on-dark" style="--gap:16px" novalidate data-f><h2 class="display h2">${DU.x('volunteer.6', 'Sign up to help')}</h2><span class="gold bold" data-picked></span>
      <div class="form-grid"><label class="field">${tr('c.first')} *<input name="first" required autocomplete="given-name"></label><label class="field">${tr('c.last')} *<input name="last" required autocomplete="family-name"></label></div>
      <div class="form-grid"><label class="field">${tr('c.email')} *<input name="email" type="email" required autocomplete="email"></label><label class="field">${tr('c.phone')}<input name="phone" type="tel" autocomplete="tel"></label></div>
      <fieldset style="border:none;margin:0;padding:0"><legend class="bold small" style="margin-bottom:10px">${DU.x('volunteer.7', 'When can you help?')}</legend><div class="row" style="--gap:10px">${['Home matchdays', 'Away matchdays', 'Weekday evenings', 'Weekends'].map((x) => `<label class="check" style="background:var(--navy-2);border-radius:999px;padding:10px 16px;align-items:center"><input type="checkbox" name="when" value="${x}"> ${x}</label>`).join('')}</div></fieldset>
      <label class="field">${DU.x('volunteer.8', 'Anything we should know? (optional)')}<textarea name="note" placeholder="Skills, languages, camera gear…"></textarea></label>
      ${(d.waivers || []).length ? `<details class="vol-waiver"><summary>${DU.x('volunteer.wSum', 'Read the volunteer waiver and agreements')}</summary>${(d.waivers || []).map((w) => `<div class="stack" style="--gap:4px"><strong>${esc(t(w.title))}</strong><div class="tw-legal" tabindex="0">${esc(t(w.body)).split('\n').filter(Boolean).map((p) => `<p>${p}</p>`).join('')}</div></div>`).join('')}</details>
      <label class="check" style="color:#DCE4F2"><input type="checkbox" name="waiver" required> ${DU.x('volunteer.wOk', 'I have read and agree to the waiver and agreements above.')}</label>
      <label class="field">${DU.x('volunteer.sign', 'Electronic signature: type your full name *')}<input name="sign" autocomplete="off" required style="font-family:'Brush Script MT','Segoe Script',cursive;font-size:22px"></label>` : ''}
      <label class="check" style="color:#DCE4F2"><input type="checkbox" name="ok" required><span>I’m 18 or over, or I’ll bring a parent’s permission. I agree to the <a class="link" href="legal.html?tab=privacy">${tr('c.privacy')}</a>.</span></label>
      <button class="btn btn-gold" type="submit" style="align-self:flex-start">${DU.x('volunteer.9', 'Send my sign-up')}</button></form></div></section>`;
  const VI = {
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z"/><path d="M14 6v2M14 11v2M14 16v2"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="3.5"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    shirt: '<path d="M8 3 4 5 2 10l3 1.5V21h14v-9.5l3-1.5-2-5-4-2c0 1.7-1.3 3-3 3S8 4.7 8 3Z"/>',
    ball: '<circle cx="12" cy="12" r="10"/><path d="m12 7 4 3-1.5 4.5h-5L8 10Z"/><path d="M12 7V2.5M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5 7 18.5M8 10 3.5 8.5"/>',
    cone: '<path d="M9.5 3h5l4 15h-13Z"/><path d="M3 21h18M7.7 10h8.6M6.3 15h11.4"/>',
    megaphone: '<path d="M3 11v3a1 1 0 0 0 1 1h3l5 4V6l-5 4H4a1 1 0 0 0-1 1Z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/>',
    aid: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V4h8v2M12 10v6M9 13h6"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.8 3.1 2.6 3.5 5.2"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9Z"/>'
  };
  const GUESS = [[/photo|video|camera/i, 'camera'], [/social|media/i, 'phone'], [/merch|kit|shop/i, 'shirt'], [/clinic|youth|kid/i, 'ball'], [/set-?up|pack/i, 'cone'], [/announc|speaker|mc\b/i, 'megaphone'], [/aid|medic/i, 'aid'], [/matchday|gate|ticket/i, 'ticket']];
  const icoOf = (r) => r.ico || (GUESS.find(([re]) => re.test(t(r.name))) || [0, 'star'])[1];
  const ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VI[k] || VI.star}</svg>`;
  const openR = new Set();
  function renderRoles() {
    DU.$('[data-roles]').innerHTML = roles.map((r) => { const on = picked.has(r.id), op = openR.has(r.id); const does = String(t(r.does) || '').split('\n').map((x) => x.trim()).filter(Boolean);
      return `<div class="vr${on ? ' on' : ''}${op ? ' open' : ''}">
        <div class="vr-top"><span class="vr-ic">${ico(icoOf(r))}</span><button type="button" class="vr-pick" data-role="${r.id}" aria-pressed="${on}">${on ? `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3L12.5 5"/></svg>${DU.x('vol.picked', 'Picked')}` : DU.x('vol.pick', 'Pick')}</button></div>
        <h3 class="vr-n">${esc(t(r.name))}</h3>${t(r.text) ? `<p class="vr-x">${esc(t(r.text))}</p>` : ''}${r.when ? `<span class="vr-w">${DU.lu('clock')}${esc(r.when)}</span>` : ''}
        ${does.length ? `<button type="button" class="vr-more" data-vr="${r.id}" aria-expanded="${op}" aria-controls="vr-${r.id}">${DU.x('vol.involves', 'What it involves')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><ul class="vr-does" id="vr-${r.id}"${op ? '' : ' hidden'}>${does.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`; }).join('');
    DU.$$('[data-role]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.role; if (picked.has(id)) picked.delete(id); else picked.add(id); renderRoles(); }));
    DU.$$('[data-vr]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.vr; if (openR.has(id)) openR.delete(id); else openR.add(id); renderRoles(); }));
    const names = roles.filter((r) => picked.has(r.id)).map((r) => t(r.name));
    const pk = DU.$('[data-picked]'); if (pk) pk.textContent = names.length ? `You picked: ${names.join(', ')}` : 'Pick at least one role above';
  }
  renderRoles();
  DU.$('[data-f]').addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target; const fd = new FormData(f);
    if (!fd.get('first') || !fd.get('last') || !fd.get('ok')) { DU.toast(tr('c.required')); return; }
    if (!DU.isEmail(fd.get('email'))) { DU.toast(tr('c.badEmail')); return; }
    if (!picked.size) { DU.toast('Pick at least one role.'); return; }
    if ((d.waivers || []).length) { const nm = `${fd.get('first')} ${fd.get('last')}`.toLowerCase().replace(/\s+/g, ' ').trim(); if (!fd.get('waiver')) { DU.toast(DU.x('volunteer.needW', 'Tick the box to agree to the waiver.')); return; } if (String(fd.get('sign') || '').toLowerCase().replace(/\s+/g, ' ').trim() !== nm) { DU.toast(DU.x('volunteer.needSign', 'Sign by typing your full name, the same as above.')); return; } }
    const names = roles.filter((r) => picked.has(r.id)).map((r) => t(r.name)).join(', ');
    DU.store.addPublic('volunteers', { id: DU.store.uid('vo'), name: `${fd.get('first')} ${fd.get('last')}`, email: fd.get('email'), phone: fd.get('phone') || '', roles: names, when: fd.getAll('when').join(', ') || 'Any time', note: fd.get('note') || '', signedAs: fd.get('sign') || '', signedAt: new Date().toISOString(), status: 'New' });
    DU.$('[data-box]').innerHTML = `<div class="stack" role="status" style="--gap:16px"><span style="font-size:52px" aria-hidden="true">🙌</span><h2 class="display h2">Welcome to the crew, ${esc(fd.get('first'))}</h2><p class="lead" style="color:#DCE4F2">We’ll email you within a few days with the next matchday and where to meet. Your roles: <strong style="color:#fff">${esc(names)}</strong>.</p><a class="link" href="matches.html">${DU.x('volunteer.10', 'See the next home matches →')}</a></div>`;
  });
  DU.layout({ active: '', v2: true });
})();
