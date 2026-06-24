import cssUrl from "./flatpickr.css?url";
import jsUrl from "./flatpickr.js?url";

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function initDatePicker(selectorOrEl, options = {}) {

  // Accept either a CSS selector string OR a direct DOM element
  let elements;
  if (selectorOrEl instanceof Element) {
    elements = [selectorOrEl];          // ← direct DOM element
  } else {
    elements = Array.from(document.querySelectorAll(selectorOrEl));  // ← CSS selector string
  }

  if (!elements.length) return;

  const config = {
    allowFuture: options.allowFuture ?? true
    , emptyDefault: options.emptyDefault ?? false,
  };

  if (!document.getElementById("flatpickr-theme")) {
    const link = document.createElement("link");
    link.id = "flatpickr-theme";
    link.rel = "stylesheet";
    link.href = cssUrl;
    document.head.appendChild(link);
  }

  if (!window.flatpickr) {
    const script = document.createElement("script");
    script.src = jsUrl;
    script.onload = () => elements.forEach(el => setup(el, config));
    document.head.appendChild(script);
  } else {
    elements.forEach(el => setup(el, config));
  }
}

function setup(el, config) {
  if (el._flatpickr) return;

  const today = new Date();

  window.flatpickr(el, {
    dateFormat: "d/m/Y",
    allowInput: true,
    clickOpens: true,
    disableMobile: true,
    static: true,
    monthSelectorType: "dropdown",
    minDate: "01/01/1900",
    maxDate: config.allowFuture ? null : "today",
//    defaultDate: el.value ? el.value : today,
     defaultDate: el.value ? el.value : (config.emptyDefault ? null : today),


    onReady: (selectedDates, dateStr, instance) => {
      instance.calendarContainer.classList.add("premium-calendar");
      buildMonthPanel(instance);
      buildYearPanel(instance, config); // ← pass config


      // if (!el.value) {
      //   const formatted = formatDate(today);
      //   el.value = formatted;
      //   el.dispatchEvent(new Event("input", { bubbles: true }));
      // }
      if (!el.value && !config.emptyDefault) {
        const formatted = formatDate(today);
        el.value = formatted;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }

      el.addEventListener("input", () => {
        const val = el.value;
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(val)) {
          const [dd, mm, yyyy] = val.split('/').map(Number);
          const parsed = new Date(yyyy, mm - 1, dd);
          if (
            parsed.getFullYear() === yyyy &&
            parsed.getMonth() + 1 === mm &&
            parsed.getDate() === dd
          ) {
            instance.setDate(parsed, false);
            syncAllTriggers(instance);
          }
        }
      });

      el.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) return;
        if (['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
        if (!/^\d$/.test(e.key)) { e.preventDefault(); return; }

        const val = el.value;
        const pos = el.selectionStart;
        const digit = parseInt(e.key);

        if (pos === 2 || pos === 5) { e.preventDefault(); el.setSelectionRange(pos + 1, pos + 1); return; }
        if (pos > 9) { e.preventDefault(); return; }

        switch (pos) {
          case 0: if (digit > 3) { e.preventDefault(); return; } break;
          case 1: {
            const dt = parseInt(val[0]); if (isNaN(dt)) break;
            if (dt === 0 && digit === 0) { e.preventDefault(); return; }
            if (dt === 3 && digit > 1) { e.preventDefault(); return; }
            break;
          }
          case 3: if (digit > 1) { e.preventDefault(); return; } break;
          case 4: {
            const mt = parseInt(val[3]); if (isNaN(mt)) break;
            if (mt === 0 && digit === 0) { e.preventDefault(); return; }
            if (mt === 1 && digit > 2) { e.preventDefault(); return; }
            break;
          }
        }
      });

      el.addEventListener('keydown', (e) => {
        if (!/^\d$/.test(e.key) || e.ctrlKey || e.metaKey) return;
        setTimeout(() => {
          const v = el.value;
          if (v.length === 2 && !v.includes('/')) { el.value = v + '/'; el.setSelectionRange(3, 3); }
          else if (v.length === 5 && v.split('/').length === 2) { el.value = v + '/'; el.setSelectionRange(6, 6); }
        }, 0);
      });
    },

    onMonthChange: (selectedDates, dateStr, instance) => {
      syncAllTriggers(instance);
    },

    onChange: (selectedDates, dateStr) => {
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });
}


function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}


function openPanel(panel, trigger) {
  panel.style.display = 'block';
  trigger.classList.add('open');
  trigger.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => {
    const active = panel.querySelector('.active');
    if (active) active.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
}

function closePanel(panel, trigger) {
  panel.style.display = 'none';
  trigger.classList.remove('open');
  trigger.setAttribute('aria-expanded', 'false');
}

function closeAllPanels(container) {
  container.querySelectorAll('.fp-year-panel, .fp-month-panel').forEach(p => {
    const wrap = p.closest('.fp-year-trigger-wrap, .fp-month-trigger-wrap');
    const tr = wrap?.querySelector('.fp-year-trigger, .fp-month-trigger');
    if (tr) closePanel(p, tr);
  });
}

/* ── Month Panel ────────────────────────────────────────────────────── */

function buildMonthPanel(instance) {
  const container = instance.calendarContainer;
  const nativeSelect = container.querySelector('.flatpickr-monthDropdown-months');
  if (!nativeSelect) return;

  const currentMonth = instance.currentMonth;
  const triggerWrap = document.createElement('div');
  triggerWrap.className = 'fp-month-trigger-wrap';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'fp-month-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = `<span class="fp-month-label">${MONTH_NAMES[currentMonth]}</span><svg class="fp-chevron" viewBox="0 0 10 6"><polyline points="1 1 5 5 9 1"/></svg>`;

  const panel = document.createElement('div');
  panel.className = 'fp-month-panel';
  panel.setAttribute('role', 'listbox');
  panel.style.display = 'none';

  MONTH_NAMES.forEach((name, index) => {
    const opt = document.createElement('div');
    opt.className = 'fp-month-option' + (index === currentMonth ? ' active' : '');
    opt.setAttribute('role', 'option');
    opt.setAttribute('aria-selected', index === currentMonth ? 'true' : 'false');
    opt.dataset.month = index;
    opt.textContent = name;
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const monthIndex = parseInt(opt.dataset.month);
      instance.changeMonth(monthIndex - instance.currentMonth, true);
      updateMonthTrigger(container, monthIndex);
      closePanel(panel, trigger);
    });
    panel.appendChild(opt);
  });

  triggerWrap.appendChild(trigger);
  triggerWrap.appendChild(panel);
  nativeSelect.replaceWith(triggerWrap);

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = panel.style.display !== 'none';
    closeAllPanels(container);
    if (!isOpen) openPanel(panel, trigger);
  });
  document.addEventListener('click', (e) => {
    if (!triggerWrap.contains(e.target)) closePanel(panel, trigger);
  });
}

function updateMonthTrigger(container, monthIndex) {
  const label = container.querySelector('.fp-month-label');
  if (label) label.textContent = MONTH_NAMES[monthIndex];
  container.querySelectorAll('.fp-month-option').forEach(opt => {
    const isActive = parseInt(opt.dataset.month) === monthIndex;
    opt.classList.toggle('active', isActive);
    opt.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

/* ── Year Panel ─────────────────────────────────────────────────────── */

function buildYearPanel(instance, config = {}) {           // ← accept config
  const container = instance.calendarContainer;
  const numWrapper = container.querySelector('.numInputWrapper');
  if (!numWrapper) return;

  const todayYear = new Date().getFullYear();
  const endYear = config.allowFuture                    // ← dynamic ceiling
    ? todayYear + 100
    : todayYear;

  const selectedYear = instance.currentYear;               // will be today's year (defaultDate: today)
  const triggerWrap = document.createElement('div');
  triggerWrap.className = 'fp-year-trigger-wrap';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'fp-year-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = `<span class="fp-year-label">${selectedYear}</span><svg class="fp-chevron" viewBox="0 0 10 6"><polyline points="1 1 5 5 9 1"/></svg>`;

  const panel = document.createElement('div');
  panel.className = 'fp-year-panel';
  panel.setAttribute('role', 'listbox');
  panel.style.display = 'none';

  for (let y = endYear; y >= 1900; y--) {
    const opt = document.createElement('div');
    opt.className = 'fp-year-option' + (y === selectedYear ? ' active' : '');
    opt.setAttribute('role', 'option');
    opt.setAttribute('aria-selected', y === selectedYear ? 'true' : 'false');
    opt.dataset.year = y;
    opt.textContent = y;
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const yr = parseInt(opt.dataset.year);
      instance.changeYear(yr);
      updateYearTrigger(container, yr);
      closePanel(panel, trigger);
    });
    panel.appendChild(opt);
  }

  triggerWrap.appendChild(trigger);
  triggerWrap.appendChild(panel);
  numWrapper.replaceWith(triggerWrap);

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = panel.style.display !== 'none';
    closeAllPanels(container);
    if (!isOpen) openPanel(panel, trigger);
  });
  document.addEventListener('click', (e) => {
    if (!triggerWrap.contains(e.target)) closePanel(panel, trigger);
  });
}

function updateYearTrigger(container, year) {
  const label = container.querySelector('.fp-year-label');
  if (label) label.textContent = year;
  container.querySelectorAll('.fp-year-option').forEach(opt => {
    const isActive = parseInt(opt.dataset.year) === year;
    opt.classList.toggle('active', isActive);
    opt.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

function syncAllTriggers(instance) {
  const container = instance.calendarContainer;
  updateYearTrigger(container, instance.currentYear);
  updateMonthTrigger(container, instance.currentMonth);
}




