(function () {
  const ic = (n, c) => DU.hhIc(n, c);

  DU.homeHero = (d, H) => {
    const on = (k) => DU.on(k, d), tr = DU.tr, esc = DU.esc, t = DU.t;
    const body = document.body, root = document.documentElement;
    body.classList.add('hh');
    const hero = DU.$('#hhHero'), vid = DU.$('#hhVid'), sheet = DU.$('#hhSheet'), nx = DU.$('#hhNext'), up = DU.$('#hhUp'), cap = DU.$('#hhCap');
    if (!hero) return;

    const items = DU.railItems(d);
    const rl = document.createElement('aside'); rl.className = 'hh-rl hh-chrome'; rl.setAttribute('aria-label', 'Main');
    rl.innerHTML = `<a class="hh-home" href="index.html" aria-label="Dallas United FC"><img src="${esc(DU.pic('brand.crestWhite', 'assets/brand/crest-white.svg'))}" alt=""></a>`
      + items.map(([i, l, h]) => `<a class="hh-ri" href="${h}">${i}<span class="hh-lab">${esc(l)}</span></a>`).join('')
      + `<button type="button" class="hh-ri" data-hh-open aria-label="${esc(tr('hh.more', 'More'))}">${ic('dots')}<span class="hh-lab">${esc(tr('hh.more', 'More'))}</span></button>`;
    body.appendChild(rl);
    const socials = DU.socials(d).length ? DU.socialBtns(d, 'hh-soc') : '';
    if (socials) { const rr = document.createElement('div'); rr.className = 'hh-rr hh-chrome'; rr.innerHTML = socials; body.appendChild(rr); }

    const corner = DU.$('.hh-corner', hero);
    corner.innerHTML = DU.cornerHTML(d);
    DU.bindCorner(corner);

    const dApi = DU.buildDrawer(d);
    const dr = dApi.el;
    const lockScroll = () => dApi.sync();
    const drawer = (v) => dApi.open(v);
    const bar = DU.$('.v2-bar');
    if (bar) bar.addEventListener('click', (e) => { if (e.target.closest('.v2-burger')) { e.stopImmediatePropagation(); e.preventDefault(); drawer(true); } }, true);

    const caps = String(t(H.hhCaps) || 'Dallas born. / Dallas built. / Dallas United.').split('/').map((x) => x.trim()).filter(Boolean);
    let capN = 0, capTimer = null;
    const capShow = () => {
      cap.classList.remove('on');
      setTimeout(() => { const s = caps[capN % caps.length] || ''; const w = s.split(' '); const last = w.pop(); cap.innerHTML = `${esc(w.join(' '))}${w.length ? ' ' : ''}<em>${esc(last)}</em>`; cap.classList.add('on'); capN += 1; }, 350);
    };
    const solo = (v) => {
      hero.classList.toggle('solo', v); lockScroll();
      up.setAttribute('aria-label', v ? tr('hh.upOff', 'Back to the home screen') : tr('hh.upOn', 'Show only the video'));
      clearInterval(capTimer);
      if (v) { window.scrollTo(0, 0); capN = 0; if (H.hhCapsOn === true) { capShow(); capTimer = setInterval(capShow, 2800); } } else cap.classList.remove('on');
    };
    up.addEventListener('click', () => solo(!hero.classList.contains('solo')));

    if (vid) { vid.muted = true; vid.defaultMuted = true; } // the hero video never has sound
    const snd = DU.$('#hhSnd');
    if (snd && vid) snd.addEventListener('click', () => { vid.muted = !vid.muted; snd.innerHTML = ic(vid.muted ? 'mute' : 'vol'); snd.setAttribute('aria-label', vid.muted ? tr('hh.soundOn', 'Turn sound on') : tr('hh.soundOff', 'Turn sound off')); });
    if (snd) { snd.innerHTML = ic('mute'); snd.setAttribute('aria-label', tr('hh.soundOn', 'Turn sound on')); }

    let lock = 0;
    addEventListener('wheel', (e) => {
      const now = Date.now(); if (now < lock || dr.classList.contains('on')) return;
      if (hero.classList.contains('solo')) { if (e.deltaY > 8) { solo(false); lock = now + 700; } }
      else if (window.scrollY <= 2 && e.deltaY < -8) { solo(true); lock = now + 700; }
    }, { passive: true });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { if (dr.classList.contains('on')) drawer(false); else if (hero.classList.contains('solo')) solo(false); }
      else if (e.key === 'ArrowDown' && hero.classList.contains('solo')) solo(false);
    });

    if (sheet && nx && scrollY < 5 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sheet.classList.add('hh-wait');
      const rel = () => { sheet.classList.remove('hh-wait'); removeEventListener('scroll', early); clearTimeout(wt); };
      const early = () => { if (scrollY > 20) rel(); };
      const wt = setTimeout(rel, 3000);
      addEventListener('scroll', early, { passive: true });
    }

    const fit = () => {
      if (!nx) return;
      // phones: the next-match block sits under the video (Bayern style), not over it
      sheet.style.marginTop = innerWidth <= 760 ? '0px' : `${-nx.offsetHeight}px`;
      root.style.setProperty('--hh-nxh', `${nx.offsetHeight}px`);
      if (innerWidth <= 900) up.style.bottom = `${nx.offsetHeight + 16}px`; else up.style.bottom = '';
    };
    const sync = () => { const wide = innerWidth > 900; root.style.setProperty('--hh-sy', wide ? `${Math.max(0, scrollY)}px` : '0px'); root.classList.toggle('hh-bo', wide && scrollY > hero.offsetHeight * 0.45); root.classList.toggle('hh-ptop', !wide && scrollY < hero.offsetHeight - 80); };
    addEventListener('scroll', sync, { passive: true }); addEventListener('resize', () => { fit(); sync(); }); addEventListener('load', fit);
    requestAnimationFrame(fit); setTimeout(fit, 400); fit(); sync();

    if (vid) {
      vid.muted = true; vid.defaultMuted = true;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) vid.pause();
      else { const go = () => { const p = vid.play(); if (p && p.catch) p.catch(() => {}); }; vid.addEventListener('pause', () => { if (!document.hidden && !hero.classList.contains('solo-pause')) go(); }); document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); }); go(); }
    }

    const sec = DU.$('#hhMtn');
    if (sec) {
      const r1 = DU.$('.r1', sec), r2 = DU.$('.r2', sec), ts = DU.$$('.mtn-k', sec), bl = DU.$('#mtn-bl');
      const K = [50, -30, 50]; let last = null, blur = 0, run = false;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const draw = () => {
        const vh = innerHeight, b = sec.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh - b.top) / (vh + b.height))), w = sec.clientWidth, dd = 0.5 - p;
        const x1 = dd * w * 0.34, x2 = -dd * w * 0.34;
        r1.style.transform = `translate3d(${x1}px,0,0)`; r2.style.transform = `translate3d(${x2}px,0,0)`;
        ts.forEach((e, i) => { e.style.transform = `translate3d(0,${dd * K[i]}px,0)`; });
        const v = last === null ? 0 : Math.abs(x1 - last); last = x1;
        blur = Math.max(blur * 0.86, Math.min(26, v * 1.1));
        if (!still && bl) bl.setAttribute('stdDeviation', `${blur.toFixed(2)} 0`);
        return blur > 0.15;
      };
      const loop = () => { if (draw()) requestAnimationFrame(loop); else { run = false; if (bl) bl.setAttribute('stdDeviation', '0 0'); } };
      const go = () => { if (!run) { run = true; requestAnimationFrame(loop); } };
      addEventListener('scroll', go, { passive: true }); addEventListener('resize', () => { last = null; draw(); }); draw();
      if ('IntersectionObserver' in window) new IntersectionObserver((es, o) => { es.forEach((e) => { if (e.isIntersecting) { sec.classList.add('seen'); o.disconnect(); } }); }, { threshold: 0.3 }).observe(sec); else sec.classList.add('seen');
    }
  };
})();
