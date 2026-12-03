(function () {
  const mount = document.getElementById('site-chrome');
  if (!mount) return;

  function initNav() {
    const hb = document.getElementById('hamburger');
    const mobilePanel = document.getElementById('mobilePanel');
    const mobilePanelScroll = document.getElementById('mobilePanelScroll');
    if (!hb || !mobilePanel || !mobilePanelScroll) return;

    let menuCloseTimer;

    const closeMobileMenu = () => {
      document.body.classList.remove('menu-open');
      hb.setAttribute('aria-expanded', 'false');
      hb.setAttribute('aria-label', 'Open menu');
      clearTimeout(menuCloseTimer);
      menuCloseTimer = setTimeout(() => {
        mobilePanelScroll.querySelectorAll('.m-group.open').forEach(g => g.classList.remove('open'));
        mobilePanelScroll.scrollTop = 0;
      }, 620);
    };

    const openMobileMenu = () => {
      clearTimeout(menuCloseTimer);
      document.body.classList.add('menu-open');
      hb.setAttribute('aria-expanded', 'true');
      hb.setAttribute('aria-label', 'Close menu');
      mobilePanelScroll.scrollTop = 0;
    };

    hb.addEventListener('click', () => {
      document.body.classList.contains('menu-open') ? closeMobileMenu() : openMobileMenu();
    });

    const items = document.querySelectorAll('.nav-item[data-menu]');
    let closeTimer;
    const GUTTER = 24;

    function positionMenu(item) {
      const mega = item.querySelector('.mega');
      if (!mega) return;
      mega.style.left = '0px';
      const itemLeft = item.getBoundingClientRect().left;
      const w = mega.offsetWidth;
      let centeredLeft = (window.innerWidth - w) / 2;
      centeredLeft = Math.max(GUTTER, Math.min(centeredLeft, window.innerWidth - w - GUTTER));
      mega.style.left = (centeredLeft - itemLeft) + 'px';
    }

    items.forEach(item => {
      const btn = item.querySelector('.nav-link');

      const open = () => {
        clearTimeout(closeTimer);
        items.forEach(i => {
          i.classList.remove('open');
          const b = i.querySelector('.nav-link');
          if (b && b.setAttribute) b.setAttribute('aria-expanded', 'false');
        });
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        positionMenu(item);
        document.body.classList.add('nav-open');
      };

      const scheduleClose = () => {
        closeTimer = setTimeout(() => {
          item.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        }, 200);
      };

      item.addEventListener('mouseenter', open);
      item.addEventListener('mouseleave', scheduleClose);
      btn.addEventListener('focus', open);
      btn.addEventListener('click', (e) => {
        /* A real link, such as Gifts during the holiday guide, navigates.
           Hover and focus still open the preview. */
        if (btn.tagName === 'A' && btn.getAttribute('href')) return;
        e.preventDefault();
        item.classList.contains('open') ? scheduleClose() : open();
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        items.forEach(i => {
          i.classList.remove('open');
          i.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
        });
        document.body.classList.remove('nav-open');
        if (document.body.classList.contains('menu-open')) closeMobileMenu();
      }
    });

    const panel = mobilePanelScroll;
    const versionSwitcher = document.querySelector('.nav-version-switcher');
    const versionButtons = versionSwitcher ? versionSwitcher.querySelectorAll('[data-nav-version]') : [];

    const getNavVersion = () => document.documentElement.getAttribute('data-nav-version') || 'current';

    const getMegaContent = (item) => {
      const version = getNavVersion();
      return item.querySelector('.nav-version-' + version) || item.querySelector('.mega-inner');
    };

    const bindWaitlistForms = (root = document) => {
      root.querySelectorAll('.waitlist-form').forEach(form => {
        if (form.dataset.bound) return;
        form.dataset.bound = 'true';
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const wrap = form.closest('.waitlist-wrap');
          if (wrap) wrap.classList.add('is-success');
        });
      });
    };

    const soonBadgeHTML = `<span class="nav-soon-badge m-soon-badge" aria-hidden="true"><span class="nav-soon-label soon-pill">Coming Soon</span></span>`;

    const buildMobileMenu = () => {
      panel.innerHTML = '';
      items.forEach(item => {
        const labelEl = item.querySelector('.nav-link-text');
        const label = labelEl ? labelEl.textContent : item.querySelector('.nav-link').textContent.trim();
        const megaContent = getMegaContent(item);
        const group = document.createElement('div');
        group.className = 'm-group';

        const parent = document.createElement('button');
        parent.className = 'm-parent';
        const showSoon = getNavVersion() === 'promo' && item.hasAttribute('data-menswear');
        parent.innerHTML = `<span class="m-parent-label"><span>${label}</span>${showSoon ? soonBadgeHTML : ''}</span><span class="m-toggle" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></span>`;
        group.appendChild(parent);

        const sub = document.createElement('div');
        sub.className = 'm-sub';

        if (megaContent && megaContent.classList.contains('mega-holiday')) {
          sub.insertAdjacentHTML('beforeend', holidayMobileHTML());
        } else if (megaContent && megaContent.classList.contains('mega-promo')) {
          const promo = document.createElement('div');
          promo.className = 'm-promo';
          promo.innerHTML = `
            <div class="m-promo-visual"><div class="feature-img" data-feat="menswear-promo"></div></div>
            <div class="m-promo-body">
              <span class="m-promo-eyebrow">Coming Soon Online</span>
              <div class="m-promo-title">Menswear is on its way online</div>
              <div class="m-promo-form-block">
                <p class="m-promo-copy">Available now in our Palm Springs &amp; Solana Beach stores. Join the waitlist for first access when menswear launches online, with curated shirts, outerwear, and essentials from makers like Original Madras Trading Co.</p>
                <div class="waitlist-wrap">
                  <form class="waitlist-form" action="#" novalidate>
                    <input type="email" name="email" placeholder="Your email address" autocomplete="email" required aria-label="Email address">
                    <button type="submit">Join the waitlist</button>
                  </form>
                  <p class="waitlist-success" role="status">You&rsquo;re on the list. We&rsquo;ll be in touch.</p>
                </div>
              </div>
            </div>`;
          sub.appendChild(promo);
        } else {
          const inner = document.createElement('div');
          inner.className = 'm-sub-inner';
          (megaContent ? megaContent.querySelectorAll('.mega-col') : []).forEach(col => {
            const cl = col.querySelector('.col-label');
            if (cl) {
              const l = document.createElement('span');
              l.className = 'm-sub-label';
              l.textContent = cl.textContent;
              inner.appendChild(l);
            }
            col.querySelectorAll('.col-list a').forEach(a => {
              const link = document.createElement('a');
              link.href = a.getAttribute('href') || '#';
              link.textContent = a.textContent;
              inner.appendChild(link);
            });
          });
          sub.appendChild(inner);

          const feature = megaContent ? megaContent.querySelector('.mega-feature') : null;
          if (feature) {
            const featClone = feature.cloneNode(true);
            featClone.classList.add('m-feature');
            sub.appendChild(featClone);
          }
        }

        group.appendChild(sub);
        parent.addEventListener('click', () => {
          const isOpen = group.classList.contains('open');
          panel.querySelectorAll('.m-group.open').forEach(g => g.classList.remove('open'));
          if (!isOpen) group.classList.add('open');
        });
        panel.appendChild(group);
      });
      document.querySelectorAll('a.nav-direct').forEach((direct) => {
        const link = document.createElement('a');
        link.className = 'm-parent m-direct';
        link.href = direct.getAttribute('href') || 'trade.html';
        link.textContent = direct.textContent.trim() || 'Trade Program';
        panel.appendChild(link);
      });
      bindWaitlistForms(panel);
    };

    const setNavVersion = (version) => {
      document.documentElement.setAttribute('data-nav-version', version);
      sessionStorage.setItem('navVersion', version);
      versionButtons.forEach(btn => {
        const active = btn.dataset.navVersion === version;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
      });
      document.body.classList.remove('nav-open');
      buildMobileMenu();
    };

    const savedVersion = sessionStorage.getItem('navVersion');
    if (savedVersion === 'promo' || savedVersion === 'current') setNavVersion(savedVersion);
    else setNavVersion('current');

    versionButtons.forEach(btn => {
      btn.addEventListener('click', () => setNavVersion(btn.dataset.navVersion));
    });

    bindWaitlistForms();
    buildMobileMenu();

    const navBackdrop = document.getElementById('navBackdrop');
    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => {
        items.forEach(i => {
          i.classList.remove('open');
          i.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
        });
        document.body.classList.remove('nav-open');
      });
    }
  }

  /* ---------- Holiday gift guide: the Gifts menu becomes a preview of the guide ---------- */
  const GUIDE = 'gift-guide-v2.html';
  const GG_STAR = '50,0 57.03,28.35 79.37,9.56 68.42,36.58 97.53,34.56 72.78,50 97.53,65.44 68.42,63.42 79.37,90.44 57.03,71.65 50,100 42.97,71.65 20.63,90.44 31.58,63.42 2.47,65.44 27.22,50 2.47,34.56 31.58,36.58 20.63,9.56 42.97,28.35';
  const GG_TIERS = [
    { id: 'thoughtful', name: 'Thoughtful', range: '$125 and under', icon: '<circle cx="50" cy="50" r="50" fill="#F1EE80"/><circle cx="50" cy="50" r="19.74" fill="#F2A900"/>' },
    { id: 'delightful', name: 'Delightful', range: 'Under $250', icon: '<polygon points="50,0 100,100 0,100" fill="#CC6118"/><circle cx="50" cy="66.45" r="17.11" fill="#F2A900"/>' },
    { id: 'memorable', name: 'Memorable', range: 'Under $500', icon: '<rect width="100" height="100" fill="#FFBFAC"/><path d="M0 100A100 100 0 0 1 100 0V100Z" fill="#CC6118"/>' },
    { id: 'exceptional', name: 'Exceptional', range: '$500 and up', icon: '<polygon points="' + GG_STAR + '" fill="#F2A900"/><circle cx="50" cy="50" r="15.19" fill="#CC6118"/>' }
  ];
  /* The guide's data file, when it is on the page, owns the price ranges. */
  function ggTiers() {
    const data = window.PHYLUM_GG && window.PHYLUM_GG.tiers;
    if (!data) return GG_TIERS;
    return GG_TIERS.map((t) => {
      const d = data.find((x) => x.id === t.id);
      return d ? Object.assign({}, t, { range: d.range || t.range, n: d.sets ? d.sets.length : 0 }) : t;
    });
  }
  const ggIcon = (t) => '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + t.icon + '</svg>';
  const GG_ARROW = '<svg class="hgn-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function holidayTiles(cls) {
    return ggTiers().map((t) =>
      '<li><a class="' + cls + ' hgn-t--' + t.id + '" href="' + GUIDE + '#' + t.id + '" data-gg-tier>' +
        '<span class="hgn-t-icon">' + ggIcon(t) + '</span>' +
        '<span class="hgn-t-name">' + t.name + '</span>' +
        '<span class="hgn-t-range">' + t.range + '</span>' + GG_ARROW +
      '</a></li>').join('');
  }

  function holidayBand() {
    const b = document.documentElement.getAttribute('data-band') === 'b' ? 'b' : 'a';
    return '<span class="hgn-band hgn-band--' + b + '" aria-hidden="true"></span>';
  }

  function holidayMenuHTML() {
    return '<div class="mega-inner mega-holiday">' +
      '<a class="hgn-visual" href="' + GUIDE + '#top" tabindex="-1" aria-hidden="true">' +
        '<span class="hgn-photo"></span>' +
        '<span class="hgn-paper">This year’s paper</span>' + holidayBand() +
      '</a>' +
      '<div class="hgn-body">' +
        '<span class="hgn-eyebrow">Phylum holiday gift guide</span>' +
        '<p class="hgn-title">Thirty-seven pairings,<br>four budgets.</p>' +
        '<ul class="hgn-tiles">' + holidayTiles('hgn-t') + '</ul>' +
        '<div class="hgn-foot">' +
          '<a class="hgn-shop" href="' + GUIDE + '#top">Shop holiday gifts' + GG_ARROW + '</a>' +
          '<p class="hgn-perks"><span>Wrapped by hand, free</span><span>Free shipping over $150</span></p>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function holidayMobileHTML() {
    return '<div class="m-holiday">' +
      '<a class="m-holiday-visual" href="' + GUIDE + '#top"><span class="hgn-photo"></span>' + holidayBand() + '</a>' +
      '<span class="hgn-eyebrow">Phylum holiday gift guide</span>' +
      '<ul class="hgn-tiles">' + holidayTiles('hgn-t') + '</ul>' +
      '<a class="hgn-shop" href="' + GUIDE + '#top">Shop holiday gifts' + GG_ARROW + '</a>' +
    '</div>';
  }

  const HOLIDAY_NAV_CSS = `
    a.nav-link{text-decoration:none;color:inherit}
    @media (max-width:600px){.announce{font-size:11px;letter-spacing:.08em;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:10px 12px}}
    body{overflow:visible !important}
    body.menu-open{overflow:hidden !important}
    .nav-item:not(.open) .mega{display:none !important}
    .mega-inner.mega-holiday{display:grid;grid-auto-flow:row;grid-template-columns:38% 62%;width:min(860px,calc(100vw - 48px));min-height:360px;align-items:stretch;padding:0;background:#FBF9F4;color:#3E2B30}
    .mega-holiday *{box-sizing:border-box}
    .hgn-visual{position:relative;display:block;overflow:hidden;min-height:360px;background:#B6E4E5}
    .hgn-photo{position:absolute;inset:0;background:url("assets/mega-nav-v2/gifts-wrapping-768.webp") center 30%/cover no-repeat;transition:transform 1.4s cubic-bezier(.16,1,.3,1)}
    .hgn-visual:hover .hgn-photo,.nav-item.open .hgn-photo{transform:scale(1.04)}
    .hgn-paper{position:absolute;left:16px;top:16px;padding:7px 12px 6px;border-radius:999px;background:rgba(62,43,48,.86);color:#F1EE80;font:500 10px/1 "PPNeueMontreal","Helvetica Neue",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}
    .hgn-band{position:absolute;left:0;right:0;bottom:0;height:44px;background:url("assets/gift-guide-v2/band-a.svg") repeat-x 0 0/auto 100%;animation:hgn-band 40s linear infinite}
    .hgn-band--b{height:64px;background-image:url("assets/gift-guide-v2/band-b.svg");background-position:0 100%;animation-name:hgn-band-b}
    @keyframes hgn-band{to{background-position:-352px 0}}
    @keyframes hgn-band-b{to{background-position:-384px 100%}}
    .hgn-body{display:flex;flex-direction:column;padding:32px 36px 26px}
    .hgn-eyebrow{display:block;font:500 11px/1.2 "PPNeueMontreal","Helvetica Neue",Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#CC6118}
    .hgn-title{margin:10px 0 20px;font-family:"GTAlpinaLight",Georgia,serif;font-weight:300;font-size:30px;line-height:1.04;letter-spacing:-.02em;color:#3E2B30}
    .hgn-tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .hgn-tiles li{margin:0;padding:0}
    .hgn-t{position:relative;display:grid;grid-template-columns:34px 1fr;grid-template-rows:auto auto;column-gap:12px;align-items:center;min-height:70px;padding:12px 14px;border-radius:14px;text-decoration:none;background:var(--t-bg);color:var(--t-fg);overflow:hidden;transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .5s cubic-bezier(.16,1,.3,1)}
    .hgn-t--thoughtful{--t-bg:#407575;--t-fg:#EEEEE5;--t-ac:#F1EE80}
    .hgn-t--delightful{--t-bg:#B6E4E5;--t-fg:#3E2B30;--t-ac:#B4520F}
    .hgn-t--memorable{--t-bg:#535538;--t-fg:#EEEEE5;--t-ac:#FFBFAC}
    .hgn-t--exceptional{--t-bg:#3E2B30;--t-fg:#EEEEE5;--t-ac:#F2A900}
    .hgn-t-icon{grid-row:1/3;width:34px;height:34px;transition:transform .7s cubic-bezier(.16,1,.3,1)}
    .hgn-t-icon svg{display:block;width:100%;height:100%;overflow:visible}
    .hgn-t-name{align-self:end;font-family:"GTAlpinaLight",Georgia,serif;font-weight:300;font-size:21px;line-height:1.05;letter-spacing:-.015em;color:var(--t-ac)}
    .hgn-t-range{align-self:start;margin-top:3px;font:500 12px/1.2 "PPNeueMontreal","Helvetica Neue",Arial,sans-serif;color:var(--t-fg);opacity:.82}
    .hgn-arrow{width:16px;height:16px;flex:0 0 auto}
    .hgn-t .hgn-arrow{position:absolute;right:14px;top:50%;margin-top:-8px;color:var(--t-fg);opacity:0;translate:-6px 0;transition:opacity .4s,translate .5s cubic-bezier(.16,1,.3,1)}
    .hgn-t:hover,.hgn-t:focus-visible{transform:translateY(-2px);box-shadow:0 14px 28px -14px rgba(62,43,48,.45)}
    .hgn-t:hover .hgn-arrow,.hgn-t:focus-visible .hgn-arrow{opacity:1;translate:0 0}
    .hgn-t:hover .hgn-t-icon,.hgn-t:focus-visible .hgn-t-icon{transform:rotate(-8deg) scale(1.08)}
    .hgn-t--exceptional:hover .hgn-t-icon{transform:rotate(18deg) scale(1.08)}
    .hgn-t:focus-visible{outline:2px solid #3E2B30;outline-offset:2px}
    .hgn-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:auto;padding-top:20px}
    .hgn-shop{display:inline-flex;align-items:center;gap:10px;height:42px;padding:0 18px 0 20px;border-radius:999px;background:#CC6118;color:#FBF9F4 !important;text-decoration:none;font:500 11px/1 "PPNeueMontreal","Helvetica Neue",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;flex:0 0 auto;transition:background-color .3s}
    .hgn-shop:hover{background:#3E2B30}
    .hgn-shop .hgn-arrow{transition:translate .4s cubic-bezier(.16,1,.3,1)}
    .hgn-shop:hover .hgn-arrow{translate:3px 0}
    .hgn-perks{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0;font:500 11.5px/1.3 "PPNeueMontreal","Helvetica Neue",Arial,sans-serif;color:rgba(62,43,48,.66)}
    .hgn-perks span{display:inline-flex;align-items:center;gap:7px}
    .hgn-perks span::before{content:"";width:6px;height:6px;border-radius:50%;background:#F2A900}
    .m-holiday{padding:4px 24px 26px}
    .m-sub .m-holiday a.hgn-t{display:grid;padding:10px 12px;font-size:inherit;line-height:inherit;color:var(--t-fg)}
    .m-sub .m-holiday a.m-holiday-visual{display:block;padding:0}
    .m-sub .m-holiday a.hgn-shop{display:inline-flex;padding:0 18px 0 20px;font-size:11px;line-height:1}
    .m-holiday-visual{position:relative;display:block;height:150px;margin-bottom:16px;border-radius:14px;overflow:hidden}
    .m-holiday .hgn-band{height:30px}
    .m-holiday .hgn-band--b{height:44px}
    .m-holiday .hgn-eyebrow{margin-bottom:12px}
    .m-holiday .hgn-t{min-height:64px;padding:10px 12px;grid-template-columns:28px 1fr;column-gap:10px}
    .m-holiday .hgn-t-icon{width:28px;height:28px}
    .m-holiday .hgn-t-name{font-size:18px}
    .m-holiday .hgn-t-range{font-size:11px}
    .m-holiday .hgn-shop{margin-top:14px}
    @media (prefers-reduced-motion:reduce){.hgn-band{animation:none}.hgn-photo,.hgn-t,.hgn-t-icon{transition:none}}
  `;

  /* Only the gift-guide pages opt in, so the other prototypes keep the current Gifts menu. */
  function applyHolidayGifts(mount) {
    if (!document.body.hasAttribute('data-holiday-nav')) return;
    const item = Array.prototype.find.call(mount.querySelectorAll('.nav-item'), (node) => {
      const label = node.querySelector('.nav-link');
      return label && label.textContent.trim() === 'Gifts';
    });
    if (!item) return;
    /* Gifts now goes straight to the guide; the old gifts page is hidden. */
    const link = document.createElement('a');
    link.className = 'nav-link';
    link.href = GUIDE;
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    link.textContent = 'Gifts';
    item.replaceChild(link, item.querySelector('.nav-link'));
    item.setAttribute('data-holiday', '');
    const mega = item.querySelector('.mega');
    if (!mega) return;
    mega.innerHTML = holidayMenuHTML();
    /* On the guide itself, a tier link scrolls in place, so close the menu behind it. */
    mega.addEventListener('click', (e) => {
      if (!e.target.closest('a')) return;
      item.classList.remove('open');
      link.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    });
    if (!document.getElementById('holiday-gifts-nav')) {
      const style = document.createElement('style');
      style.id = 'holiday-gifts-nav';
      style.textContent = HOLIDAY_NAV_CSS;
      document.head.appendChild(style);
    }
  }

  async function loadChrome() {
    document.body.classList.add('chrome-loading');

    try {
      const res = await fetch('index.html');
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');

      if (!document.getElementById('site-nav-styles')) {
        const sourceStyle = doc.querySelector('style');
        if (sourceStyle) {
          const style = document.createElement('style');
          style.id = 'site-nav-styles';
          style.textContent = sourceStyle.textContent;
          document.head.insertBefore(style, document.head.firstChild);
        }
      }

      ['.announce', '.header', '#navBackdrop', '#mobilePanel', '.nav-version-switcher'].forEach(sel => {
        const el = doc.querySelector(sel);
        if (el) mount.appendChild(document.importNode(el, true));
      });

      const logo = mount.querySelector('.logo');
      if (logo) logo.setAttribute('href', 'index.html');

      applyHolidayGifts(mount);

      const page = (location.pathname.split('/').pop() || 'index.html').split('?')[0] || 'index.html';
      mount.querySelectorAll('a.nav-direct').forEach((a) => {
        const href = (a.getAttribute('href') || '').split('?')[0];
        if (href === page) a.setAttribute('aria-current', 'page');
      });

      initNav();
    } catch (err) {
      console.error('Failed to load site chrome:', err);
    } finally {
      document.body.classList.remove('chrome-loading');
    }
  }

  loadChrome();
})();
