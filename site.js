// 公式サイトの動き: 帯の色・ふわっと出る・キャラのタブとひとこと・ほっぺ詰めこみ体験・木の実キャッチ・まばたき・のぞくハムスター
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const bar = $('.bar'), peek = $('.peek'), top = $('.totop');
  const onScroll = () => { const y = window.scrollY; if (bar) bar.classList.toggle('solid', y > 60); if (peek) peek.classList.toggle('on', y > 500); if (top) top.classList.toggle('on', y > 900); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .15 }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  const lang = $('.lang'); document.addEventListener('click', ev => { if (lang && lang.open && !lang.contains(ev.target)) lang.open = false; });

  // 吹き出し
  const say = (host, text, ms) => { const b = $('.say', host); if (!b) return; b.textContent = text; b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('show'), ms || 1800); };

  // 押したところに、キラキラ
  const SP = ['✦', '♥', '✿', '★'], COL = ['#ffd84a', '#ff8fb1', '#ffb35c', '#9be070', '#8fd3ff'];
  document.addEventListener('pointerdown', ev => {
    for (let i = 0; i < 7; i++) {
      const s = document.createElement('span'); s.className = 'spark'; s.textContent = rnd(SP); s.style.color = rnd(COL);
      const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 40;
      s.style.left = ev.clientX - 8 + 'px'; s.style.top = ev.clientY - 9 + 'px'; s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px'); s.style.setProperty('--rot', (Math.random() * 360) + 'deg');
      document.body.appendChild(s); setTimeout(() => s.remove(), 700);
    }
  }, { passive: true });

  // タイトルの文字: 押すと、はねる
  $$('.logo span').forEach(c => c.addEventListener('click', () => { c.classList.remove('jump'); void c.offsetWidth; c.classList.add('jump'); }));

  // 木の実キャッチ: 降ってくる木の実を押すと、つかまえて数がふえる(この人のブラウザにだけ覚える)
  const got = $('.got'), gotN = got && $('b', got); let nuts = 0;
  try { nuts = +localStorage.getItem('ps_nuts') || 0; } catch (e) { }
  const showGot = () => { if (!got) return; gotN.textContent = nuts; if (nuts > 0) got.classList.add('on'); };
  showGot();
  $$('button.fall').forEach(f => f.addEventListener('click', ev => {
    if (f.classList.contains('caught')) return; f.classList.add('caught'); nuts++;
    try { localStorage.setItem('ps_nuts', nuts); } catch (e) { }
    showGot(); got.classList.remove('bump'); void got.offsetWidth; got.classList.add('bump');
    const p = document.createElement('span'); p.className = 'plus'; p.textContent = '+1'; p.style.left = ev.clientX - 12 + 'px'; p.style.top = ev.clientY - 30 + 'px'; document.body.appendChild(p); setTimeout(() => p.remove(), 800);
    if (navigator.vibrate) navigator.vibrate(10);
    setTimeout(() => f.classList.remove('caught'), 4000);
  }));

  // キャラのタブ・ひとこと
  const sec = $('.heroes');
  if (sec) {
    const tabs = $$('.tab', sec), stages = $$('.stage', sec);
    const show = i => {
      tabs.forEach(t => t.classList.toggle('on', t.dataset.i == i)); stages.forEach(s => s.classList.toggle('on', s.dataset.i == i));
      sec.style.setProperty('--c', stages[i].style.getPropertyValue('--c'));
      const w = $('.who', stages[i]); if (w) setTimeout(() => say(w, rnd(JSON.parse(w.dataset.lines))), 250);
    };
    tabs.forEach(t => t.addEventListener('click', () => show(+t.dataset.i)));
    $$('.who', sec).forEach(w => w.addEventListener('click', () => { w.classList.add('puff'); say(w, rnd(JSON.parse(w.dataset.lines))); setTimeout(() => w.classList.remove('puff'), 1200); }));
    show(0); stages.forEach(s => { const b = $('.say', s); if (b) b.classList.remove('show'); });
  }

  // まばたき(ときどき)
  const blink = () => { $$('.who, .hamwrap, .peek').forEach(el => { el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 160); }); setTimeout(blink, 2200 + Math.random() * 3200); };
  setTimeout(blink, 1800);

  // のぞくハムスター: 押すとしゃべる
  if (peek) peek.addEventListener('click', () => { peek.classList.add('talk'); say(peek, rnd(JSON.parse(peek.dataset.lines)), 2000); setTimeout(() => peek.classList.remove('talk'), 2000); });
  // うえへ: どんぐりロケット
  if (top) top.addEventListener('click', () => { top.classList.add('fly'); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => top.classList.remove('fly'), 900); });

  // ほっぺ詰めこみ体験
  const toy = $('.toyham');
  if (toy) {
    const wrap = $('.hamwrap', toy), b = $('.b', toy), pop = $('.pop', toy), tap = $('.tapme', toy), meter = $('.meter i');
    const seedSrc = ($('.got img') || {}).src; let n = 0, busy = false; const MAX = 10;
    const draw = () => { const f = n / MAX; b.style.opacity = f; wrap.style.setProperty("--f", f); wrap.style.transform = `scale(${1 + f * .1})`; meter.style.width = (f * 100) + '%'; };
    const fly = (fx, fy, tx, ty, burst) => {
      if (!seedSrc) return; const s = document.createElement('img'); s.src = seedSrc; s.className = 'flyseed'; s.alt = ''; s.style.left = fx + 'px'; s.style.top = fy + 'px'; toy.appendChild(s);
      requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = `translate(${tx - fx}px,${ty - fy}px) rotate(${Math.random() * 540 - 270}deg) scale(${burst ? 1.2 : .6})`; if (!burst) s.style.opacity = '.2'; }));
      setTimeout(() => { if (burst) s.style.opacity = 0; setTimeout(() => s.remove(), 450); }, burst ? 450 : 420);
    };
    const hit = () => {
      if (busy) return; if (tap) tap.style.display = 'none';
      const r = toy.getBoundingClientRect(), cx = r.width / 2, cy = r.height * .52;
      fly(cx + (Math.random() - .5) * r.width * .8, r.height + 10, cx + (Math.random() < .5 ? -1 : 1) * r.width * .12, cy);
      setTimeout(() => {
        n++; draw(); wrap.classList.remove('squish'); void wrap.offsetWidth; wrap.classList.add('squish'); if (navigator.vibrate) navigator.vibrate(12);
        if (n >= MAX) { busy = true; setTimeout(() => { pop.classList.add('on'); for (let i = 0; i < 16; i++) { const a = Math.PI * 2 * i / 16; fly(cx, cy, cx + Math.cos(a) * r.width * .6, cy + Math.sin(a) * r.height * .55, true); } n = 0; draw(); setTimeout(() => { pop.classList.remove('on'); busy = false; }, 1100); }, 250); }
      }, 380);
    };
    toy.addEventListener('click', hit); toy.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); hit(); } });
  }
})();

// ---- ほっぺ診断: 4問 → 6タイプのどれか → シェア(タイプごとのページに、そのタイプの絵が出る) ----
(function () {
  const qz = document.querySelector('.qz'); if (!qz) return;
  const IMG = qz.dataset.img, Q = JSON.parse(qz.dataset.q), R = JSON.parse(qz.dataset.r), UI = JSON.parse(qz.dataset.ui), COL = JSON.parse(qz.dataset.col), BASE = qz.dataset.share, IC = JSON.parse(qz.dataset.ic);
  const KEYS = Object.keys(R), h = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let i = 0, score = {}, lastPick = null;
  const sh = html => { qz.innerHTML = html; qz.classList.remove('swap'); void qz.offsetWidth; qz.classList.add('swap'); };
  const intro = () => {
    qz.style.removeProperty('--c');
    sh(`<div class="qintro"><div class="qline">${KEYS.map((k, j) => `<img src="${IMG}/h_${k}_a.png" alt="" style="--i:${j}">`).join('')}</div><button class="qbtn big go">${h(UI.start)}</button></div>`);
    qz.querySelector('.go').addEventListener('click', () => { i = 0; score = {}; ask(); });
  };
  const ask = () => {
    const q = Q[i];
    sh(`<div class="qq"><div class="qdots">${Q.map((_, j) => `<b class="${j < i ? 'done' : j === i ? 'on' : ''}"></b>`).join('')}</div>
      <div class="qask"><img src="${IMG}/h_hamster_a.png" alt=""><p>${h(q.q)}</p></div>
      <div class="qans">${q.a.map((a, j) => `<button class="qbtn" data-j="${j}" style="--d:${j * .06}s">${h(a[0])}</button>`).join('')}</div></div>`);
    qz.querySelectorAll('.qans .qbtn').forEach(b => b.addEventListener('click', () => {
      b.classList.add('picked'); const sc = q.a[+b.dataset.j][1]; for (const k in sc) score[k] = (score[k] || 0) + sc[k]; lastPick = sc;
      if (navigator.vibrate) navigator.vibrate(10);
      setTimeout(() => { i++; i < Q.length ? ask() : think(); }, 260);
    }));
  };
  const think = () => {
    sh(`<div class="qthink"><img src="${IMG}/h_hamster_b.png" alt=""><p>${h(UI.thinking)}</p></div>`);
    const best = Math.max(...Object.values(score)), tops = KEYS.filter(k => score[k] === best), last = tops.find(k => lastPick && lastPick[k]) || tops[0];
    setTimeout(() => result(last, true), 1500);
  };
  const result = (k, mine) => {
    const [nm, tag, desc] = R[k], url = BASE + k + '/', text = UI.tweet.replace('{0}', nm), enc = encodeURIComponent;
    qz.style.setProperty('--c', COL[k]);
    sh(`<div class="qres"><div class="qhero"><img class="a" src="${IMG}/h_${k}_b.png" alt=""><img class="c" src="${IMG}/h_${k}_d.png" alt=""></div>
      <div class="qtxt"><p class="you">${h(UI.you)}</p><h3>${h(nm)}</h3><p class="tag">${h(tag)}</p><p class="desc">${h(desc)}</p>
      <p class="sharel">${h(UI.share)}</p><div class="qshare">
        ${navigator.share ? `<button class="sb sys">⤴︎</button>` : ''}
        <a class="sb x" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}" aria-label="X">${IC.x}</a>
        <a class="sb th" target="_blank" rel="noopener" href="https://www.threads.net/intent/post?text=${enc(text + ' ' + url)}" aria-label="Threads">${IC.th}</a>
        <a class="sb fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${enc(url)}" aria-label="Facebook">${IC.fb}</a>
        <a class="sb ln" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${enc(url)}" aria-label="LINE">${IC.ln}</a>
        <button class="sb cp">${h(UI.copy)}</button></div>
      <button class="qbtn again">↺ ${h(mine ? UI.retry : UI.tryit)}</button></div></div>`);
    if (mine) { const R0 = qz.getBoundingClientRect(); for (let n = 0; n < 22; n++) { const s = document.createElement('span'); s.className = 'spark'; s.textContent = n % 2 ? '★' : '♥'; s.style.color = n % 3 ? '#ffd84a' : '#ff8fb1';
      const a = Math.PI * 2 * n / 22, d = 90 + Math.random() * 80; s.style.left = R0.left + R0.width * .3 + 'px'; s.style.top = R0.top + R0.height * .4 + 'px'; s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px'); s.style.setProperty('--rot', '200deg'); document.body.appendChild(s); setTimeout(() => s.remove(), 700); } }
    const cp = qz.querySelector('.cp'); cp.addEventListener('click', () => { try { navigator.clipboard.writeText(text + ' ' + url); } catch (e) { } cp.textContent = UI.copied; setTimeout(() => cp.textContent = UI.copy, 1500); });
    const sys = qz.querySelector('.sys'); if (sys) sys.addEventListener('click', () => navigator.share({ text, url }).catch(() => { }));
    qz.querySelector('.again').addEventListener('click', () => { i = 0; score = {}; ask(); });
    const hero = qz.querySelector('.qhero'); hero.addEventListener('click', () => { hero.classList.add('blink'); setTimeout(() => hero.classList.remove('blink'), 300); });
  };
  // シェアされたリンク(?r=タイプ)から来た人には、その結果を見せる
  const m = location.search.match(/[?&]r=([a-z]+)/);
  if (m && R[m[1]]) { result(m[1], false); setTimeout(() => document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' }), 300); } else intro();
})();
