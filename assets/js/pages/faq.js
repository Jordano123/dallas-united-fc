(function () {
  if (DU.soonPage && DU.soonPage()) return;
  const d = DU.store.get(), t = DU.t, esc = DU.esc;
  const ORDER = ['Tryouts', '214 Club', 'Volunteering', 'Partnerships', 'Matchday', 'Contact'];
  const qs = (d.faq || []).filter((q) => t(q.q));
  const cats = ORDER.filter((c) => qs.some((q) => (q.cat || 'Tryouts') === c));
  let cur = cats.includes(new URLSearchParams(location.search).get('topic')) ? new URLSearchParams(location.search).get('topic') : cats[0];
  const list = () => qs.filter((q) => (q.cat || 'Tryouts') === cur).map((q, i) => `<details class="fq-q"${i === 0 ? ' open' : ''}><summary>${esc(t(q.q))}</summary><p>${esc(t(q.a))}</p></details>`).join('');
  DU.$('#main').innerHTML = `
    ${DU.titleHero(d, 'faq.thT', DU.x('faq.title', 'Questions?'), `<p class="th-sub">${DU.x('faq.sub', 'Quick answers about tryouts, the 214 Club, volunteering and partnering with us.')}</p>`, false, 'faq')}
    <section class="fq"><div class="v2-wrap fq-in">
      <div class="fq-cats" role="tablist" aria-label="${DU.x('faq.topics', 'Topics')}">${cats.map((c) => `<button type="button" role="tab" data-c="${esc(c)}" aria-selected="${c === cur}">${esc(c)}</button>`).join('')}</div>
      <div><div class="fq-list" data-list>${list()}</div>
        ${DU.on('contact', d) ? `<div class="fq-help"><div><b>${DU.x('faq.still', 'Still have a question?')}</b><span>${DU.x('faq.still2', 'Send us a message and we will get back to you.')}</span></div><a class="v2-btn v2-btn-p" href="contact.html">${DU.x('faq.contact', 'Contact us')}</a></div>` : ''}</div>
    </div></section>`;
  DU.$('.fq-cats').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; cur = b.dataset.c; DU.$$('.fq-cats [data-c]').forEach((x) => x.setAttribute('aria-selected', String(x === b))); DU.$('[data-list]').innerHTML = list(); });
  DU.layout({ active: '', v2: true });
})();
