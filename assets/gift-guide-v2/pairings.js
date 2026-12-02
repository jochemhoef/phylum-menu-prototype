/* Renders Phylum holiday gift guide pairings from window.PHYLUM_GIFT_TIERS.
   Quantity steppers update the set total live. Add-to-cart uses the guide's
   bag when it is on the page, and the shared preview cart otherwise. */
(function () {
  var tiers = window.PHYLUM_GIFT_TIERS;
  var root = document.querySelector("[data-pairings]");
  if (!tiers || !root) return;

  var mode = root.getAttribute("data-pairings");
  var motion = document.documentElement.classList.contains("js-motion");
  var LIVE = !!(window.Shopify && window.Shopify.shop);
  var STORE = "https://shopphylum.com";
  var KEY = "phylum-gg-bag";
  var WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];
  var CHECK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 6.3 4.9 8.7 9.6 3.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var ICONS = {
    thoughtful: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle data-shape="ground" cx="50" cy="50" r="50" fill="#407575"/><circle data-shape="accent" cx="50" cy="50" r="20" fill="#F1EE80"/></svg>',
    delightful: '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon data-shape="ground" points="50,0 100,100 0,100" fill="#A34B14"/><circle data-shape="accent" cx="50" cy="67" r="17" fill="#F2A900"/></svg>',
    memorable: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect data-shape="accent" width="100" height="100" fill="#FFBFAC"/><path data-shape="ground" d="M0 100A100 100 0 0 1 100 0V100Z" fill="#535538"/></svg>',
    exceptional: '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon data-shape="accent" points="50,0 57,28 79,10 68,37 97,35 72,50 97,65 68,63 79,90 57,72 50,100 43,72 21,90 32,63 3,65 28,50 3,35 32,37 21,10 43,28" fill="#F2A900"/><circle data-shape="ground" cx="50" cy="50" r="15" fill="#A34B14"/></svg>'
  };

  function money(cents) {
    var d = cents / 100;
    return "$" + (d % 1 ? d.toFixed(2) : d.toLocaleString("en-US"));
  }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function webpSrc(src) {
    if (!src || src.indexOf("cdn.shopify.com") === -1) return src;
    if (/[?&]format=/.test(src)) return src;
    return src + (src.indexOf("?") > -1 ? "&" : "?") + "format=webp";
  }
  var liveRegion = document.createElement("div");
  liveRegion.className = "pg-sr";
  liveRegion.setAttribute("aria-live", "polite");
  document.body.appendChild(liveRegion);
  var liveTimer;
  var liveReady = false;
  function announce(text) {
    if (!liveReady) return;
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () { liveRegion.textContent = text; }, 500);
  }
  function srcset(src) {
    if (src && src.indexOf("-480.webp") > -1) {
      return esc(src) + " 480w, " + esc(src.replace("-480.webp", "-900.webp")) + " 900w";
    }
    return "";
  }
  function variantOf(item, id) {
    var list = item.variants || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0] || { id: item.id, t: "", p: item.price, a: 1, i: "" };
  }
  function inStock(item) {
    return (item.variants || []).filter(function (v) { return v.a; });
  }

  function demoRead() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function demoWrite(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* private mode */ }
  }
  function demoCount() {
    return demoRead().reduce(function (n, i) { return n + i.qty; }, 0);
  }

  var badges = [];
  function paintBadges(n) {
    badges.forEach(function (b) {
      b.textContent = n > 99 ? "99+" : String(n);
      b.classList.toggle("is-on", n > 0);
    });
  }
  function hookHeader() {
    if (window.PhylumGiftBag) return;
    document.querySelectorAll('button[aria-label="Cart"], a[aria-label="Cart"], button[aria-label^="Cart,"]').forEach(function (btn) {
      if (btn.dataset.pgBag) return;
      btn.dataset.pgBag = "1";
      if (getComputedStyle(btn).position === "static") btn.style.position = "relative";
      var n = document.createElement("span");
      n.className = "hgg-cart-n";
      n.setAttribute("aria-hidden", "true");
      btn.appendChild(n);
      badges.push(n);
      btn.addEventListener("click", function (e) {
        var bag = demoRead();
        if (!bag.length) return;
        e.preventDefault();
        location.href = STORE + "/cart/" + bag.map(function (i) { return i.id + ":" + i.qty; }).join(",");
      });
    });
    paintBadges(demoCount());
  }

  var toast = document.querySelector("[data-pg-toast]");
  function ensureToast() {
    if (toast) return toast;
    toast = document.createElement("div");
    toast.className = "pg-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.hidden = true;
    toast.innerHTML = '<span data-pg-toast-text></span><a href="' + STORE + '/cart">Check out</a>';
    document.body.appendChild(toast);
    return toast;
  }
  var toastTimer;
  function showToast(text, href) {
    var el = ensureToast();
    el.querySelector("[data-pg-toast-text]").textContent = text;
    el.querySelector("a").href = href;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 6000);
  }

  function addToCart(list) {
    if (window.PhylumGiftBag) return window.PhylumGiftBag.add(list);
    if (LIVE) {
      return fetch("/cart/add.js", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ items: list.map(function (i) { return { id: i.id, quantity: i.qty }; }) })
      }).then(function (r) {
        if (!r.ok) return r.json().then(function (j) { throw new Error(j.description || "Could not add to cart"); });
        return fetch("/cart.js").then(function (r2) { return r2.json(); }).then(function (c) {
          paintBadges(c.item_count);
          return "/cart";
        });
      });
    }
    return new Promise(function (resolve) {
      setTimeout(function () {
        var bag = demoRead();
        list.forEach(function (i) {
          var hit = bag.filter(function (x) { return x.id === i.id; })[0];
          if (hit) hit.qty += i.qty;
          else bag.push({
            key: String(i.id), id: i.id, title: i.title, variant: i.variant || "",
            brand: i.brand, price: i.price, qty: i.qty, img: i.img, url: i.url
          });
        });
        demoWrite(bag);
        paintBadges(demoCount());
        resolve(STORE + "/cart/" + bag.map(function (i) { return i.id + ":" + i.qty; }).join(","));
      }, motion ? 280 : 0);
    });
  }

  var seq = 0;
  function mountSet(host, set) {
    var lines = set.items.map(function (item) {
      return { key: "k" + (seq++), item: item, variantId: item.id, qty: item.qty || 1, on: true, extra: false };
    });
    var el = document.createElement("article");
    el.className = "pg-set";
    host.appendChild(el);
    var busy = false;
    var restoreTimer;

    function pieceWord(n) {
      if (n < WORDS.length) return WORDS[n];
      return String(n);
    }
    function chosen(line) {
      return lines.filter(function (l) { return l.on && l.qty > 0; });
    }

    var headTag = (host.closest("[data-pairings]") || {}).getAttribute && host.closest("[data-pairings]").getAttribute("data-pairings") === "module" ? "h4" : "h3";
    function render() {
      var photos = lines.map(function (line) {
        var v = variantOf(line.item, line.variantId);
        var src = (v.i && line.extra) ? v.i : (line.item.img || v.i || "");
        var set = srcset(line.item.img || "");
        return '<a class="pg-photo' + (line.on ? "" : " is-off") + '" data-photo="' + line.key + '" href="' + esc(urlOf(line)) + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + esc(webpSrc(src)) + '"' + (set ? ' srcset="' + set + '" sizes="(min-width: 900px) 240px, 40vw"' : "") + ' width="480" height="600" alt="" loading="lazy" decoding="async"></a>';
      }).join("");
      var rows = lines.map(function (line, index) {
        var item = line.item;
        var v = variantOf(item, line.variantId);
        var multi = (item.variants || []).length > 1;
        var picker = "";
        if (multi) {
          picker = '<label class="pg-var">' + esc(item.opt || "Option") +
            '<select data-variant aria-label="' + esc(item.name + ", " + (item.opt || "option").toLowerCase()) + '">' +
            item.variants.map(function (opt) {
              return '<option value="' + opt.id + '"' + (opt.id === line.variantId ? " selected" : "") + (opt.a ? "" : " disabled") + ">" +
                esc(opt.t) + (opt.a ? "" : " (sold out)") + "</option>";
            }).join("") + "</select></label>";
        }
        var another = "";
        if (!line.extra && multi && inStock(item).length > 1) {
          another = '<button type="button" class="pg-more" data-another>Add another ' + esc((item.opt || "option").toLowerCase()) + "</button>";
        }
        var remove = line.extra ? '<button type="button" class="pg-remove" data-remove>Remove</button>' : "";
        return '<li class="pg-line' + (line.on ? "" : " is-off") + '" data-key="' + line.key + '">' +
          '<label class="pg-pick"><input type="checkbox"' + (line.on ? " checked" : "") + ' data-pick aria-label="Include ' + esc(item.name) + '"><span>' + CHECK + "</span></label>" +
          '<div class="pg-main"><a class="pg-prod" data-link href="' + esc(urlOf(line)) + '">' + esc(item.name) + "</a>" +
          '<span class="pg-brand">' + esc(item.brand) + "</span>" + picker +
          (another || remove ? '<div class="pg-extra">' + another + remove + "</div>" : "") +
          "</div>" +
          '<div class="pg-step" role="group" aria-label="Quantity of ' + esc(item.name) + '">' +
          '<button type="button" data-minus aria-label="Decrease quantity of ' + esc(item.name) + '"' + (line.qty <= 1 ? " disabled" : "") + ">−</button>" +
          '<input data-qty type="text" inputmode="numeric" autocomplete="off" aria-label="Quantity of ' + esc(item.name) + '" value="' + line.qty + '">' +
          '<button type="button" data-plus aria-label="Increase quantity of ' + esc(item.name) + '"' + (line.qty >= 24 ? " disabled" : "") + ">+</button>" +
          "</div>" +
          '<span class="pg-line-price" data-price>' + money(v.p * line.qty) + "</span>" +
          "</li>";
      }).join("");
      el.innerHTML =
        '<header class="pg-set-head"><' + headTag + ' class="pg-set-title">' + esc(set.title) + '</' + headTag + '><p class="pg-set-count" data-count></p></header>' +
        '<div class="pg-photos" style="--n:' + lines.length + '">' + photos + "</div>" +
        '<ul class="pg-lines">' + rows + "</ul>" +
        '<footer class="pg-foot"><p class="pg-picked" data-picked></p><p class="pg-total"><span class="pg-sr">Set total </span><span data-total></span></p></footer>' +
        '<button type="button" class="pg-add" data-add><span data-add-label>Add the set to cart</span></button>';
      bind();
      update();
    }

    function urlOf(line) {
      var base = (line.item.url || "").split("?")[0];
      if ((line.item.variants || []).length > 1) return base + "?variant=" + line.variantId;
      return line.item.url || base;
    }
    function row(key) { return el.querySelector('[data-key="' + key + '"]'); }

    function update() {
      var sum = 0;
      var n = 0;
      lines.forEach(function (line) {
        var v = variantOf(line.item, line.variantId);
        var li = row(line.key);
        var photo = el.querySelector('[data-photo="' + line.key + '"]');
        if (li) {
          li.classList.toggle("is-off", !line.on);
          var price = li.querySelector("[data-price]");
          if (price) price.textContent = money(v.p * line.qty);
          var qty = li.querySelector("[data-qty]");
          if (qty && document.activeElement !== qty) qty.value = String(line.qty);
          var minus = li.querySelector("[data-minus]");
          var plus = li.querySelector("[data-plus]");
          if (minus) minus.disabled = line.qty <= 1;
          if (plus) plus.disabled = line.qty >= 24;
        }
        if (photo) photo.classList.toggle("is-off", !line.on);
        if (line.on) { n++; sum += v.p * line.qty; }
      });
      var all = lines.length;
      var count = el.querySelector("[data-count]");
      if (count) count.textContent = (all === 1 ? "One piece" : pieceWord(all).replace(/^./, function (c) { return c.toUpperCase(); }) + " pieces");
      var picked = el.querySelector("[data-picked]");
      if (picked) {
        picked.textContent = n === 0 ? "Nothing selected" : n === all ? (all === 2 ? "Both pieces" : "All " + pieceWord(all) + " pieces") : n + " of " + all + " pieces";
      }
      var total = el.querySelector("[data-total]");
      if (total) total.textContent = money(sum);
      announce(set.title + ", set total " + money(sum));
      var btn = el.querySelector("[data-add]");
      var label = el.querySelector("[data-add-label]");
      if (btn && !busy) {
        btn.disabled = n === 0;
        label.textContent = n === 0 ? "Choose a piece to add" : n === all ? "Add the set to cart" : "Add " + n + (n === 1 ? " piece" : " pieces") + " to cart";
      }
      el.setAttribute("aria-label", set.title + ", " + money(sum));
    }

    function bind() {
      el.querySelectorAll(".pg-line").forEach(function (li) {
        var line = lines.filter(function (l) { return l.key === li.dataset.key; })[0];
        if (!line) return;
        li.querySelector("[data-pick]").addEventListener("change", function (e) {
          line.on = e.target.checked;
          update();
        });
        li.querySelector("[data-minus]").addEventListener("click", function () {
          line.qty = Math.max(1, line.qty - 1);
          update();
        });
        li.querySelector("[data-plus]").addEventListener("click", function () {
          line.qty = Math.min(24, line.qty + 1);
          update();
        });
        var field = li.querySelector("[data-qty]");
        field.addEventListener("input", function () {
          if (field.value === "") return;
          var n = parseInt(field.value, 10);
          if (!isFinite(n)) return;
          line.qty = Math.max(1, Math.min(24, n));
          update();
        });
        field.addEventListener("blur", function () {
          var n = parseInt(field.value, 10);
          line.qty = isFinite(n) ? Math.max(1, Math.min(24, n)) : line.qty;
          field.value = String(line.qty);
          update();
        });
        var sel = li.querySelector("[data-variant]");
        if (sel) sel.addEventListener("change", function () {
          line.variantId = Number(sel.value);
          line.on = true;
          var box = li.querySelector("[data-pick]");
          if (box) box.checked = true;
          var v = variantOf(line.item, line.variantId);
          var href = urlOf(line);
          li.querySelector("[data-link]").href = href;
          var photo = el.querySelector('[data-photo="' + line.key + '"]');
          if (photo) {
            photo.href = href;
            var img = photo.querySelector("img");
            if (v.i) img.src = webpSrc(v.i);
          }
          update();
        });
        var another = li.querySelector("[data-another]");
        if (another) another.addEventListener("click", function () {
          var stock = inStock(line.item);
          var next = stock.filter(function (v) { return v.id !== line.variantId; })[0] || stock[0];
          lines.splice(lines.indexOf(line) + 1, 0, {
            key: "k" + (seq++),
            item: line.item,
            variantId: next ? next.id : line.variantId,
            qty: 1,
            on: true,
            extra: true
          });
          render();
          var added = el.querySelector('[data-key="' + lines[lines.indexOf(line) + 1].key + '"] select, [data-key="' + lines[lines.indexOf(line) + 1].key + '"] [data-qty]');
          if (added) added.focus();
        });
        var remove = li.querySelector("[data-remove]");
        if (remove) remove.addEventListener("click", function () {
          var at = lines.indexOf(line);
          lines.splice(at, 1);
          render();
        });
      });
      el.querySelector("[data-add]").addEventListener("click", function () {
        if (busy) return;
        var picked = chosen();
        if (!picked.length) return;
        busy = true;
        var btn = el.querySelector("[data-add]");
        var label = el.querySelector("[data-add-label]");
        btn.disabled = true;
        btn.setAttribute("aria-busy", "true");
        label.textContent = "Adding…";
        var payload = picked.map(function (line) {
          var v = variantOf(line.item, line.variantId);
          var img = el.querySelector('[data-photo="' + line.key + '"] img');
          return {
            id: v.id,
            qty: line.qty,
            price: v.p,
            title: line.item.name,
            brand: line.item.brand,
            variant: (line.item.variants || []).length > 1 ? v.t : "",
            img: img ? (img.currentSrc || img.src) : line.item.img,
            url: urlOf(line)
          };
        });
        addToCart(payload).then(function (href) {
          btn.classList.add("is-done");
          label.textContent = "Added to cart";
          var note = picked.length === lines.length ? "Just added · " + set.title : "Just added · " + picked.length + " from " + set.title;
          if (window.PhylumGiftBag) window.PhylumGiftBag.open(note);
          else showToast(picked.length === lines.length ? set.title + " is in your cart." : picked.length + " from " + set.title + " added.", href || STORE + "/cart");
        }, function (err) {
          label.textContent = err && err.message ? err.message : "Couldn’t add. Try again";
        }).then(function () {
          btn.removeAttribute("aria-busy");
          clearTimeout(restoreTimer);
          restoreTimer = setTimeout(function () {
            busy = false;
            btn.classList.remove("is-done");
            update();
          }, 2200);
        });
      });
    }

    render();
  }

  function worldInner(tier, withAnchor, next) {
    return '<div class="pg-wrap">' +
      '<header class="pg-world-head">' +
      '<div class="pg-lockup"><span class="pg-mark" aria-hidden="true">' + ICONS[tier.id] + "</span>" +
      '<div class="pg-name-block"><' + (withAnchor ? "h2" : "h3") + ' class="pg-tier-name" id="' + tier.id + '-title">' + esc(tier.name) + "</" + (withAnchor ? "h2" : "h3") + ">" +
      '<p class="pg-price">' + esc(tier.priceLabel) + "</p></div></div>" +
      '<p class="pg-heading">' + esc(tier.heading) + "</p>" +
      '<p class="pg-lede">' + esc(tier.lede) + "</p>" +
      '<p class="pg-note">' + esc(tier.note || "") + "</p>" +
      "</header>" +
      '<div class="pg-grid" data-grid></div>' +
      (withAnchor ? "" : '<a class="pg-see" href="gift-guide-v2.html#' + tier.id + '">See every ' + esc(tier.name) + " set</a>") +
      (next ? '<a class="pg-skip" href="#' + next.id + '">Skip to ' + esc(next.label) + "</a>" : "") +
      "</div>";
  }

  function fill(section, tier) {
    var grid = section.querySelector("[data-grid]");
    tier.sets.forEach(function (set) { mountSet(grid, set); });
  }

  if (mode === "module") {
    root.innerHTML =
      '<div class="pg-wrap">' +
      '<header class="pg-mod-head">' +
      '<p class="pg-kicker">Sets, already paired</p>' +
      '<h2 class="pg-mod-title" id="hgg-title">Meant to be given together.</h2>' +
      '<p class="pg-mod-copy">Paired sets across four budgets. Change a quantity, leave a piece out, or take the whole set. Wrapped by hand, on the house.</p>' +
      '<a class="pg-mod-link" href="gift-guide-v2.html">See the full guide</a>' +
      "</header>" +
      '<div class="pg-tabs" role="tablist" aria-label="Gift guide budgets"></div>' +
      '<div class="pg-stage"></div>' +
      "</div>";
    var tablist = root.querySelector(".pg-tabs");
    var stage = root.querySelector(".pg-stage");
    var tabs = [];
    tiers.forEach(function (tier, i) {
      var on = i === 0;
      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "pg-tab";
      tab.id = "pg-tab-" + tier.id;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.setAttribute("aria-controls", "pg-panel-" + tier.id);
      tab.tabIndex = on ? 0 : -1;
      tab.dataset.tier = tier.id;
      tab.style.setProperty("--tab", tier.id === "exceptional" ? "#b6e4e5" : tier.id === "delightful" ? "#a34b14" : tier.id === "memorable" ? "#535538" : "#407575");
      tab.style.setProperty("--tab-ink", tier.id === "exceptional" ? "#3e2b30" : "#fbfaf7");
      tab.innerHTML = '<span class="pg-tab-mark" aria-hidden="true">' + ICONS[tier.id] + "</span><span><span class=\"pg-tab-price\">" + esc(tier.priceLabel) + "</span><span class=\"pg-tab-name\">" + esc(tier.name) + "</span></span>";
      tablist.appendChild(tab);
      tabs.push(tab);
      var panel = document.createElement("section");
      panel.className = "pg-panel pg-world pg-world--" + tier.id;
      panel.id = "pg-panel-" + tier.id;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.hidden = !on;
      panel.innerHTML = worldInner(tier, false, null);
      stage.appendChild(panel);
      fill(panel, tier);
    });
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  } else {
    var nextFor = { thoughtful: { id: "delightful", label: "Delightful" }, delightful: { id: "memorable", label: "Memorable" }, memorable: { id: "exceptional", label: "Exceptional" }, exceptional: { id: "gift-wrap", label: "gift wrap" } };
    tiers.forEach(function (tier) {
      var section = document.createElement("section");
      section.className = "pg-world gg-tier pg-world--" + tier.id;
      section.id = tier.id;
      section.dataset.tier = tier.id;
      section.setAttribute("aria-labelledby", tier.id + "-title");
      section.innerHTML = worldInner(tier, true, nextFor[tier.id]);
      root.appendChild(section);
      fill(section, tier);
    });
  }

  liveReady = true;
  var chromeReady = false;
  function whenChromeReady(fn) {
    function go() {
      if (chromeReady) return;
      var header = document.querySelector("#site-chrome .header");
      if (!header || document.body.classList.contains("chrome-loading")) return;
      chromeReady = true;
      obs.disconnect();
      fn();
    }
    var obs = new MutationObserver(go);
    obs.observe(document.body, { attributes: true, childList: true, subtree: true });
    setTimeout(function () {
      if (chromeReady) return;
      chromeReady = true;
      obs.disconnect();
      fn();
    }, 3500);
  }
  whenChromeReady(hookHeader);
})();
