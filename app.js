(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Открыть меню');
  }));
  const cost = document.querySelector('#cost');
  const margin = document.querySelector('#margin');
  const result = document.querySelector('#result');
  function calculate() {
    const value = Number(margin.value);
    result.textContent = Number.isFinite(value) && value > 0 ? Math.ceil(Number(cost.value) / value).toLocaleString('ru-RU') : '—';
  }
  const order = document.querySelector('.calc-order');
  const syncOrder = () => { order.dataset.context = cost.selectedOptions[0].textContent; };
  cost.addEventListener('change', syncOrder); syncOrder();
  cost.addEventListener('change', calculate); margin.addEventListener('input', calculate); calculate();
  const months = [
    { title: 'Актуализация услуг и цен', tasks: [['Обновить каталог до 15 позиций',4],['Согласовать новый баннер',2],['Исправить график',1],['Ответить на 5 отзывов',1]] },
    { title: 'Сезонное предложение', tasks: [['Комплект материалов акции',3],['Публикация с визуалом',2],['Баннер',2],['Уточнить график',1]] },
    { title: 'Запуск новой услуги', tasks: [['Новая услуга на двух площадках',2],['Небольшой блок сайта',3],['Публикация с визуалом',2],['Обновить цены',1]] }
  ];
  function setMonth(index) {
    const month = months[index]; document.querySelector('#month-title').textContent = month.title;
    const target = document.querySelector('#month-tasks'); target.replaceChildren();
    for (const [name, units] of month.tasks) { const row = document.createElement('div'); row.className = 'month-task'; const icon = document.createElement('i'); icon.innerHTML = '<svg class="icon" aria-hidden="true"><use href="assets/icons.svg?v=5#check"></use></svg>'; const label = document.createElement('b'); label.textContent = name; const amount = document.createElement('span'); amount.textContent = units + ' ед.'; row.append(icon, label, amount); target.append(row); }
    document.querySelectorAll('[data-month]').forEach(b => { const active = Number(b.dataset.month) === index; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
  }
  document.querySelectorAll('[data-month]').forEach(b => b.addEventListener('click', () => setMonth(Number(b.dataset.month)))); setMonth(0);
  const dialog = document.querySelector('#audit-dialog'); const form = document.querySelector('#audit-form');
  const draft = document.querySelector('.draft'); const draftText = document.querySelector('#draft-text'); const task = document.querySelector('#task'); const status = document.querySelector('#copy-status');
  document.querySelectorAll('[data-audit]').forEach(button => button.addEventListener('click', () => {
    draft.hidden = true; if (button.dataset.context) task.value = button.dataset.context;
    if (!dialog.open) dialog.showModal(); document.querySelector('#business').focus();
  }));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
  form.addEventListener('submit', event => { event.preventDefault(); const f = new FormData(form); draftText.value = ['Артём, добрый день! Хочу получить разбор бизнеса.', 'Компания: '+String(f.get('business')).trim(), f.get('city') ? 'Город: '+f.get('city') : '', f.get('link') ? 'Ссылка: '+f.get('link') : '', f.get('task') ? 'Задача: '+f.get('task') : ''].filter(Boolean).join('\n'); draft.hidden = false; status.textContent = 'Скопируйте сообщение и отправьте его Артёму в привычном канале связи.'; draftText.focus(); });
  document.querySelector('#copy-draft').addEventListener('click', async () => { try { await navigator.clipboard.writeText(draftText.value); status.textContent = 'Сообщение скопировано. Отправьте его в привычном канале связи.'; } catch { draftText.select(); status.textContent = 'Текст выделен. Скопируйте его вручную.'; } });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('main > .section').forEach(section => {
      section.classList.add('reveal');
      observer.observe(section);
    });
  }
})();
