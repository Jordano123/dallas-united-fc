(function () {
  const d = DU.store.get();
  DU.$('#main').innerHTML = `
  <section class="nf">
    <div class="nf-pitch" aria-hidden="true"><span></span></div>
    <div class="v2-wrap nf-in">
      <div class="nf-tx">
        <span class="nf-k">404 · ${DU.x('notfound.k', 'Offside')}</span>
        <h1 class="nf-h">${DU.x('notfound.1', 'Wrong turn')}</h1>
        <p class="nf-p">${DU.x('notfound.2', 'The flag is up. This page does not exist, or it moved. Restart from one of these:')}</p>
        <div class="nf-btns"><a class="v2-btn v2-btn-p" href="index.html">${DU.x('notfound.4', 'Home')}</a>${DU.on('matches', d) ? `<a class="v2-btn v2-btn-o" href="matches.html">${DU.x('notfound.5', 'Matches')}</a>` : ''}${DU.on('news', d) ? `<a class="v2-btn v2-btn-o" href="news.html">${DU.x('notfound.6', 'News')}</a>` : ''}${DU.on('team', d) ? `<a class="v2-btn v2-btn-o" href="team.html">${DU.tr('nav.team')}</a>` : ''}</div>
      </div>
      <div class="nf-art" aria-hidden="true"><span class="nf-404">404</span><img src="${DU.esc(DU.CREST_WHITE || DU.CREST)}" alt=""></div>
    </div>
  </section>`;
  DU.layout({ active: '', v2: true });
})();
