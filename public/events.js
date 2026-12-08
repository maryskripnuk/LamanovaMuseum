const museum = 'Нижний Новгород, Сергиевская, 8';
const schedule = 'https://lamanovamuseumnn.ru/schedule';
const slots = (month, days, time) => days.map(day => month + '-' + day + 'T' + time);
const program = [
  {
    id: 'jacket', title: 'Пиджак с приветом', type: 'Музейная программа',
    image: 'assets/event-jacket.jpg', duration: '90 минут',
    about: 'Интерактивный квиз о моде. Вспоминаем историю костюма и разгадываем, что детали одежды могут рассказать о своей эпохе.',
    dates: [...slots('2026-12', ['03', '10', '17', '24'], '18:00'), ...slots('2027-01', ['05', '09'], '15:30')],
    demoPrice: 750, tickets: 'event/4301800/'
  },
  {
    id: 'fashion-stories', title: 'Модные истории', type: 'Экскурсия',
    image: 'assets/event-fashion.jpg', duration: '60 минут',
    about: 'Экскурсия с хранителем музея. Узнаем, как одежда из собрания связана с людьми и повседневной жизнью своего времени.',
    dates: [...slots('2026-12', ['05', '12', '19', '26'], '15:30'), '2027-01-05T12:00', '2027-01-09T15:30'],
    demoPrice: 750, tickets: 'event/4301868/'
  },
  {
    id: 'bead-earrings', title: 'Бисерные серьги', type: 'Мастер-класс',
    image: 'assets/event-beads.jpg',
    about: 'Мастер-класс по бисероплетению. Знакомимся с техникой и собираем серьги из бисера.',
    dates: ['2026-12-12T12:00'], demoPrice: 3000
  },
  {
    id: 'block-printing', title: 'Набойка на ткани', type: 'Мастер-класс',
    image: 'assets/event-print.jpg', duration: '90 минут',
    about: 'Знакомимся с набойкой и пробуем перенести повторяющийся узор на ткань с помощью печатной формы.',
    dates: [...slots('2026-12', ['05', '19', '26'], '13:00'), '2027-01-09T13:00'],
    demoPrice: 1500, tickets: 'event/4301841/'
  },
  {
    id: 'russian-chanel', title: 'Русская Шанель', type: 'Спектакль',
    image: 'assets/event-fashion.jpg',
    about: 'Камерный подиумный спектакль о Надежде Ламановой.',
    dates: ['2026-11-26T18:00'], place: 'ДЕКАРТ, Нижний Новгород, Большая Покровская, 18'
  },
  {
    id: 'fashion-lecture', title: 'Русская мода и Париж', type: 'Лекция',
    image: 'assets/ref-lamanova-designs.jpg', duration: '90 минут',
    about: 'Как русский костюм повлиял на европейскую моду. Лекция и вопросы по материалам музея.',
    dates: ['2026-11-28T18:30'], example: true
  },
  {
    id: 'tailors-table', title: 'За столом портного', type: 'Экскурсия',
    image: 'assets/sewing-machine.jpg', dates: ['2026-12-20T14:00'], demoPrice: 750, preview: true,
    about: 'Экскурсия об инструментах портного: от ножниц для раскроя до домашних швейных машин.'
  },
  {
    id: 'costume-drawing', title: 'Как рисуют костюм', type: 'Мастер-класс',
    image: 'assets/ref-lamanova-designs.jpg', dates: ['2026-12-23T18:30'], demoPrice: 1200, preview: true,
    about: 'Знакомимся с модным рисунком и пробуем передать силуэт, фактуру ткани и детали костюма в эскизе.'
  },
  {
    id: 'evening-dress', title: 'Линия силуэта', type: 'Лекция',
    image: 'assets/ref-evening-dress.jpg', dates: ['2026-12-27T16:00'], demoPrice: 650, preview: true,
    about: 'Лекция о том, как крой, ткань и посадка меняли силуэты одежды в разные эпохи.'
  },
  {
    id: 'wardrobe-stories', title: 'Из чего складывается наряд', type: 'Музейная программа',
    image: 'assets/e2-epanechka.jpg', dates: ['2027-01-12T15:00'], demoPrice: 900, preview: true,
    about: 'Разбираем музейные предметы и смотрим, как украшения и аксессуары меняют образ.'
  },
  {
    id: 'silhouette-gallery', title: 'Платье в движении', type: 'Выставка',
    image: 'assets/ref-dress.jpg', dates: ['2027-01-16T13:00'], demoPrice: 500, preview: true,
    about: 'Подборка платьев и эскизов о связи кроя, ткани и движения.'
  }
];
const main = document.querySelector('#events');
const menu = document.querySelector('#menuToggle');
const mobileNav = document.querySelector('#mobileNav');
function setMenu(open) {
  mobileNav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const params = new URLSearchParams(location.search);
const moscowClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Moscow', dateStyle: 'short', timeStyle: 'short'
});
const currentMoscowTime = () => moscowClock.format(new Date()).replace(' ', 'T');
const moscowNow = currentMoscowTime();
const today = moscowNow.slice(0, 10);
const endOfWeek = new Date(today + 'T00:00:00Z');
endOfWeek.setUTCDate(endOfWeek.getUTCDate() + 6);
const weekEnd = endOfWeek.toISOString().slice(0, 10);
const dateFormat = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'long', timeZone:'UTC'});
const monthFormat = new Intl.DateTimeFormat('ru-RU', {month:'long', year:'numeric', timeZone:'UTC'});
const formatDate = date => dateFormat.format(new Date(date.slice(0, 10) + 'T12:00:00Z'));
const dateTime = date => formatDate(date) + ', ' + date.slice(11);
const dateYear = date => formatDate(date) + ' ' + date.slice(0, 4) + ', ' + date.slice(11);
const money = amount => new Intl.NumberFormat('ru-RU').format(amount) + ' ₽';
const future = date => date > currentMoscowTime();
const eventLink = (event, date) => 'events.html?event=' + event.id + (date ? '&session=' + encodeURIComponent(date) : '');
const image = event => `<figure class="photo"><img src="${event.image}" alt=""></figure>`;
const arrow = '<span class="link-arrow" aria-hidden="true">↗</span>';
const demoNote = 'Демонстрационная запись. Стоимость указана для примера, списания и отправки письма не будет.';

function showListing() {
  const types = [...new Set(program.map(event => event.type))].sort((a, b) => a.localeCompare(b, 'ru'));
  const months = [...new Set(program.flatMap(event => event.dates.map(date => date.slice(0, 7))))].sort();
  const periods = [
    ['upcoming', 'Ближайшие'], ['week', 'На 7 дней'],
    ...months.map(month => [month, monthFormat.format(new Date(month + '-01T12:00:00Z'))]),
    ['past', 'Прошедшие'], ['all', 'Все даты']
  ];
  let type = types.includes(params.get('type')) ? params.get('type') : '';
  let period = periods.some(([key]) => key === params.get('period')) ? params.get('period') : 'upcoming';
  main.innerHTML = `
    <a class="crumb" href="index.old-reference.html">← Главная</a>
    <div class="heading"><h1>СОБЫТИЯ</h1><p>Экскурсии, мастер-классы и встречи в Музее Ламановой</p></div>
    <div class="filters">
      <details class="filter-group">
        <summary><span>Формат</span><strong id="active-format"></strong><i aria-hidden="true"></i></summary>
        <div class="filter-options" role="group" aria-label="Формат события">${['', ...types].map(value =>
          `<button class="filter-option" type="button" data-format="${value}" aria-pressed="${value === type}">${value || 'Все форматы'}</button>`
        ).join('')}</div>
      </details>
      <details class="filter-group">
        <summary><span>Период</span><strong id="active-period"></strong><i aria-hidden="true"></i></summary>
        <div class="filter-options" role="group" aria-label="Период событий">${periods.map(([key, label]) =>
          `<button class="filter-option" type="button" data-period="${key}" aria-pressed="${key === period}">${label}</button>`
        ).join('')}</div>
      </details>
      <p class="result" id="result" role="status"></p>
    </div>
    <div class="list" id="list"></div>`;

  const formats = [...main.querySelectorAll('[data-format]')];
  const dates = [...main.querySelectorAll('[data-period]')];
  const list = main.querySelector('#list');
  const disclosures = [...main.querySelectorAll('.filter-group')];
  disclosures.forEach(panel => {
    panel.addEventListener('toggle', () => {
      if (panel.open) disclosures.filter(other => other !== panel).forEach(other => other.open = false);
    });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && panel.open) {
        panel.open = false;
        panel.querySelector('summary').focus();
      }
    });
  });

  function draw() {

    main.querySelector('#active-format').textContent = type || 'Все форматы';
    main.querySelector('#active-period').textContent = periods.find(([key]) => key === period)[1];
    const matchesDate = date => {
      if (period === 'all') return true;
      if (period === 'past') return !future(date);
      if (period === 'week') return future(date) && date.slice(0, 10) <= weekEnd;
      if (period === 'upcoming') return future(date);
      return date.startsWith(period);
    };
    const matches = program.filter(event => !type || event.type === type).map(event => {
      const dates = event.dates.filter(matchesDate);
      const upcoming = dates.filter(future);
      return {event, date: upcoming[0] || dates.at(-1), dates: upcoming.length ? upcoming : dates};
    }).filter(row => row.date).sort((a, b) => {
      if (future(a.date) !== future(b.date)) return future(a.date) ? -1 : 1;
      return future(a.date) ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    });
    main.querySelector('#result').textContent = 'Событий: ' + matches.length;
    list.innerHTML = matches.map(({event, date, dates}) => {
      const label = future(date) ? 'Записаться' : 'Подробнее';
      return `<article class="event-row">
        <a class="event-row-layout" href="${eventLink(event, date)}">
          <div class="event-row-title"><h2>${event.title}</h2><p>${event.type}</p></div>
          <div class="event-row-dates">${dates.slice(0, 3).map(session =>
            `<time datetime="${session}+03:00">${dateTime(session)}</time>`).join('')}
            ${dates.length > 3 ? `<span>Ещё сеансов: ${dates.length - 3}</span>` : ''}
          </div>
          ${image(event)}
          <div class="event-row-end">
            ${future(date) && event.demoPrice != null ? `<span class="event-row-price">${money(event.demoPrice)}</span>` : ''}
            <span class="event-row-action">${label}${arrow}</span>
          </div>
        </a>
      </article>`;
    }).join('') || '<p class="empty">На этот период событий выбранного формата нет. <button class="plain-link" type="button" id="reset">Показать все события</button></p>';
    list.querySelector('#reset')?.addEventListener('click', () => {
      type = '';
      period = 'all';
      update();
      formats[0].closest('details').querySelector('summary').focus();
    });
  }

  function update() {
    formats.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.format === type)));
    dates.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.period === period)));
    const state = new URLSearchParams();
    if (type) state.set('type', type);
    if (period !== 'upcoming') state.set('period', period);
    try {
      history.replaceState(null, '', 'events.html' + (state.size ? '?' + state : ''));
    } catch (error) {
      // Some browsers restrict changing the URL of a locally opened file.
      if (location.protocol !== 'file:') throw error;
    }
    draw();
  }
  formats.forEach(button => button.addEventListener('click', () => {
    type = button.dataset.format;
    update();
    const panel = button.closest('details');
    panel.open = false;
    panel.querySelector('summary').focus();
  }));
  dates.forEach(button => button.addEventListener('click', () => {
    period = button.dataset.period;
    update();
    const panel = button.closest('details');
    panel.open = false;
    panel.querySelector('summary').focus();
  }));
  draw();
}

function showEvent(event) {
  document.title = event.title + ' · Музей Ламановой';
  const available = event.dates.filter(future);
  const selected = available.includes(params.get('session')) ? params.get('session') : available[0];
  const next = selected || event.dates.at(-1);
  const requestedSession = params.get('session');
  const archiveParams = new URLSearchParams(params.get('from') || '');
  const archiveReturn = /^[a-z-]+$/.test(archiveParams.get('object') || '') ? 'archive.html?' + archiveParams : '';
  const place = event.place || museum;
  main.innerHTML = `
    <div class="detail-crumbs">
      ${archiveReturn ? `<a class="crumb" href="${archiveReturn}">← К экспонату</a>` : ''}
      <a class="crumb" href="events.html">${archiveReturn ? 'Все события' : '← Все события'}</a>
    </div>
    <article>
      <div class="detail">
        ${image(event)}
        <div>
          <p class="meta">${[event.type, event.duration, (event.example || event.preview) && 'Демособытие'].filter(Boolean).join(' · ')}</p>
          <div class="detail-heading-line"><h1>${event.title}</h1>${shareButton(eventLink(event))}</div>
          <p>${event.about}</p>
          <time id="event-time" datetime="${next}+03:00">${dateYear(next)}${future(next) ? '' : ' · прошедший сеанс'}</time>
          <p class="muted">${place}</p>
          ${selected ? '<a class="action" href="#booking">К билетам <span class="action-arrow" aria-hidden="true">↓</span></a>' : ''}
        </div>
      </div>
      <section class="booking" id="booking" aria-labelledby="booking-title">
        <div>
          <h2 id="booking-title">${selected ? 'Билеты и запись' : 'Событие завершилось'}</h2>
          ${selected ? `<p class="muted">${demoNote}</p>
            ${event.preview ? '' : `<div class="booking-links">
              <a href="${schedule}">Расписание музея ↗</a>
            </div>`}`
          : '<a href="events.html">Посмотреть ближайшие события ↗</a>'}
        </div>
        ${selected ? `<form id="session-form">
          <p id="session-feedback" class="booking-feedback" role="status" ${requestedSession && requestedSession !== selected ? '' : 'hidden'}>${requestedSession && requestedSession !== selected ? 'Этот сеанс недоступен. Выберите другую дату.' : ''}</p>
          <label>Дата и время<select id="session">${available.map(date =>
            `<option value="${date}" ${date === selected ? 'selected' : ''}>${dateYear(date)}</option>`).join('')}</select></label>
          <p class="total"><span>Билет в демоверсии</span><strong>${money(event.demoPrice)}</strong></p>
          <button class="action" type="submit">Оформить <span class="action-arrow" aria-hidden="true">↗</span></button>
        </form>` : ''}
      </section>
    </article>
    ${selected ? `<dialog aria-labelledby="dialog-title"><div class="dialog-sheet">
      <div class="dialog-top"><h2 id="dialog-title">Оформление билета</h2><button class="close" type="button" aria-label="Закрыть">×</button></div>
      <form id="checkout" autocomplete="off" novalidate>
        <p id="order-session" class="muted"></p>
        <label>Количество билетов<select id="qty"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
        <label>Имя<input id="ticket-name" required maxlength="80" placeholder="Пример: Анна" aria-describedby="ticket-name-error"><small id="ticket-name-error" class="field-error" hidden></small></label>
        <label>Эл. почта для билета<input id="ticket-email" type="email" required maxlength="254" placeholder="anna@example.com" aria-describedby="ticket-email-error"><small id="ticket-email-error" class="field-error" hidden></small></label>
        <p class="muted">Для проверки формы используйте вымышленные данные.</p>
        <p class="total"><span>Итого</span><output id="total" for="qty" aria-live="polite"></output></p>
        <button class="action" type="submit">Перейти к оплате <span class="action-arrow" aria-hidden="true">↗</span></button>
      </form>
      <form id="payment" hidden novalidate>
        <p class="meta">Шаг 2 из 2</p>
        <p class="order-summary" id="payment-summary"></p>
        <div class="payment-methods">
          <div class="payment-card">
            <label>Тестовый номер<input id="card-number" aria-describedby="card-number-error" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" pattern="4242 ?4242 ?4242 ?4242" maxlength="19" required title="Введите тестовый номер 4242 4242 4242 4242"><small id="card-number-error" class="field-error" hidden></small></label>
            <div class="payment-fields">
              <label>Срок действия<input id="card-date" aria-describedby="card-date-error" inputmode="numeric" autocomplete="off" placeholder="12/30" pattern="12/?30" maxlength="5" required title="Введите тестовый срок 12/30"><small id="card-date-error" class="field-error" hidden></small></label>
              <label>CVC<input id="card-cvc" aria-describedby="card-cvc-error" inputmode="numeric" autocomplete="off" placeholder="000" pattern="000" maxlength="3" required title="Введите тестовый CVC 000"><small id="card-cvc-error" class="field-error" hidden></small></label>
            </div>
          </div>
          <figure class="payment-qr">
            <img width="112" height="112" src="assets/payment-qr.png" alt="QR-код демооплаты">
            <figcaption>Демо-QR</figcaption>
          </figure>
        </div>
        <p class="muted">Введите тестовые данные из подсказок. Списания и отправки письма не будет.</p>
        <label class="payment-test"><input type="checkbox" id="simulate-error"> Проверить отказ оплаты</label>
        <button class="action" type="submit" id="pay-button"><span id="pay-label">Оплатить</span> <span class="action-arrow" aria-hidden="true">↗</span></button>
        <button class="plain-link" type="button" id="payment-back">← К данным записи</button>
      </form>
      <div class="ticket" id="ticket" hidden>
        <p id="payment-result" role="status"></p>
        <button class="action" type="button" id="payment-retry" hidden>Попробовать снова <span class="action-arrow" aria-hidden="true">↗</span></button>
        <a class="action" href="events.html" id="payment-done">К афише <span class="action-arrow" aria-hidden="true">↗</span></a>
      </div>
    </div></dialog>` : ''}`;

  if (!selected) return;
  const dialog = main.querySelector('dialog');
  const checkout = main.querySelector('#checkout');
  const payment = main.querySelector('#payment');
  const ticket = main.querySelector('#ticket');
  const quantity = main.querySelector('#qty');
  const session = main.querySelector('#session');
  const title = main.querySelector('#dialog-title');
  const simulateError = main.querySelector('#simulate-error');
  const retry = main.querySelector('#payment-retry');
  const done = main.querySelector('#payment-done');
  const total = () => main.querySelector('#total').value = money(event.demoPrice * Number(quantity.value));

  const sessionFeedback = main.querySelector('#session-feedback');
  const sessionTime = main.querySelector('#event-time');
  const fieldMessages = {
    'ticket-name':'Введите имя.',
    'ticket-email':'Введите адрес в формате anna@example.com.',
    'card-number':'Введите тестовый номер 4242 4242 4242 4242.',
    'card-date':'Введите тестовый срок 12/30.',
    'card-cvc':'Введите тестовый CVC 000.'
  };
  function fieldError(field, message) {
    const error = main.querySelector('#' + field.id + '-error');
    field.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
    error.hidden = !message;
  }
  function validateFields(form) {
    const fields = [...form.querySelectorAll('input[required]')];
    const invalid = fields.filter(field => !field.validity.valid || !field.value.trim());
    for (const field of fields) fieldError(field, invalid.includes(field) ? fieldMessages[field.id] : '');
    invalid[0]?.focus();
    return !invalid.length;
  }
  for (const field of dialog.querySelectorAll('input[required]')) {
    field.addEventListener('input', () => fieldError(field,''));
  }
  function checkSession() {
    if (event.dates.includes(session.value) && future(session.value)) return true;
    if (dialog.open) dialog.close();
    for (const option of session.options) option.disabled = !future(option.value);
    const availableOption = [...session.options].find(option => !option.disabled);
    if (availableOption) {
      session.value = availableOption.value;
      session.dispatchEvent(new Event('change'));
    } else {
      main.querySelector('#session-form button').disabled = true;
    }
    sessionFeedback.textContent = availableOption
      ? 'Этот сеанс уже начался. Выберите другое время.'
      : 'Свободных для записи сеансов больше нет.';
    sessionFeedback.hidden = false;
    session.focus();
    return false;
  }
  session.addEventListener('change', () => {
    sessionFeedback.hidden = true;
    sessionTime.dateTime = session.value + '+03:00';
    sessionTime.textContent = dateYear(session.value);
  });
  main.querySelector('#session-form').addEventListener('submit', formEvent => {
    formEvent.preventDefault();
    if (!checkSession()) return;
    for (const field of dialog.querySelectorAll('input[required]')) fieldError(field,'');
    checkout.reset();
    payment.reset();
    total();
    title.textContent = 'Оформление билета';
    main.querySelector('#order-session').textContent = event.title + ' · ' + dateYear(session.value);
    ticket.hidden = true;
    payment.hidden = true;
    checkout.hidden = false;
    dialog.showModal();
  });
  quantity.addEventListener('change', total);
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    checkout.reset();
    payment.reset();
    main.querySelector('#session-form button:not(:disabled)')?.focus();
  });
  checkout.addEventListener('submit', formEvent => {
    formEvent.preventDefault();
    if (!checkSession() || !validateFields(checkout)) return;
    title.textContent = 'Тестовая оплата';
    const amount = money(event.demoPrice * Number(quantity.value));
    main.querySelector('#payment-summary').textContent =
      event.title + ' · ' + dateYear(session.value) + ' · Билетов: ' + quantity.value + ' · ' + amount;
    main.querySelector('#pay-label').textContent = 'Оплатить ' + amount;
    checkout.hidden = true;
    payment.hidden = false;
    main.querySelector('#pay-button').focus();
  });
  main.querySelector('#payment-back').addEventListener('click', () => {
    title.textContent = 'Оформление билета';
    payment.hidden = true;
    checkout.hidden = false;
    checkout.querySelector('button').focus();
  });
  payment.addEventListener('submit', formEvent => {
    formEvent.preventDefault();
    if (!checkSession() || !validateFields(payment)) return;
    const declined = simulateError.checked;
    title.textContent = declined ? 'Оплата не прошла' : 'Тестовая оплата прошла';
    const email = main.querySelector('#ticket-email').value;
    main.querySelector('#payment-result').textContent = declined
      ? 'Тестовый платёж отклонён. Можно повторить попытку с теми же данными.'
      : 'В рабочей версии билет придёт на ' + email + '. Это демонстрация, письмо не отправлено.';
    retry.hidden = !declined;
    done.hidden = declined;
    payment.hidden = true;
    ticket.hidden = false;
    (declined ? retry : done).focus();
  });
  retry.addEventListener('click', () => {
    simulateError.checked = false;
    title.textContent = 'Оплата записи';
    ticket.hidden = true;
    payment.hidden = false;
    main.querySelector('#pay-button').focus();
  });
}

function bindListingImagePreview() {
  const list = main.querySelector('#list');
  const canPreview = matchMedia('(min-width:851px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  if (!list || !canPreview.matches) return;
  const preview = document.createElement('figure');
  preview.className = 'event-cursor-preview cursor-photo';
  preview.setAttribute('aria-hidden', 'true');
  const image = document.createElement('img');
  image.alt = '';
  preview.append(image);
  document.body.append(preview);
  const hide = () => preview.classList.remove('is-visible');
  const follow = event => {
    const margin = 18, width = preview.offsetWidth, height = preview.offsetHeight;
    let left = event.clientX + 22, top = event.clientY + 18;
    if (left + width > innerWidth - margin) left = event.clientX - width - 18;
    if (top + height > innerHeight - margin) top = event.clientY - height - 18;
    preview.style.setProperty('--preview-x', `${Math.max(margin, Math.min(innerWidth - width - margin, left))}px`);
    preview.style.setProperty('--preview-y', `${Math.max(margin, Math.min(innerHeight - height - margin, top))}px`);
  };
  list.querySelectorAll('.event-row').forEach(row => {
    row.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      const source = row.querySelector('.photo img');
      if (!source) return;
      follow(event);
      image.style.opacity = '0';
      image.onload = () => { image.style.opacity = '1'; };
      image.src = source.currentSrc || source.src;
      if (image.complete) image.style.opacity = '1';
      preview.classList.add('is-visible');
    });
    row.addEventListener('pointermove', event => { if (preview.classList.contains('is-visible')) follow(event); }, {passive:true});
    row.addEventListener('pointerleave', hide);
  });
  addEventListener('scroll', hide, {passive:true});
}

const id = params.get('event');
const event = program.find(item => item.id === id);
if (event) showEvent(event);
else if (id) main.innerHTML = '<a class="crumb" href="events.html">← Все события</a><p>Событие не найдено.</p>';
else { showListing(); bindListingImagePreview(); }
