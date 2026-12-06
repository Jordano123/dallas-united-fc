(function () {
  if (DU.soonPage && DU.soonPage()) return;
  const d = DU.store.get(), t = DU.t, esc = DU.esc, S = d.settings || {};
  const p = d.press || {};
  const P = 'assets/brand/press/';
  const files = (n) => [['SVG', `${P}${n}.svg`], ['PNG', `${P}${n}.png`], ['PDF', `${P}${n}.pdf`], ['EPS', `${P}${n}.eps`]];
  // [file, name, when to use, preview background, wide?]
  const groups = [
    [DU.x('pk.gCrest', 'Crest'), [
      ['crest', DU.x('pk.l1', 'Full colour'), DU.x('pk.l1s', 'Main crest, on white or light backgrounds'), '#FFFFFF'],
      ['crest-white', DU.x('pk.l2', 'Full colour, dark'), DU.x('pk.l2s', 'On dark backgrounds and photos'), '#0C0E11'],
      ['crest-simplified', DU.x('pk.l3', 'Simplified'), DU.x('pk.l3s', 'Small sizes, two colours'), '#F4F5F7'],
      ['crest-slate', DU.x('pk.l4', 'One colour: slate'), DU.x('pk.l4s', 'Single-colour print and embroidery'), '#FFFFFF'],
      ['crest-black', DU.x('pk.l5', 'One colour: black'), DU.x('pk.l5s', 'Black and white print, stamps'), '#FFFFFF'],
      ['crest-mono-white', DU.x('pk.l6', 'One colour: white'), DU.x('pk.l6s', 'On slate or any dark colour'), '#44596B']
    ]],
    [DU.x('pk.gLock', 'Lockup and wordmark'), [
      ['lockup', DU.x('pk.l7', 'Lockup'), DU.x('pk.l7s', 'Crest and name side by side'), '#FFFFFF', 1],
      ['lockup-white', DU.x('pk.l8', 'Lockup, white'), DU.x('pk.l8s', 'On dark backgrounds'), '#44596B', 1],
      ['wordmark', DU.x('pk.l9', 'Wordmark'), DU.x('pk.l9s', 'The name on its own'), '#FFFFFF', 1],
      ['wordmark-white', DU.x('pk.l10', 'Wordmark, white'), DU.x('pk.l10s', 'On dark backgrounds'), '#0C0E11', 1]
    ]],
    [DU.x('pk.gIcon', 'Icon'), [
      ['icon', DU.x('pk.l11', 'Heron icon'), DU.x('pk.l11s', 'Profile pictures and app icons'), '#F4F5F7'],
      ['icon-ring', DU.x('pk.l12', 'Heron icon with ring'), DU.x('pk.l12s', 'Badges, stickers, avatars'), '#F4F5F7']
    ]]
  ];
  const COL = [
    ['Heron Slate', '#44596B', '68, 89, 107', DU.x('pk.c1', 'Main colour. The heron, the name, the home shirt.')],
    ['Trinity Blue', '#2F7FC1', '47, 127, 193', DU.x('pk.c2', 'The Trinity River. The blue ring of the crest.')],
    ['Bill Yellow', '#F2C230', '242, 194, 48', DU.x('pk.c3', 'Accent only. The outer ring, highlights.')],
    ['White', '#FFFFFF', '255, 255, 255', DU.x('pk.c4', 'Main colour. Text on dark, the away shirt.')],
    ['DU Black', '#0C0E11', '12, 14, 17', DU.x('pk.c5', 'Backgrounds. Never pure black.')]
  ];
  const lg = (S.leagueShort || S.league || '');
  const FACTS = [
    [DU.x('pk.f.name', 'Name'), 'Dallas United FC'], [DU.x('pk.f.nick', 'Nickname'), 'The Herons'], [DU.x('pk.f.est', 'Founded'), '2026'],
    [DU.x('pk.f.city', 'Home'), 'Dallas, Texas'], ...(lg ? [[DU.x('pk.f.league', 'League'), S.league || lg]] : []),
    [DU.x('pk.f.cols', 'Colours'), DU.x('pk.f.colsV', 'Slate, blue and yellow')], [DU.x('pk.f.web', 'Website'), 'dallasunitedfc.com'],
    ...(S.instagram ? [['Instagram', `@${String(S.instagram).replace(/\/+$/, '').split('/').pop()}`]] : [])
  ];
  const bio = t(p.bio) || '';
  const zip = p.zip || `${P}Dallas-United-Press-Kit.zip`;
  const ico = { dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>', copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>', ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>', no: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' };

  DU.$('#main').innerHTML = `
    ${DU.titleHero(d, 'pk.thT', DU.x('pk.title', 'Press kit'), `<p class="th-sub">${DU.x('pk.sub2', 'Official logos, colours, fonts and club facts for journalists, bloggers, leagues and partners.')}</p><div class="th-x"><a class="v2-btn v2-btn-p" href="${esc(zip)}" download>${DU.x('pk.all2', 'Download everything (.zip)')}</a><a class="v2-btn v2-btn-o" href="#pk-logos">${DU.x('pk.see', 'See the logos')}</a></div>`, false, 'press')}
    <section class="pk2" id="pk-logos"><div class="v2-wrap">
      <div class="pk2-head"><h2 class="pk2-h">${DU.x('pk.logos', 'Logos')}</h2><p class="pk2-p">${DU.x('pk.logosP', 'Use SVG for websites, PNG (transparent, 2000px) for social media and slides, PDF or EPS for printers and embroidery.')}</p></div>
      ${groups.map(([g, L]) => `<h3 class="pk2-g">${g}</h3><div class="pk2-grid">${L.map(([f, n, u, bg, wide]) => `<figure class="pk2-c${wide ? ' is-wide' : ''}"><div class="pk2-pv" style="background:${bg}"><img src="${P}${f}.svg" alt="Dallas United ${esc(n)}" loading="lazy"></div>
        <figcaption><span class="pk2-n"><b>${esc(n)}</b><small>${esc(u)}</small></span><span class="pk2-dl">${files(f).map(([k, href]) => `<a class="pk2-f" href="${href}" download>${ico.dl}${k}</a>`).join('')}</span></figcaption></figure>`).join('')}</div>`).join('')}
    </div></section>

    <section class="pk2 pk2-dark"><div class="v2-wrap">
      <div class="pk2-head"><h2 class="pk2-h">${DU.x('pk.colours', 'Colours')}</h2><p class="pk2-p">${DU.x('pk.coloursP', 'Tap a colour to copy its code. For print, ask your printer to match the HEX code.')}</p></div>
      <div class="pk2-cols">${COL.map(([n, h, rgb, u]) => `<button type="button" class="pk2-col" data-copy="${h}" aria-label="${DU.x('pk.copyC', 'Copy colour code')} ${n} ${h}"><i style="background:${h}"></i><span class="pk2-cn"><b>${n}</b><span>HEX ${h}</span><span>RGB ${rgb}</span><small>${esc(u)}</small></span><span class="pk2-cp">${ico.copy}</span></button>`).join('')}</div>
    </div></section>

    <section class="pk2"><div class="v2-wrap">
      <div class="pk2-head"><h2 class="pk2-h">${DU.x('pk.fonts', 'Fonts')}</h2><p class="pk2-p">${DU.x('pk.fontsP', 'Both are free from Google Fonts.')}</p></div>
      <div class="pk2-fonts">
        <a class="pk2-font" href="https://fonts.google.com/specimen/Anton" target="_blank" rel="noopener"><span class="pk2-fa">Aa</span><span><b>Anton</b><small>${DU.x('pk.f1', 'Headings and numbers, always in capitals')}</small></span><span class="pk2-fs pk2-fa">DALLAS UNITED 2026</span></a>
        <a class="pk2-font" href="https://fonts.google.com/specimen/Inter" target="_blank" rel="noopener"><span class="pk2-fb">Aa</span><span><b>Inter</b><small>${DU.x('pk.f2', 'Body text, labels and buttons')}</small></span><span class="pk2-fs pk2-fb">We are Dallas. Together we rise.</span></a>
      </div>
    </div></section>

    <section class="pk2 pk2-soft"><div class="v2-wrap">
      <div class="pk2-head"><h2 class="pk2-h">${DU.x('pk.rules', 'Using the crest')}</h2></div>
      <div class="pk2-rules">
        <ul class="pk2-do"><li class="pk2-rh">${ico.ok}${DU.x('pk.do', 'Do')}</li>
          <li>${DU.x('pk.do1', 'Leave clear space around the crest, at least the height of the word DALLAS.')}</li>
          <li>${DU.x('pk.do2', 'Keep it at least 120px wide on screens and 25mm in print. Smaller than that, use the simplified crest or the icon.')}</li>
          <li>${DU.x('pk.do3', 'Use the dark version on photos and dark backgrounds.')}</li></ul>
        <ul class="pk2-dont"><li class="pk2-rh">${ico.no}${DU.x('pk.dont', 'Don’t')}</li>
          <li>${DU.x('pk.dont1', 'Stretch, squash or rotate it.')}</li>
          <li>${DU.x('pk.dont2', 'Change the colours or add shadows and outlines.')}</li>
          <li>${DU.x('pk.dont3', 'Redraw it or use a screenshot. Download the files above.')}</li></ul>
      </div>
    </div></section>

    <section class="pk2"><div class="v2-wrap pk2-about">
      <div><h2 class="pk2-h">${DU.x('pk.about', 'About the club')}</h2>
        <p class="pk2-bio" data-bio>${esc(bio)}</p>
        <button type="button" class="v2-btn v2-btn-o" data-copy-bio>${DU.x('pk.copy', 'Copy text')}</button></div>
      <dl class="pk2-facts">${FACTS.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div></section>

    ${p.email ? `<section class="pk2 pk2-dark pk2-contact"><div class="v2-wrap"><h2 class="pk2-h">${DU.x('pk.media', 'Media requests')}</h2><p class="pk2-p">${DU.x('pk.mediaP', 'Interviews, photos, match accreditation or anything else.')}</p><div class="pk2-mail"><b data-mail>${esc(p.email)}</b><button type="button" class="v2-btn v2-btn-p" data-copy="${esc(p.email)}">${DU.x('pk.copyMail', 'Copy email')}</button></div></div></section>` : ''}`;

  const copy = (txt, btn) => { const ok = () => { DU.toast && DU.toast(`${DU.x('pk.copied', 'Copied')}: ${txt.length > 40 ? txt.slice(0, 40) + '…' : txt}`); if (btn) { btn.classList.add('is-copied'); setTimeout(() => btn.classList.remove('is-copied'), 1400); } };
    try { navigator.clipboard.writeText(txt).then(ok, () => DU.toast && DU.toast(txt)); } catch (e) { DU.toast && DU.toast(txt); } };
  DU.$('#main').addEventListener('click', (e) => { const c = e.target.closest('[data-copy]'); if (c) copy(c.dataset.copy, c); const b = e.target.closest('[data-copy-bio]'); if (b) copy(bio, b); });
  DU.layout({ active: '', v2: true });
})();
