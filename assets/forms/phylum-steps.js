/* PHYLUM multi-step form ("ps").
 *
 * Markup: a <form data-ps> holding <fieldset class="ps-step"> steps, a
 * [data-ps-next] button, a [data-ps-back] button, and a sibling [data-ps-done]
 * panel inside the same .ps-shell.
 *
 * Submitting: set data-endpoint on the form to a Formspree URL
 * (https://formspree.io/f/xxxxxxx) and answers are posted there with fetch.
 * Without one, the form runs as a preview: it validates and shows the
 * confirmation, and nothing leaves the browser.
 *
 * Helpers you can put in the markup:
 *   data-auto on a step        one tap on a tile answers it and moves on
 *   data-echo="field"          text filled from an answer (data-echo-first: first word only)
 *   data-show-if="field:A,B"   shown only when the answer is A or B ("field:!A" = not A,
 *                              "field" alone = when it has any value)
 *   data-required-if="field:A" required only when that answer is A
 *   data-msg="..."             the message for a field or tile group left empty
 *   data-reveal-more="id"      a tile that opens a follow-up field (#id)
 *   <div class="ps-date">      wraps an <input type="date"> and becomes the calendar; a
 *                              .ps-leaf-note inside it moves onto the tear-off page.
 *                              data-empty / data-tbd: the page's words with no date yet, and
 *                              when the [data-date-tbd] checkbox is ticked.
 */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }

  function valueOf(form, name) {
    var els = $all(form, '[name="' + name + '"]');
    if (!els.length) return '';
    var el = els[0];
    if (el.type === 'radio') {
      var on = els.filter(function (e) { return e.checked; })[0];
      return on ? on.value : '';
    }
    if (el.type === 'checkbox') {
      return els.filter(function (e) { return e.checked; }).map(function (e) { return e.value; }).join(', ');
    }
    return (el.value || '').trim();
  }

  function test(form, rule) {
    if (!rule) return true;
    var i = rule.indexOf(':');
    var name = i < 0 ? rule : rule.slice(0, i);
    var v = valueOf(form, name);
    if (i < 0) return v !== '';
    var want = rule.slice(i + 1);
    var not = want.charAt(0) === '!';
    if (not) want = want.slice(1);
    var hit = want.split(',').indexOf(v) > -1;
    return not ? !hit : hit;
  }

  /* ---- Calendar ---- */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function iso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function parse(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  function calendar(form, box) {
    var input = box.querySelector('input[type="date"]');
    if (!input) return;
    var note = box.querySelector('.ps-leaf-note');
    var tbd = form.querySelector('[data-date-tbd]');
    input.type = 'hidden';                     /* the calendar is the control; this carries the value */

    var today = new Date(); today.setHours(0, 0, 0, 0);
    var minM = today.getFullYear() * 12 + today.getMonth() - 12;
    var maxM = today.getFullYear() * 12 + 71;
    var picked = parse(input.value);
    var cursor = picked || today;              /* the day that holds keyboard focus */
    var view = (picked || today).getFullYear() * 12 + (picked || today).getMonth();
    var months = false;
    var shown = null;

    var chev = function (d) { return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    var wrap = document.createElement('div');
    wrap.className = 'ps-date-in';
    wrap.innerHTML =
      '<div class="ps-leaf"><div class="ps-leaf-page" aria-live="polite"></div></div>' +
      '<div class="ps-cal"><div class="ps-cal-top">' +
      '<button type="button" class="ps-cal-title" aria-expanded="false"><span></span>' + chev('M3 5.5l5 5 5-5') + '</button>' +
      '<div class="ps-cal-arrows"><button type="button" class="ps-cal-arrow">' + chev('M10 3L5 8l5 5') + '</button>' +
      '<button type="button" class="ps-cal-arrow">' + chev('M6 3l5 5-5 5') + '</button></div></div>' +
      '<div class="ps-cal-body"></div></div>';
    box.appendChild(wrap);
    var leaf = wrap.querySelector('.ps-leaf');
    var page = wrap.querySelector('.ps-leaf-page');
    var title = wrap.querySelector('.ps-cal-title');
    var arrows = $all(wrap, '.ps-cal-arrow');
    var body = wrap.querySelector('.ps-cal-body');
    if (note) leaf.appendChild(note);

    function paintLeaf() {
      var key = picked ? iso(picked) : (tbd && tbd.checked ? 'tbd' : 'none');
      if (key === shown) return;
      var first = shown === null;
      shown = key;
      if (picked) {
        page.innerHTML = '<span class="ps-leaf-week">' + DAYS[picked.getDay()] + '</span> <span class="ps-leaf-num">' + picked.getDate() + '</span> <span class="ps-leaf-month">' + MONTHS[picked.getMonth()] + ' ' + picked.getFullYear() + '</span>';
      } else {
        page.innerHTML = '<span class="ps-leaf-words"></span>';
        page.firstChild.textContent = box.getAttribute(key === 'tbd' ? 'data-tbd' : 'data-empty') || 'Pick a day';
      }
      if (first) return;
      page.classList.remove('is-turn');
      void page.offsetWidth;
      page.classList.add('is-turn');
    }

    function paintCal(how) {
      var y = Math.floor(view / 12), m = view % 12;
      var html = '';
      title.firstChild.textContent = months ? String(y) : MONTHS[m] + ' ' + y;
      title.setAttribute('aria-expanded', months ? 'true' : 'false');
      title.setAttribute('aria-label', months ? y + ', back to days' : MONTHS[m] + ' ' + y + ', choose a month');
      arrows[0].setAttribute('aria-label', months ? 'Previous year' : 'Previous month');
      arrows[1].setAttribute('aria-label', months ? 'Next year' : 'Next month');
      arrows[0].disabled = months ? y * 12 - 1 < minM : view <= minM;
      arrows[1].disabled = months ? y * 12 + 12 > maxM : view >= maxM;
      if (months) {
        html = '<div class="ps-cal-months ps-cal-slide">';
        for (var k = 0; k < 12; k++) {
          var v = y * 12 + k;
          var on = picked && picked.getFullYear() === y && picked.getMonth() === k;
          html += '<button type="button" class="ps-cal-month" data-m="' + v + '" aria-label="' + MONTHS[k] + ' ' + y + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (v < minM || v > maxM ? ' disabled' : '') + '>' + MONTHS[k].slice(0, 3) + '</button>';
        }
      } else {
        html = '<div class="ps-cal-grid ps-cal-slide">';
        DAYS.forEach(function (d) { html += '<span class="ps-cal-wd" aria-hidden="true">' + d.charAt(0) + '</span>'; });
        var lead = new Date(y, m, 1).getDay();
        var count = new Date(y, m + 1, 0).getDate();
        var hold = cursor.getFullYear() * 12 + cursor.getMonth() === view ? cursor.getDate() : 1;
        for (var d = 1; d <= count; d++) {
          var day = new Date(y, m, d);
          var key = iso(day);
          var sel = picked && iso(picked) === key;
          var cls = 'ps-cal-day' + (day < today ? ' is-past' : '') + (+day === +today ? ' is-today' : '');
          html += '<button type="button" class="' + cls + '" data-d="' + key + '"' + (d === 1 ? ' style="grid-column-start:' + (lead + 1) + '"' : '') +
            ' tabindex="' + (d === hold ? '0' : '-1') + '" aria-pressed="' + (sel ? 'true' : 'false') + '"' +
            (+day === +today ? ' aria-current="date"' : '') +
            ' aria-label="' + DAYS[day.getDay()] + ', ' + MONTHS[m] + ' ' + d + ', ' + y + '">' + d + '</button>';
        }
      }
      body.innerHTML = html + '</div>';
      if (how === 'back') body.firstChild.classList.add('is-back');
      else if (how === 'zoom') body.firstChild.classList.add('is-zoom');
      else if (how !== 'next') body.firstChild.classList.remove('ps-cal-slide');
    }

    function moveTo(v, how) {
      v = Math.max(minM, Math.min(maxM, v));
      if (v === view) return;
      view = v;
      paintCal(how);
    }

    function pick(d) {
      picked = d;
      cursor = d;
      if (tbd) tbd.checked = false;
      input.value = iso(d);
      $all(body, '.ps-cal-day').forEach(function (b) {
        var on = b.getAttribute('data-d') === input.value;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
        b.classList.toggle('is-picked', on);
        if (on) b.focus({ preventScroll: true });
      });
      paintLeaf();
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function pull() {                          /* the value was changed from outside */
      picked = parse(input.value);
      paintLeaf();
      paintCal();
    }

    arrows[0].addEventListener('click', function () { moveTo(view - (months ? 12 : 1), 'back'); });
    arrows[1].addEventListener('click', function () { moveTo(view + (months ? 12 : 1), 'next'); });
    title.addEventListener('click', function () { months = !months; paintCal('zoom'); });
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-m')) {
        view = +b.getAttribute('data-m');
        months = false;
        paintCal('zoom');
        var f = body.querySelector('[tabindex="0"]');
        if (f) f.focus({ preventScroll: true });
      } else {
        pick(parse(b.getAttribute('data-d')));
      }
    });
    body.addEventListener('keydown', function (e) {
      if (months) {
        if (e.key === 'Escape') { months = false; paintCal('zoom'); title.focus(); }
        return;
      }
      var b = e.target.closest('.ps-cal-day');
      if (!b) return;
      var d = parse(b.getAttribute('data-d'));
      var y = d.getFullYear(), m = d.getMonth(), n = d.getDate();
      var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -d.getDay(), End: 6 - d.getDay() }[e.key];
      var to;
      if (step !== undefined) to = new Date(y, m, n + step);
      else if (e.key === 'PageUp' || e.key === 'PageDown') {
        var mm = m + (e.key === 'PageUp' ? -1 : 1);
        to = new Date(y, mm, Math.min(n, new Date(y, mm + 1, 0).getDate()));
      } else return;
      e.preventDefault();
      var v = to.getFullYear() * 12 + to.getMonth();
      if (v < minM || v > maxM) return;
      cursor = to;
      if (v !== view) moveTo(v, v < view ? 'back' : 'next');
      $all(body, '.ps-cal-day').forEach(function (x) {
        var on = x.getAttribute('data-d') === iso(to);
        x.tabIndex = on ? 0 : -1;
        if (on) x.focus({ preventScroll: true });
      });
    });
    if (tbd) tbd.addEventListener('change', function () {
      if (tbd.checked && input.value) {
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
      pull();
    });
    form.addEventListener('reset', function () {   /* hidden inputs keep their value on reset */
      input.value = '';
      cursor = today;
      view = today.getFullYear() * 12 + today.getMonth();
      months = false;
      setTimeout(function () { input.dispatchEvent(new Event('input', { bubbles: true })); pull(); }, 0);
    });
    paintLeaf();
    paintCal();
  }

  function init(form) {
    var shell = form.closest('.ps-shell') || form.parentNode;
    var steps = $all(form, '.ps-step');
    var next = form.querySelector('[data-ps-next]');
    var back = form.querySelector('[data-ps-back]');
    var keys = form.querySelector('.ps-keys');
    var nums = $all(form, '[data-ps-num]');
    var totals = $all(form, '[data-ps-total]');
    var done = shell.querySelector('[data-ps-done]');
    var stage = form.querySelector('.ps-stage');
    var nextLabel = next ? next.querySelector('.ps-next-label') : null;
    var idx = 0;
    var busy = false;
    var autoTimer = null;

    totals.forEach(function (t) { t.textContent = pad(steps.length); });

    function pad(n) { return String(n); }

    /* ---- Answers echoed into the copy ---- */
    function refresh() {
      $all(shell, '[data-echo]').forEach(function (el) {
        var v = valueOf(form, el.getAttribute('data-echo'));
        if (v && el.hasAttribute('data-echo-first')) v = v.split(/\s+/)[0];
        el.textContent = v || el.getAttribute('data-fallback') || '';
      });
      $all(shell, '[data-show-if]').forEach(function (el) {
        el.hidden = !test(form, el.getAttribute('data-show-if'));
      });
      $all(form, '[data-required-if]').forEach(function (el) {
        el.required = test(form, el.getAttribute('data-required-if'));
      });
      $all(form, '[data-reveal-more]').forEach(function (input) {
        var more = document.getElementById(input.getAttribute('data-reveal-more'));
        if (!more) return;
        var on = input.checked;
        more.hidden = !on;
        $all(more, 'input, textarea').forEach(function (f) { f.required = on; });
      });
    }

    /* ---- Validation, one step at a time ---- */
    function fieldOf(el) { return el.closest('.ps-field') || el.closest('.ps-tiles, .ps-chips') || el; }

    function check(step) {
      var err = step.querySelector('.ps-err');
      var first = null, msg = '';
      $all(step, '.is-bad').forEach(function (f) { f.classList.remove('is-bad'); });
      var seen = {};
      $all(step, 'input, textarea, select').forEach(function (el) {
        if (first || el.disabled || el.closest('[hidden]') || el.closest('.ps-trap')) return;
        var bad = '';
        if (el.type === 'radio' || el.type === 'checkbox') {
          if (seen[el.name]) return;
          seen[el.name] = true;
          var group = $all(step, '[name="' + el.name + '"]');
          var need = group.some(function (g) { return g.required; });
          if (need && !group.some(function (g) { return g.checked; })) {
            var holder = el.closest('[data-msg]');
            bad = (holder && holder.getAttribute('data-msg')) || 'Pick one to keep going.';
          }
        } else if (el.type === 'file') {
          var files = Array.prototype.slice.call(el.files || []);
          var max = (+el.getAttribute('data-max-mb') || 10) * 1024 * 1024;
          if (el.required && !files.length) bad = el.getAttribute('data-msg') || 'Add a file to keep going.';
          else if (files.some(function (f) { return f.size > max; })) bad = 'Each file needs to be ' + (max / 1048576) + ' MB or smaller.';
        } else {
          var v = el.value.trim();
          if (el.required && !v) bad = el.getAttribute('data-msg') || 'This one’s needed.';
          else if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) bad = 'That email looks a little off.';
          else if (v && el.getAttribute('data-kind') === 'phone' && v.replace(/\D/g, '').length !== 10) bad = 'Please enter a 10-digit phone number.';
        }
        if (bad) {
          first = el;
          msg = bad;
          fieldOf(el).classList.add('is-bad');
          el.setAttribute('aria-invalid', 'true');
        } else if (el.getAttribute('aria-invalid')) {
          el.removeAttribute('aria-invalid');
        }
      });
      if (err) {
        err.textContent = '';
        if (msg) { void err.offsetWidth; err.textContent = msg; }
      }
      if (first && first.type === 'hidden') {
        var target = fieldOf(first).querySelector('[tabindex="0"]');
        if (target) target.focus({ preventScroll: true });
        return false;
      }
      if (first) {
        first.focus({ preventScroll: first.type === 'radio' || first.type === 'checkbox' || first.type === 'file' });
        return false;
      }
      return true;
    }

    /* ---- Moving between steps ---- */
    function paint() {
      var p = (idx + 1) / steps.length;
      shell.style.setProperty('--ps-progress', String(p * 0.94 + 0.03));
      shell.style.setProperty('--ps-turn', (idx * 40) + 'deg');
      nums.forEach(function (n) { n.textContent = pad(idx + 1); });
      if (back) {
        back.setAttribute('aria-hidden', idx === 0 ? 'true' : 'false');
        back.tabIndex = idx === 0 ? -1 : 0;
      }
      var last = idx === steps.length - 1;
      var label = last ? (form.getAttribute('data-submit-label') || 'Send') : (steps[idx].getAttribute('data-next-label') || 'Next');
      if (nextLabel) nextLabel.textContent = label;
      if (next) next.setAttribute('type', last ? 'submit' : 'button');
      var auto = steps[idx].hasAttribute('data-auto') || !!steps[idx].querySelector('textarea');
      if (keys) keys.hidden = auto;
    }

    function show(to, dir) {
      if (to === idx || to < 0 || to >= steps.length) return;
      clearTimeout(autoTimer);
      var from = steps[idx];
      var into = steps[to];
      var h0 = stage.offsetHeight;
      from.hidden = true;
      from.classList.remove('is-entering', 'is-back');
      into.hidden = false;
      idx = to;
      paint();
      refresh();
      if (!reduce) {
        $all(into, ':scope > *').forEach(function (c, i) { c.style.setProperty('--i', i); });
        into.classList.remove('is-entering', 'is-back');
        void into.offsetWidth;
        into.classList.add('is-entering');
        if (dir < 0) into.classList.add('is-back');
        var h1 = stage.offsetHeight;
        if (stage.animate && Math.abs(h1 - h0) > 2) {
          stage.animate({ height: [h0 + 'px', h1 + 'px'] }, { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        }
      }
      var q = into.querySelector('.ps-q');
      var firstInput = into.querySelector('input:not([type="radio"]):not([type="checkbox"]):not([type="file"]):not([type="hidden"]), textarea');
      var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (firstInput && fine && dir > 0 && !firstInput.value) {
        firstInput.focus({ preventScroll: true });
      } else if (q) {
        q.focus({ preventScroll: true });
      }
      var top = form.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.6) {
        var nav = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 80;
        window.scrollTo({ top: window.scrollY + top - nav - 16, behavior: reduce ? 'auto' : 'smooth' });
      }
    }

    function go(dir) {
      if (busy) return;
      if (dir > 0) {
        if (!check(steps[idx])) return;
        if (idx === steps.length - 1) { submit(); return; }
      }
      show(idx + dir, dir);
    }

    /* ---- Sending ---- */
    function submit() {
      if (busy) return;
      var trap = form.querySelector('.ps-trap input');
      busy = true;
      next.classList.add('is-busy');
      if (nextLabel) nextLabel.textContent = form.getAttribute('data-busy-label') || 'Sending';
      var endpoint = form.getAttribute('data-endpoint');
      var finish = function (ok, why) {
        busy = false;
        next.classList.remove('is-busy');
        if (!ok) {
          paint();
          var err = steps[idx].querySelector('.ps-err');
          if (err) err.textContent = why || 'That didn’t go through. Please try again, or email us directly.';
          return;
        }
        refresh();
        form.hidden = true;
        if (done) {
          done.hidden = false;
          $all(done, ':scope > *').forEach(function (c, i) { c.style.setProperty('--i', i); });
          done.classList.add('is-shown');
          done.focus({ preventScroll: true });
          var top = done.getBoundingClientRect().top;
          if (top < 0) window.scrollTo({ top: window.scrollY + top - 100, behavior: reduce ? 'auto' : 'smooth' });
        }
        form.dispatchEvent(new CustomEvent('ps:done', { bubbles: true }));
      };
      if (trap && trap.value) { finish(true); return; }
      if (!endpoint) { setTimeout(function () { finish(true); }, 900); return; }
      var data = new FormData();
      new FormData(form).forEach(function (v, k) {    /* leave blanks and empty file slots out of the email */
        if (typeof v === 'string' ? v.trim() !== '' : v.size > 0) data.append(k, v);
      });
      fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (r.ok) return finish(true);
          if (r.status === 429) return finish(false, 'We’re getting a lot at once. Please try again in a minute.');
          return r.json().then(function (data) {
            var e = data && data.errors && data.errors[0];
            finish(false, e && e.message ? e.message : null);
          }, function () { finish(false); });
        })
        .catch(function () { finish(false); });
    }

    function restart() {
      form.reset();
      $all(form, '.is-bad').forEach(function (f) { f.classList.remove('is-bad'); });
      $all(form, '.ps-err').forEach(function (e) { e.textContent = ''; });
      $all(form, '.ps-upload').forEach(function (u) { u.dispatchEvent(new Event('ps:reset')); });
      steps.forEach(function (s, i) { s.hidden = i !== 0; s.classList.remove('is-entering', 'is-back'); });
      idx = 0;
      paint();
      refresh();
      if (done) { done.hidden = true; done.classList.remove('is-shown'); }
      form.hidden = false;
      var q = steps[0].querySelector('.ps-q');
      if (q) q.focus();
    }

    /* ---- Wiring ---- */
    if (next) next.addEventListener('click', function (e) { e.preventDefault(); go(1); });
    if (back) back.addEventListener('click', function () { go(-1); });
    form.addEventListener('submit', function (e) { e.preventDefault(); go(1); });
    $all(shell, '[data-ps-restart]').forEach(function (b) { b.addEventListener('click', restart); });

    form.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
      var t = e.target;
      if (t.matches('.ps-cal-day[aria-pressed="true"]')) { e.preventDefault(); go(1); return; }
      if (t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON' || t.tagName === 'A') return;
      e.preventDefault();
      go(1);
    });

    form.addEventListener('input', function (e) {
      var f = e.target.closest('.is-bad');
      if (f) {
        f.classList.remove('is-bad');
        e.target.removeAttribute('aria-invalid');
        var err = steps[idx].querySelector('.ps-err');
        if (err) err.textContent = '';
      }
      refresh();
    });

    form.addEventListener('change', function (e) {
      var t = e.target;
      refresh();
      if (t.type !== 'radio') return;
      var tile = t.closest('.ps-tile');
      if (tile && !reduce) {
        tile.classList.remove('is-pop');
        void tile.offsetWidth;
        tile.classList.add('is-pop');
      }
      var step = t.closest('.ps-step');
      if (t.hasAttribute('data-reveal-more')) {
        var more = document.getElementById(t.getAttribute('data-reveal-more'));
        var f = more && more.querySelector('input, textarea');
        if (f) setTimeout(function () { f.focus(); }, 60);
        if (keys) keys.hidden = false;
        return;
      }
      if (!step || !step.hasAttribute('data-auto') || step !== steps[idx]) return;
      if (keys) keys.hidden = true;
      clearTimeout(autoTimer);
      autoTimer = setTimeout(function () { if (steps[idx] === step) go(1); }, reduce ? 150 : 520);
    });

    /* Phone fields: digits only, ten of them, shown as (760) 555-0123. */
    function phoneDigits(v) {
      var d = String(v).replace(/\D/g, '');
      if (d.length > 10 && d.charAt(0) === '1') d = d.slice(1);
      return d.slice(0, 10);
    }
    function phoneFormat(d) {
      if (!d) return '';
      if (d.length < 4) return '(' + d;
      if (d.length < 7) return '(' + d.slice(0, 3) + ') ' + d.slice(3);
      return '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
    }
    function phoneCaret(text, n) {
      if (n <= 0) return text.indexOf('(') === 0 ? 1 : 0;
      var seen = 0;
      for (var i = 0; i < text.length; i++) {
        if (/\d/.test(text.charAt(i)) && ++seen === n) return i + 1;
      }
      return text.length;
    }
    $all(form, 'input[data-kind="phone"]').forEach(function (input) {
      function apply(digits, before) {
        var text = phoneFormat(digits);
        input.value = text;
        if (document.activeElement === input) {
          var at = phoneCaret(text, Math.min(before, digits.length));
          input.setSelectionRange(at, at);
        }
      }
      var last = '';
      input.addEventListener('input', function () {
        var pos = input.selectionStart == null ? input.value.length : input.selectionStart;
        var before = input.value.slice(0, pos).replace(/\D/g, '').length;
        var raw = input.value.replace(/\D/g, '');
        var digits;
        if (raw.length > 10 && last.length === 10 && raw.length - last.length === 1) {
          digits = last;                       /* already full: ignore the extra keystroke */
          before = Math.max(0, before - 1);
        } else {
          digits = phoneDigits(raw);           /* paste or autofill: drop a leading +1 */
          if (raw.length > 10 && raw.charAt(0) === '1') before = Math.max(0, before - 1);
        }
        last = digits;
        apply(digits, before);
      });
      input.addEventListener('keydown', function (e) {
        if (e.key !== 'Backspace' || input.selectionStart !== input.selectionEnd) return;
        var pos = input.selectionStart;
        if (!pos || /\d/.test(input.value.charAt(pos - 1))) return;
        e.preventDefault();
        var before = input.value.slice(0, pos).replace(/\D/g, '').length;
        if (!before) return;
        var d = input.value.replace(/\D/g, '');
        apply(d.slice(0, before - 1) + d.slice(before), before - 1);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      input.addEventListener('blur', function () {
        if (input.value && !input.value.replace(/\D/g, '')) input.value = '';
      });
      if (input.value) input.value = phoneFormat(phoneDigits(input.value));
    });

    $all(form, '.ps-date').forEach(function (box) { calendar(form, box); });

    /* Upload zones: name the file, accept drops. */
    $all(form, '.ps-upload').forEach(function (zone) {
      var input = zone.querySelector('input[type="file"]');
      var name = zone.querySelector('.ps-upload-name');
      var empty = name ? name.innerHTML : '';
      function sync() {
        var files = Array.prototype.slice.call(input.files || []);
        zone.classList.toggle('has-file', files.length > 0);
        if (name) {
          if (files.length === 1) name.textContent = files[0].name;
          else if (files.length) name.textContent = files.length + ' files ready';
          else name.innerHTML = empty;
        }
      }
      input.addEventListener('change', sync);
      zone.addEventListener('ps:reset', function () { setTimeout(sync, 0); });
      ['dragenter', 'dragover'].forEach(function (type) {
        zone.addEventListener(type, function (e) { e.preventDefault(); zone.classList.add('is-over'); });
      });
      ['dragleave', 'drop'].forEach(function (type) {
        zone.addEventListener(type, function () { zone.classList.remove('is-over'); });
      });
      zone.addEventListener('drop', function (e) {
        e.preventDefault();
        if (!e.dataTransfer || !e.dataTransfer.files.length) return;
        input.files = e.dataTransfer.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });

    $all(shell, '[data-ps-preview]').forEach(function (el) { el.hidden = !!form.getAttribute('data-endpoint'); });
    steps.forEach(function (s, i) { s.hidden = i !== 0; });
    paint();
    refresh();
  }

  function boot() { $all(document, 'form[data-ps]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
