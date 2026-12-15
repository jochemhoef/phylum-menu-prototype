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
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (r.ok) return finish(true);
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
