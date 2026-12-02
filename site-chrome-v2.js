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

        if (megaContent && megaContent.classList.contains('mega-promo')) {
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

  const GIFT_ICONS = {
    thoughtful: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#407575"/><circle cx="50" cy="50" r="20" fill="#F1EE80"/></svg>',
    delightful: '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,0 100,100 0,100" fill="#A34B14"/><circle cx="50" cy="67" r="17" fill="#F2A900"/></svg>',
    memorable: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#FFBFAC"/><path d="M0 100A100 100 0 0 1 100 0V100Z" fill="#535538"/></svg>',
    exceptional: '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,0 57,28 79,10 68,37 97,35 72,50 97,65 68,63 79,90 57,72 50,100 43,72 21,90 32,63 3,65 28,50 3,35 32,37 21,10 43,28" fill="#F2A900"/><circle cx="50" cy="50" r="15" fill="#A34B14"/></svg>'
  };

  function giftTierLink(id, price, name) {
    return '<li><a href="gift-guide-v2.html#' + id + '"><span class="gifts-nav-mark" aria-hidden="true">' + GIFT_ICONS[id] + '</span><span class="gifts-nav-text"><span class="gifts-nav-price">' + price + '</span> <span class="gifts-nav-name">' + name + '</span></span></a></li>';
  }

  /* Holiday guide preview. Only the gift-guide pages opt in, so other prototypes keep the current Gifts menu. */
  function applyHolidayGifts(mount) {
    if (!document.body.hasAttribute('data-holiday-nav')) return;
    const item = Array.prototype.find.call(mount.querySelectorAll('.nav-item'), (node) => {
      const label = node.querySelector('.nav-link');
      return label && label.textContent.trim() === 'Gifts';
    });
    if (!item) return;
    const link = document.createElement('a');
    link.className = 'nav-link';
    link.href = 'gift-guide-v2.html';
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    link.textContent = 'Gifts';
    item.replaceChild(link, item.querySelector('.nav-link'));
    const mega = item.querySelector('.mega');
    if (!mega) return;
    mega.innerHTML = '<div class="mega-inner mega-gifts">' +
      '<a class="mega-feature has-photo" href="gift-guide-v2.html">' +
        '<div class="feature-img" data-feat="gifts"></div>' +
        '<div class="gifts-nav-band" aria-hidden="true">' +
          '<i style="--c:#407575"></i><i style="--c:#F1EE80"></i><i style="--c:#A34B14"></i><i style="--c:#F2A900"></i>' +
          '<i style="--c:#535538"></i><i style="--c:#FFBFAC"></i><i style="--c:#407575"></i><i style="--c:#F1EE80"></i>' +
          '<i style="--c:#A34B14"></i><i style="--c:#F2A900"></i><i style="--c:#535538"></i><i style="--c:#FFBFAC"></i>' +
        '</div>' +
        '<div class="feature-body">' +
          '<span class="feature-eyebrow">Phylum holiday gift guide</span>' +
          '<div class="feature-title">Thoughtful to exceptional</div>' +
          '<span class="feature-cta">Shop holiday gifts</span>' +
        '</div>' +
      '</a>' +
      '<div class="mega-col">' +
        '<span class="col-label">Shop by budget</span>' +
        '<ul class="col-list">' +
          giftTierLink('thoughtful', 'Under $100', 'Thoughtful') +
          giftTierLink('delightful', 'Under $250', 'Delightful') +
          giftTierLink('memorable', 'Under $500', 'Memorable') +
          giftTierLink('exceptional', '$500+', 'Exceptional') +
          '<li><a class="gifts-nav-shop" href="gift-guide-v2.html">Shop holiday gifts</a></li>' +
        '</ul>' +
      '</div>' +
    '</div>';
    if (!document.getElementById('holiday-gifts-nav')) {
      const style = document.createElement('style');
      style.id = 'holiday-gifts-nav';
      style.textContent = [
        'a.nav-link{text-decoration:none;color:inherit}',
        '.feature-img[data-feat="gifts"]{background-image:url("assets/mega-nav-v2/gifts-wrapping-768.webp")}',
        '@media (max-width:600px){.announce{font-size:11px;letter-spacing:.08em;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:10px 12px}}',
        'body{overflow:visible !important}',
        'body.menu-open{overflow:hidden !important}',
        '.nav-item:not(.open) .mega{display:none !important}',
        '.mega-inner.mega-gifts{display:grid;grid-auto-flow:unset;grid-auto-columns:unset;grid-template-columns:minmax(200px,42%) minmax(0,1fr);width:min(860px,calc(100vw - 48px));min-height:320px}',
        '.mega-gifts .mega-feature{width:auto;min-height:100%;border-radius:0}',
        '.mega-gifts .feature-body{bottom:36px}',
        '.mega-gifts .gifts-nav-band{position:absolute;left:0;right:0;bottom:0;z-index:1;display:flex;height:36px}',
        '.mega-gifts .gifts-nav-band i{flex:1;background:var(--c,#407575)}',
        '.mega-gifts .gifts-nav-band i:nth-child(odd){clip-path:circle(34% at 50% 50%)}',
        '.mega-gifts .gifts-nav-band i:nth-child(even){clip-path:polygon(50% 10%, 90% 90%, 10% 90%)}',
        '.mega-gifts .mega-col{min-width:0;padding:28px 32px 24px}',
        '.mega-gifts .col-list a{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit}',
        '.mega-gifts .gifts-nav-mark{flex:0 0 36px;width:36px;height:36px}',
        '.mega-gifts .gifts-nav-mark svg{display:block;width:100%;height:100%}',
        '.mega-gifts .gifts-nav-price{display:block;font-size:15px;line-height:1.2}',
        '.mega-gifts .gifts-nav-name{display:block;font-family:Georgia,serif;font-weight:300;font-size:14px;opacity:.72}',
        '.mega-gifts .gifts-nav-shop{margin-top:10px;font-size:12px;letter-spacing:.14em;text-transform:uppercase}'
      ].join('');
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
