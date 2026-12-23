(() => {
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 1800) };
    const root = document.documentElement; let th; try { th = localStorage.getItem('gndc-theme') } catch (e) { }
    const set = t => { root.dataset.theme = t; $('#themeBtn').textContent = t === 'dark' ? '☀️' : '🌙'; try { localStorage.setItem('gndc-theme', t) } catch (e) { } };
    set(th || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    $('#themeBtn').addEventListener('click', () => set(root.dataset.theme === 'dark' ? 'light' : 'dark'));
    const L = $('#links'), M = $('#menuBtn');
    M.addEventListener('click', () => { const o = L.classList.toggle('open'); M.setAttribute('aria-expanded', o); M.textContent = o ? '✕' : '☰' });
    $$('#links a').forEach(a => a.addEventListener('click', () => { L.classList.remove('open'); M.textContent = '☰'; M.setAttribute('aria-expanded', false) }));
    $$('.copy').forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Copied!') } catch (e) { toast('Copy not available') } }));
    const onS = () => { const h = document.documentElement; $('#progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100) + '%'; $('#toTop').classList.toggle('show', h.scrollTop > 500) };
    addEventListener('scroll', onS, { passive: true }); onS();
    $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .1 });
    $$('.reveal').forEach(r => io.observe(r));
    $$('[data-count]').forEach(c => { const end = +c.dataset.count, suf = c.dataset.suffix || ''; let v = 0; const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { o.disconnect(); const st = () => { v++; c.textContent = v + (v === end ? suf : ''); if (v < end) setTimeout(st, Math.max(40, 600 / end)) }; st() } }); o.observe(c) });
    $$('.yr').forEach(y => y.textContent = new Date().getFullYear());

    /* Photo slots: <figure class="ph" data-src="images/x.jpg" data-cap="Caption"> */
    const lb = $('#lightbox');
    $$('.ph').forEach(f => {
        const src = f.dataset.src, cap = f.dataset.cap || '';
        f.innerHTML = `<div class="empty"><b>📷</b>Add photo<br><small>${src}</small></div>${cap ? `<figcaption>${cap}</figcaption>` : ''}`;
        f.setAttribute('tabindex', '0');
        const img = new Image(); img.alt = cap || 'Photo'; img.decoding = 'async';
        img.onload = () => { f.querySelector('.empty').remove(); f.prepend(img); f.classList.add('has') };
        img.src = src;
        const open = () => { if (!f.classList.contains('has') || !lb) return; lb.querySelector('img').src = src; lb.querySelector('img').alt = cap; lb.querySelector('p').textContent = cap; lb.classList.add('open') };
        f.addEventListener('click', open); f.addEventListener('keydown', e => { if (e.key === 'Enter') open() })
    });
    if (lb) { const close = () => lb.classList.remove('open'); lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('button')) close() }); addEventListener('keydown', e => { if (e.key === 'Escape') close() }) }

    /* Church filter */
    const cs = $('#churchSearch');
    if (cs) {
        let reg = 'all'; const run = () => {
            const q = cs.value.trim().toLowerCase(); let n = 0;
            $$('.church').forEach(c => { const ok = (reg === 'all' || c.dataset.reg === reg) && (!q || c.textContent.toLowerCase().includes(q)); c.classList.toggle('hide', !ok); if (ok) n++ });
            $('#churchCount').textContent = n + ' church' + (n === 1 ? '' : 'es') + ' shown'
        };
        cs.addEventListener('input', run);
        $$('[data-reg]').forEach(b => { if (b.classList.contains('chip')) b.addEventListener('click', () => { reg = b.dataset.reg; $$('.chip[data-reg]').forEach(x => x.classList.toggle('on', x === b)); run() }) }); run()
    }
})();
