/* MoonFlow Student Dashboard — Data & Interactivity */

const DATA = {
  courses: [
    { name: 'Веб-разработка', progress: 85, modules: '17/20', status: 'В процессе' },
    { name: 'Python для анализа данных', progress: 72, modules: '18/25', status: 'В процессе' },
    { name: 'UI/UX Дизайн', progress: 60, modules: '12/20', status: 'В процессе' },
    { name: 'Машинное обучение', progress: 45, modules: '9/20', status: 'В процессе' },
    { name: 'Английский для IT', progress: 92, modules: '23/25', status: 'Почти готов' },
  ],

  assignments: [
    { title: 'Лабораторная: REST API', course: 'Веб-разработка', status: 'progress' },
    { title: 'Проект: Анализ датасета', course: 'Python для анализа данных', status: 'pending' },
    { title: 'Макет мобильного приложения', course: 'UI/UX Дизайн', status: 'progress' },
    { title: 'Эссе: Нейронные сети', course: 'Машинное обучение', status: 'pending' },
    { title: 'Тест: Business English', course: 'Английский для IT', status: 'done' },
  ],

  deadlines: [
    { title: 'Финальный проект — Веб', date: '28 июня 2026', daysLeft: 2, urgency: 'high' },
    { title: 'Отчёт по ML-модели', date: '1 июля 2026', daysLeft: 5, urgency: 'medium' },
    { title: 'Презентация UI/UX', date: '5 июля 2026', daysLeft: 9, urgency: 'low' },
    { title: 'Контрольная Python', date: '30 июня 2026', daysLeft: 4, urgency: 'medium' },
  ],

  achievements: [
    { icon: '🏆', title: '100% посещаемость — Март', date: '15 мар 2026' },
    { icon: '⚡', title: 'Быстрый старт — 5 уроков за день', date: '2 апр 2026' },
    { icon: '🎯', title: 'Отличник — Python модуль 3', date: '20 мая 2026' },
    { icon: '🔥', title: '7-дневная серия обучения', date: '10 июн 2026' },
  ],

  timeBreakdown: [
    { label: 'Видеолекции', hours: 12.5, max: 15 },
    { label: 'Практика', hours: 8.2, max: 15 },
    { label: 'Тесты', hours: 2.8, max: 15 },
    { label: 'Проекты', hours: 1.0, max: 15 },
  ],

  lessons: [
    { title: 'Урок 18: React Hooks', course: 'Веб-разработка', duration: '45 мин', done: false },
    { title: 'Урок 19: State Management', course: 'Веб-разработка', duration: '52 мин', done: false },
    { title: 'Урок 12: Pandas Advanced', course: 'Python для анализа данных', duration: '38 мин', done: false },
    { title: 'Урок 8: Прототипирование', course: 'UI/UX Дизайн', duration: '41 мин', done: true },
    { title: 'Урок 5: Gradient Descent', course: 'Машинное обучение', duration: '55 мин', done: false },
    { title: 'Урок 24: Tech Presentations', course: 'Английский для IT', duration: '30 мин', done: false },
  ],

  grades: [
    { course: 'Веб-разработка', assignment: 'Лабораторная: HTML/CSS', score: 92, date: '20 июн 2026', status: 'Проверено' },
    { course: 'Python для анализа данных', assignment: 'Тест: NumPy', score: 87, date: '18 июн 2026', status: 'Проверено' },
    { course: 'UI/UX Дизайн', assignment: 'Wireframes', score: 95, date: '15 июн 2026', status: 'Проверено' },
    { course: 'Машинное обучение', assignment: 'Квиз: Основы ML', score: 78, date: '12 июн 2026', status: 'Проверено' },
    { course: 'Английский для IT', assignment: 'Writing Task', score: 88, date: '10 июн 2026', status: 'Проверено' },
    { course: 'Веб-разработка', assignment: 'JavaScript Basics', score: 90, date: '5 июн 2026', status: 'Проверено' },
  ],

  chartWeek: {
    labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    hours: [3.2, 4.1, 2.8, 5.0, 3.5, 4.2, 1.7],
    tasks: [2, 3, 1, 4, 2, 3, 1],
  },

  chartMonth: {
    labels: ['Нед 1', 'Нед 2', 'Нед 3', 'Нед 4'],
    hours: [18.5, 22.3, 20.1, 24.5],
    tasks: [8, 12, 10, 14],
  },
};

const STATUS_LABELS = {
  progress: 'В работе',
  pending: 'Не начато',
  done: 'Сдано',
};

const URGENCY_LABELS = {
  high: 'Срочно',
  medium: 'Скоро',
  low: 'Есть время',
};

/* ── Render Functions ── */

function renderCourses() {
  const list = document.getElementById('course-list');
  list.innerHTML = DATA.courses.map(c => `
    <li class="course-item">
      <div class="course-item__header">
        <span class="course-item__name">${c.name}</span>
        <span class="course-item__pct">${c.progress}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-bar__fill" style="width: ${c.progress}%"></div>
      </div>
      <div class="course-item__meta">
        <span>${c.modules} модулей</span>
        <span>${c.status}</span>
      </div>
    </li>
  `).join('');
}

function renderAssignments() {
  const list = document.getElementById('assignment-list');
  list.innerHTML = DATA.assignments.map(a => `
    <li class="assignment-item">
      <div class="assignment-item__icon">📝</div>
      <div class="assignment-item__info">
        <div class="assignment-item__title">${a.title}</div>
        <div class="assignment-item__course">${a.course}</div>
      </div>
      <span class="assignment-item__status status--${a.status}">${STATUS_LABELS[a.status]}</span>
    </li>
  `).join('');
}

function renderDeadlines() {
  const list = document.getElementById('deadline-list');
  list.innerHTML = DATA.deadlines.map(d => `
    <li class="deadline-item">
      <div class="deadline-item__icon">⏰</div>
      <div class="deadline-item__info">
        <div class="deadline-item__title">${d.title}</div>
        <div class="deadline-item__date">${d.date} · через ${d.daysLeft} дн.</div>
      </div>
      <span class="deadline-item__urgency urgency--${d.urgency}">${URGENCY_LABELS[d.urgency]}</span>
    </li>
  `).join('');
}

function renderAchievements() {
  const list = document.getElementById('achievement-list');
  list.innerHTML = DATA.achievements.map(a => `
    <li class="achievement-item">
      <div class="achievement-item__badge">${a.icon}</div>
      <div>
        <div class="achievement-item__title">${a.title}</div>
        <div class="achievement-item__date">${a.date}</div>
      </div>
    </li>
  `).join('');
}

function renderTimeBreakdown() {
  const container = document.getElementById('time-breakdown');
  container.innerHTML = DATA.timeBreakdown.map(t => `
    <div class="time-row">
      <span class="time-row__label">${t.label}</span>
      <div class="time-row__bar-wrap">
        <div class="time-row__bar" style="width: ${(t.hours / t.max) * 100}%"></div>
      </div>
      <span class="time-row__value">${t.hours}ч</span>
    </div>
  `).join('');
}

function renderLessonsModal() {
  const list = document.getElementById('lessons-modal-list');
  list.innerHTML = DATA.lessons.map(l => `
    <li class="modal-list__item">
      <div class="modal-list__item-info">
        <h4>${l.title}</h4>
        <span>${l.course} · ${l.duration}</span>
      </div>
      <button class="btn btn--sm ${l.done ? 'btn--ghost' : 'btn--primary'}" data-lesson-start>
        ${l.done ? '✓ Пройден' : 'Начать'}
      </button>
    </li>
  `).join('');
}

function renderGradesModal() {
  const avg = Math.round(DATA.grades.reduce((s, g) => s + g.score, 0) / DATA.grades.length);
  const best = Math.max(...DATA.grades.map(g => g.score));

  document.getElementById('grades-summary').innerHTML = `
    <div class="grade-card">
      <div class="grade-card__value">${avg}</div>
      <div class="grade-card__label">Средний балл</div>
    </div>
    <div class="grade-card">
      <div class="grade-card__value">${best}</div>
      <div class="grade-card__label">Лучший результат</div>
    </div>
    <div class="grade-card">
      <div class="grade-card__value">${DATA.grades.length}</div>
      <div class="grade-card__label">Оценок получено</div>
    </div>
  `;

  document.getElementById('grades-table-body').innerHTML = DATA.grades.map(g => {
    const cls = g.score >= 90 ? 'high' : g.score >= 80 ? 'mid' : 'low';
    return `
      <tr>
        <td>${g.course}</td>
        <td>${g.assignment}</td>
        <td><span class="grade-score grade-score--${cls}">${g.score}</span></td>
        <td>${g.date}</td>
        <td><span class="badge badge--success">${g.status}</span></td>
      </tr>
    `;
  }).join('');
}

function populateSubmitForm() {
  const courseSelect = document.getElementById('submit-course');
  const assignmentSelect = document.getElementById('submit-assignment');

  courseSelect.innerHTML = DATA.courses.map(c =>
    `<option value="${c.name}">${c.name}</option>`
  ).join('');

  function updateAssignments() {
    const course = courseSelect.value;
    const filtered = DATA.assignments.filter(a => a.course === course && a.status !== 'done');
    assignmentSelect.innerHTML = filtered.length
      ? filtered.map(a => `<option value="${a.title}">${a.title}</option>`).join('')
      : '<option value="">Нет активных заданий</option>';
  }

  courseSelect.addEventListener('change', updateAssignments);
  updateAssignments();
}

/* ── Chart ── */

function drawChart(period) {
  const canvas = document.getElementById('performance-chart');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = rect.width;
  const h = 240;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  ctx.scale(dpr, dpr);

  const data = period === 'week' ? DATA.chartWeek : DATA.chartMonth;
  const padding = { top: 20, right: 20, bottom: 40, left: 48 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;

  ctx.clearRect(0, 0, w, h);

  const maxHours = Math.max(...data.hours) * 1.2;
  const maxTasks = Math.max(...data.tasks) * 1.2;
  const barCount = data.labels.length;
  const groupWidth = chartW / barCount;
  const barWidth = groupWidth * 0.3;
  const gap = groupWidth * 0.08;

  // Grid lines
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding.top + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(w - padding.right, y);
    ctx.stroke();

    const val = Math.round(maxHours - (maxHours / 4) * i);
    ctx.fillStyle = '#8b95a8';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(val + 'ч', padding.left - 8, y + 4);
  }

  // Bars
  data.labels.forEach((label, i) => {
    const x = padding.left + groupWidth * i + groupWidth * 0.15;

    const hoursH = (data.hours[i] / maxHours) * chartH;
    const tasksH = (data.tasks[i] / maxTasks) * chartH;

    // Hours bar
    const grad1 = ctx.createLinearGradient(x, padding.top + chartH - hoursH, x, padding.top + chartH);
    grad1.addColorStop(0, '#4d7cff');
    grad1.addColorStop(1, 'rgba(77, 124, 255, 0.3)');
    ctx.fillStyle = grad1;
    ctx.shadowColor = 'rgba(77, 124, 255, 0.5)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.roundRect(x, padding.top + chartH - hoursH, barWidth, hoursH, [4, 4, 0, 0]);
    ctx.fill();

    // Tasks bar
    ctx.shadowColor = 'rgba(0, 229, 255, 0.5)';
    const grad2 = ctx.createLinearGradient(x + barWidth + gap, padding.top + chartH - tasksH, x + barWidth + gap, padding.top + chartH);
    grad2.addColorStop(0, '#00e5ff');
    grad2.addColorStop(1, 'rgba(0, 229, 255, 0.3)');
    ctx.fillStyle = grad2;
    ctx.beginPath();
    ctx.roundRect(x + barWidth + gap, padding.top + chartH - tasksH, barWidth, tasksH, [4, 4, 0, 0]);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Label
    ctx.fillStyle = '#a8b0c0';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + barWidth + gap / 2, h - padding.bottom + 20);
  });
}

/* ── Modals ── */

function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('modal--open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('modal--open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initModals() {
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      if (action === 'lessons') openModal('modal-lessons');
      if (action === 'submit') {
        document.getElementById('submit-toast').hidden = true;
        openModal('modal-submit');
      }
      if (action === 'grades') openModal('modal-grades');
    });
  });

  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', () => {
      closeModal(el.closest('.modal'));
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal--open').forEach(closeModal);
    }
  });
}

/* ── Chart Toggle ── */

function initChartToggle() {
  const toggle = document.getElementById('chart-toggle');
  toggle.addEventListener('click', e => {
    const btn = e.target.closest('.toggle-btn');
    if (!btn) return;
    toggle.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('toggle-btn--active'));
    btn.classList.add('toggle-btn--active');
    drawChart(btn.dataset.period);
  });
}

/* ── Submit Form ── */

function initSubmitForm() {
  document.getElementById('submit-btn').addEventListener('click', () => {
    const course = document.getElementById('submit-course').value;
    const assignment = document.getElementById('submit-assignment').value;
    if (!course || !assignment) return;

    const toast = document.getElementById('submit-toast');
    toast.hidden = false;

    const item = DATA.assignments.find(a => a.title === assignment);
    if (item) item.status = 'done';

    renderAssignments();
    setTimeout(() => { toast.hidden = true; }, 4000);
  });
}

/* ── Chat ── */

function initChat() {
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const container = document.getElementById('chat-messages');
  const toggle = document.getElementById('chat-toggle');
  const panel = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  let isOpen = false;

  const responses = [
    { tags: ['Статус: Активен', 'Курс: Общий'], text: 'Ваш прогресс на отличном уровне! Продолжайте в том же темпе — до конца семестра осталось 3 ключевых задания.' },
    { tags: ['Дедлайн: 28 июня', 'Wrapping: management'], text: 'Ближайший дедлайн — финальный проект по веб-разработке. Рекомендую выделить 2 часа сегодня.' },
    { tags: ['Оценка: 87/100'], text: 'Средний балл по всем курсам — 88. Вы входите в топ-15% группы.' },
  ];
  let responseIdx = 0;

  function openChat() {
    isOpen = true;
    panel.classList.add('chat-widget__panel--open');
    panel.setAttribute('aria-hidden', 'false');
    toggle.classList.add('chat-widget__toggle--active');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Закрыть AI-ассистента');
    setTimeout(() => input.focus(), 300);
  }

  function closeChat() {
    isOpen = false;
    panel.classList.remove('chat-widget__panel--open');
    panel.setAttribute('aria-hidden', 'true');
    toggle.classList.remove('chat-widget__toggle--active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть AI-ассистента');
  }

  function toggleChat() {
    if (isOpen) closeChat();
    else openChat();
  }

  toggle.addEventListener('click', toggleChat);
  closeBtn.addEventListener('click', closeChat);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) closeChat();
  });

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    container.insertAdjacentHTML('beforeend', `
      <div class="chat-bubble chat-bubble--user">
        <p>${escapeHtml(text)}</p>
        <span class="chat-bubble__time">${time}</span>
      </div>
    `);

    input.value = '';

    setTimeout(() => {
      const resp = responses[responseIdx % responses.length];
      responseIdx++;
      const tagsHtml = resp.tags.map(t => `<span class="chat-tag">${t}</span>`).join('');
      container.insertAdjacentHTML('beforeend', `
        <div class="chat-bubble chat-bubble--bot">
          <div class="chat-tags">${tagsHtml}</div>
          <p>${resp.text}</p>
          <span class="chat-bubble__time">${time}</span>
        </div>
      `);
      container.scrollTop = container.scrollHeight;
    }, 800);

    container.scrollTop = container.scrollHeight;
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ── Animate metrics on load ── */

function animateValue(el, target, suffix = '') {
  const isPercent = suffix === '%';
  const isHours = suffix === 'ч';
  const num = parseFloat(target);
  let current = 0;
  const steps = 40;
  const increment = num / steps;
  const timer = setInterval(() => {
    current += increment;
    if (current >= num) {
      current = num;
      clearInterval(timer);
    }
    if (isPercent) el.textContent = Math.round(current) + '%';
    else if (isHours) el.textContent = current.toFixed(1) + 'ч';
    else el.textContent = Math.round(current) + suffix;
  }, 30);
}

/* ── Init ── */

function init() {
  renderCourses();
  renderAssignments();
  renderDeadlines();
  renderAchievements();
  renderTimeBreakdown();
  renderLessonsModal();
  renderGradesModal();
  populateSubmitForm();
  initModals();
  initChartToggle();
  initSubmitForm();
  initChat();

  drawChart('week');

  animateValue(document.getElementById('metric-progress'), 72, '%');
  animateValue(document.getElementById('metric-courses'), 5, '');
  animateValue(document.getElementById('metric-hours'), 24.5, 'ч');

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const active = document.querySelector('.toggle-btn--active');
      drawChart(active ? active.dataset.period : 'week');
    }, 200);
  });
}

document.addEventListener('DOMContentLoaded', init);
