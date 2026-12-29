(() => {
    'use strict';

    const DATA = window.PORTFOLIO_DATA || { roles: [], projects: [], certificates: [] };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const CERT_PREVIEW_LIMIT = 9;

    const state = {
        projectFilter: 'all',
        projectQuery: '',
        certFilter: 'all',
        certQuery: '',
        certView: 'grid',
        showAllCerts: false,
        items: [],
        index: 0,
        lastFocus: null,
        carousel: new Map()
    };

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const esc = (v = '') => String(v)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    const enc = (p = '') => (p.startsWith('http') ? p : p.split('/').map(encodeURIComponent).join('/'));

    /* ======================================================================
       1. Theme Switcher (Dark / Light)
       ====================================================================== */
    function initTheme() {
        const root = document.documentElement;
        const btn = $('#theme-toggle');
        const metaTheme = $('meta[name="theme-color"]');

        const applyTheme = (theme, persist = false) => {
            root.setAttribute('data-theme', theme);
            if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f4f7fc' : '#06070b');
            if (persist) {
                try { localStorage.setItem('aria-portfolio-theme', theme); } catch {}
            }
        };

        applyTheme(root.getAttribute('data-theme') || 'dark', false);

        btn?.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(next, true);
            toast(next === 'light' ? 'Light theme activated' : 'Obsidian dark theme activated');
        });
    }

    /* ======================================================================
       2. Interactive Neural Constellation Canvas Background
       ====================================================================== */
    function initCanvas() {
        const canvas = $('#bg-canvas');
        if (!canvas || reduceMotion) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = 0;
        let h = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let particles = [];
        let rafId = 0;
        const pointer = { x: -9999, y: -9999, active: false };

        const createParticles = () => {
            const area = w * h;
            const count = Math.max(22, Math.min(64, Math.floor(area / 26000)));
            particles = Array.from({ length: count }, (_, idx) => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.36,
                vy: (Math.random() - 0.5) * 0.36,
                r: 1.2 + Math.random() * 1.6,
                hue: idx % 3 === 0 ? 'cyan' : idx % 3 === 1 ? 'indigo' : 'emerald'
            }));
        };

        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            createParticles();
        };

        const colorsForTheme = () => {
            const light = document.documentElement.getAttribute('data-theme') === 'light';
            return light
                ? { cyan: 'rgba(2,132,199,0.55)', indigo: 'rgba(79,70,229,0.5)', emerald: 'rgba(5,150,105,0.45)', line: '2,132,199' }
                : { cyan: 'rgba(56,189,248,0.65)', indigo: 'rgba(129,140,248,0.6)', emerald: 'rgba(52,211,153,0.55)', line: '56,189,248' };
        };

        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            const pal = colorsForTheme();
            const linkDist = w < 768 ? 105 : 140;
            const pointerDist = 175;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < -10) p.x = w + 10;
                else if (p.x > w + 10) p.x = -10;
                if (p.y < -10) p.y = h + 10;
                else if (p.y > h + 10) p.y = -10;

                if (pointer.active) {
                    const dx = pointer.x - p.x;
                    const dy = pointer.y - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < pointerDist && dist > 1) {
                        const pull = (1 - dist / pointerDist) * 0.015;
                        p.x += dx * pull;
                        p.y += dy * pull;

                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(${pal.line}, ${(1 - dist / pointerDist) * 0.28})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < linkDist) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(${pal.line}, ${(1 - dist / linkDist) * 0.16})`;
                        ctx.lineWidth = 0.85;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.stroke();
                    }
                }

                ctx.beginPath();
                ctx.fillStyle = pal[p.hue];
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }

            rafId = requestAnimationFrame(draw);
        };

        resize();
        window.addEventListener('resize', debounce(resize, 180));
        if (finePointer) {
            window.addEventListener('pointermove', (e) => {
                pointer.x = e.clientX;
                pointer.y = e.clientY;
                pointer.active = true;
            }, { passive: true });
            window.addEventListener('pointerleave', () => { pointer.active = false; });
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(rafId);
            } else {
                rafId = requestAnimationFrame(draw);
            }
        });

        rafId = requestAnimationFrame(draw);
    }

    /* ======================================================================
       3. Custom Kinetic Cursor (Fine Pointer Desktop Only)
       ====================================================================== */
    function initCursor() {
        if (!finePointer || reduceMotion) return;
        const ring = $('#cursor-ring');
        const dot = $('#cursor-dot');
        if (!ring || !dot) return;

        let mx = -100, my = -100;
        let rx = -100, ry = -100;
        let active = false;

        const interactiveSel = 'a, button, input, .project-card, .cert-card, .qris-frame, .social-tile';

        window.addEventListener('pointermove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
            if (!active) {
                rx = mx; ry = my;
                active = true;
                document.body.classList.add('cursor-visible');
            }
            const hoverEl = e.target.closest?.(interactiveSel);
            document.body.classList.toggle('cursor-hover', Boolean(hoverEl));
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            active = false;
            document.body.classList.remove('cursor-visible', 'cursor-hover');
        });

        const tick = () => {
            if (active) {
                rx += (mx - rx) * 0.18;
                ry += (my - ry) * 0.18;
                ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }

    /* ======================================================================
       4. Spotlight Glow, 3D Perspective Tilt & Magnetic Controls
       ====================================================================== */
    function initInteractiveSurfaces() {
        if (!finePointer || reduceMotion) return;

        // Delegated pointer-tracking radial spotlight on all .spotlight-card elements
        document.addEventListener('pointermove', (e) => {
            const card = e.target.closest?.('.spotlight-card');
            if (card) {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                card.style.setProperty('--my', `${e.clientY - r.top}px`);
            }
        }, { passive: true });

        // 3D Tilt on hero portrait & tilt-enabled cards
        const bindTilt = (el) => {
            if (el.dataset.tiltBound) return;
            el.dataset.tiltBound = '1';
            const max = Number(el.dataset.tiltMax) || 6;

            el.addEventListener('pointermove', (e) => {
                const r = el.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                const rx = (0.5 - py) * max * 2;
                const ry = (px - 0.5) * max * 2;
                el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
                el.style.setProperty('--sx', `${(px * 100).toFixed(1)}%`);
                el.style.setProperty('--sy', `${(py * 100).toFixed(1)}%`);

                $$('[data-parallax]', el).forEach((child) => {
                    const depth = Number(child.dataset.parallax) || 12;
                    child.style.transform = `translate3d(${((px - 0.5) * depth).toFixed(1)}px, ${((py - 0.5) * depth).toFixed(1)}px, 24px)`;
                });
            });

            el.addEventListener('pointerleave', () => {
                el.style.transform = '';
                $$('[data-parallax]', el).forEach((child) => { child.style.transform = ''; });
            });
        };

        $$('.tilt-card').forEach(bindTilt);
        state.bindTilt = bindTilt;

        // Magnetic pull effect for primary CTAs & icon buttons
        $$('.magnetic').forEach((btn) => {
            btn.addEventListener('pointermove', (e) => {
                const r = btn.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
                const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
                btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            });
            btn.addEventListener('pointerleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ======================================================================
       5. Sliding Pill Helpers (Navbar + Segmented Filter Tabs)
       ====================================================================== */
    function moveSlider(container, activeEl, sliderSel) {
        if (!container || !activeEl) return;
        const slider = $(sliderSel, container);
        if (!slider) return;
        const cr = container.getBoundingClientRect();
        const ar = activeEl.getBoundingClientRect();
        if (ar.width === 0) return;
        slider.style.width = `${ar.width}px`;
        slider.style.height = `${ar.height}px`;
        slider.style.transform = `translate3d(${ar.left - cr.left + container.scrollLeft - 5}px, ${ar.top - cr.top + container.scrollTop - 5}px, 0)`;
        slider.style.opacity = '1';
        container.classList.add('slider-ready');
    }

    /* ======================================================================
       6. Navigation, Scroll Progress, Scroll-to-Top Ring & Timeline Beams
       ====================================================================== */
    function initScrollAndNav() {
        const header = $('#site-header');
        const toggle = $('#hamburger');
        const menu = $('#nav-menu');
        const links = $$('.nav-link', menu);
        const sections = $$('main section[id]');
        const progressBar = $('#scroll-progress');
        const topBtn = $('#scroll-top-btn');
        const ringFill = $('#scroll-ring-fill');
        const timelines = $$('[data-timeline]');
        const ringCircumference = 2 * Math.PI * 20; // r=20 -> 125.66
        const orb1 = $('.orb-1');
        const orb2 = $('.orb-2');
        const orbit = $('.portrait-orbit');

        const setOpen = (open) => {
            menu.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', String(open));
        };

        toggle?.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
        links.forEach((l) => l.addEventListener('click', () => setOpen(false)));
        $('#open-cv-mobile')?.addEventListener('click', () => {
            setOpen(false);
            openModal($('#cv-modal'));
        });
        document.addEventListener('click', (e) => {
            if (menu.classList.contains('open') && !menu.contains(e.target) && !toggle.contains(e.target)) {
                setOpen(false);
            }
        });

        topBtn?.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });

        let ticking = false;
        const update = () => {
            ticking = false;
            const sy = window.scrollY;
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docH > 0 ? Math.min(1, Math.max(0, sy / docH)) : 0;

            header?.classList.toggle('scrolled', sy > 18);

            if (progressBar) {
                progressBar.style.transform = `scaleX(${progress})`;
            }

            if (topBtn && ringFill) {
                topBtn.hidden = sy < 380;
                ringFill.style.strokeDashoffset = String(ringCircumference * (1 - progress));
            }

            // Active nav section
            let current = sections[0]?.id || 'home';
            for (const sec of sections) {
                if (sy >= sec.offsetTop - 180) current = sec.id;
            }
            if (sy + window.innerHeight >= document.documentElement.scrollHeight - 40) {
                current = sections[sections.length - 1]?.id || current;
            }

            let activeLink = null;
            links.forEach((l) => {
                const on = l.getAttribute('href') === `#${current}`;
                l.classList.toggle('active', on);
                if (on) activeLink = l;
            });
            if (activeLink && window.innerWidth > 860) {
                moveSlider(menu, activeLink, '#nav-indicator');
            }

            // Scroll-linked timeline beams
            const vh = window.innerHeight;
            timelines.forEach((tl) => {
                const rect = tl.getBoundingClientRect();
                const ratio = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / Math.max(rect.height, 1)));
                tl.style.setProperty('--beam', ratio.toFixed(3));
            });

            // Subtle scroll-driven depth parallax (desktop & mobile)
            if (!reduceMotion) {
                const shift = Math.min(sy, 1600);
                if (orb1) orb1.style.marginTop = `${(shift * 0.06).toFixed(1)}px`;
                if (orb2) orb2.style.marginTop = `${(-shift * 0.05).toFixed(1)}px`;
                if (orbit && sy < vh * 1.4) {
                    orbit.style.transform = `translateY(${(sy * 0.08).toFixed(1)}px) rotate(${(sy * 0.06).toFixed(1)}deg)`;
                }
            }
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', debounce(update, 120));
        // Position indicator once fonts settle
        if (document.fonts?.ready) {
            document.fonts.ready.then(update);
        }
        update();
    }

    /* ======================================================================
       7. Hero Dynamics: Typewriter Role, Live Bali Clock, Animated Counters
       ====================================================================== */
    function initHero() {
        const projCountEl = $('#count-projects');
        const certCountEl = $('#count-certs');
        if (projCountEl) projCountEl.textContent = String(DATA.projects.length);
        if (certCountEl) certCountEl.textContent = String(DATA.certificates.length);

        // Animated counters
        $$('[data-count]').forEach((el) => {
            const target = parseInt(el.textContent, 10);
            if (isNaN(target) || reduceMotion) return;
            const duration = 1100;
            const start = performance.now();
            const step = (now) => {
                const t = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - t, 3);
                el.textContent = String(Math.round(target * eased));
                if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });

        // Live Bali Local Time (WITA / Asia/Makassar)
        const clockEl = $('#bali-clock');
        if (clockEl) {
            const updateClock = () => {
                try {
                    const fmt = new Intl.DateTimeFormat('en-GB', {
                        timeZone: 'Asia/Makassar',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                        hour12: false
                    });
                    clockEl.textContent = fmt.format(new Date());
                } catch {
                    clockEl.textContent = 'UTC+8';
                }
            };
            updateClock();
            setInterval(updateClock, 1000);
        }

        // Smooth Typewriter Role Switcher
        const focusEl = $('#fact-focus');
        if (!focusEl || !DATA.roles.length) return;
        if (reduceMotion || DATA.roles.length === 1) {
            focusEl.textContent = DATA.roles[0];
            return;
        }

        let roleIdx = 0;
        let charIdx = DATA.roles[0].length;
        let deleting = false;

        const loopType = () => {
            const full = DATA.roles[roleIdx];
            if (!deleting) {
                charIdx++;
                focusEl.textContent = full.slice(0, charIdx);
                if (charIdx >= full.length) {
                    deleting = true;
                    setTimeout(loopType, 2200);
                    return;
                }
                setTimeout(loopType, 52);
            } else {
                charIdx--;
                focusEl.textContent = full.slice(0, charIdx);
                if (charIdx <= 0) {
                    deleting = false;
                    roleIdx = (roleIdx + 1) % DATA.roles.length;
                    setTimeout(loopType, 320);
                    return;
                }
                setTimeout(loopType, 28);
            }
        };

        setTimeout(() => {
            deleting = true;
            loopType();
        }, 2200);
    }

    /* ======================================================================
       8. About Interactive Code Tabs
       ====================================================================== */
    function initCodeTabs() {
        const view = $('#code-snippet-view');
        const tabs = $$('.code-tab');
        if (!view || !tabs.length) return;

        const snippets = {
            profile: `<code><span class="tk-p">{</span>
  <span class="tk-k">"name"</span><span class="tk-p">:</span> <span class="tk-s">"Made Aria Widura"</span><span class="tk-p">,</span>
  <span class="tk-k">"campus"</span><span class="tk-p">:</span> <span class="tk-s">"Undiksha — Bali"</span><span class="tk-p">,</span>
  <span class="tk-k">"degree"</span><span class="tk-p">:</span> <span class="tk-s">"S1 Information Systems"</span><span class="tk-p">,</span>
  <span class="tk-k">"domains"</span><span class="tk-p">: [</span>
    <span class="tk-s">"Machine Learning"</span><span class="tk-p">,</span>
    <span class="tk-s">"Cybersecurity"</span><span class="tk-p">,</span>
    <span class="tk-s">"Full-Stack &amp; Mobile"</span>
  <span class="tk-p">],</span>
  <span class="tk-k">"openToWork"</span><span class="tk-p">:</span> <span class="tk-b">true</span>
<span class="tk-p">}</span></code>`,
            stack: `<code><span class="tk-c">#!/usr/bin/env bash</span>
<span class="tk-k">$ whoami</span> --roles
<span class="tk-s">→ AI &amp; Machine Learning Builder</span>
<span class="tk-s">→ Docker &amp; Linux Security Researcher</span>
<span class="tk-s">→ Laravel / React / Flutter Engineer</span>

<span class="tk-k">$ status</span> --highlights
<span class="tk-b">★ 4th ISC Finalist (Thailand)</span>
<span class="tk-b">★ 2nd Place ML Hackathon Bagus#3</span>
<span class="tk-p">ready_for_collaboration=</span><span class="tk-s">"YES"</span></code>`
        };

        tabs.forEach((t) => {
            t.addEventListener('click', () => {
                tabs.forEach((b) => {
                    const on = b === t;
                    b.classList.toggle('active', on);
                    b.setAttribute('aria-selected', String(on));
                });
                const key = t.dataset.snippet;
                if (snippets[key]) view.innerHTML = snippets[key];
            });
        });
    }

    /* ======================================================================
       9. Dynamic Projects Showcase
       ====================================================================== */
    function projectPreviewHtml(p) {
        if (p.images && p.images.length) {
            const idx = state.carousel.get(p.id) || 0;
            const multi = p.images.length > 1;
            const dots = multi ? p.images.map((_, i) =>
                `<button type="button" class="carousel-dot${i === idx ? ' active' : ''}" data-slide="${esc(p.id)}" data-to="${i}" aria-label="Go to slide ${i + 1}"></button>`
            ).join('') : '';

            return `
                <div class="preview-box">
                    <button type="button" class="preview-media${p.imageFit === 'contain' ? ' contain' : ''}" data-gallery="${esc(p.id)}" aria-label="Enlarge screenshots of ${esc(p.title)}">
                        <img src="${enc(p.images[idx])}" alt="${esc(p.title)} screenshot" decoding="async">
                        <span class="preview-zoom-pill" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
                            Gallery${multi ? ` (${p.images.length})` : ''}
                        </span>
                    </button>
                    ${multi ? `
                    <div class="carousel-bar">
                        <button type="button" class="carousel-btn" data-prev="${esc(p.id)}" aria-label="Previous screenshot">←</button>
                        <div class="carousel-dots" data-dots="${esc(p.id)}">${dots}</div>
                        <span class="carousel-count" data-count-slide="${esc(p.id)}">${idx + 1}/${p.images.length}</span>
                        <button type="button" class="carousel-btn" data-next="${esc(p.id)}" aria-label="Next screenshot">→</button>
                    </div>` : ''}
                </div>`;
        }

        if (p.previewType === 'terminal') {
            const lines = (p.terminalLines || []).map((l) => {
                const cls = l.startsWith('$') ? 'cmd' : l.startsWith('[+]') ? 'ok' : l.startsWith('[!]') ? 'crit' : '';
                return `<span class="${cls}">${esc(l)}</span>`;
            }).join('');
            return `
                <div class="preview-box">
                    <div class="terminal-preview" aria-label="${esc(p.title)} terminal output">
                        <div class="terminal-top">
                            <div class="window-dots" aria-hidden="true">
                                <span class="wd red"></span>
                                <span class="wd yellow"></span>
                                <span class="wd green"></span>
                            </div>
                            <span class="terminal-host">aria@l2cpt:~/audit</span>
                        </div>
                        <div class="terminal-lines">${lines}<span class="cmd">$ <span class="role-caret" aria-hidden="true"></span></span></div>
                    </div>
                </div>`;
        }

        const theme = esc(p.previewTheme || 'blue');
        const clickable = p.liveUrl && !p.disableIframe;
        const inner = `
            <div class="site-preview theme-${theme}">
                <div class="browser-chrome">
                    <div class="window-dots" aria-hidden="true">
                        <span class="wd red"></span>
                        <span class="wd yellow"></span>
                        <span class="wd green"></span>
                    </div>
                    <span class="browser-domain">${esc(p.previewDomain || '')}</span>
                </div>
                <div class="site-preview-body">
                    <p class="site-preview-tagline">${esc(p.previewTagline || p.title)}</p>
                    <span class="site-preview-cta">${clickable ? 'Launch interactive preview →' : 'Explore project repository ↗'}</span>
                </div>
            </div>`;

        if (clickable) {
            return `<div class="preview-box"><button type="button" class="preview-media" data-live="${esc(p.id)}" aria-label="Open live preview of ${esc(p.title)}" style="text-align:left;cursor:pointer;">${inner}</button></div>`;
        }
        return `<div class="preview-box"><a class="preview-media" href="${esc(p.repoUrl || p.liveUrl || '#')}" target="_blank" rel="noopener noreferrer" style="cursor:pointer;">${inner}</a></div>`;
    }

    function projectActionsHtml(p) {
        const out = [];
        if (p.liveUrl && !p.disableIframe) {
            out.push(`
                <button type="button" class="btn btn-primary btn-sm" data-live="${esc(p.id)}">
                    <span>Live Preview</span>
                    <span aria-hidden="true">→</span>
                </button>`);
        } else if (p.liveUrl) {
            out.push(`
                <a class="btn btn-primary btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">
                    <span>${esc(p.liveLabel || 'Open')}</span>
                    <span aria-hidden="true">↗</span>
                </a>`);
        }

        if (p.repoUrl) {
            const label = p.repoLabel || (p.repoUrl.includes('github.com') ? 'Repository' : 'Source');
            out.push(`
                <a class="btn btn-glass btn-sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">
                    <span>${esc(label)}</span>
                    <span aria-hidden="true">↗</span>
                </a>`);
        }
        return out.join('');
    }

    function badgeTone(badge = '') {
        const b = badge.toLowerCase();
        if (b.includes('place') || b.includes('winner') || b.includes('award')) return ' highlight-gold';
        if (b.includes('live')) return ' highlight-live';
        return '';
    }

    function renderProjects() {
        const grid = $('#projects-grid');
        const empty = $('#projects-empty');
        const summary = $('#projects-summary');
        const q = state.projectQuery.trim().toLowerCase();

        const list = DATA.projects.filter((p) => {
            if (state.projectFilter !== 'all' && p.category !== state.projectFilter) return false;
            if (!q) return true;
            return `${p.title} ${p.description} ${p.categoryLabel} ${p.badge || ''} ${(p.tech || []).join(' ')}`.toLowerCase().includes(q);
        });

        empty.hidden = list.length > 0;
        if (summary) {
            summary.textContent = list.length === DATA.projects.length
                ? `${DATA.projects.length} projects spanning AI, web, mobile, and security.`
                : `Showing ${list.length} of ${DATA.projects.length} projects.`;
        }

        const allowHeroFeature = state.projectFilter === 'all' && !q && list.length > 1;

        grid.innerHTML = list.map((p, i) => `
            <article class="project-card spotlight-card tilt-card reveal${allowHeroFeature && i === 0 ? ' featured-hero' : ''}" data-id="${esc(p.id)}" data-tilt-max="4" style="--stagger: ${Math.min(i, 6) * 55}ms">
                ${projectPreviewHtml(p)}
                <div class="project-body">
                    <div class="project-meta-row">
                        <span class="project-cat">${esc(p.categoryLabel)}</span>
                        ${p.badge ? `<span class="project-badge${badgeTone(p.badge)}">${esc(p.badge)}</span>` : ''}
                    </div>
                    <h3 class="project-title">${esc(p.title)}</h3>
                    <p class="project-desc">${esc(p.description)}</p>
                    <div class="project-tags">${(p.tech || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
                    <div class="project-actions">${projectActionsHtml(p)}</div>
                </div>
            </article>`).join('');

        observeReveal($$('.reveal', grid));
        if (state.bindTilt) $$('.tilt-card', grid).forEach(state.bindTilt);
    }

    function setSlide(id, targetIdx) {
        const p = DATA.projects.find((x) => x.id === id);
        if (!p || !p.images || p.images.length < 2) return;
        const next = ((targetIdx % p.images.length) + p.images.length) % p.images.length;
        state.carousel.set(id, next);

        const card = $(`.project-card[data-id="${CSS.escape(id)}"]`);
        if (!card) return;
        const img = $('.preview-media img', card);
        if (img) {
            img.style.opacity = '0.35';
            img.src = enc(p.images[next]);
            requestAnimationFrame(() => { img.style.opacity = '1'; });
        }
        const countEl = $('[data-count-slide]', card);
        if (countEl) countEl.textContent = `${next + 1}/${p.images.length}`;
        $$('.carousel-dot', card).forEach((d, idx) => d.classList.toggle('active', idx === next));
    }

    function initProjects() {
        const tabs = $('#project-filters');
        const search = $('#project-search');
        const clearBtn = $('#project-search-clear');

        // Fill tab counters
        const counts = { all: DATA.projects.length, web: 0, ai: 0, mobile: 0, security: 0 };
        DATA.projects.forEach((p) => { if (counts[p.category] !== undefined) counts[p.category]++; });
        Object.entries(counts).forEach(([k, v]) => {
            const el = $(`[data-count-filter="${k}"]`, tabs);
            if (el) el.textContent = String(v);
        });

        const syncSlider = () => {
            const active = $('.tab.active', tabs);
            moveSlider(tabs, active, '.tab-slider');
        };

        renderProjects();
        syncSlider();
        requestAnimationFrame(syncSlider);
        if (document.fonts?.ready) document.fonts.ready.then(syncSlider);
        window.addEventListener('resize', debounce(syncSlider, 120));

        tabs.addEventListener('click', (e) => {
            const b = e.target.closest('.tab');
            if (!b) return;
            state.projectFilter = b.dataset.filter;
            $$('.tab', tabs).forEach((t) => {
                const on = t === b;
                t.classList.toggle('active', on);
                t.setAttribute('aria-selected', String(on));
            });
            b.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: 'smooth' });
            syncSlider();
            renderProjects();
        });

        search.addEventListener('input', (e) => {
            state.projectQuery = e.target.value;
            clearBtn.hidden = !state.projectQuery;
            renderProjects();
        });

        clearBtn.addEventListener('click', () => {
            state.projectQuery = '';
            search.value = '';
            clearBtn.hidden = true;
            search.focus();
            renderProjects();
        });

        $('#reset-project-filters').addEventListener('click', () => {
            state.projectFilter = 'all';
            state.projectQuery = '';
            search.value = '';
            clearBtn.hidden = true;
            $$('.tab', tabs).forEach((t) => {
                const on = t.dataset.filter === 'all';
                t.classList.toggle('active', on);
                t.setAttribute('aria-selected', String(on));
            });
            syncSlider();
            renderProjects();
        });

        $('#projects-grid').addEventListener('click', (e) => {
            const prev = e.target.closest('[data-prev]');
            if (prev) return setSlide(prev.dataset.prev, (state.carousel.get(prev.dataset.prev) || 0) - 1);

            const next = e.target.closest('[data-next]');
            if (next) return setSlide(next.dataset.next, (state.carousel.get(next.dataset.next) || 0) + 1);

            const dot = e.target.closest('[data-slide]');
            if (dot) return setSlide(dot.dataset.slide, Number(dot.dataset.to));

            const live = e.target.closest('[data-live]');
            if (live) {
                const p = DATA.projects.find((x) => x.id === live.dataset.live);
                if (p) openLive(p);
                return;
            }

            const g = e.target.closest('[data-gallery]');
            if (g) {
                const p = DATA.projects.find((x) => x.id === g.dataset.gallery);
                if (!p || !p.images) return;
                openLightbox(p.images.map((src, i) => ({
                    src: enc(src),
                    title: p.title,
                    category: `${p.categoryLabel} · ${i + 1} of ${p.images.length}`,
                    meta: p.description,
                    url: p.repoUrl || p.liveUrl || '',
                    label: p.repoUrl ? 'Repository' : 'Open site'
                })), state.carousel.get(p.id) || 0);
            }
        });
    }

    /* ======================================================================
       10. Certificates Archive (Grid & List Views + Sliding Filters)
       ====================================================================== */
    const CERT_CAT = { competition: 'Competition', competency: 'Course', activity: 'Event' };

    function filteredCerts() {
        const q = state.certQuery.trim().toLowerCase();
        return DATA.certificates.filter((c) => {
            if (state.certFilter !== 'all' && c.category !== state.certFilter) return false;
            return !q || `${c.title} ${c.issuer} ${c.badge} ${c.date}`.toLowerCase().includes(q);
        });
    }

    function renderCerts() {
        const list = filteredCerts();
        const grid = $('#certs-grid');
        const wrap = $('#certs-toggle-wrap');
        $('#certs-empty').hidden = list.length > 0;

        grid.className = `certs-collection view-${state.certView}`;

        const defaultView = state.certFilter === 'all' && !state.certQuery.trim();
        const limited = defaultView && !state.showAllCerts && list.length > CERT_PREVIEW_LIMIT;
        const visible = limited ? list.slice(0, CERT_PREVIEW_LIMIT) : list;

        wrap.hidden = !(defaultView && list.length > CERT_PREVIEW_LIMIT);
        $('#certs-toggle-btn').setAttribute('aria-expanded', String(state.showAllCerts));
        $('#certs-toggle-text').textContent = state.showAllCerts
            ? 'Show fewer certificates'
            : `Show all ${list.length} certificates`;

        grid.innerHTML = visible.map((c, i) => `
            <li class="reveal" style="--stagger: ${Math.min(i, 8) * 40}ms">
                <button type="button" class="cert-card spotlight-card" data-cert="${i}" aria-label="View certificate: ${esc(c.title)}">
                    <div class="cert-thumb-wrap">
                        <img src="${enc(c.thumb)}" alt="" decoding="async">
                        <span class="cert-badge-float${c.highlight ? ' is-highlight' : ''}">${esc(c.badge)}</span>
                        <span class="cert-zoom-chip" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
                        </span>
                    </div>
                    <div class="cert-card-body">
                        <span class="cert-card-title">${esc(c.title)}</span>
                        <span class="cert-card-issuer">${esc(c.issuer)}</span>
                        <div class="cert-card-foot">
                            <span>${esc(c.date)}</span>
                            ${c.verifyUrl ? '<span class="verify-tag">Verified ✓</span>' : `<span>${esc(CERT_CAT[c.category] || 'Certificate')}</span>`}
                        </div>
                    </div>
                </button>
            </li>`).join('');

        observeReveal($$('.reveal', grid));
    }

    function initCerts() {
        const tabs = $('#cert-filters');
        const search = $('#cert-search');
        const clearBtn = $('#cert-search-clear');

        const counts = { all: DATA.certificates.length, competition: 0, competency: 0, activity: 0 };
        DATA.certificates.forEach((c) => { if (counts[c.category] !== undefined) counts[c.category]++; });
        Object.entries(counts).forEach(([k, v]) => {
            const el = $(`[data-count-cert="${k}"]`, tabs);
            if (el) el.textContent = String(v);
        });

        const syncSlider = () => {
            const active = $('.tab.active', tabs);
            moveSlider(tabs, active, '.tab-slider');
        };

        renderCerts();
        syncSlider();
        requestAnimationFrame(syncSlider);
        if (document.fonts?.ready) document.fonts.ready.then(syncSlider);
        window.addEventListener('resize', debounce(syncSlider, 120));

        // Grid / List view switcher
        $$('[data-cert-view]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.certView = btn.dataset.certView;
                $$('[data-cert-view]').forEach((b) => {
                    const on = b === btn;
                    b.classList.toggle('active', on);
                    b.setAttribute('aria-pressed', String(on));
                });
                renderCerts();
            });
        });

        tabs.addEventListener('click', (e) => {
            const b = e.target.closest('.tab');
            if (!b) return;
            state.certFilter = b.dataset.certFilter;
            $$('.tab', tabs).forEach((t) => {
                const on = t === b;
                t.classList.toggle('active', on);
                t.setAttribute('aria-selected', String(on));
            });
            b.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: 'smooth' });
            syncSlider();
            renderCerts();
        });

        search.addEventListener('input', (e) => {
            state.certQuery = e.target.value;
            clearBtn.hidden = !state.certQuery;
            renderCerts();
        });

        clearBtn.addEventListener('click', () => {
            state.certQuery = '';
            search.value = '';
            clearBtn.hidden = true;
            search.focus();
            renderCerts();
        });

        $('#reset-cert-filters').addEventListener('click', () => {
            state.certFilter = 'all';
            state.certQuery = '';
            search.value = '';
            clearBtn.hidden = true;
            $$('.tab', tabs).forEach((t) => {
                const on = t.dataset.certFilter === 'all';
                t.classList.toggle('active', on);
                t.setAttribute('aria-selected', String(on));
            });
            syncSlider();
            renderCerts();
        });

        $('#certs-toggle-btn').addEventListener('click', () => {
            state.showAllCerts = !state.showAllCerts;
            renderCerts();
        });

        $('#certs-grid').addEventListener('click', (e) => {
            const card = e.target.closest('[data-cert]');
            if (!card) return;
            const list = filteredCerts();
            openLightbox(list.map((c) => ({
                src: enc(c.thumb),
                title: c.title,
                category: `${CERT_CAT[c.category] || 'Certificate'} · ${c.badge}`,
                meta: `${c.issuer} · ${c.date}`,
                url: c.verifyUrl || enc(c.file),
                label: c.verifyUrl ? 'Verify credential' : 'Open original'
            })), Number(card.dataset.cert));
        });
    }

    /* ======================================================================
       11. Modals (Lightbox with Swipe & Dots, Live Preview, CV)
       ====================================================================== */
    function openModal(el) {
        state.lastFocus = document.activeElement;
        el.hidden = false;
        document.body.classList.add('modal-open');
        requestAnimationFrame(() => el.classList.add('is-open'));
        $('[data-close-modal]', el)?.focus();
    }

    function closeModals() {
        const iframe = $('#live-iframe');
        if (!$('#live-modal').hidden) iframe.src = 'about:blank';
        $$('.modal').forEach((m) => {
            m.classList.remove('is-open');
            m.hidden = true;
        });
        document.body.classList.remove('modal-open');
        state.lastFocus?.focus?.();
        state.lastFocus = null;
    }

    function drawLightbox() {
        const it = state.items[state.index];
        if (!it) return;
        $('#lightbox-category').textContent = it.category || '';
        $('#lightbox-title').textContent = it.title || '';
        $('#lightbox-meta').textContent = it.meta || '';

        const img = $('#lightbox-img');
        img.style.opacity = '0.25';
        img.src = it.src;
        img.alt = it.title || '';
        requestAnimationFrame(() => { img.style.opacity = '1'; });

        const ext = $('#lightbox-external-btn');
        ext.hidden = !it.url;
        if (it.url) {
            ext.href = it.url;
            $('#lightbox-external-label').textContent = it.label || 'Open original';
        }

        const n = state.items.length;
        $('#lightbox-counter').textContent = `${state.index + 1} / ${n}`;
        $('#lightbox-prev').hidden = n < 2;
        $('#lightbox-next').hidden = n < 2;

        const dotsWrap = $('#lightbox-dots');
        if (dotsWrap) {
            dotsWrap.innerHTML = (n > 1 && n <= 12)
                ? state.items.map((_, i) => `<button type="button" class="carousel-dot${i === state.index ? ' active' : ''}" data-lb-dot="${i}" aria-label="Jump to item ${i + 1}"></button>`).join('')
                : '';
        }
    }

    function openLightbox(items, start = 0) {
        if (!items.length) return;
        state.items = items;
        state.index = Math.min(Math.max(start, 0), items.length - 1);
        drawLightbox();
        openModal($('#lightbox-modal'));
    }

    function openLive(p) {
        const iframe = $('#live-iframe');
        const loader = $('#live-loader');
        $('#live-modal-title').textContent = p.title;
        $('#live-open-tab').href = p.liveUrl;
        const urlBar = $('#live-url-bar');
        if (urlBar) urlBar.textContent = p.liveUrl.replace(/^https?:\/\//, '');

        const repo = $('#live-open-repo');
        repo.hidden = !p.repoUrl;
        if (p.repoUrl) repo.href = p.repoUrl;

        loader.hidden = false;
        iframe.onload = () => { if (iframe.src !== 'about:blank') loader.hidden = true; };
        iframe.src = p.liveUrl;
        openModal($('#live-modal'));
    }

    function initModals() {
        $$('.modal').forEach((m) => m.addEventListener('click', (e) => {
            if (e.target === m || e.target.closest('[data-close-modal]')) closeModals();
        }));

        const step = (d) => {
            if (state.items.length < 2) return;
            state.index = (state.index + d + state.items.length) % state.items.length;
            drawLightbox();
        };

        $('#lightbox-prev')?.addEventListener('click', () => step(-1));
        $('#lightbox-next')?.addEventListener('click', () => step(1));
        $('#lightbox-dots')?.addEventListener('click', (e) => {
            const dot = e.target.closest('[data-lb-dot]');
            if (!dot) return;
            state.index = Number(dot.dataset.lbDot);
            drawLightbox();
        });

        // Touch swipe in lightbox
        let touchX = 0;
        const stage = $('#lightbox-stage');
        stage?.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
        stage?.addEventListener('touchend', (e) => {
            const dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
        }, { passive: true });

        document.addEventListener('keydown', (e) => {
            if (!$$('.modal').some((m) => !m.hidden)) return;
            if (e.key === 'Escape') closeModals();
            if (!$('#lightbox-modal').hidden) {
                if (e.key === 'ArrowLeft') step(-1);
                if (e.key === 'ArrowRight') step(1);
            }
        });

        const openCv = () => openModal($('#cv-modal'));
        $('#open-cv-hero')?.addEventListener('click', openCv);
        $('#open-cv-nav')?.addEventListener('click', openCv);
        $('#open-cv-about')?.addEventListener('click', openCv);

        $('#open-qris-modal')?.addEventListener('click', () => openLightbox([{
            src: 'qris.png',
            title: 'Support via QRIS',
            category: 'Support',
            meta: 'Scan with any Indonesian e-wallet or banking app',
            url: 'https://trakteer.id/ariawidura',
            label: 'Open Trakteer'
        }]));
    }

    /* ======================================================================
       12. Toast, Copy, Reveal Observer & Helpers
       ====================================================================== */
    let toastTimer;
    function toast(msg) {
        const t = $('#toast');
        const txt = $('#toast-text');
        if (!t || !txt) return;
        txt.textContent = msg;
        t.hidden = false;
        requestAnimationFrame(() => t.classList.add('show'));
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            t.classList.remove('show');
            setTimeout(() => { t.hidden = true; }, 260);
        }, 2500);
    }

    function initCopy() {
        $$('.copy-btn').forEach((b) => b.addEventListener('click', async () => {
            const val = b.dataset.copy;
            try {
                await navigator.clipboard.writeText(val);
                toast('Email copied to clipboard');
            } catch {
                toast(val);
            }
        }));
    }

    let observer;
    function observeReveal(els) {
        if (reduceMotion || !('IntersectionObserver' in window)) {
            els.forEach((e) => e.classList.add('in'));
            return;
        }
        observer = observer || new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    observer.unobserve(en.target);
                }
            });
        }, { rootMargin: '0px 0px -4% 0px', threshold: 0.02 });

        const vh = window.innerHeight;
        els.forEach((e) => {
            const rect = e.getBoundingClientRect();
            if (rect.top < vh * 1.05 && rect.bottom > 0) {
                e.classList.add('in');
            } else {
                observer.observe(e);
            }
        });
    }

    function debounce(fn, ms) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), ms);
        };
    }

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initCanvas();
        initCursor();
        initInteractiveSurfaces();
        initScrollAndNav();
        initHero();
        initCodeTabs();
        initProjects();
        initCerts();
        initModals();
        initCopy();
        observeReveal($$('.reveal'));
    });
})();
