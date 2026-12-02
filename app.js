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
  cost.addEventListener('change', calculate); margin.addEventListener('input', calculate); calculate();
  const demos = {
    furniture: { title: 'FORMA / мебель на заказ', text: 'Услуги, каталог, портфолио, цены по комплектации и путь к расчёту.', image: 'assets/furniture.webp', alt: 'Демонстрационная концепция мебельной мастерской' },
    auto: { title: 'DETAIL / автодетейлинг', text: 'Перечень работ, ориентиры стоимости, фото процесса и удобный следующий шаг — запись на осмотр.', image: 'assets/auto.webp', alt: 'Демонстрационная концепция детейлинг-студии' }
  };
  document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => {
    const data = demos[button.dataset.demo];
    document.querySelectorAll('[data-demo]').forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    document.querySelector('#case-title').textContent = data.title;
    document.querySelector('#case-text').textContent = data.text;
    const image = document.querySelector('#case-image'); image.src = data.image; image.alt = data.alt;
  }));
  const months = [
    { title: 'Актуализация услуг и цен', tasks: [['Обновить каталог до 15 позиций',4],['Согласовать новый баннер',2],['Исправить график',1],['Ответить на 5 отзывов',1]] },
    { title: 'Сезонное предложение', tasks: [['Комплект материалов акции',3],['Публикация с визуалом',2],['Баннер',2],['Уточнить график',1]] },
    { title: 'Запуск новой услуги', tasks: [['Новая услуга на двух площадках',2],['Небольшой блок сайта',3],['Публикация с визуалом',2],['Обновить цены',1]] }
  ];
  function setMonth(index) {
    const month = months[index]; document.querySelector('#month-title').textContent = month.title;
    const target = document.querySelector('#month-tasks'); target.replaceChildren();
    for (const [name, units] of month.tasks) { const row = document.createElement('div'); row.className = 'month-task'; const icon = document.createElement('i'); icon.textContent = '✓'; const label = document.createElement('b'); label.textContent = name; const amount = document.createElement('span'); amount.textContent = units + ' ед.'; row.append(icon, label, amount); target.append(row); }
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
  form.addEventListener('submit', event => { event.preventDefault(); const f = new FormData(form); draftText.value = ['Артём, добрый день! Хочу получить разбор бизнеса.', 'Компания: '+String(f.get('business')).trim(), f.get('city') ? 'Город: '+f.get('city') : '', f.get('link') ? 'Ссылка: '+f.get('link') : '', f.get('task') ? 'Задача: '+f.get('task') : ''].filter(Boolean).join('\n'); draft.hidden = false; status.textContent = 'Отправьте сообщение в привычном канале связи. Контакты будут подключены перед запуском.'; draftText.focus(); });
  document.querySelector('#copy-draft').addEventListener('click', async () => { try { await navigator.clipboard.writeText(draftText.value); status.textContent = 'Сообщение скопировано. Отправьте его в привычном канале связи.'; } catch { draftText.select(); status.textContent = 'Текст выделен. Скопируйте его вручную.'; } });
})();
