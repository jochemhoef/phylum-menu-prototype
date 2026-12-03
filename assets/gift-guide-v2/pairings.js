/* Phylum holiday gift guide, v2: pairings, shared by the guide page and the homepage module.

   Data: window.PHYLUM_GG (assets/gift-guide-v2/tiers.js).
   Hosts:
     <div data-gg-worlds></div>                      every tier as its own full-colour world (guide page)
     <div data-gg-module></div>                       tabs + one world at a time, every pairing in an
                                                     edge-to-edge carousel (homepage; data-limit="3" for
                                                     a three-set grid with a "see them all" banner)
   Each pairing: tick a piece in or out, change its color, add another color, step quantities.
   The total, the button and the shipping line follow along. Adding flies the photos to the cart.

   Cart: on Shopify (window.Shopify.shop) it uses /cart/add.js, /cart.js and /cart/change.js.
   On Render it keeps the cart in localStorage and checks out through a shopphylum.com cart permalink.
   Sharing: every pairing and tier can be copied as a "hint" link (?hint=slug); landing on one
   scrolls to it and says someone sent it. */
(function () {
  "use strict";
  var G = window.PHYLUM_GG;
  if (!G) return;

  var STORE = "https://shopphylum.com";
  var LIVE = !!(window.Shopify && window.Shopify.shop);
  var KEY = "phylum-gg-bag-v2";
  var FREE_SHIP = 15000;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document.documentElement;
  var GUIDE = doc.getAttribute("data-guide-url") || "gift-guide-v2.html";
  var WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen"];

  /* ---------- Tier icons: the geometry from Jory's comp, on a 100 grid ---------- */
  var STAR = "50,0 57.03,28.35 79.37,9.56 68.42,36.58 97.53,34.56 72.78,50 97.53,65.44 68.42,63.42 79.37,90.44 57.03,71.65 50,100 42.97,71.65 20.63,90.44 31.58,63.42 2.47,65.44 27.22,50 2.47,34.56 31.58,36.58 20.63,9.56 42.97,28.35";
  var ICON = {
    thoughtful: '<circle class="gi-a" cx="50" cy="50" r="50" fill="#F1EE80"/><circle class="gi-b" cx="50" cy="50" r="19.74" fill="#F2A900"/>',
    delightful: '<polygon class="gi-a" points="50,0 100,100 0,100" fill="#407575"/><circle class="gi-b" cx="50" cy="66.45" r="17.11" fill="#F2A900"/>',
    memorable: '<rect class="gi-a" width="100" height="100" fill="#FFBFAC"/><path class="gi-b" d="M0 100A100 100 0 0 1 100 0V100Z" fill="#CC6118"/>',
    exceptional: '<polygon class="gi-a" points="' + STAR + '" fill="#F2A900"/><circle class="gi-b" cx="50" cy="50" r="15.19" fill="#CC6118"/>'
  };
  function icon(id, cls) {
    return '<svg class="gi gi--' + id + (cls ? " " + cls : "") + '" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + ICON[id] + "</svg>";
  }
  /* Small shapes for the hint confetti, in the guide's palette. */
  var BITS = [
    ['<circle cx="50" cy="50" r="50"/>', "#F1EE80"], ['<circle cx="50" cy="50" r="50"/>', "#F2A900"],
    ['<polygon points="50,0 100,100 0,100"/>', "#CC6118"], ['<polygon points="50,0 100,100 0,100"/>', "#407575"],
    ['<path d="M0 100A100 100 0 0 1 100 0V100Z"/>', "#FFBFAC"], ['<path d="M0 100A100 100 0 0 1 100 0V100Z"/>', "#535538"],
    ['<polygon points="' + STAR + '"/>', "#F2A900"], ['<circle cx="50" cy="50" r="50"/>', "#B6E4E5"]
  ];

  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.6 8.4 6.6 11.2 12.4 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV = '<svg class="pg-var-chev" viewBox="0 0 10 6" aria-hidden="true" focusable="false"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var MINUS = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 6h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var PLUS = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 6h7M6 2.5v7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var PREV = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NEXT = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M4.5 2.5 8 6 4.5 9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CLOSE = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  var HINT = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M8.6 11.4l2.8-2.8M9.3 6.3l1.1-1.1a3 3 0 0 1 4.3 4.3l-1.1 1.1M10.7 13.7l-1.1 1.1a3 3 0 0 1-4.3-4.3l1.1-1.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var BAG = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4.5 7h11l-.9 10h-9.2L4.5 7Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M7.5 7V5.6a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

  /* ---------- Helpers ---------- */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(c) {
    var d = c / 100;
    return "$" + (d % 1 ? d.toFixed(2) : d.toLocaleString("en-US"));
  }
  function word(n) { return n < WORDS.length ? WORDS[n] : String(n); }
  function plural(n, one, many) { return n === 1 ? one : many; }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function variant(item, id) {
    for (var i = 0; i < item.v.length; i++) if (item.v[i][0] === id) return item.v[i];
    return item.v[0];
  }
  function urlOf(item, v) { return v[5] || (item.url + (item.v.length > 1 && v[0] ? "?variant=" + v[0] : "")); }
  function img(src, w) {
    if (!src) return "";
    if (src.indexOf("cdn.shopify.com") > -1) return src.replace(/width=\d+/, "width=" + (w || 640));
    return src;
  }
  function srcset(src) {
    if (!src || src.indexOf("cdn.shopify.com") === -1) return "";
    return img(src, 360) + " 360w, " + img(src, 640) + " 640w, " + img(src, 900) + " 900w, " + img(src, 1280) + " 1280w";
  }
  // Photos on a plain backdrop (tools/gift-guide-v2/build_frames.py): paint the tile in the
  // backdrop colour and show the whole product, centred with room around it, instead of cropping.
  function frame(tile, im, src) {
    var fr = (window.PHYLUM_GG_FRAMES || {})[(src || "").split("?")[0]];
    im.classList.remove("is-box", "is-fh", "is-fw");
    if (!fr) { tile.style.removeProperty("--ph"); return 0; }
    var st = im.style, w = tile.clientWidth, h = tile.clientHeight;
    tile.style.setProperty("--ph", fr[0]);
    if (typeof fr[1] === "string") {
      st.setProperty("--ar", fr[2]);
      im.classList.add(fr[1] === "h" ? "is-fh" : "is-fw");
      return fr[1] === "h" ? h * fr[2] : w;
    }
    var bw = fr[3] - fr[1], bh = fr[4] - fr[2];
    st.setProperty("--ar", fr[5]);
    st.setProperty("--bw", bw.toFixed(3));
    st.setProperty("--bh", bh.toFixed(3));
    st.setProperty("--cx", ((fr[1] + fr[3]) / 2).toFixed(3));
    st.setProperty("--cy", ((fr[2] + fr[4]) / 2).toFixed(3));
    im.classList.add("is-box");
    return Math.min(0.74 * w / bw, 0.7 * h * fr[5] / bh, 3 * w);
  }
  function sized(im, px) {
    im.sizes = px ? Math.ceil(px) + "px" : "(min-width: 1200px) 260px, (min-width: 760px) 30vw, 60vw";
  }
  function tierOf(id) {
    for (var i = 0; i < G.tiers.length; i++) if (G.tiers[i].id === id) return G.tiers[i];
  }
  function pageUrl() { return location.href.split("#")[0].split("?")[0]; }
  function guideUrl() {
    var a = document.createElement("a");
    a.href = GUIDE;
    return a.href.split("#")[0];
  }

  /* ---------- Live region and toast ---------- */
  var live = el("div", "pg-sr");
  live.setAttribute("aria-live", "polite");
  document.body.appendChild(live);
  var liveT;
  function say(t) { clearTimeout(liveT); liveT = setTimeout(function () { live.textContent = t; }, 350); }

  var toast = el("div", "pg-toast", '<span class="pg-toast-i" aria-hidden="true"></span><span class="pg-toast-t"></span><a class="pg-toast-a" hidden></a>');
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  var toastT;
  function showToast(text, opts) {
    opts = opts || {};
    toast.querySelector(".pg-toast-t").textContent = text;
    toast.querySelector(".pg-toast-i").innerHTML = icon(opts.tier || "exceptional");
    var a = toast.querySelector(".pg-toast-a");
    a.hidden = !opts.action;
    if (opts.action) { a.textContent = opts.action; a.href = opts.href || "#"; a.onclick = opts.onAction || null; }
    toast.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("is-on"); }, opts.ms || 4200);
  }

  /* ---------- Celebration: a burst of the guide's shapes ---------- */
  function burst(origin, count) {
    if (reduce || !origin || !origin.getBoundingClientRect || !Element.prototype.animate) return;
    var r = origin.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var host = el("div", "pg-burst");
    document.body.appendChild(host);
    var n = count || 22;
    for (var i = 0; i < n; i++) {
      var b = BITS[i % BITS.length];
      var s = 8 + Math.random() * 12;
      var d = el("span", "pg-bit", '<svg viewBox="0 0 100 100" fill="' + b[1] + '">' + b[0] + "</svg>");
      d.style.cssText = "left:" + cx + "px;top:" + cy + "px;width:" + s + "px;height:" + s + "px";
      host.appendChild(d);
      var ang = (-90 + (Math.random() - 0.5) * 200) * Math.PI / 180;
      var dist = 70 + Math.random() * 120;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      var rot = (Math.random() - 0.5) * 540;
      d.animate([
        { transform: "translate(-50%,-50%) scale(.2) rotate(0deg)", opacity: 1 },
        { transform: "translate(calc(-50% + " + dx * 0.85 + "px), calc(-50% + " + dy * 0.85 + "px)) scale(1) rotate(" + rot * 0.6 + "deg)", opacity: 1, offset: 0.45 },
        { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + (dy + 90) + "px)) scale(.9) rotate(" + rot + "deg)", opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
    }
    setTimeout(function () { host.remove(); }, 1800);
  }

  /* ---------- Share a hint ---------- */
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, no) {
      var ta = el("textarea");
      ta.value = t;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-100px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { if (document.execCommand("copy")) ok(); else no(); } catch (e) { no(e); }
      ta.remove();
    });
  }
  function hintUrl(slug) {
    var base = document.querySelector("[data-gg-worlds]") ? pageUrl() : guideUrl();
    return slug ? base + "?hint=" + encodeURIComponent(slug) : base;
  }
  function sent(btn) {
    var fill = btn.closest && btn.closest(".tw-fill");
    if (fill) fill.classList.add("is-sent");
  }
  function share(btn) {
    var slug = btn.getAttribute("data-share") || "";
    var title = btn.getAttribute("data-share-title") || "the Phylum holiday gift guide";
    var tier = btn.getAttribute("data-share-tier") || "thoughtful";
    var url = hintUrl(slug);
    var text = slug ? "Hint, hint: " + title + ", from the Phylum holiday gift guide." : "Hint, hint: the Phylum holiday gift guide.";
    var touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch && navigator.share) {
      navigator.share({ title: title, text: text, url: url }).then(function () { burst(btn); sent(btn); }).catch(function () {});
      return;
    }
    copyText(url).then(function () {
      burst(btn);
      btn.classList.add("is-copied");
      setTimeout(function () { btn.classList.remove("is-copied"); }, 3200);
      sent(btn);
      showToast("Link copied. Paste it in a text to drop the hint.", { tier: tier, ms: 4200 });
      say("Link copied");
    }, function () {
      window.prompt("Copy this link:", url);
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-share]");
    if (b) { e.preventDefault(); share(b); }
  });

  /* ---------- Cart ---------- */
  function readBag() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function writeBag(b) { try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) { /* private mode */ } }
  var shopCart = null; /* last /cart.js response on Shopify */

  function bagLines() {
    if (LIVE && shopCart) {
      return shopCart.items.map(function (i) {
        return { key: i.key, id: i.variant_id, qty: i.quantity, name: i.product_title, brand: i.vendor,
          variant: i.variant_title && i.variant_title !== "Default Title" ? i.variant_title : "", price: i.final_price,
          img: i.image ? i.image + (i.image.indexOf("?") > -1 ? "&" : "?") + "width=200" : "", url: i.url };
      });
    }
    return readBag();
  }
  function bagCount() { return bagLines().reduce(function (n, l) { return n + l.qty; }, 0); }
  function bagTotal() { return bagLines().reduce(function (n, l) { return n + l.qty * l.price; }, 0); }

  function cartAdd(lines) {
    if (LIVE) {
      return fetch("/cart/add.js", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ items: lines.map(function (l) { return { id: l.id, quantity: l.qty }; }) })
      }).then(function (r) {
        if (!r.ok) return r.json().then(function (j) { throw new Error(j.description || "Could not add to cart"); });
        return refreshShop();
      });
    }
    return new Promise(function (ok) {
      var bag = readBag();
      lines.forEach(function (l) {
        var hit = bag.filter(function (x) { return x.key === l.key; })[0];
        if (hit) hit.qty += l.qty; else bag.push(l);
      });
      writeBag(bag);
      setTimeout(ok, reduce ? 0 : 260);
    });
  }
  function refreshShop() {
    return fetch("/cart.js", { headers: { Accept: "application/json" } }).then(function (r) { return r.json(); }).then(function (c) { shopCart = c; });
  }
  function cartSet(key, qty) {
    if (LIVE) {
      return fetch("/cart/change.js", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ id: key, quantity: qty })
      }).then(function (r) { return r.json(); }).then(function (c) { shopCart = c; });
    }
    var bag = readBag().map(function (l) { if (String(l.key) === String(key)) l.qty = qty; return l; }).filter(function (l) { return l.qty > 0; });
    writeBag(bag);
    return Promise.resolve();
  }
  function checkoutUrl() {
    if (LIVE) return "/checkout";
    var ready = readBag().filter(function (l) { return l.id && !l.soon; });
    return ready.length ? STORE + "/cart/" + ready.map(function (l) { return l.id + ":" + l.qty; }).join(",") : STORE + "/cart";
  }

  /* The drawer. */
  var drawer = el("div", "pb", [
    '<div class="pb-scrim" data-pb-close></div>',
    '<aside class="pb-panel" role="dialog" aria-modal="true" aria-labelledby="pb-title" tabindex="-1">',
    '  <header class="pb-head"><h2 class="pb-title" id="pb-title">Your cart <span class="pb-count" data-pb-count></span></h2>',
    '    <button type="button" class="pb-x" data-pb-close aria-label="Close cart">' + CLOSE + "</button></header>",
    '  <div class="pb-ship" data-pb-ship><p class="pb-ship-t" data-pb-ship-t></p><div class="pb-meter"><span data-pb-meter></span></div></div>',
    '  <ul class="pb-lines" data-pb-lines></ul>',
    '  <div class="pb-empty" data-pb-empty><div class="pb-empty-art" aria-hidden="true">' + icon("thoughtful") + icon("delightful") + icon("memorable") + icon("exceptional") + '</div><p>Nothing in here yet.</p><a class="pb-empty-go" href="' + esc(GUIDE) + '#pairings" data-pb-close-link>Find a pairing</a></div>',
    '  <footer class="pb-foot">',
    '    <p class="pb-sub"><span>Subtotal</span><strong data-pb-total></strong></p>',
    '    <p class="pb-note">Every order is wrapped by hand, on the house. Add a gift note at checkout.</p>',
    '    <p class="pb-soon" data-pb-soon hidden></p>',
    '    <a class="pb-go" data-pb-go href="#">Check out</a>',
    '    <button type="button" class="pb-keep" data-pb-close>Keep shopping</button>',
    "  </footer>",
    "</aside>"
  ].join(""));
  drawer.hidden = true;
  document.body.appendChild(drawer);
  var lastFocus = null;

  function paintBag() {
    var lines = bagLines();
    var count = bagCount(), total = bagTotal();
    drawer.querySelector("[data-pb-count]").textContent = count ? "(" + count + ")" : "";
    drawer.querySelector("[data-pb-total]").textContent = money(total);
    drawer.querySelector("[data-pb-empty]").hidden = !!lines.length;
    drawer.querySelector(".pb-foot").hidden = !lines.length;
    drawer.querySelector("[data-pb-ship]").hidden = !lines.length;
    var left = FREE_SHIP - total;
    drawer.querySelector("[data-pb-ship-t]").innerHTML = left > 0
      ? "You’re <strong>" + money(left) + "</strong> away from free shipping."
      : "<strong>Free shipping</strong> is yours. The wrapping, too.";
    drawer.querySelector("[data-pb-ship]").classList.toggle("is-free", left <= 0);
    drawer.querySelector("[data-pb-meter]").style.transform = "scaleX(" + Math.min(1, total / FREE_SHIP) + ")";
    var soon = lines.filter(function (l) { return l.soon; });
    var soonEl = drawer.querySelector("[data-pb-soon]");
    soonEl.hidden = !soon.length || LIVE;
    soonEl.textContent = soon.length ? (soon.length === 1 ? "One piece is" : word(soon.length) + " pieces are") + " not in the online shop yet, so checkout from this preview leaves " + plural(soon.length, "it", "them") + " out." : "";
    drawer.querySelector("[data-pb-go]").href = checkoutUrl();
    drawer.querySelector("[data-pb-lines]").innerHTML = lines.map(function (l) {
      return '<li class="pb-line" data-key="' + esc(l.key) + '">' +
        '<a class="pb-img" href="' + esc(l.url) + '">' + (l.img ? '<img src="' + esc(img(l.img, 200)) + '" alt="" width="200" height="250" loading="lazy">' : "") + "</a>" +
        '<div class="pb-info"><p class="pb-name"><a href="' + esc(l.url) + '">' + esc(l.name) + "</a></p>" +
        '<p class="pb-meta">' + esc([l.brand, l.variant].filter(Boolean).join(" · ")) + (l.soon && !LIVE ? ' <span class="pb-flag">Arriving soon</span>' : "") + "</p>" +
        '<div class="pg-step pb-step"><button type="button" data-pb-dec aria-label="One fewer ' + esc(l.name) + '">' + MINUS + '</button><output>' + l.qty + '</output><button type="button" data-pb-inc aria-label="One more ' + esc(l.name) + '">' + PLUS + "</button></div></div>" +
        '<div class="pb-right"><p class="pb-price">' + money(l.qty * l.price) + '</p><button type="button" class="pb-rm" data-pb-rm>Remove</button></div></li>';
    }).join("");
    paintBadges(count);
  }

  function openBag() {
    lastFocus = document.activeElement;
    paintBag();
    drawer.hidden = false;
    doc.classList.add("pb-lock");
    requestAnimationFrame(function () { requestAnimationFrame(function () { drawer.classList.add("is-open"); }); });
    setTimeout(function () { drawer.querySelector(".pb-panel").focus({ preventScroll: true }); }, 60);
  }
  function closeBag() {
    drawer.classList.remove("is-open");
    doc.classList.remove("pb-lock");
    setTimeout(function () { if (!drawer.classList.contains("is-open")) drawer.hidden = true; }, reduce ? 0 : 560);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  drawer.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest("[data-pb-close]")) { e.preventDefault(); closeBag(); return; }
    if (t.closest("[data-pb-close-link]")) { closeBag(); return; }
    var line = t.closest(".pb-line");
    if (!line) return;
    var key = line.getAttribute("data-key");
    var cur = bagLines().filter(function (l) { return String(l.key) === key; })[0];
    if (!cur) return;
    var q = null;
    if (t.closest("[data-pb-inc]")) q = cur.qty + 1;
    if (t.closest("[data-pb-dec]")) q = cur.qty - 1;
    if (t.closest("[data-pb-rm]")) q = 0;
    if (q !== null) cartSet(cur.key, q).then(function () { paintBag(); say("Cart updated"); });
  });
  document.addEventListener("keydown", function (e) {
    if (drawer.hidden) return;
    if (e.key === "Escape") closeBag();
    if (e.key === "Tab") {
      var f = drawer.querySelectorAll('a[href],button:not([disabled]),[tabindex="-1"]');
      var list = Array.prototype.filter.call(f, function (x) { return x.offsetParent !== null; });
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* The header cart button: a count, and it opens the drawer. */
  var badges = [];
  function cartButtons() {
    return document.querySelectorAll('#site-chrome [aria-label="Cart"], #site-chrome [aria-label^="Cart,"]');
  }
  function hookHeader() {
    Array.prototype.forEach.call(cartButtons(), function (btn) {
      if (btn.getAttribute("data-pb")) return;
      btn.setAttribute("data-pb", "1");
      if (getComputedStyle(btn).position === "static") btn.style.position = "relative";
      var n = el("span", "pb-badge");
      n.setAttribute("aria-hidden", "true");
      btn.appendChild(n);
      badges.push(n);
      btn.addEventListener("click", function (e) { e.preventDefault(); openBag(); });
    });
    paintBadges(bagCount());
  }
  function paintBadges(n) {
    badges.forEach(function (b) {
      b.textContent = n > 99 ? "99+" : String(n);
      b.classList.toggle("is-on", n > 0);
    });
  }
  function bumpBadges() {
    badges.forEach(function (b) {
      if (reduce || !b.animate) return;
      b.animate([{ transform: "scale(1)" }, { transform: "scale(1.45)" }, { transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.3,1.6,.5,1)" });
    });
  }
  function visibleCartButton() {
    var list = Array.prototype.filter.call(cartButtons(), function (b) { var r = b.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; });
    return list[0] || null;
  }

  /* Fly the chosen photos into the cart. */
  function fly(tiles, done) {
    var target = visibleCartButton();
    tiles = tiles.filter(function (t) { return t && t.querySelector("img") && t.getBoundingClientRect().width; }).slice(0, 5);
    if (reduce || !target || !tiles.length || !Element.prototype.animate) { done(); return; }
    var tr = target.getBoundingClientRect();
    var tx = tr.left + tr.width / 2, ty = tr.top + tr.height / 2;
    var pending = tiles.length;
    tiles.forEach(function (tile, i) {
      var im = tile.querySelector("img");
      var r = im.getBoundingClientRect();
      var g = el("div", "pg-ghost");
      g.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;background-image:url('" + (im.currentSrc || im.src).replace(/'/g, "%27") + "')";
      document.body.appendChild(g);
      var dx = tx - (r.left + r.width / 2), dy = ty - (r.top + r.height / 2);
      var lift = Math.min(-60, dy * 0.25) - 40;
      var s = 28 / Math.max(r.width, r.height);
      g.animate([
        { transform: "translate(0,0) scale(1)", opacity: 1, borderRadius: "14px" },
        { transform: "translate(" + dx * 0.45 + "px," + (dy * 0.45 + lift) + "px) scale(" + (0.5 + s / 2) + ")", opacity: 1, borderRadius: "40%", offset: 0.5 },
        { transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ")", opacity: 0.2, borderRadius: "50%" }
      ], { duration: 760, delay: i * 70, easing: "cubic-bezier(.55,0,.25,1)", fill: "forwards" }).onfinish = function () {
        g.remove();
        if (--pending === 0) done();
      };
    });
  }

  /* ---------- A pairing ---------- */
  var uid = 0;
  function Pairing(tier, set, opts) {
    var self = this;
    opts = opts || {};
    this.tier = tier;
    this.set = set;
    this.id = "pg" + (++uid);
    this.state = set.items.map(function (item) {
      return {
        on: item.status !== "sold",
        picks: item.picks.map(function (p) { return { v: p[0], q: p[1] }; })
      };
    });
    this.base = JSON.stringify(this.state);
    /* Which of an item's picks its photo tile is showing. */
    this.view = set.items.map(function () { return 0; });
    var h = opts.h || "h3";
    var n = set.items.length;
    var root = this.root = el("article", "pg");
    root.id = (opts.idPrefix || "") + "p-" + set.slug;
    root.setAttribute("data-slug", set.slug);
    root.setAttribute("aria-labelledby", this.id + "-t");

    var tiles = set.items.map(function (item, i) {
      var sw = item.v.length > 1 && item.status !== "sold"
        ? '<div class="pg-sw" role="group" aria-label="' + esc(item.opt || "Option") + ' of ' + esc(item.name) + '">' +
          '<button type="button" class="pg-sw-b" data-sw-go="-1" aria-label="Previous ' + esc((item.opt || "option").toLowerCase()) + '">' + PREV + "</button>" +
          '<span class="pg-sw-t"><span class="pg-sw-n" data-sw-n></span><span class="pg-sw-dots" data-sw-dots aria-hidden="true"></span></span>' +
          '<button type="button" class="pg-sw-b" data-sw-go="1" aria-label="Next ' + esc((item.opt || "option").toLowerCase()) + '">' + NEXT + "</button></div>"
        : "";
      return '<div class="pg-tile' + (sw ? " has-sw" : "") + '" data-tile="' + i + '"><a class="pg-tile-a" href="' + esc(item.url) + '" tabindex="-1" aria-hidden="true"><img alt="" width="640" height="800" loading="lazy" decoding="async"></a><span class="pg-tile-q" data-tile-q></span>' + sw + "</div>";
    }).join("");
    var rows = set.items.map(function (item, i) { return self.rowHtml(item, i); }).join("");
    root.innerHTML =
      '<header class="pg-head"><' + h + ' class="pg-title" id="' + this.id + '-t">' + esc(set.title) + "</" + h + ">" +
      '<button type="button" class="pg-hint" data-share="' + esc(set.slug) + '" data-share-title="' + esc(set.title) + '" data-share-tier="' + tier.id + '" aria-label="Send a hint: copy a link to ' + esc(set.title) + '">' + HINT + '<span class="pg-hint-t">Send a hint</span><span class="pg-hint-ok" aria-hidden="true">Copied</span></button></header>' +
      '<div class="pg-media pg-media--' + Math.min(n, 5) + '">' + tiles + "</div>" +
      '<ul class="pg-items">' + rows + "</ul>" +
      '<div class="pg-foot">' +
      '<p class="pg-sum"><span class="pg-sum-k" data-count></span><span class="pg-sum-v" data-total></span></p>' +
      '<button type="button" class="pg-add" data-add><span class="pg-add-in"><span class="pg-add-i" aria-hidden="true">' + BAG + '</span><span class="pg-add-t" data-add-t></span></span><span class="pg-add-ok" aria-hidden="true">' + CHECK + 'Added to cart</span></button>' +
      '<p class="pg-perks" data-perks></p></div>';

    root.addEventListener("click", function (e) { self.onClick(e); });
    root.addEventListener("change", function (e) { self.onChange(e); });
    root.addEventListener("pointerover", function (e) { self.hover(e, true); });
    root.addEventListener("pointerout", function (e) { self.hover(e, false); });
    this.paint(true);
  }

  Pairing.prototype.rowHtml = function (item, i) {
    var st = this.state[i];
    var multi = item.v.length > 1;
    var sold = item.status === "sold";
    var picks = st.picks.map(function (p, k) {
      var v = variant(item, p.v);
      var sel = "";
      if (multi) {
        sel = '<label class="pg-var"><span class="pg-sr">' + esc(item.opt || "Option") + " for " + esc(item.name) + "</span>" +
          "<select data-var>" + item.v.map(function (o) {
            return '<option value="' + o[0] + '"' + (o[0] === p.v ? " selected" : "") + (o[3] ? "" : " disabled") + ">" + esc(o[1]) + (o[3] ? "" : " · sold out") + "</option>";
          }).join("") + "</select>" + CHEV + "</label>";
      } else if (v[1]) {
        sel = '<span class="pg-var pg-var--fixed">' + esc(v[1]) + "</span>";
      }
      return '<div class="pg-pick' + (sel ? " pg-pick--var" : "") + '" data-pick="' + k + '">' + sel +
        (sold ? "" : '<div class="pg-step" role="group" aria-label="Quantity of ' + esc(item.name) + '">' +
        '<button type="button" data-dec aria-label="One fewer">' + MINUS + "</button>" +
        '<output data-q aria-live="polite">' + p.q + "</output>" +
        '<button type="button" data-inc aria-label="One more">' + PLUS + "</button></div>") +
        (k > 0 ? '<button type="button" class="pg-pick-x" data-drop aria-label="Remove this ' + esc((item.opt || "option").toLowerCase()) + '">' + CLOSE + "</button>" : "") +
        "</div>";
    }).join("");
    var more = multi && !sold && item.v.filter(function (o) { return o[3]; }).length > 1
      ? '<button type="button" class="pg-more" data-another>' + PLUS + "Another " + esc((item.opt || "option").toLowerCase().split(" / ").pop()) + "</button>" : "";
    var flag = item.status === "soon" ? '<span class="pg-flag" title="Not in the online shop yet">Arriving soon</span>'
      : sold ? '<span class="pg-flag pg-flag--sold">Sold out</span>' : "";
    return '<li class="pg-item' + (sold ? " is-sold" : "") + '" data-i="' + i + '">' +
      '<button type="button" class="pg-tick" role="checkbox" aria-checked="true" data-tick' + (sold ? " disabled" : "") + ' aria-label="Include ' + esc(item.name) + '">' + CHECK + "</button>" +
      '<div class="pg-main"><p class="pg-name"><a href="' + esc(item.url) + '">' + esc(item.name) + "</a></p>" +
      '<p class="pg-brand">' + esc(item.brand) + flag + "</p>" +
      '<div class="pg-picks">' + picks + more + "</div></div>" +
      '<p class="pg-price" data-price></p></li>';
  };

  Pairing.prototype.itemTotal = function (i) {
    var item = this.set.items[i];
    return this.state[i].picks.reduce(function (s, p) { return s + variant(item, p.v)[2] * p.q; }, 0);
  };
  Pairing.prototype.totals = function () {
    var self = this, total = 0, qty = 0, kinds = 0;
    this.state.forEach(function (st, i) {
      if (!st.on) return;
      kinds++;
      total += self.itemTotal(i);
      st.picks.forEach(function (p) { qty += p.q; });
    });
    return { total: total, qty: qty, kinds: kinds };
  };

  Pairing.prototype.paint = function (first) {
    var self = this, root = this.root;
    var slideDir = this.slide || 0;
    var t = this.totals();
    var whole = JSON.stringify(this.state) === this.base;
    var items = root.querySelectorAll(".pg-item");
    this.state.forEach(function (st, i) {
      var item = self.set.items[i];
      var row = items[i];
      row.classList.toggle("is-off", !st.on);
      var tick = row.querySelector("[data-tick]");
      tick.setAttribute("aria-checked", st.on ? "true" : "false");
      tick.setAttribute("aria-label", (st.on ? "Leave out " : "Include ") + item.name);
      row.querySelector("[data-price]").textContent = item.status === "sold" ? "" : money(self.itemTotal(i));
      Array.prototype.forEach.call(row.querySelectorAll(".pg-pick"), function (pk, k) {
        var p = st.picks[k];
        var q = pk.querySelector("[data-q]");
        if (!q) return;
        q.textContent = p.q;
        pk.querySelector("[data-dec]").disabled = p.q <= 1 || !st.on;
        pk.querySelector("[data-inc]").disabled = p.q >= 24 || !st.on;
        var s = pk.querySelector("select");
        if (s) s.disabled = !st.on;
      });
      var tile = root.querySelector('[data-tile="' + i + '"]');
      var vi = self.view[i] = Math.min(self.view[i] || 0, st.picks.length - 1);
      var v = variant(item, st.picks[vi].v);
      var swn = tile.querySelector("[data-sw-n]");
      if (swn) {
        var multiPick = st.picks.length > 1;
        swn.textContent = v[1] + (multiPick && st.picks[vi].q > 1 ? " \u00d7" + st.picks[vi].q : "");
        tile.querySelector("[data-sw-dots]").innerHTML = multiPick ? st.picks.map(function (p, k) { return '<i' + (k === vi ? ' class="is-on"' : "") + "></i>"; }).join("") : "";
        tile.classList.toggle("is-multi", multiPick);
        var opt = (item.opt || "option").toLowerCase();
        tile.querySelector('[data-sw-go="-1"]').setAttribute("aria-label", multiPick ? "Show the previous " + opt + " in this set" : "Previous " + opt);
        tile.querySelector('[data-sw-go="1"]').setAttribute("aria-label", multiPick ? "Show the next " + opt + " in this set" : "Next " + opt);
      }
      var im = tile.querySelector("img");
      var src = img(v[4], 640);
      if (im.getAttribute("data-src") !== src) {
        var ss = srcset(v[4]);
        if (!first && !reduce && im.getAttribute("data-src") && im.animate) {
          var next = new Image();
          next.onload = function () {
            var d = slideDir * 28;
            im.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: d ? "translateX(" + -d + "px)" : "scale(.96)" }], { duration: 160, easing: "ease-in" }).onfinish = function () {
              var px = frame(tile, im, src);
              if (ss) { im.srcset = ss; sized(im, px); } else im.removeAttribute("srcset");
              im.src = next.src;
              im.animate([{ opacity: 0, transform: d ? "translateX(" + d + "px)" : "scale(1.04)" }, { opacity: 1, transform: "none" }], { duration: 460, easing: "cubic-bezier(.16,1,.3,1)" });
            };
          };
          next.src = src;
        } else {
          var px = frame(tile, im, src);
          if (ss) { im.srcset = ss; sized(im, px); }
          im.src = src;
        }
        im.setAttribute("data-src", src);
        tile.querySelector(".pg-tile-a").href = urlOf(item, v);
      }
      var q = st.picks.reduce(function (s, p) { return s + p.q; }, 0);
      tile.querySelector("[data-tile-q]").textContent = q > 1 ? "×" + q : "";
      tile.classList.toggle("has-q", q > 1);
      tile.classList.toggle("is-off", !st.on);
    });
    this.roll(root.querySelector("[data-total]"), t.total, first);
    var all = t.kinds === this.set.items.filter(function (x) { return x.status !== "sold"; }).length;
    root.querySelector("[data-count]").textContent = !t.qty ? "Nothing chosen yet"
      : whole && all ? "The whole set"
      : word(t.qty) + plural(t.qty, " piece", " pieces");
    var add = root.querySelector("[data-add]");
    add.disabled = !t.qty;
    root.querySelector("[data-add-t]").textContent = !t.qty ? "Choose a piece to add"
      : whole ? "Add the set to cart" : "Add " + word(t.qty).toLowerCase() + plural(t.qty, " piece", " pieces") + " to cart";
    var left = FREE_SHIP - t.total;
    root.querySelector("[data-perks]").innerHTML = '<span class="pg-perk">Wrapped by hand, free</span>' +
      (!t.qty ? "" : t.total >= FREE_SHIP ? '<span class="pg-perk is-yes">Ships free</span>' : '<span class="pg-perk">' + money(left) + " from free shipping</span>");
  };

  /* Totals roll to their new value. */
  Pairing.prototype.roll = function (node, to, now) {
    var from = this._shown == null ? to : this._shown;
    this._shown = to;
    if (now || reduce || from === to) { node.textContent = money(to); return; }
    var t0 = performance.now(), dur = 520;
    var self = this;
    cancelAnimationFrame(this._raf);
    node.classList.remove("is-tick");
    void node.offsetWidth;
    node.classList.add("is-tick");
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      var v = Math.round((from + (to - from) * e) / 100) * 100;
      node.textContent = money(k < 1 ? v : to);
      if (k < 1) self._raf = requestAnimationFrame(step);
    })(t0);
    clearTimeout(this._rollT);
    this._rollT = setTimeout(function () { node.textContent = money(to); }, dur + 80);
  };

  Pairing.prototype.onChange = function (e) {
    var s = e.target.closest("select[data-var]");
    if (!s) return;
    var i = +s.closest(".pg-item").getAttribute("data-i");
    var k = +s.closest(".pg-pick").getAttribute("data-pick");
    var st = this.state[i], item = this.set.items[i];
    st.picks[k].v = +s.value;
    this.view[i] = k;
    /* Two picks of the same color merge into one line. */
    for (var a = 0; a < st.picks.length; a++) for (var b = a + 1; b < st.picks.length; b++) {
      if (st.picks[a].v === st.picks[b].v) {
        st.picks[a].q += st.picks[b].q;
        st.picks.splice(b, 1);
        this.view[i] = a;
        this.rerow(i, "select");
        this.paint();
        say("Merged with the same " + (item.opt || "option").toLowerCase());
        return;
      }
    }
    this.paint();
    say(item.name + ", " + variant(item, +s.value)[1]);
  };

  Pairing.prototype.rerow = function (i, focusSel) {
    var row = this.root.querySelector('.pg-item[data-i="' + i + '"]');
    var tmp = el("ul", null, this.rowHtml(this.set.items[i], i));
    var fresh = tmp.firstElementChild;
    row.replaceWith(fresh);
    if (focusSel) { var f = fresh.querySelector(focusSel); if (f) f.focus(); }
    return fresh;
  };

  Pairing.prototype.onClick = function (e) {
    var t = e.target;
    if (t.closest("[data-add]")) { this.add(t.closest("[data-add]")); return; }
    var go = t.closest("[data-sw-go]");
    if (go) { this.step(+go.closest("[data-tile]").getAttribute("data-tile"), +go.getAttribute("data-sw-go")); return; }
    var row = t.closest(".pg-item");
    if (!row) return;
    var i = +row.getAttribute("data-i");
    var st = this.state[i], item = this.set.items[i];
    if (t.closest("[data-tick]")) {
      st.on = !st.on;
      this.paint();
      say((st.on ? "Included " : "Left out ") + item.name);
      return;
    }
    var pick = t.closest(".pg-pick");
    var k = pick ? +pick.getAttribute("data-pick") : 0;
    if (t.closest("[data-inc]")) { st.picks[k].q = Math.min(24, st.picks[k].q + 1); this.paint(); this.pop(pick); return; }
    if (t.closest("[data-dec]")) { st.picks[k].q = Math.max(1, st.picks[k].q - 1); this.paint(); this.pop(pick); return; }
    if (t.closest("[data-drop]")) {
      st.picks.splice(k, 1);
      if (this.view[i] >= k) this.view[i] = Math.max(0, this.view[i] - 1);
      this.rerow(i, "[data-another]");
      this.paint();
      say("Removed");
      return;
    }
    if (t.closest("[data-another]")) {
      var used = st.picks.map(function (p) { return p.v; });
      var next = item.v.filter(function (o) { return o[3] && used.indexOf(o[0]) === -1; })[0];
      if (!next) { showToast("That’s every " + (item.opt || "option").toLowerCase() + " we have.", { tier: this.tier.id }); return; }
      st.on = true;
      st.picks.push({ v: next[0], q: 1 });
      this.view[i] = st.picks.length - 1;
      var fresh = this.rerow(i);
      var sels = fresh.querySelectorAll("select");
      var last = sels[sels.length - 1];
      if (last) {
        last.focus();
        var p = last.closest(".pg-pick");
        if (p && !reduce && p.animate) p.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" });
      }
      this.paint();
      say("Added another " + (item.opt || "option").toLowerCase() + ": " + next[1]);
    }
  };

  /* The arrows on a photo. With several colours picked they flip between
     them; with one, they try the next colour on (and the dropdown follows). */
  Pairing.prototype.step = function (i, dir) {
    var st = this.state[i], item = this.set.items[i];
    if (st.picks.length > 1) {
      this.view[i] = (this.view[i] + dir + st.picks.length) % st.picks.length;
    } else {
      var avail = item.v.filter(function (o) { return o[3]; });
      if (avail.length < 2) return;
      var at = avail.map(function (o) { return o[0]; }).indexOf(st.picks[0].v);
      var nv = avail[(at + dir + avail.length) % avail.length][0];
      st.picks[0].v = nv;
      var sel = this.root.querySelector('.pg-item[data-i="' + i + '"] select[data-var]');
      if (sel) sel.value = String(nv);
    }
    this.slide = dir;
    this.paint();
    this.slide = 0;
    var v = variant(item, st.picks[this.view[i]].v);
    say(item.name + ", " + v[1]);
  };

  Pairing.prototype.pop = function (pick) {
    if (reduce || !pick) return;
    var o = pick.querySelector("[data-q]");
    if (o && o.animate) o.animate([{ transform: "translateY(-30%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.16,1,.3,1)" });
  };

  Pairing.prototype.hover = function (e, on) {
    var row = e.target.closest && e.target.closest(".pg-item");
    if (!row) return;
    if (!on && e.relatedTarget && row.contains(e.relatedTarget)) return;
    var tile = this.root.querySelector('[data-tile="' + row.getAttribute("data-i") + '"]');
    if (tile) tile.classList.toggle("is-lit", on);
  };

  Pairing.prototype.add = function (btn) {
    var self = this;
    if (btn.classList.contains("is-busy")) return;
    var lines = [], tiles = [];
    this.state.forEach(function (st, i) {
      if (!st.on) return;
      var item = self.set.items[i];
      tiles.push(self.root.querySelector('[data-tile="' + i + '"]'));
      st.picks.forEach(function (p) {
        var v = variant(item, p.v);
        lines.push({
          key: String(v[0] || item.handle + "-" + v[1]), id: v[0], qty: p.q, name: item.name, brand: item.brand,
          variant: item.v.length > 1 || item.status === "soon" ? v[1] : "", price: v[2], img: v[4], url: urlOf(item, v), soon: item.status === "soon"
        });
      });
    });
    if (!lines.length) return;
    btn.classList.add("is-busy");
    var qty = lines.reduce(function (n, l) { return n + l.qty; }, 0);
    var send = LIVE ? lines.filter(function (l) { return !l.soon && l.id; }) : lines;
    cartAdd(send).then(function () {
      fly(tiles, function () {
        paintBag();
        bumpBadges();
        btn.classList.remove("is-busy");
        btn.classList.add("is-done");
        say(self.set.title + ": " + qty + plural(qty, " piece", " pieces") + " added to your cart");
        setTimeout(function () { btn.classList.remove("is-done"); }, 2600);
        setTimeout(openBag, reduce ? 0 : 240);
      });
    }).catch(function (err) {
      btn.classList.remove("is-busy");
      showToast(err && err.message ? err.message : "Something went wrong. Please try again.", { tier: self.tier.id, ms: 6000 });
    });
  };

  /* ---------- A tier world ---------- */
  function worldHead(tier, opts) {
    var h = opts.h || "h2";
    return '<header class="tw-head">' +
      '<div class="tw-id">' + icon(tier.id, "tw-icon") +
      '<div class="tw-id-t"><' + h + ' class="tw-name" id="' + (opts.idPrefix || "") + "tw-" + tier.id + '-t">' + esc(tier.name) + "</" + h + ">" +
      '<p class="tw-range">' + esc(tier.range) + "</p></div></div>" +
      '<div class="tw-voice"><p class="tw-lede">' + esc(tier.lede) + '</p><p class="tw-sub">' + esc(tier.sub) + "</p></div>" +
      "</header>";
  }
  var FILL = {
    thoughtful: "Hoping one of these lands under the tree?",
    delightful: "Have your eye on one of these?",
    memorable: "Dropping hints for something that lasts?",
    exceptional: "Has everything, except one of these?"
  };
  var BUBBLE = {
    thoughtful: "Hint, hint. Anything from here would make my holiday.",
    delightful: "Not that I’m hinting, but I’d open any of these first.",
    memorable: "Something to keep forever? Start here.",
    exceptional: "I know I’m hard to shop for. This should help."
  };
  /* A hint tile: a little text message, ready to send. */
  function fillerHtml(tier) {
    return '<aside class="tw-fill" aria-label="Send a hint">' +
      '<div class="tw-fill-in"><p class="tw-fill-t">' + esc(FILL[tier.id]) + "</p>" +
      '<div class="tw-msg" aria-hidden="true">' +
        '<p class="tw-msg-to">To: <span>whoever’s shopping for you</span></p>' +
        '<p class="tw-msg-b">' + esc(BUBBLE[tier.id]) + "</p>" +
        '<p class="tw-msg-l"><span class="tw-msg-i">' + icon(tier.id) + '</span><span class="tw-msg-lt"><b>Phylum holiday gift guide</b><small>' + esc(tier.name) + " gifts, " + esc(tier.range.toLowerCase()) + "</small></span></p>" +
        '<p class="tw-msg-s"><span class="tw-msg-dots"><i></i><i></i><i></i></span><span class="tw-msg-ok">Delivered</span></p>' +
      "</div>" +
      '<div class="tw-fill-copy"><p class="tw-fill-p">Copy the link, then text it to whoever’s shopping for you. We won’t say it came from you.</p>' +
      '<button type="button" class="tw-fill-go" data-share="' + tier.id + '" data-share-title="' + esc(tier.name) + " gifts, " + esc(tier.range.toLowerCase()) + '" data-share-tier="' + tier.id + '">' +
        '<span class="tw-fill-go-a">' + HINT + "<span>Copy the link to send</span></span>" +
        '<span class="tw-fill-go-b" aria-hidden="true">' + CHECK + "<span>Copied. Now paste it in a text</span></span></button></div></div></aside>";
  }

  var pairings = {};
  function buildWorld(tier, opts) {
    opts = opts || {};
    var sec = el("section", "tw" + (opts.rail ? " tw--rail" : ""));
    sec.id = (opts.idPrefix || "") + tier.id;
    sec.setAttribute("data-tier", tier.id);
    sec.setAttribute("aria-labelledby", (opts.idPrefix || "") + "tw-" + tier.id + "-t");
    var list = opts.limit ? tier.sets.slice(0, opts.limit) : tier.sets;
    sec.innerHTML = '<div class="tw-in">' + worldHead(tier, opts) +
      '<div class="tw-rail-bar"><p class="tw-rail-n"><span data-rail-n>1</span> of ' + list.length + '</p><div class="tw-rail-arrows">' +
      '<button type="button" class="tw-arrow" data-rail="-1" aria-label="Previous pairing"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>' +
      '<button type="button" class="tw-arrow" data-rail="1" aria-label="Next pairing"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button></div></div>' +
      '<div class="tw-grid" data-grid></div></div>';
    var grid = sec.querySelector("[data-grid]");
    list.forEach(function (set) {
      var p = new Pairing(tier, set, { h: opts.h === "h3" ? "h4" : "h3", idPrefix: opts.idPrefix });
      if (!opts.idPrefix) pairings[set.slug] = p;
      grid.appendChild(p.root);
    });
    if (opts.more) {
      var more = el("a", "tw-more");
      more.href = GUIDE + "#" + tier.id;
      more.innerHTML = '<span class="tw-more-art" aria-hidden="true">' + icon(tier.id) + icon(tier.id) + icon(tier.id) + "</span>" +
        '<span class="tw-more-n">All ' + word(tier.sets.length).toLowerCase() + "</span>" +
        '<span class="tw-more-t">' + esc(tier.name) + " pairings, " + esc(tier.range.toLowerCase()) + "</span>" +
        '<span class="tw-more-go">See them all <span aria-hidden="true">→</span></span>';
      grid.appendChild(more);
    } else if (opts.filler !== false) {
      grid.insertAdjacentHTML("beforeend", fillerHtml(tier));
    }
    railWire(sec);
    return sec;
  }

  /* Fill the last row: the hint tile spans whatever the pairings leave. */
  function fitFillers(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll(".tw-grid"), function (grid) {
      var fill = grid.querySelector(".tw-fill");
      if (!fill || !grid.offsetParent) return;
      var cs = getComputedStyle(grid);
      var rail = cs.display === "flex";
      var cols = rail ? 1 : cs.gridTemplateColumns.split(" ").filter(Boolean).length;
      var n = grid.querySelectorAll(".pg").length;
      var rem = n % cols;
      fill.hidden = rail || cols < 2 || rem === 0;
      fill.style.gridColumn = rem ? "span " + (cols - rem) : "";
      fill.classList.toggle("is-wide", cols - rem > 1);
    });
  }

  /* On phones each world is a swipeable rail with a count. */
  function railWire(sec) {
    var grid = sec.querySelector("[data-grid]");
    var nEl = sec.querySelector("[data-rail-n]");
    function cards() { return Array.prototype.slice.call(grid.querySelectorAll(".pg")); }
    function current() {
      var gl = grid.getBoundingClientRect().left + parseFloat(getComputedStyle(grid).paddingLeft || 0), best = 0, bd = 1e9;
      cards().forEach(function (c, i) { var d = Math.abs(c.getBoundingClientRect().left - gl); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    var prev = sec.querySelector('[data-rail="-1"]'), next = sec.querySelector('[data-rail="1"]');
    function update() {
      nEl.textContent = current() + 1;
      prev.disabled = grid.scrollLeft < 4;
      next.disabled = grid.scrollLeft > grid.scrollWidth - grid.clientWidth - 4;
    }
    grid.addEventListener("scroll", function () {
      cancelAnimationFrame(grid._r);
      grid._r = requestAnimationFrame(update);
    }, { passive: true });
    sec._railUpdate = update;
    requestAnimationFrame(update);
    window.addEventListener("resize", function () { if (grid.offsetParent) update(); });
    sec.addEventListener("click", function (e) {
      var b = e.target.closest("[data-rail]");
      if (!b) return;
      var list = cards(), i = current() + +b.getAttribute("data-rail");
      i = Math.max(0, Math.min(list.length - 1, i));
      var pad = parseFloat(getComputedStyle(grid).paddingLeft || 0);
      grid.scrollTo({ left: grid.scrollLeft + list[i].getBoundingClientRect().left - grid.getBoundingClientRect().left - pad, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ---------- Hosts ---------- */
  var worldsHost = document.querySelector("[data-gg-worlds]");
  if (worldsHost) {
    G.tiers.forEach(function (tier) { worldsHost.appendChild(buildWorld(tier)); });
    fitFillers(worldsHost);
  }

  var moduleHost = document.querySelector("[data-gg-module]");
  if (moduleHost) {
    // data-limit="all" (or none): every pairing, in a carousel that runs off both edges of the screen.
    var lim = moduleHost.getAttribute("data-limit");
    var limit = lim && lim !== "all" ? +lim : 0;
    var tabs = el("div", "hm-tabs");
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Shop by budget");
    var stage = el("div", "hm-stage");
    G.tiers.forEach(function (tier, k) {
      var on = k === 0;
      var tab = el("button", "hm-tab");
      tab.type = "button";
      tab.id = "hm-tab-" + tier.id;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", "hm-" + tier.id);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      tab.setAttribute("data-tier", tier.id);
      tab.innerHTML = icon(tier.id, "hm-tab-i") + '<span class="hm-tab-t"><span class="hm-tab-n">' + esc(tier.name) + '</span><span class="hm-tab-r">' + esc(tier.short) + "</span></span>";
      tabs.appendChild(tab);
      var w = buildWorld(tier, limit ? { idPrefix: "hm-", h: "h3", limit: limit, more: true } : { idPrefix: "hm-", h: "h3", rail: true, filler: false });
      w.setAttribute("role", "tabpanel");
      w.setAttribute("aria-labelledby", "hm-tab-" + tier.id);
      w.id = "hm-" + tier.id;
      w.hidden = !on;
      stage.appendChild(w);
    });
    moduleHost.appendChild(tabs);
    moduleHost.appendChild(stage);
    moduleHost.setAttribute("data-tier", G.tiers[0].id);
    var pickTab = function (tab, focus) {
      var id = tab.getAttribute("data-tier");
      Array.prototype.forEach.call(tabs.children, function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      Array.prototype.forEach.call(stage.children, function (w) {
        var on = w.getAttribute("data-tier") === id;
        if (on && w.hidden) {
          w.hidden = false;
          if (!reduce && w.animate) {
            w.querySelector(".tw-in").animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.16,1,.3,1)" });
            var ic = w.querySelector(".tw-art .gi");
            if (ic) ic.animate([{ transform: "scale(.6) rotate(-25deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 900, easing: "cubic-bezier(.16,1,.3,1)" });
          }
        } else if (!on) w.hidden = true;
        if (on && w._railUpdate) { w.querySelector("[data-grid]").scrollLeft = 0; w._railUpdate(); }
      });
      moduleHost.setAttribute("data-tier", id);
      if (focus) tab.focus();
    };
    tabs.addEventListener("click", function (e) { var t = e.target.closest(".hm-tab"); if (t) pickTab(t); });
    tabs.addEventListener("keydown", function (e) {
      var list = Array.prototype.slice.call(tabs.children);
      var i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : null;
      if (j === null) return;
      e.preventDefault();
      pickTab(list[(j + list.length) % list.length], true);
    });
  }

  var fitT;
  window.addEventListener("resize", function () { clearTimeout(fitT); fitT = setTimeout(function () { fitFillers(); }, 120); });

  /* ---------- Arriving from a hint ---------- */
  function landHint() {
    var q = new URLSearchParams(location.search).get("hint");
    if (!q || !worldsHost) return;
    var p = pairings[q];
    var tier = tierOf(q);
    var target = p ? p.root : tier ? document.getElementById(tier.id) : null;
    if (!target) return;
    var name = p ? p.set.title : tier.name + " gifts";
    if (p) {
      p.root.classList.add("is-hinted");
      p.root.insertAdjacentHTML("afterbegin", '<p class="pg-hinted">' + icon(p.tier.id) + "<span>Someone hopes you’ll pick this one</span></p>");
    }
    // On phones a world is a sideways rail: bring the hinted pairing to the front of it first.
    var grid = p && p.root.closest("[data-grid]");
    if (grid && grid.scrollWidth > grid.clientWidth + 1) {
      grid.scrollLeft += p.root.getBoundingClientRect().left - grid.getBoundingClientRect().left - parseFloat(getComputedStyle(grid).paddingLeft || 0);
    }
    setTimeout(function () {
      // Clear the fixed nav and the budget bar (when the page has one), with room for the hint label.
      var nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 78;
      var dock = document.querySelector("[data-dock]");
      // Measured by layout, not on screen: a pairing waiting to fade in still sits 40px low.
      var top = 0;
      for (var el = target; el; el = el.offsetParent) top += el.offsetTop;
      var y = top - nav - (dock ? dock.offsetHeight : 0) - (p ? 36 : 0);
      window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
      setTimeout(function () { showToast("Psst. Somebody dropped a hint about " + name + ".", { tier: p ? p.tier.id : tier.id, ms: 6500 }); }, 600);
    }, 500);
  }

  /* ---------- Start ---------- */
  var started = false;
  function start() {
    if (started) return;
    started = true;
    hookHeader();
    if (LIVE) refreshShop().then(paintBag); else paintBag();
    fitFillers();
    reveal();
    landHint();
  }
  /* Worlds and pairings rise in as they reach the viewport, on any page that hosts them. */
  function reveal() {
    var nodes = document.querySelectorAll(".tw, .pg, .tw-fill, .tw-more");
    if (!("IntersectionObserver" in window) || reduce) {
      Array.prototype.forEach.call(nodes, function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  }
  if (document.body.classList.contains("chrome-loading")) {
    var mo = new MutationObserver(function () {
      if (!document.body.classList.contains("chrome-loading")) { mo.disconnect(); start(); }
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    setTimeout(function () { mo.disconnect(); start(); }, 4000);
  } else {
    start();
  }
  window.addEventListener("storage", function (e) { if (e.key === KEY) paintBag(); });

  window.PhylumGG = { icon: icon, openBag: openBag, burst: burst, share: share, fitFillers: fitFillers, tiers: G.tiers, money: money, word: word, showToast: showToast };
})();
