(function () {
  const d = DU.store.get(), tr = DU.tr, t = DU.t, esc = DU.esc, sv = DU.sv;
  const main = DU.$('#main');
  const posts = DU.publishedPosts(d);
  const id = DU.param('post');
  const pic = (src, attrs) => DU.media(src, `alt="" ${attrs || 'loading="lazy"'}`);
  const tile = (p) => `<a class="nx-tile" href="news.html?post=${esc(p.id)}">${pic(p.img)}<span class="nx-shade"></span><span class="nx-tx"><span class="v2-kick gold">${esc(p.cat)}</span><span class="nx-tt">${esc(t(p.title))}</span></span></a>`;

  if (id) {
    const p = posts.find((x) => x.id === id) || (DU.store.isPreview ? d.posts.find((x) => x.id === id) : null);
    if (!p) { location.replace('news.html'); return; }
    document.title = `${t(p.title)} · Dallas United FC`;
    const paras = String(t(p.body) || '').split(/\n+/).filter(Boolean);
    const more = [...posts.filter((x) => x.id !== p.id && x.cat === p.cat), ...posts.filter((x) => x.id !== p.id && x.cat !== p.cat)].slice(0, 10);
    main.innerHTML = `
    <article class="nx-art">
      <header class="nx-ah">${pic(p.img, '')}<span class="nx-ah-shade"></span>
        <div class="v2-wrap nx-ah-in"><span class="nx-ghost" aria-hidden="true">${esc(t(p.title))}</span></div></header>
      <div class="nx-ab">
        <div class="nx-card">
          <div class="nx-cardtop"><span class="nx-date">${esc(DU.fmtDate(p.date))}<span class="nx-dot" aria-hidden="true">·</span><span class="nx-cat">${esc(p.cat)}</span><span class="nx-dot" aria-hidden="true">·</span><span class="nx-read">${DU.lu('clock', 'nx-rd-i')}${DU.readMins(p)} ${DU.x('news.minRead', 'min read')}</span></span>
            <button type="button" class="nx-share" data-share>${sv('share')}${tr('c.share')}</button></div>
          <h1 class="nx-h1">${esc(t(p.title))}</h1>
          <div class="nx-text">
            ${t(p.sum) ? `<p class="nx-lead">${esc(t(p.sum))}</p>` : ''}
            ${paras.map((x) => `<p>${esc(x)}</p>`).join('')}
            ${(p.photos || []).filter(Boolean).length ? `<div class="jx-pics">${(p.photos || []).filter(Boolean).map((src, k) => `<button type="button" class="jx-pic" data-gp="${k}" aria-label="${DU.x('ph.open', 'Open photo')} ${k + 1}">${pic(src)}</button>`).join('')}</div>` : ''}
            ${DU.shareRow(p)}
          </div>
        </div>
      </div>
    </article>
    ${more.length ? `<section class="v2-sec v2-lt nbx nx-more2" data-slider aria-label="${DU.x('news.moreH', 'More news')}"><div class="v2-wrap">
      <h2 class="sr-only">${DU.x('news.moreH', 'More news')}</h2>
      <div class="v2-trk nb-trk" data-trk>${more.map(DU.newsBox).join('')}</div>
      <div class="nbx-bar hx-foot"><div class="v2-arr"><button type="button" class="v2-ic" data-move="-1" aria-label="${DU.x('hx.prevN', 'Earlier news')}">${sv('left')}</button><button type="button" class="v2-ic" data-move="1" aria-label="${DU.x('hx.nextN', 'More news')}">${sv('right')}</button></div><a class="v2-more" href="news.html">${sv('right')}${DU.x('hx.allNews', 'All news')}</a></div>
    </div></section>` : ''}`;
    DU.$('[data-share]').addEventListener('click', async () => {
      const url = location.href;
      if (navigator.share) { try { await navigator.share({ title: t(p.title), url }); } catch (e) {  } }
      else { try { await navigator.clipboard.writeText(url); DU.toast(tr('c.shareCopied')); } catch (e) { DU.toast(url); } }
    });
    DU.bindShare(main, p);
    DU.layout({ active: 'news', v2: true });
    const trk = DU.$('[data-trk]');
    if (trk) DU.$$('[data-move]').forEach((b) => b.addEventListener('click', () => trk.scrollBy({ left: Number(b.dataset.move) * Math.max(280, trk.clientWidth * 0.7), behavior: 'smooth' })));
    DU.nbLoop(trk);
    DU.$$('[data-gp]').forEach((b) => b.addEventListener('click', () => DU.photoViewer((p.photos || []).filter(Boolean), Number(b.dataset.gp))));
    return;
  }

  const used = Array.from(new Set(posts.map((p) => p.cat).filter(Boolean)));
  const ORDER = ['First Team', 'Club', 'Tryouts', 'Fans', 'Community'];
  const cats = ['All', ...ORDER.filter((c) => used.includes(c)), ...used.filter((c) => !ORDER.includes(c))];
  let cat = cats.includes(DU.param('cat')) ? DU.param('cat') : 'All', order = 'new', shown = 0;
  const STEP = 12;
  // Juventus-style news boxes: picture fills the box, date + headline at the bottom; galleries show how many photos
  const card = (p) => { const v = p.video || DU.isVideo(p.img); const g = (p.photos || []).filter(Boolean).length;
    return `<a class="jx${g > 1 ? ' jx-gal' : ''}${DU.newsWide(p) ? ' jx-w' : ''}" href="news.html?post=${esc(p.id)}">${pic(p.img || (g ? p.photos[0] : '') || DU.pic('brand.noPhoto', 'assets/img/stadium-night.jpg'))}<span class="jx-sh"></span>${v ? `<span class="jx-play">${DU.lu('play')}</span>` : ''}<span class="jx-tx"><span class="jx-d">${esc(DU.fmtDate(p.date))}<i aria-hidden="true">·</i>${esc(g > 1 ? DU.x('news.gallery', 'Gallery') : p.cat)}</span><span class="jx-t">${esc(t(p.title))}</span><span class="nb-btn jx-btn">${g > 1 ? DU.x('news.viewGal', 'View gallery') : v ? DU.x('hx.watchVid', 'Watch video') : DU.x('hx.readArt', 'Read article')}</span></span>${g > 1 ? `<span class="jx-n" aria-label="${g} ${DU.x('ph.n', 'photos')}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>${g}</span>` : ''}</a>`; };

  main.innerHTML = `
  ${DU.oldHeaders(d) ? `  <section class="nh-hero"><span class="nh-bg">${pic(DU.pic('news.hero', (posts[0] && posts[0].img) || 'assets/img/matchday-stadium.jpg'))}</span><span class="nh-sh" aria-hidden="true"></span>
    <div class="v2-wrap nh-in"><span class="nh-k">${DU.x('news.kick', 'Dallas United FC')}</span><h1 class="nh-h">${DU.x('news.h1', 'Latest news')}</h1><p class="nh-p">${DU.x('news.sub', 'Club news, match days, tryouts and stories from the 214.')}</p></div>
  </section>` : DU.titleHero(d, 'news.thT', 'Latest DU news', '', false, 'news')}
  <section class="nl-top nl-top2 nl-stick">
    <div class="v2-wrap">
      <div class="nl-bar">
        <div class="nl-tabs" role="tablist" aria-label="${DU.x('news.cats', 'Categories')}">${cats.map((c) => `<button type="button" role="tab" class="nl-tab" data-cat="${esc(c)}" aria-selected="${c === cat}">${c === 'All' ? DU.x('news.latestTab', 'Latest') : esc(c)}</button>`).join('')}</div>
        <label class="nl-sort"><span class="nl-sic">${sv('filter')}</span><span class="sr-only">${DU.x('news.order', 'Order')}</span><select data-order><option value="new">${DU.x('news.new', 'Newest first')}</option><option value="old">${DU.x('news.old', 'Oldest first')}</option></select></label>
      </div>
    </div>
  </section>
  <section class="nl-list" aria-label="${DU.x('news.latest', 'Latest News')}">
    <div class="v2-wrap">
      <div class="jx-grid" data-grid></div>
      <p class="nx-empty" data-empty hidden>${DU.x('news.2', 'No stories yet.')}</p>
      <div class="nx-morebtn"><button type="button" class="v2-btn v2-btn-d" data-more hidden>${DU.x('news.more', 'More news')}</button></div>
    </div>
  </section>`;

  const listNow = () => { let list = posts.filter((p) => cat === 'All' || p.cat === cat); if (order === 'old') list = list.slice().reverse(); return list; };
  function drawGrid(reset) {
    const list = listNow();
    if (reset) { shown = 0; DU.$('[data-grid]').innerHTML = ''; }
    const next = list.slice(shown, shown + STEP);
    if (next.length) DU.$('[data-grid]').insertAdjacentHTML('beforeend', next.map((p) => card(p)).join(''));
    shown += next.length;
    DU.$('[data-more]').hidden = shown >= list.length;
    DU.$('[data-empty]').hidden = list.length > 0;
  }
  function render() {
    DU.$$('[data-cat]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.cat === cat)));
    drawGrid(true);
  }
  DU.$$('[data-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.cat; history.replaceState(null, '', cat === 'All' ? 'news.html' : `news.html?cat=${encodeURIComponent(cat)}`); render(); }));
  DU.$('[data-order]').addEventListener('change', (e) => { order = e.target.value; render(); });
  DU.$('[data-more]').addEventListener('click', () => drawGrid(false));
  render();
  DU.layout({ active: 'news', v2: true });
})();
