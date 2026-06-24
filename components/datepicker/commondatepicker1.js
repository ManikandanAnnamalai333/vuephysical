



import cssUrl from "./Flatpickr1.css?url";
import jsUrl from "./flatpickr.js?url";

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export function initDatePicker1(selector, options = {}) {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const config = { allowFuture: options.allowFuture ?? true };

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
    defaultDate: today,

    onReady: (selectedDates, dateStr, instance) => {
      instance.calendarContainer.classList.add("premium-calendar");
      buildMonthTrigger(instance);
      buildYearTrigger(instance, config);
      buildCenterPanel(instance, config);

      const formatted = formatDate(today);
      el.value = formatted;
      el.dispatchEvent(new Event("input", { bubbles: true }));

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
        if (['Backspace','Delete','Tab','ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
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
            if (dt === 3 && digit > 1)   { e.preventDefault(); return; }
            break;
          }
          case 3: if (digit > 1) { e.preventDefault(); return; } break;
          case 4: {
            const mt = parseInt(val[3]); if (isNaN(mt)) break;
            if (mt === 0 && digit === 0) { e.preventDefault(); return; }
            if (mt === 1 && digit > 2)   { e.preventDefault(); return; }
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

/* ─── Utilities ───────────────────────────────────── */

function formatDate(date) {
  const dd   = String(date.getDate()).padStart(2, '0');
  const mm   = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/* ─── Center overlay panel (shared container) ─────── */

function buildCenterPanel(instance, config) {
  const container = instance.calendarContainer;
  container.style.position = 'relative';

  const overlay = document.createElement('div');
  overlay.className = 'fp-center-panel';
  // CSS handles display:none via class; set flex when shown
  overlay.style.display = 'none';
  container.appendChild(overlay);

  instance._fpCenterPanel = overlay;
  instance._fpCenterConfig = config;
  instance._fpCenterOpen = null;
}

/* ─── Show month grid (3 columns, full names) ──────── */

function showMonthGrid(instance) {
  const overlay = instance._fpCenterPanel;
  if (!overlay) return;

  overlay.innerHTML = '';
  overlay.style.display = 'flex';

  // Back button
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'fp-panel-back';
  back.innerHTML = `← Back`;
  back.addEventListener('click', () => hideCenterPanel(instance));
  overlay.appendChild(back);

  // 3-column grid — full month names like screenshots
  const grid = document.createElement('div');
  grid.className = 'fp-month-grid';

  MONTH_NAMES.forEach((name, index) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'fp-month-cell' + (index === instance.currentMonth ? ' active' : '');
    cell.textContent = name;          // full name: "January" etc.
    cell.title = name;
    cell.addEventListener('click', () => {
      instance.changeMonth(index - instance.currentMonth, true);
      updateMonthTrigger(instance.calendarContainer, index);
      hideCenterPanel(instance);
    });
    grid.appendChild(cell);
  });

  overlay.appendChild(grid);
  instance._fpCenterOpen = 'month';
}

/* ─── Show year grid (4 columns) ───────────────────── */

function showYearGrid(instance) {
  const overlay = instance._fpCenterPanel;
  const config  = instance._fpCenterConfig || {};
  if (!overlay) return;

  overlay.innerHTML = '';
  overlay.style.display = 'flex';

  const todayYear = new Date().getFullYear();
  const endYear   = config.allowFuture ? todayYear + 100 : todayYear;

  // Back button
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'fp-panel-back';
  back.innerHTML = `← Back`;
  back.addEventListener('click', () => hideCenterPanel(instance));
  overlay.appendChild(back);

  // 4-column grid
  const grid = document.createElement('div');
  grid.className = 'fp-year-grid';

  let activeCell = null;

  for (let y = endYear; y >= 1900; y--) {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'fp-year-cell' + (y === instance.currentYear ? ' active' : '');
    cell.textContent = y;
    cell.addEventListener('click', () => {
      instance.changeYear(y);
      updateYearTrigger(instance.calendarContainer, y);
      hideCenterPanel(instance);
    });
    grid.appendChild(cell);

    if (y === instance.currentYear) activeCell = cell;
  }

  overlay.appendChild(grid);
  instance._fpCenterOpen = 'year';

  // Scroll active year into view
  if (activeCell) {
    requestAnimationFrame(() => {
      activeCell.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
  }
}

/* ─── Hide center panel ─────────────────────────────── */

function hideCenterPanel(instance) {
  const overlay = instance._fpCenterPanel;
  if (!overlay) return;
  overlay.style.display = 'none';
  instance._fpCenterOpen = null;
}

/* ─── Build month trigger button ───────────────────── */

function buildMonthTrigger(instance) {
  const container    = instance.calendarContainer;
  const nativeSelect = container.querySelector('.flatpickr-monthDropdown-months');
  if (!nativeSelect) return;

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'fp-month-trigger';
  trigger.setAttribute('aria-haspopup', 'true');
  trigger.innerHTML = `
    <span class="fp-month-label">${MONTH_NAMES[instance.currentMonth]}</span>
    <svg class="fp-chevron" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="1 1 5 5 9 1"/>
    </svg>`;

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (instance._fpCenterOpen === 'month') {
      hideCenterPanel(instance);
    } else {
      showMonthGrid(instance);
    }
  });

  nativeSelect.replaceWith(trigger);
}

/* ─── Build year trigger button ─────────────────────── */

function buildYearTrigger(instance, config) {
  const container  = instance.calendarContainer;
  const numWrapper = container.querySelector('.numInputWrapper');
  if (!numWrapper) return;

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'fp-year-trigger';
  trigger.setAttribute('aria-haspopup', 'true');
  trigger.innerHTML = `
    <span class="fp-year-label">${instance.currentYear}</span>
    <svg class="fp-chevron" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="1 1 5 5 9 1"/>
    </svg>`;

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (instance._fpCenterOpen === 'year') {
      hideCenterPanel(instance);
    } else {
      showYearGrid(instance);
    }
  });

  numWrapper.replaceWith(trigger);
}

/* ─── Sync trigger labels ───────────────────────────── */

function updateMonthTrigger(container, monthIndex) {
  const label = container.querySelector('.fp-month-label');
  if (label) label.textContent = MONTH_NAMES[monthIndex];
}

function updateYearTrigger(container, year) {
  const label = container.querySelector('.fp-year-label');
  if (label) label.textContent = year;
}

function syncAllTriggers(instance) {
  const container = instance.calendarContainer;
  updateYearTrigger(container, instance.currentYear);
  updateMonthTrigger(container, instance.currentMonth);
}