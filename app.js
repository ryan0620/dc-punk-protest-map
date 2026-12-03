(function () {
  // Navigation: three tabs in the top bar (Intro · Events · Background).
  // Events: click an X on the map or a timeline mark; Previous / Next inside an event.

  const START_YEAR = 1982, END_YEAR = 1993;   // timeline runs from Jan. 1982 to the end of 1992
  // Opening view: the Mall, from the Lincoln Memorial to the Capitol, with the White House
  const MALL = L.latLngBounds([[38.8865, -77.0515], [38.9000, -77.0085]]);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // hand-drawn X mark used for pins, timeline, legend and lists
  const xMark = c => `<svg class="xmark" viewBox="0 0 30 30" style="--c:${c}" aria-hidden="true"><path class="halo" d="M6 6 L24 24 M24 6 L6 24"/><path class="x" d="M6 6 L24 24 M24 6 L6 24"/></svg>`;
  const phaseOfYear = y => y <= 1984 ? 'rar' : y === 1985 ? 'rev' : y <= 1989 ? 'pf' : 'gulf';

  // ---- one list of events: the documented pins (data.js) plus every other protest
  //      found in the research (research.js), sorted by date and numbered 1, 2, 3… ----
  const fromResearch = r => ({
    id: r.id, phase: phaseOfYear(+r.sort.slice(0, 4)), date: r.date, year: +r.sort.slice(0, 4), sort: r.sort,
    title: r.title, site: r.venue, approx: r.approx, lat: r.lat, lng: r.lng,
    images: r.images || [], who: r.who, media: r.media || [], sources: r.sources,
    cancelled: r.status === 'cancelled', status: r.status
  });
  const EVENTS = [...PINS, ...RESEARCH.map(fromResearch)]
    .sort((a, b) => a.sort.localeCompare(b.sort))
    .map((e, i) => Object.assign({}, e, { n: i + 1, cap: CAPTIONS[e.id] || {} }));
  const nById = Object.fromEntries(EVENTS.map(e => [e.id, e.n]));

  // Caption text: escape it, turn [[id]] into a link to that event's number, and underline
  // each glossary word the first time it appears in the panel (`seen` is shared across parts).
  function richText(s, seen) {
    let h = esc(s || '');
    GLOSSARY.forEach((g, gi) => {
      if (seen.has(gi)) return;
      const re = new RegExp(g.match.source, g.match.flags.replace('g', ''));
      h = h.replace(re, m => { seen.add(gi); return `<span class="gloss" tabindex="0" data-g="${gi}">${m}</span>`; });
    });
    return h.replace(/\[\[(\w+)\]\]/g, (_, id) => nById[id]
      ? `<a class="xref" href="#${nById[id]}" data-n="${nById[id]}">#${nById[id]}</a>` : '');
  }
  // every pin and timeline mark is the same ink; the shaded zones under them carry the meaning
  const INK = '#141414';
  const color = () => INK;
  const eventByN = n => EVENTS.find(p => p.n === n);

  // ---- map ----
  const map = L.map('map', { zoomControl: true, scrollWheelZoom: true, zoomSnap: 0.25, minZoom: 11, maxZoom: 17 });
  map.setView([38.893, -77.030], 14);  // the map needs a view before layers are added
  // From zoom 15.5 the base map loads its most detailed tiles, which print their own names;
  // fade our place labels there so names don't appear twice
  const LABEL_HIDE_ZOOM = 15.5;
  const syncLabelZoom = () => document.getElementById('map').classList.toggle('zoomed-in', map.getZoom() >= LABEL_HIDE_ZOOM);
  map.on('zoomend', syncLabelZoom);
  // Plain base map with no labels; our own labels are added below
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 17, maxNativeZoom: 16,
    attribution: 'Base map &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
  }).addTo(map);

  // ---- shaded zones: the kinds of place (zones.js) ----
  ZONES.forEach(z => {
    const t = ZONE_TYPES[z.type];
    L.polygon(z.rings, {
      color: t.line, weight: 2, dashArray: '6 5', opacity: 0.8,
      fillColor: t.fill, fillOpacity: t.op, interactive: false
    }).addTo(map);
  });

  LABELS.forEach(lb => {
    L.marker([lb.lat, lb.lng], {
      icon: L.divIcon({ className: '', html: `<div class="place-label ${lb.align}">${esc(lb.text)}</div>`, iconSize: [0, 0], iconAnchor: [0, 0] }),
      interactive: false, keyboard: false, zIndexOffset: -2000
    }).addTo(map);
  });

  const panel = document.getElementById('panel');
  const markers = {};
  const tlDots = {};
  let active = null;

  // ---- legend (kinds of place) ----
  const legendList = document.getElementById('legendList');
  Object.values(ZONE_TYPES).forEach(t => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="sw"><span class="zone-sw" style="background:${t.fill}40;border-color:${t.line}"></span></span>${esc(t.label)}`;
    legendList.appendChild(li);
  });
  legendList.insertAdjacentHTML('beforeend', `<li class="sep"><span class="sw">${xMark(INK)}</span>A protest</li>`);
  const legend = document.getElementById('legend');
  const legendBtn = document.getElementById('legendBtn');
  function setLegend(open) {
    legend.classList.toggle('collapsed', !open);
    legendBtn.setAttribute('aria-expanded', open);
  }
  legendBtn.addEventListener('click', () => setLegend(legend.classList.contains('collapsed')));
  setLegend(window.innerWidth > 860);

  // ---- the 9:30 Club: always shown, as a grey square (a club, not a protest) ----
  HOME_BASES.forEach(h => {
    L.marker([h.lat, h.lng], {
      icon: L.divIcon({ className: '', html: `<div class="home-mark"><span class="home-sq"></span><span class="home-name ${h.align}${h.alignPhone ? ' ph-' + h.alignPhone : ''}">${esc(h.name)}</span></div>`, iconSize: [14, 14], iconAnchor: [7, 7] }),
      keyboard: false, zIndexOffset: -1500
    }).bindTooltip(`<b>${esc(h.name.replace('\n', ' '))}</b><br>${esc(h.note)}`, { className: 'tip', direction: 'top', offset: [0, -8] })
      .addTo(map);
  });
  HOME_BASES.forEach(h => legendList.insertAdjacentHTML('beforeend', `<li><span class="sw"><span class="home-sq"></span></span>${esc(h.legend || h.name)}</li>`));

  // ---- pins: events at (nearly) the same spot are fanned out in a small ring ----
  const near = (a, b) => Math.abs(a.lat - b.lat) < 0.0012 && Math.abs(a.lng - b.lng) < 0.0015;
  const clusters = [];
  EVENTS.forEach(p => {
    const c = clusters.find(g => g.some(q => near(p, q)));
    if (c) c.push(p); else clusters.push([p]);
  });
  const offset = {};
  clusters.forEach(g => {
    if (g.length === 1) { offset[g[0].n] = [0, 0]; return; }
    const rad = Math.max(24, (38 * g.length) / (2 * Math.PI));
    g.forEach((p, k) => {
      const ang = (-90 + k * 360 / g.length) * Math.PI / 180;
      offset[p.n] = [Math.round(Math.cos(ang) * rad), Math.round(Math.sin(ang) * rad)];
    });
  });
  EVENTS.forEach(p => {
    const [dx, dy] = offset[p.n];
    const icon = L.divIcon({
      className: '',
      html: `<div class="pin${p.cancelled ? ' cancelled' : ''}">${xMark(color(p))}<span class="n">${p.n}</span></div>`,
      iconSize: [20, 20], iconAnchor: [10 - dx, 10 - dy]
    });
    markers[p.n] = L.marker([p.lat, p.lng], { icon, title: `${p.n}. ${p.title}`, riseOnHover: true })
      .bindTooltip(`<b>${p.n}. ${esc(p.date)}</b><br>${esc(p.title)}`, { className: 'tip', direction: 'top', offset: [dx, -12 + dy] })
      .on('click', () => select(p))
      .addTo(map);
  });

  // ---- timeline: every event, placed by its date ----
  const track = document.getElementById('tlTrack');
  const years = document.getElementById('tlYears');
  const pos = y => ((y - START_YEAR) / (END_YEAR - START_YEAR)) * 100;
  const dateToYear = s => { const [y, m, d] = s.split('-').map(Number); return y + ((m - 1) * 30.4 + (d - 1)) / 365; };
  for (let y = START_YEAR; y < END_YEAR; y++) {
    const s = document.createElement('span');
    s.style.left = pos(y) + '%';
    s.textContent = (y % 2 === 0 || window.innerWidth > 860) ? `’${String(y).slice(2)}` : '';
    years.appendChild(s);
  }
  // phase bands under the years (labels only)
  const bands = document.getElementById('tlBands');
  PHASE_BANDS.forEach(b => {
    const el = document.createElement('span');
    el.className = 'tl-band';
    el.style.left = pos(b.from) + '%';
    el.style.width = (pos(b.to) - pos(b.from)) + '%';
    el.style.setProperty('--c', PHASES[b.phase].color);
    el.innerHTML = `<span>${esc(b.label)}</span>`;
    el.title = b.label;
    el.dataset.label = b.label;
    if (b.short) el.dataset.short = b.short;
    bands.appendChild(el);
  });
  // Full period names: shrink a label's type a little; if it still doesn't fit its band,
  // let it wrap onto two lines (the band row grows taller), shrinking again if needed
  function fitBands() {
    bands.classList.remove('tall');
    const els = [...bands.querySelectorAll('.tl-band')];
    els.forEach(b => { b.classList.remove('two'); b.firstChild.style.fontSize = ''; b.firstChild.textContent = b.dataset.label; });
    const over = b => b.firstChild.scrollWidth > b.firstChild.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1;
    const shrink = (b, min) => {
      const s = b.firstChild;
      let f = parseFloat(getComputedStyle(s).fontSize);
      while (over(b) && f > min) { f -= 0.5; s.style.fontSize = f + 'px'; }
    };
    els.forEach(b => shrink(b, 9));
    const wide = els.filter(over);
    if (!wide.length) return;
    bands.classList.add('tall');
    wide.forEach(b => { b.classList.add('two'); b.firstChild.style.fontSize = ''; });
    els.forEach(b => shrink(b, 7));
    // last resort on very narrow screens: the short name (the full one stays in the tooltip)
    els.filter(b => over(b) && b.dataset.short).forEach(b => { b.firstChild.textContent = b.dataset.short; });
  }
  EVENTS.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tl-dot' + (p.cancelled ? ' cancelled' : '');
    b.innerHTML = `${xMark(color(p))}<span class="n">${p.n}</span>`;
    b.setAttribute('aria-label', `${p.n}. ${p.date}: ${p.title}`);
    b.title = `${p.n}. ${p.date}: ${p.title}`;
    b.addEventListener('click', () => select(p));
    track.appendChild(b);
    tlDots[p.n] = b;
  });
  // Place marks by date, then nudge apart any that would overlap (they keep their order)
  function layoutTimeline() {
    const w = track.clientWidth || 800;
    const dot = tlDots[1].offsetWidth || 24;
    const gap = ((dot + 3) / w) * 100;
    const xs = EVENTS.map(p => pos(dateToYear(p.sort)));
    for (let it = 0; it < 200; it++) {
      let moved = false;
      for (let i = 1; i < xs.length; i++) {
        const over = xs[i - 1] + gap - xs[i];
        if (over > 0.001) { xs[i - 1] -= over / 2; xs[i] += over / 2; moved = true; }
      }
      xs[0] = Math.max(xs[0], gap / 2);
      xs[xs.length - 1] = Math.min(xs[xs.length - 1], 100 - gap / 2);
      if (!moved) break;
    }
    EVENTS.forEach((p, i) => { tlDots[p.n].style.left = xs[i] + '%'; });
  }
  layoutTimeline();
  fitBands();
  window.addEventListener('resize', () => { layoutTimeline(); fitBands(); });

  // ---- glossary tooltips: hover, keyboard focus or tap on an underlined word ----
  const tip = document.createElement('div');
  tip.className = 'gloss-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  let tipFor = null, shownAt = 0;
  function showTip(el) {
    if (tipFor !== el) shownAt = Date.now();
    const g = GLOSSARY[+el.dataset.g];
    tip.innerHTML = `<b>${esc(g.term)}</b> ${esc(g.def)}`;
    tip.hidden = false; tipFor = el;
    const r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    const left = Math.max(8, Math.min(r.left + r.width / 2 - tw / 2, window.innerWidth - tw - 8));
    const top = r.top - th - 8 >= 8 ? r.top - th - 8 : r.bottom + 8;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  const hideTip = () => { tip.hidden = true; tipFor = null; };
  panel.addEventListener('mouseover', e => { const g = e.target.closest('.gloss'); if (g) showTip(g); });
  panel.addEventListener('mouseout', e => { if (e.target.closest('.gloss')) hideTip(); });
  panel.addEventListener('focusin', e => { const g = e.target.closest('.gloss'); if (g) showTip(g); });
  panel.addEventListener('focusout', e => { if (e.target.closest('.gloss')) hideTip(); });
  panel.addEventListener('click', e => { const g = e.target.closest('.gloss'); if (g) { if (tipFor === g && Date.now() - shownAt > 500) hideTip(); else showTip(g); } });
  // a tap's focus/mouseover already opened the tip; a second tap on the word closes it
  panel.addEventListener('scroll', hideTip);

  // ---- tabs ----
  const tabs = document.querySelectorAll('.tab');
  function setTab(name, hash) {
    tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.tab === name));
    if (history.replaceState) history.replaceState(null, '', hash || location.pathname);
    panel.scrollTop = 0;
  }
  tabs.forEach(t => t.addEventListener('click', () => {
    if (t.dataset.tab === 'intro') { showIntro(); fitAll(); }
    if (t.dataset.tab === 'events') showEventList();
    if (t.dataset.tab === 'background') showBackground();
  }));

  // ---- Intro tab ----
  function showIntro() {
    setActive(null);
    panel.innerHTML = `
      <div class="about">
        <p class="eyebrow">Intro</p>
        <h2>“Does Ronald Reagan Speak for You?”: D.C. Punk Protest and the Sound of Dissent</h2>
        <p class="lead">How did Washington, D.C.’s hardcore punk scene protest Reagan–Bush militarism? And what did it mean for that protest to happen at the nation’s symbolic sites?</p>
        <div class="block">
          <h3>How to use this map</h3>
          <ul class="howto">
            <li><span class="key">${xMark(INK)}</span><span>Each <b>X</b> is a protest. Click one on the map or the timeline to open it.</span></li>
          </ul>
        </div>
        <div class="block">
          <h3>Words you’ll meet</h3>
          <dl class="glossary">${GLOSSARY.map(g => `<dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd>`).join('')}</dl>
        </div>
        <div class="block">
          <h3>Archives</h3>
          <p style="margin:0">Fliers and zines: University of Maryland Special Collections (Punk Collections) and DC Public Library, Dig DC “DC Punk Archive.” Recordings: YouTube uploads, Fugazi Live Series, National Park Service.</p>
        </div>
      </div>`;
    setTab('intro');
  }

  // ---- Events tab: the list ----
  function showEventList() {
    setActive(null);
    panel.innerHTML = `
      <div class="about">
        <p class="eyebrow">Events</p>
        <h2>${EVENTS.length} protests, 1982–1992</h2>
        <ul class="start-list">
          ${EVENTS.map(p => `<li><button type="button" data-n="${p.n}"><span class="num${p.cancelled ? ' cancelled' : ''}">${xMark(color(p))}<b>${p.n}</b></span><span class="d">${esc(p.date)}</span><span class="t">${esc(p.title)}<small>${esc(p.site)}</small></span></button></li>`).join('')}
        </ul>
      </div>`;
    panel.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => select(eventByN(+b.dataset.n))));
    setTab('events', '#events');
  }

  // ---- Events tab: one event ----
  function select(p, opts = {}) {
    setActive(p);
    const imgs = p.images || [];
    const imgTabs = imgs.length > 1
      ? `<div class="viewer-tabs" role="group" aria-label="Choose image">${imgs.map((im, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${esc(im.label)}</button>`).join('')}</div>` : '';
    const media = (p.media || []).map(md => md.type === 'youtube'
      ? `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${md.id}" title="${esc(md.label)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div><p class="media-label">${esc(md.label)}</p>`
      : '').join('');
    const mediaLinks = (p.media || []).filter(md => md.type === 'link');
    const seen = new Set();
    const tags = (p.cancelled ? '<span class="tag cancel">CANCELLED</span>' : '')
      + (p.status === 'unverified' ? '<span class="tag cancel">UNVERIFIED</span>' : '');
    panel.innerHTML = `
      <p class="big-num" aria-hidden="true">${String(p.n).padStart(2, '0')}</p>
      <p class="eyebrow">${esc(p.date)}</p>
      <h2>${esc(p.title)}</h2>
      ${p.cap.slogan ? `<p class="slogan">“${esc(p.cap.slogan)}”<span>from ${esc(p.cap.from || 'the flier')}</span></p>` : ''}
      <p class="site">${tags}${esc(p.site)}${p.approx ? ' <span class="approx">(location approximate)</span>' : ''}</p>
      ${imgs.length ? `<div class="viewer">
        <button type="button" class="viewer-main" id="viewerMain" aria-label="Enlarge image"><img id="viewerImg" src="${imgs[0].src}" alt="${esc(imgs[0].alt)}"></button>
        ${imgTabs}
        <p class="viewer-hint">Click the image to view it full size.</p>
      </div>` : ''}
      ${p.who ? `<div class="block"><h3>Band lineups</h3><p style="margin:0">${esc(p.who)}</p></div>` : ''}
      <div class="caption">
        ${[['happened', 'What happened'], ['place', 'The place']].map(([k, h]) =>
          `<p class="cap-part"><span class="cap-k">${h}</span>${p.cap[k] ? richText(p.cap[k], seen) : '<span class="none">Not written yet.</span>'}</p>`).join('')}
      </div>
      <div class="block">
        <h3>Listen / watch</h3>
        ${media}
        ${mediaLinks.length ? `<ul class="links">${mediaLinks.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul>` : ''}
        ${!(p.media || []).length ? '<p class="none">No recording of this event has been found.</p>' : ''}
      </div>
      <div class="block">
        <h3>Sources</h3>
        ${p.cap.note ? `<p class="source-note">${esc(p.cap.note)}</p>` : ''}
        ${p.sources.length ? `<ul class="links">${p.sources.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul>` : '<p class="none">No source link yet.</p>'}
      </div>
      <div class="pager">
        <button type="button" id="prevBtn" ${p.n === 1 ? 'disabled' : ''}>← Previous</button>
        <button type="button" id="nextBtn" ${p.n === EVENTS.length ? 'disabled' : ''}>Next →</button>
      </div>`;

    let cur = 0;
    const main = document.getElementById('viewerMain');
    if (main) main.addEventListener('click', () => openLightbox(imgs[cur]));
    panel.querySelectorAll('.viewer-tabs button').forEach(b => b.addEventListener('click', () => {
      cur = +b.dataset.i;
      const img = document.getElementById('viewerImg');
      img.src = imgs[cur].src; img.alt = imgs[cur].alt;
      panel.querySelectorAll('.viewer-tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    }));
    panel.querySelectorAll('a.xref').forEach(a => a.addEventListener('click', e => { e.preventDefault(); select(eventByN(+a.dataset.n)); }));
    document.getElementById('prevBtn').addEventListener('click', () => select(EVENTS[p.n - 2]));
    document.getElementById('nextBtn').addEventListener('click', () => select(EVENTS[p.n]));
    setTab('events', '#' + p.n);

    frame(p, opts.instant);
  }

  // move the map to an event
  // City-wide zoom, so every event is seen against the White House, the Capitol and the Mall
  // (a little wider on phones, where the map is narrower). Visitors can still zoom in by hand.
  const eventZoom = () => (window.innerWidth <= 860 ? 13.5 : 14);
  function frame(p, instant) {
    const bounds = L.latLngBounds([[p.lat, p.lng], [p.lat, p.lng]]);
    const o = { paddingTopLeft: [50, 70], paddingBottomRight: [50, 150], maxZoom: Math.max(map.getZoom(), eventZoom()), duration: 0.8 };
    if (instant || document.hidden) map.fitBounds(bounds, Object.assign({ animate: false }, o));
    else map.flyToBounds(bounds, o);
  }

  // ---- Background tab: one scrolling page ----
  function showBackground() {
    setActive(null);
    panel.innerHTML = `
      <div class="background">
        <p class="eyebrow">Background</p>
        ${BACKGROUND.map((c, i) => `
          <article class="chapter">
            <p class="ch-num">${String(i + 1).padStart(2, '0')}${c.years ? ` · ${esc(c.years)}` : ''}</p>
            <h3 class="ch-title">${esc(c.title)}</h3>
            <p class="ch-lead">${esc(c.lead)}</p>
            ${c.paras.map(t => `<p>${esc(t)}</p>`).join('')}
          </article>`).join('')}
      </div>`;
    setTab('background', '#bg');
  }

  function setActive(p) {
    if (active) {
      markers[active.n].getElement()?.querySelector('.pin')?.classList.remove('active');
      tlDots[active.n].classList.remove('active');
    }
    active = p;
    if (p) {
      markers[p.n].getElement()?.querySelector('.pin')?.classList.add('active');
      tlDots[p.n].classList.add('active');
    }
    EVENTS.forEach(q => markers[q.n].setZIndexOffset(q === p ? 1000 : 0));
  }

  // ---- lightbox ----
  const lb = document.getElementById('lightbox');
  function openLightbox(im) {
    document.getElementById('lbImg').src = im.src;
    document.getElementById('lbImg').alt = im.alt;
    document.getElementById('lbCap').textContent = im.alt;
    lb.hidden = false;
    document.getElementById('lbClose').focus();
  }
  function closeLightbox() { lb.hidden = true; }
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !lb.hidden) closeLightbox();
    else if (lb.hidden && active && e.target === document.body) {
      if (e.key === 'ArrowRight' && active.n < EVENTS.length) select(EVENTS[active.n]);
      if (e.key === 'ArrowLeft' && active.n > 1) select(EVENTS[active.n - 2]);
    }
  });

  function fitAll(instant) {
    map.fitBounds(MALL, { paddingTopLeft: [20, 20], paddingBottomRight: [20, 130], animate: !instant });
  }

  // ---- start: #3 opens an event, #events the list, #bg the background ----
  // (first-load moves are instant, so an animated move can't finish late and undo the next one)
  fitAll(true);
  const start = EVENTS.find(p => '#' + p.n === location.hash);
  if (start) select(start, { instant: true });
  else if (location.hash === '#events') showEventList();
  else if (location.hash.startsWith('#bg')) showBackground();
  else showIntro();

  // The top bar can change height once the web fonts load (and on rotate / resize),
  // which changes the map's size: re-measure, and re-frame the first view once.
  new ResizeObserver(() => map.invalidateSize()).observe(document.getElementById('map'));
  document.fonts.ready.then(() => {
    map.invalidateSize();
    layoutTimeline();
    fitBands();
    if (active) frame(active, true); else fitAll(true);
  });
})();
