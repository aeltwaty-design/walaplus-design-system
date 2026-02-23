/**
 * Singular Design System — Vanilla JS Behaviors
 * Auto-initializes interactive components via data-sg-* attributes.
 * Also exposes a global `Singular` object for programmatic control.
 */
;(function (root) {
  'use strict';

  const Singular = {};

  /* -----------------------------------------------------------------------
     HELPERS
  ----------------------------------------------------------------------- */
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function on(el, evt, fn, opts) { el && el.addEventListener(evt, fn, opts); }
  function off(el, evt, fn, opts) { el && el.removeEventListener(evt, fn, opts); }
  function isRTL() { return document.documentElement.dir === 'rtl' || document.documentElement.getAttribute('dir') === 'rtl'; }

  function icon(id, size) {
    size = size || 20;
    return '<svg class="sg-icon sg-icon--' + size + '" width="' + size + '" height="' + size + '"><use href="#' + id + '"/></svg>';
  }
  Singular.icon = icon;

  /* -----------------------------------------------------------------------
     ICON SPRITE LOADER — fetches singular-icons.svg and inlines it
  ----------------------------------------------------------------------- */
  function loadIconSprite() {
    if (document.getElementById('sg-icon-sprite')) return;
    var path = 'singular-icons.svg';
    var scripts = document.querySelectorAll('script[src]');
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute('src');
      if (src && src.indexOf('singular') !== -1 && src.indexOf('.js') !== -1) {
        var base = src.substring(0, src.lastIndexOf('/') + 1);
        if (base) path = base + 'singular-icons.svg';
        break;
      }
    }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', path, true);
    xhr.onload = function () {
      if (xhr.status === 200) {
        var div = document.createElement('div');
        div.id = 'sg-icon-sprite';
        div.setAttribute('aria-hidden', 'true');
        div.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
        div.innerHTML = xhr.responseText.replace('style="display:none"', '');
        document.body.insertBefore(div, document.body.firstChild);
      }
    };
    xhr.send();
  }

  /* -----------------------------------------------------------------------
     ACCORDION  [data-sg-accordion]
  ----------------------------------------------------------------------- */
  function initAccordions() {
    $$('[data-sg-accordion]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var multi = root.getAttribute('data-sg-allow-multiple') === 'true';

      $$('[data-sg-accordion-trigger]', root).forEach(function (trigger) {
        on(trigger, 'click', function () {
          var item = trigger.closest('.sg-accordion__item');
          if (!item) return;
          var isOpen = item.classList.contains('sg-accordion__item--open');

          if (!multi) {
            $$('.sg-accordion__item--open', root).forEach(function (o) {
              if (o !== item) o.classList.remove('sg-accordion__item--open');
            });
          }
          item.classList.toggle('sg-accordion__item--open', !isOpen);
        });
      });
    });
  }

  /* -----------------------------------------------------------------------
     TABS  [data-sg-tabs]
  ----------------------------------------------------------------------- */
  function initTabs() {
    $$('[data-sg-tabs]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var triggers = $$('[data-sg-tab-trigger]', root);
      var contents = $$('[data-sg-tab-content]', root);

      function activate(val) {
        triggers.forEach(function (t) {
          t.classList.toggle('sg-tabs__trigger--active', t.getAttribute('data-sg-tab-trigger') === val);
        });
        contents.forEach(function (c) {
          c.classList.toggle('sg-tabs__content--active', c.getAttribute('data-sg-tab-content') === val);
        });
        root.dispatchEvent(new CustomEvent('sg:tab-change', { detail: { value: val } }));
      }

      triggers.forEach(function (t) {
        on(t, 'click', function () {
          if (!t.disabled) activate(t.getAttribute('data-sg-tab-trigger'));
        });
      });

      var def = root.getAttribute('data-sg-tabs') || (triggers[0] && triggers[0].getAttribute('data-sg-tab-trigger'));
      if (def) activate(def);
    });
  }

  /* -----------------------------------------------------------------------
     TAB BAR  [data-sg-tab-bar]
  ----------------------------------------------------------------------- */
  function initTabBars() {
    $$('[data-sg-tab-bar]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var items = $$('[data-sg-tab-bar-item]', root);

      items.forEach(function (item, idx) {
        on(item, 'click', function () {
          items.forEach(function (i) { i.classList.remove('sg-tab-bar__item--active'); });
          item.classList.add('sg-tab-bar__item--active');
          root.dispatchEvent(new CustomEvent('sg:tab-bar-change', { detail: { index: idx } }));
        });
      });
    });
  }

  /* -----------------------------------------------------------------------
     DROPDOWN  [data-sg-dropdown]
  ----------------------------------------------------------------------- */
  function initDropdowns() {
    $$('[data-sg-dropdown]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var trigger = $('[data-sg-dropdown-trigger]', root);
      var menu = $('[data-sg-dropdown-menu]', root) || $('.sg-dropdown-menu', root);
      if (!trigger || !menu) return;

      function toggle(open) {
        var isOpen = typeof open === 'boolean' ? open : !menu.classList.contains('sg-dropdown-menu--open');
        menu.classList.toggle('sg-dropdown-menu--open', isOpen);
        trigger.classList.toggle('sg-input-dropdown__trigger--open', isOpen);
      }

      on(trigger, 'click', function (e) { e.stopPropagation(); toggle(); });
      on(document, 'click', function () { toggle(false); });
      on(menu, 'click', function (e) { e.stopPropagation(); });

      $$('.sg-dropdown-menu__item', menu).forEach(function (item) {
        if (item.classList.contains('sg-dropdown-menu__item--disabled')) return;
        on(item, 'click', function () {
          $$('.sg-dropdown-menu__item--selected', menu).forEach(function (s) { s.classList.remove('sg-dropdown-menu__item--selected'); });
          item.classList.add('sg-dropdown-menu__item--selected');
          var val = item.getAttribute('data-sg-value') || item.textContent.trim();
          root.dispatchEvent(new CustomEvent('sg:select', { detail: { value: val, label: item.textContent.trim() } }));

          var label = $('[data-sg-dropdown-label]', root);
          if (label) { label.textContent = item.textContent.trim(); label.classList.remove('sg-input-dropdown__placeholder'); }
          toggle(false);
        });
      });

      on(trigger, 'keydown', function (e) {
        if (e.key === 'Escape') toggle(false);
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); toggle(true); }
      });
    });
  }

  /* -----------------------------------------------------------------------
     TOOLTIP  [data-sg-tooltip]
  ----------------------------------------------------------------------- */
  function initTooltips() {
    $$('[data-sg-tooltip]').forEach(function (wrapper) {
      if (wrapper._sgInit) return; wrapper._sgInit = true;
      var tip = $('.sg-tooltip', wrapper);
      if (!tip) return;
      var delay = parseInt(wrapper.getAttribute('data-sg-tooltip-delay') || '200', 10);
      var timer;

      on(wrapper, 'mouseenter', function () { timer = setTimeout(function () { tip.classList.add('sg-tooltip--visible'); }, delay); });
      on(wrapper, 'mouseleave', function () { clearTimeout(timer); tip.classList.remove('sg-tooltip--visible'); });
    });
  }

  /* -----------------------------------------------------------------------
     CAROUSEL  [data-sg-carousel]
  ----------------------------------------------------------------------- */
  function initCarousels() {
    $$('[data-sg-carousel]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var track = $('.sg-carousel__track', root);
      var slides = $$('.sg-carousel__slide', root);
      var dots = $$('.sg-carousel__dot', root);
      var prevBtn = $('.sg-carousel__arrow--prev', root);
      var nextBtn = $('.sg-carousel__arrow--next', root);
      var total = slides.length;
      var current = 0;
      var autoplay = root.getAttribute('data-sg-autoplay');
      var interval = parseInt(root.getAttribute('data-sg-interval') || '5000', 10);
      var timer;

      function go(idx) {
        current = ((idx % total) + total) % total;
        track.style.transform = 'translateX(' + (isRTL() ? '' : '-') + (current * 100) + '%)';
        dots.forEach(function (d, i) { d.classList.toggle('sg-carousel__dot--active', i === current); });
        root.dispatchEvent(new CustomEvent('sg:slide-change', { detail: { index: current } }));
      }

      if (prevBtn) on(prevBtn, 'click', function () { go(current - 1); });
      if (nextBtn) on(nextBtn, 'click', function () { go(current + 1); });
      dots.forEach(function (d, i) { on(d, 'click', function () { go(i); }); });

      if (autoplay === 'true') {
        function start() { timer = setInterval(function () { go(current + 1); }, interval); }
        function stop() { clearInterval(timer); }
        start();
        on(root, 'mouseenter', stop);
        on(root, 'mouseleave', start);
      }

      var startX;
      on(root, 'touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      on(root, 'touchend', function (e) {
        if (startX === undefined) return;
        var diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) go(current + (diff > 0 ? 1 : -1));
        startX = undefined;
      }, { passive: true });

      go(0);
    });
  }

  /* -----------------------------------------------------------------------
     SIDE MENU  [data-sg-side-menu]
  ----------------------------------------------------------------------- */
  function initSideMenus() {
    $$('[data-sg-side-menu]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;

      var toggleBtn = $('[data-sg-side-menu-toggle]', root);
      if (toggleBtn) {
        on(toggleBtn, 'click', function () {
          root.classList.toggle('sg-side-menu--expanded');
          root.classList.toggle('sg-side-menu--collapsed');
        });
      }

      $$('[data-sg-side-menu-expandable]', root).forEach(function (item) {
        var trigger = item.querySelector('.sg-side-menu__item');
        var submenu = item.querySelector('.sg-side-menu__submenu');
        var chevron = item.querySelector('.sg-side-menu__chevron');
        if (!trigger || !submenu) return;

        on(trigger, 'click', function () {
          submenu.classList.toggle('sg-side-menu__submenu--open');
          if (chevron) chevron.classList.toggle('sg-side-menu__chevron--open');
        });
      });
    });
  }

  /* -----------------------------------------------------------------------
     CHIP GROUP  [data-sg-chip-group]
  ----------------------------------------------------------------------- */
  function initChips() {
    $$('[data-sg-chip-group]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var multi = root.getAttribute('data-sg-chip-group') === 'multi';

      $$('.sg-chip', root).forEach(function (chip) {
        if (chip.classList.contains('sg-chip--disabled')) return;
        on(chip, 'click', function () {
          if (!multi) {
            $$('.sg-chip--selected', root).forEach(function (c) { if (c !== chip) c.classList.remove('sg-chip--selected'); });
          }
          chip.classList.toggle('sg-chip--selected');
          root.dispatchEvent(new CustomEvent('sg:chip-change', {
            detail: { values: $$('.sg-chip--selected', root).map(function (c) { return c.getAttribute('data-sg-value') || c.textContent.trim(); }) }
          }));
        });
      });
    });

    $$('.sg-chip__dismiss').forEach(function (btn) {
      if (btn._sgInit) return; btn._sgInit = true;
      on(btn, 'click', function (e) {
        e.stopPropagation();
        var chip = btn.closest('.sg-chip');
        if (chip) { chip.remove(); }
      });
    });
  }

  /* -----------------------------------------------------------------------
     TAG DISMISS
  ----------------------------------------------------------------------- */
  function initTags() {
    $$('.sg-tag__dismiss').forEach(function (btn) {
      if (btn._sgInit) return; btn._sgInit = true;
      on(btn, 'click', function (e) {
        e.stopPropagation();
        var tag = btn.closest('.sg-tag');
        if (tag) tag.remove();
      });
    });
  }

  /* -----------------------------------------------------------------------
     LIST CONTROL  [data-sg-list-control]
  ----------------------------------------------------------------------- */
  function initListControls() {
    $$('[data-sg-list-control]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var type = root.getAttribute('data-sg-list-control');

      on(root, 'click', function () {
        if (root.classList.contains('sg-list-control--disabled')) return;

        if (type === 'radio') {
          var group = root.closest('[data-sg-control-group]');
          if (group) {
            $$('.sg-list-control--selected', group).forEach(function (c) { c.classList.remove('sg-list-control--selected'); });
            $$('.sg-radio--checked', group).forEach(function (r) { r.classList.remove('sg-radio--checked'); });
          }
          root.classList.add('sg-list-control--selected');
          var radio = root.querySelector('.sg-radio');
          if (radio) radio.classList.add('sg-radio--checked');
        } else {
          root.classList.toggle('sg-list-control--selected');
          var control = root.querySelector('.sg-checkbox, .sg-toggle');
          if (control) {
            var isCheckbox = control.classList.contains('sg-checkbox');
            control.classList.toggle(isCheckbox ? 'sg-checkbox--checked' : 'sg-toggle--checked');
            if (isCheckbox) {
              var isNowChecked = control.classList.contains('sg-checkbox--checked');
              if (isNowChecked && !control.querySelector('.sg-icon')) {
                control.innerHTML = icon('sg-icon-check', 16);
              } else if (!isNowChecked) {
                control.innerHTML = '';
              }
            }
          }
        }

        root.dispatchEvent(new CustomEvent('sg:control-change', {
          detail: { selected: root.classList.contains('sg-list-control--selected') }
        }));
      });
    });
  }

  /* -----------------------------------------------------------------------
     SLIDER  [data-sg-slider]
  ----------------------------------------------------------------------- */
  function initSliders() {
    $$('[data-sg-slider]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var thumb = root.querySelector('.sg-slider__thumb');
      var fill = root.querySelector('.sg-slider__fill');
      var trackWrap = root.querySelector('.sg-slider__track-wrapper');
      if (!thumb || !fill || !trackWrap) return;

      var min = parseFloat(root.getAttribute('data-sg-min') || '0');
      var max = parseFloat(root.getAttribute('data-sg-max') || '100');
      var step = parseFloat(root.getAttribute('data-sg-step') || '1');
      var value = parseFloat(root.getAttribute('data-sg-value') || '50');

      function pct(v) { return ((v - min) / (max - min)) * 100; }
      function snap(v) { return Math.round(v / step) * step; }

      function update(v) {
        value = Math.max(min, Math.min(max, snap(v)));
        var p = pct(value);
        thumb.style.insetInlineStart = p + '%';
        fill.style.width = p + '%';
        root.setAttribute('data-sg-value', value);
        root.dispatchEvent(new CustomEvent('sg:slider-change', { detail: { value: value } }));
      }

      function posFromEvent(e) {
        var rect = trackWrap.getBoundingClientRect();
        var x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
        if (isRTL()) x = rect.width - x;
        return min + (x / rect.width) * (max - min);
      }

      var dragging = false;
      on(thumb, 'mousedown', startDrag);
      on(thumb, 'touchstart', startDrag, { passive: true });
      function startDrag(e) { dragging = true; e.preventDefault && e.preventDefault(); }
      on(document, 'mousemove', function (e) { if (dragging) update(posFromEvent(e)); });
      on(document, 'touchmove', function (e) { if (dragging) update(posFromEvent(e)); }, { passive: true });
      on(document, 'mouseup', function () { dragging = false; });
      on(document, 'touchend', function () { dragging = false; });
      on(trackWrap, 'click', function (e) { update(posFromEvent(e)); });

      update(value);
    });
  }

  /* -----------------------------------------------------------------------
     DATE PICKER  [data-sg-date-picker]
  ----------------------------------------------------------------------- */
  Singular.datePicker = {
    _instances: {},
    render: function (el) {
      if (typeof el === 'string') el = document.querySelector(el);
      if (!el) return;
      var id = el.id || ('dp-' + Math.random().toString(36).slice(2, 8));
      el.id = id;
      var now = new Date();
      var state = { year: now.getFullYear(), month: now.getMonth(), selected: null };
      this._instances[id] = state;

      function draw() {
        var y = state.year, m = state.month;
        var firstDay = new Date(y, m, 1).getDay();
        var daysInMonth = new Date(y, m + 1, 0).getDate();
        var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        var dayNames = ['Su','Mo','Tu','We','Th','Fr','Sa'];

        var html = '<div class="sg-date-picker__header">';
        html += '<button class="sg-icon-button sg-icon-button--tertiary sg-icon-button--sm" data-dp-prev>' + icon('sg-icon-chevron-left', 16) + '</button>';
        html += '<span class="sg-date-picker__title">' + months[m] + ' ' + y + '</span>';
        html += '<button class="sg-icon-button sg-icon-button--tertiary sg-icon-button--sm" data-dp-next>' + icon('sg-icon-chevron-right', 16) + '</button>';
        html += '</div><div class="sg-date-picker__grid">';
        dayNames.forEach(function (d) { html += '<span class="sg-date-picker__day-name">' + d + '</span>'; });

        for (var i = 0; i < firstDay; i++) html += '<span></span>';
        var today = new Date();
        for (var d = 1; d <= daysInMonth; d++) {
          var cls = 'sg-date-picker__day';
          if (d === today.getDate() && m === today.getMonth() && y === today.getFullYear()) cls += ' sg-date-picker__day--today';
          if (state.selected && d === state.selected.getDate() && m === state.selected.getMonth() && y === state.selected.getFullYear()) cls += ' sg-date-picker__day--selected';
          html += '<button class="' + cls + '" data-dp-day="' + d + '">' + d + '</button>';
        }
        html += '</div>';
        el.innerHTML = html;

        on($('[data-dp-prev]', el), 'click', function () { state.month--; if (state.month < 0) { state.month = 11; state.year--; } draw(); });
        on($('[data-dp-next]', el), 'click', function () { state.month++; if (state.month > 11) { state.month = 0; state.year++; } draw(); });
        $$('[data-dp-day]', el).forEach(function (btn) {
          on(btn, 'click', function () {
            state.selected = new Date(state.year, state.month, parseInt(btn.getAttribute('data-dp-day')));
            el.dispatchEvent(new CustomEvent('sg:date-change', { detail: { date: state.selected } }));
            draw();
          });
        });
      }
      draw();
    }
  };

  function initDatePickers() {
    $$('[data-sg-date-picker]').forEach(function (el) {
      if (el._sgInit) return; el._sgInit = true;
      Singular.datePicker.render(el);
    });
  }

  /* -----------------------------------------------------------------------
     FILE UPLOAD  [data-sg-file-upload]
  ----------------------------------------------------------------------- */
  function initFileUploads() {
    $$('[data-sg-file-upload]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var dropzone = $('.sg-file-upload__dropzone', root);
      var input = $('input[type="file"]', root);
      var list = $('.sg-file-upload__list', root);
      if (!dropzone || !input) return;

      on(dropzone, 'click', function () { input.click(); });
      on(dropzone, 'dragover', function (e) { e.preventDefault(); dropzone.classList.add('sg-file-upload__dropzone--dragover'); });
      on(dropzone, 'dragleave', function () { dropzone.classList.remove('sg-file-upload__dropzone--dragover'); });
      on(dropzone, 'drop', function (e) {
        e.preventDefault(); dropzone.classList.remove('sg-file-upload__dropzone--dragover');
        handleFiles(e.dataTransfer.files);
      });
      on(input, 'change', function () { handleFiles(input.files); input.value = ''; });

      function handleFiles(files) {
        if (!list) return;
        Array.from(files).forEach(function (f) {
          var item = document.createElement('div');
          item.className = 'sg-file-upload__item';
          var size = f.size < 1024 * 1024 ? (f.size / 1024).toFixed(1) + ' KB' : (f.size / (1024 * 1024)).toFixed(1) + ' MB';
          item.innerHTML = '<span class="sg-file-upload__item-icon sg-icon sg-icon--20">' + icon('sg-icon-file', 20) + '</span>' +
            '<div class="sg-file-upload__item-info"><div class="sg-file-upload__item-name">' + f.name + '</div><div class="sg-file-upload__item-size">' + size + '</div></div>' +
            '<div class="sg-file-upload__item-actions"><button class="sg-icon-button sg-icon-button--tertiary sg-icon-button--sm" data-sg-remove>' + icon('sg-icon-trash', 16) + '</button></div>';
          list.appendChild(item);

          on($('[data-sg-remove]', item), 'click', function () { item.remove(); });
          root.dispatchEvent(new CustomEvent('sg:file-added', { detail: { file: f } }));
        });
      }
    });
  }

  /* -----------------------------------------------------------------------
     PAGINATION  [data-sg-pagination]
  ----------------------------------------------------------------------- */
  function initPagination() {
    $$('[data-sg-pagination]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var total = parseInt(root.getAttribute('data-sg-total-pages') || '1', 10);
      var current = parseInt(root.getAttribute('data-sg-current-page') || '1', 10);

      function render() {
        root.setAttribute('data-sg-current-page', current);
        $$('.sg-pagination__btn', root).forEach(function (btn) {
          var page = btn.getAttribute('data-sg-page');
          if (page) btn.classList.toggle('sg-pagination__btn--active', parseInt(page) === current);
          if (btn.getAttribute('data-sg-prev') !== null) btn.disabled = current <= 1;
          if (btn.getAttribute('data-sg-next') !== null) btn.disabled = current >= total;
        });
        root.dispatchEvent(new CustomEvent('sg:page-change', { detail: { page: current } }));
      }

      $$('.sg-pagination__btn', root).forEach(function (btn) {
        on(btn, 'click', function () {
          if (btn.disabled) return;
          if (btn.hasAttribute('data-sg-prev')) current = Math.max(1, current - 1);
          else if (btn.hasAttribute('data-sg-next')) current = Math.min(total, current + 1);
          else { var p = parseInt(btn.getAttribute('data-sg-page')); if (!isNaN(p)) current = p; }
          render();
        });
      });
      render();
    });
  }

  /* -----------------------------------------------------------------------
     STEPPER  [data-sg-stepper]
  ----------------------------------------------------------------------- */
  function initSteppers() {
    $$('[data-sg-stepper]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var activeStep = parseInt(root.getAttribute('data-sg-active-step') || '0', 10);
      var indicators = $$('.sg-stepper__indicator', root);
      var connectors = $$('.sg-stepper__connector', root);
      var labels = $$('.sg-stepper__label', root);

      function update() {
        indicators.forEach(function (ind, i) {
          ind.classList.remove('sg-stepper__indicator--active', 'sg-stepper__indicator--completed');
          if (i < activeStep) { ind.classList.add('sg-stepper__indicator--completed'); ind.innerHTML = icon('sg-icon-check', 16); }
          else if (i === activeStep) { ind.classList.add('sg-stepper__indicator--active'); ind.textContent = i + 1; }
          else { ind.textContent = i + 1; }
        });
        connectors.forEach(function (c, i) {
          c.classList.toggle('sg-stepper__connector--completed', i < activeStep);
        });
        labels.forEach(function (l, i) {
          l.classList.toggle('sg-stepper__label--active', i === activeStep);
        });
      }
      update();

      Singular.stepper = Singular.stepper || {};
      Singular.stepper[root.id || 'default'] = {
        setStep: function (n) { activeStep = n; root.setAttribute('data-sg-active-step', n); update(); },
        getStep: function () { return activeStep; }
      };
    });
  }

  /* -----------------------------------------------------------------------
     ALERT DISMISS
  ----------------------------------------------------------------------- */
  function initAlerts() {
    $$('.sg-alert__dismiss').forEach(function (btn) {
      if (btn._sgInit) return; btn._sgInit = true;
      on(btn, 'click', function () {
        var alert = btn.closest('.sg-alert');
        if (alert) alert.remove();
      });
    });
  }

  /* -----------------------------------------------------------------------
     DIALOGUE  Singular.dialogue
  ----------------------------------------------------------------------- */
  Singular.dialogue = {
    open: function (id) {
      var overlay = document.getElementById(id);
      if (overlay) {
        overlay.classList.add('sg-dialogue-overlay--open');
        document.body.style.overflow = 'hidden';
        function onEscape(e) { if (e.key === 'Escape') { Singular.dialogue.close(id); off(document, 'keydown', onEscape); } }
        on(document, 'keydown', onEscape);
      }
    },
    close: function (id) {
      var overlay = document.getElementById(id);
      if (overlay) {
        overlay.classList.remove('sg-dialogue-overlay--open');
        document.body.style.overflow = '';
      }
    }
  };

  function initDialogues() {
    $$('.sg-dialogue-overlay').forEach(function (overlay) {
      if (overlay._sgInit) return; overlay._sgInit = true;
      on(overlay, 'click', function (e) { if (e.target === overlay) Singular.dialogue.close(overlay.id); });
      $$('[data-sg-dialogue-close]', overlay).forEach(function (btn) {
        on(btn, 'click', function () { Singular.dialogue.close(overlay.id); });
      });
    });
    $$('[data-sg-dialogue-open]').forEach(function (btn) {
      if (btn._sgInit) return; btn._sgInit = true;
      on(btn, 'click', function () { Singular.dialogue.open(btn.getAttribute('data-sg-dialogue-open')); });
    });
  }

  /* -----------------------------------------------------------------------
     BOTTOM SHEET  Singular.bottomSheet
  ----------------------------------------------------------------------- */
  Singular.bottomSheet = {
    open: function (id) {
      var overlay = document.getElementById(id);
      if (overlay) {
        overlay.classList.add('sg-bottom-sheet-overlay--open');
        document.body.style.overflow = 'hidden';
        function onEscape(e) { if (e.key === 'Escape') { Singular.bottomSheet.close(id); off(document, 'keydown', onEscape); } }
        on(document, 'keydown', onEscape);
      }
    },
    close: function (id) {
      var overlay = document.getElementById(id);
      if (overlay) {
        overlay.classList.remove('sg-bottom-sheet-overlay--open');
        document.body.style.overflow = '';
      }
    }
  };

  function initBottomSheets() {
    $$('.sg-bottom-sheet-overlay').forEach(function (overlay) {
      if (overlay._sgInit) return; overlay._sgInit = true;
      on(overlay, 'click', function (e) { if (e.target === overlay) Singular.bottomSheet.close(overlay.id); });
      $$('[data-sg-bottom-sheet-close]', overlay).forEach(function (btn) {
        on(btn, 'click', function () { Singular.bottomSheet.close(overlay.id); });
      });
    });
    $$('[data-sg-bottom-sheet-open]').forEach(function (btn) {
      if (btn._sgInit) return; btn._sgInit = true;
      on(btn, 'click', function () { Singular.bottomSheet.open(btn.getAttribute('data-sg-bottom-sheet-open')); });
    });
  }

  /* -----------------------------------------------------------------------
     DRAWER  Singular.drawer
  ----------------------------------------------------------------------- */
  Singular.drawer = {
    open: function (id) {
      var overlay = document.getElementById(id);
      if (overlay) {
        overlay.classList.add('sg-drawer-overlay--open');
        document.body.style.overflow = 'hidden';
        function onEscape(e) { if (e.key === 'Escape') { Singular.drawer.close(id); off(document, 'keydown', onEscape); } }
        on(document, 'keydown', onEscape);
      }
    },
    close: function (id) {
      var overlay = document.getElementById(id);
      if (overlay) {
        overlay.classList.remove('sg-drawer-overlay--open');
        document.body.style.overflow = '';
      }
    }
  };

  function initDrawers() {
    $$('.sg-drawer-overlay').forEach(function (overlay) {
      if (overlay._sgInit) return; overlay._sgInit = true;
      on(overlay, 'click', function (e) { if (e.target === overlay) Singular.drawer.close(overlay.id); });
      $$('[data-sg-drawer-close]', overlay).forEach(function (btn) {
        on(btn, 'click', function () { Singular.drawer.close(overlay.id); });
      });
    });
    $$('[data-sg-drawer-open]').forEach(function (btn) {
      if (btn._sgInit) return; btn._sgInit = true;
      on(btn, 'click', function () { Singular.drawer.open(btn.getAttribute('data-sg-drawer-open')); });
    });
  }

  /* -----------------------------------------------------------------------
     SNACKBAR  Singular.snackbar
  ----------------------------------------------------------------------- */
  Singular.snackbar = {
    _container: null,
    _getContainer: function () {
      if (!this._container) {
        this._container = document.createElement('div');
        this._container.className = 'sg-snackbar-container';
        document.body.appendChild(this._container);
      }
      return this._container;
    },
    show: function (opts) {
      opts = opts || {};
      var msg = opts.message || '';
      var status = opts.status || 'default';
      var duration = opts.duration || 4000;
      var action = opts.action;

      var el = document.createElement('div');
      el.className = 'sg-snackbar sg-snackbar--' + status + ' sg-snackbar--entering';

      var iconMap = { success: 'sg-icon-success', warning: 'sg-icon-warning', danger: 'sg-icon-danger', default: 'sg-icon-info' };
      el.innerHTML =
        '<span class="sg-snackbar__icon sg-icon sg-icon--20">' + icon(iconMap[status] || iconMap.default, 20) + '</span>' +
        '<span class="sg-snackbar__message">' + msg + '</span>' +
        (action ? '<button class="sg-button sg-button--sm sg-button--tertiary sg-snackbar__action" style="color:var(--sg-white)">' + action.label + '</button>' : '') +
        '<button class="sg-snackbar__dismiss sg-icon sg-icon--20">' + icon('sg-icon-close', 16) + '</button>';

      var container = this._getContainer();
      container.appendChild(el);

      function dismiss() {
        el.classList.remove('sg-snackbar--entering');
        el.classList.add('sg-snackbar--exiting');
        setTimeout(function () { el.remove(); }, 200);
      }

      on($('.sg-snackbar__dismiss', el), 'click', dismiss);
      if (action && action.onClick) on($('.sg-snackbar__action', el), 'click', function () { action.onClick(); dismiss(); });
      if (duration > 0) setTimeout(dismiss, duration);

      return { dismiss: dismiss };
    }
  };

  /* -----------------------------------------------------------------------
     DARK MODE TOGGLE  Singular.theme
  ----------------------------------------------------------------------- */
  Singular.theme = {
    get: function () { return document.documentElement.getAttribute('data-theme') || 'light'; },
    set: function (mode) { document.documentElement.setAttribute('data-theme', mode); },
    toggle: function () { this.set(this.get() === 'dark' ? 'light' : 'dark'); return this.get(); }
  };

  /* -----------------------------------------------------------------------
     INIT ALL
  ----------------------------------------------------------------------- */
  function initAll() {
    loadIconSprite();
    initAccordions();
    initTabs();
    initTabBars();
    initDropdowns();
    initTooltips();
    initCarousels();
    initSideMenus();
    initChips();
    initTags();
    initListControls();
    initSliders();
    initDatePickers();
    initFileUploads();
    initPagination();
    initSteppers();
    initAlerts();
    initDialogues();
    initBottomSheets();
    initDrawers();
    initOtpInputs();
  }

  /* -----------------------------------------------------------------------
     OTP INPUT  [data-sg-otp]
  ----------------------------------------------------------------------- */
  function initOtpInputs() {
    $$('[data-sg-otp]').forEach(function (root) {
      if (root._sgInit) return; root._sgInit = true;
      var inputs = $$('.sg-otp__digit', root);
      if (!inputs.length) return;

      inputs.forEach(function (input, idx) {
        input.setAttribute('maxlength', '1');
        input.setAttribute('inputmode', 'numeric');
        input.setAttribute('autocomplete', 'one-time-code');

        on(input, 'input', function (e) {
          var val = input.value.replace(/\D/g, '');
          input.value = val.slice(0, 1);
          if (val && idx < inputs.length - 1) inputs[idx + 1].focus();
          fireChange();
        });

        on(input, 'keydown', function (e) {
          if (e.key === 'Backspace' && !input.value && idx > 0) {
            inputs[idx - 1].focus();
            inputs[idx - 1].value = '';
            fireChange();
          }
          if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); inputs[idx - 1].focus(); }
          if (e.key === 'ArrowRight' && idx < inputs.length - 1) { e.preventDefault(); inputs[idx + 1].focus(); }
        });

        on(input, 'paste', function (e) {
          e.preventDefault();
          var text = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
          for (var j = 0; j < inputs.length; j++) {
            inputs[j].value = text[j] || '';
          }
          var focusIdx = Math.min(text.length, inputs.length - 1);
          inputs[focusIdx].focus();
          fireChange();
        });

        on(input, 'focus', function () { input.select(); });
      });

      function fireChange() {
        var code = inputs.map(function (i) { return i.value; }).join('');
        root.dispatchEvent(new CustomEvent('sg:otp-change', { detail: { code: code, complete: code.length === inputs.length } }));
      }
    });
  }

  Singular.init = initAll;

  /* -----------------------------------------------------------------------
     CHARTS  — Singular.chart  (requires Chart.js loaded separately)
  ----------------------------------------------------------------------- */
  var CHART_PALETTE = [
    '#00CE8B', '#1570EF', '#D92D20', '#00B87D', '#192B6B',
    '#F79009', '#7A5AF8', '#EE46BC', '#47CD89', '#53B1FD'
  ];
  var CHART_PALETTE_ALPHA = [
    'rgba(0,206,139,0.15)', 'rgba(21,112,239,0.15)', 'rgba(217,45,32,0.15)',
    'rgba(0,184,125,0.15)', 'rgba(25,43,107,0.15)',
    'rgba(247,144,9,0.15)', 'rgba(122,90,248,0.15)', 'rgba(238,70,188,0.15)',
    'rgba(71,205,137,0.15)', 'rgba(83,177,253,0.15)'
  ];

  function getChartDefaults() {
    var cs = getComputedStyle(document.documentElement);
    return {
      textColor: cs.getPropertyValue('--sg-text-primary').trim() || '#181D27',
      textSecondary: cs.getPropertyValue('--sg-text-secondary').trim() || '#414651',
      gridColor: cs.getPropertyValue('--sg-border-tertiary').trim() || '#F5F5F5',
      fontFamily: cs.getPropertyValue('--sg-font-family').trim() || "'Inter', sans-serif"
    };
  }

  function buildLegendHTML(labels, colors, shape) {
    shape = shape || 'dot';
    var cls = shape === 'square' ? 'sg-chart__legend-square' : 'sg-chart__legend-dot';
    return labels.map(function (label, i) {
      return '<span class="sg-chart__legend-item">' +
        '<span class="' + cls + '" style="background:' + (colors[i % colors.length]) + '"></span>' +
        label + '</span>';
    }).join('');
  }

  Singular.chart = {
    palette: CHART_PALETTE,

    bar: function (canvas, cfg) {
      if (typeof Chart === 'undefined') { console.warn('Singular: Chart.js is required for sg-chart components'); return null; }
      var d = getChartDefaults();
      cfg = cfg || {};
      var isHorizontal = cfg.horizontal !== false;
      var total = (cfg.datasets || []).length;
      var isStacked = !!cfg.stacked;
      var datasets = (cfg.datasets || []).map(function (ds, i) {
        var radius = 16;
        var skipped = false;
        if (isStacked && total > 1) {
          if (i === 0) {
            radius = 16; skipped = 'end';
          } else if (i === total - 1) {
            radius = 16; skipped = 'start';
          } else {
            radius = 0; skipped = false;
          }
        }
        return Object.assign({
          backgroundColor: CHART_PALETTE[i % CHART_PALETTE.length],
          borderRadius: radius,
          borderSkipped: skipped,
          barThickness: cfg.barThickness || 28
        }, ds);
      });
      var opts = {
        indexAxis: isHorizontal ? 'y' : 'x',
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,13,18,0.9)', titleFont: { family: d.fontFamily },
            bodyFont: { family: d.fontFamily }, cornerRadius: 8, padding: 10
          }
        },
        scales: {
          x: { grid: { color: d.gridColor, drawBorder: false }, ticks: { color: d.textSecondary, font: { family: d.fontFamily, size: 12 } } },
          y: { grid: { display: false }, ticks: { color: d.textColor, font: { family: d.fontFamily, size: 12 } } }
        }
      };
      if (isStacked) {
        opts.scales.x.stacked = true;
        opts.scales.y.stacked = true;
      }
      Object.assign(opts, cfg.options || {});
      var chart = new Chart(canvas, { type: 'bar', data: { labels: cfg.labels || [], datasets: datasets }, options: opts });
      var wrap = canvas.closest('.sg-chart');
      if (wrap) {
        var legendEl = wrap.querySelector('.sg-chart__legend');
        if (legendEl && datasets.length > 1) {
          var names = datasets.map(function (ds) { return ds.label || ''; });
          var colors = datasets.map(function (ds) { return ds.backgroundColor; });
          legendEl.innerHTML = buildLegendHTML(names, colors, 'dot');
        }
      }
      return chart;
    },

    donut: function (canvas, cfg) {
      if (typeof Chart === 'undefined') { console.warn('Singular: Chart.js is required for sg-chart components'); return null; }
      var d = getChartDefaults();
      cfg = cfg || {};
      var colors = cfg.colors || CHART_PALETTE.slice(0, (cfg.labels || []).length || 3);
      var opts = {
        responsive: true, maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,13,18,0.9)', titleFont: { family: d.fontFamily },
            bodyFont: { family: d.fontFamily }, cornerRadius: 8, padding: 10
          }
        },
        elements: { arc: { borderWidth: 3, borderColor: '#fff', borderRadius: 6 } }
      };
      Object.assign(opts, cfg.options || {});
      var chart = new Chart(canvas, {
        type: 'doughnut',
        data: {
          labels: cfg.labels || [],
          datasets: [{ data: cfg.data || [], backgroundColor: colors, hoverOffset: 6 }]
        },
        options: opts
      });
      var wrap = canvas.closest('.sg-chart');
      if (wrap) {
        var legendEl = wrap.querySelector('.sg-chart__legend');
        if (legendEl) legendEl.innerHTML = buildLegendHTML(cfg.labels || [], colors, 'dot');
      }
      return chart;
    },

    line: function (canvas, cfg) {
      if (typeof Chart === 'undefined') { console.warn('Singular: Chart.js is required for sg-chart components'); return null; }
      var d = getChartDefaults();
      cfg = cfg || {};
      var datasets = (cfg.datasets || []).map(function (ds, i) {
        return Object.assign({
          borderColor: CHART_PALETTE[i % CHART_PALETTE.length],
          backgroundColor: CHART_PALETTE_ALPHA[i % CHART_PALETTE_ALPHA.length],
          fill: cfg.fill !== false,
          tension: 0.35,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: CHART_PALETTE[i % CHART_PALETTE.length],
          borderWidth: 2
        }, ds);
      });
      var opts = {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            mode: 'index', intersect: false,
            backgroundColor: 'rgba(10,13,18,0.9)', titleFont: { family: d.fontFamily },
            bodyFont: { family: d.fontFamily }, cornerRadius: 8, padding: 10
          }
        },
        scales: {
          x: { grid: { color: d.gridColor, drawBorder: false }, ticks: { color: d.textSecondary, font: { family: d.fontFamily, size: 12 } } },
          y: { grid: { color: d.gridColor, drawBorder: false }, ticks: { color: d.textSecondary, font: { family: d.fontFamily, size: 12 } } }
        },
        interaction: { mode: 'nearest', axis: 'x', intersect: false }
      };
      Object.assign(opts, cfg.options || {});
      var chart = new Chart(canvas, { type: 'line', data: { labels: cfg.labels || [], datasets: datasets }, options: opts });
      var wrap = canvas.closest('.sg-chart');
      if (wrap) {
        var legendEl = wrap.querySelector('.sg-chart__legend');
        if (legendEl && datasets.length > 0) {
          var names = datasets.map(function (ds) { return ds.label || ''; });
          var colors = datasets.map(function (ds) { return ds.borderColor; });
          legendEl.innerHTML = buildLegendHTML(names, colors, 'dot');
        }
      }
      return chart;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  root.Singular = Singular;
})(typeof window !== 'undefined' ? window : this);
