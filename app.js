(() => {
  'use strict';

  const OCCASIONS = {
    wedding: {
      label: 'Свадьба',
      kicker: 'Приглашение на свадьбу',
      title: 'Анна и Максим',
      subtitle: 'Будем счастливы разделить этот день с вами',
      dress: 'Пастельные оттенки и удобная обувь',
      note: 'Сбор гостей за 30 минут до церемонии. Подтвердите участие заранее — нам важно спланировать посадку и ужин.',
      programTitle: 'Программа дня',
      price: 490,
      program: [
        { time: '16:00', text: 'Сбор гостей и приветственный фуршет' },
        { time: '16:40', text: 'Церемония и поздравления' },
        { time: '18:00', text: 'Праздничный ужин и танцы' }
      ]
    },
    birthday: {
      label: 'Юбилей',
      kicker: 'Юбилейный вечер',
      title: 'Елене — 40 лет',
      subtitle: 'Время собирать самых близких и поднимать бокалы',
      dress: 'Cocktail · вечерний стиль',
      note: 'Ждём вас на тёплый ужин, живую музыку и любимые истории. Лучший подарок — ваше присутствие и настроение.',
      programTitle: 'Программа вечера',
      price: 490,
      program: [
        { time: '18:00', text: 'Встреча гостей и аперитив' },
        { time: '18:30', text: 'Ужин и тосты' },
        { time: '21:00', text: 'Торт и живая музыка' }
      ]
    },
    bday: {
      label: 'День рождения',
      kicker: 'День рождения',
      title: 'Кириллу — 30!',
      subtitle: 'Небольшая вечеринка в отличной компании',
      dress: 'Smart casual — главное, чтобы было удобно',
      note: 'Начинаем с аперитива, дальше — ужин, музыка и торт. Напишите в Telegram, будете ли вы — забронируем место.',
      programTitle: 'План вечера',
      price: 199,
      program: [
        { time: '19:00', text: 'Сбор и коктейли' },
        { time: '20:00', text: 'Ужин и музыка' }
      ]
    },
    grad: {
      label: 'Выпускной',
      kicker: 'Выпускной вечер',
      title: 'Выпуск 2027 · 11 «А»',
      subtitle: 'Провожаем школьные годы красиво и с драйвом',
      dress: 'Праздничный образ, фотозона будет',
      note: 'Сбор у входа в зал за 20 минут до начала. В программе: вручение, банкет, танцы и сюрпризы для всех.',
      programTitle: 'Программа вечера',
      price: 490,
      program: [
        { time: '17:00', text: 'Фотозона и сбор гостей' },
        { time: '17:30', text: 'Торжественная часть' },
        { time: '19:00', text: 'Банкет и дискотека' }
      ]
    },
    party: {
      label: 'Девичник',
      kicker: 'Особенный вечер',
      title: 'Девичник Алины',
      subtitle: 'Последний громкий вечер перед свадьбой',
      dress: 'Белый, айвори или шампань',
      note: 'Никаких секретов — только коктейли, смех и классные фото. Пожалуйста, подтвердите участие до конца недели.',
      programTitle: 'План вечера',
      price: 199,
      program: [
        { time: '19:00', text: 'Встреча и фотосессия' },
        { time: '20:30', text: 'Ужин и коктейли' }
      ]
    },
    corp: {
      label: 'Корпоратив',
      kicker: 'Командный вечер',
      title: 'Зимний вечер команды',
      subtitle: 'Подводим итоги года и просто хорошо отдыхаем',
      dress: 'Вечерний или smart casual',
      note: 'В программе: приветственный фуршет, награждение команды, ужин и DJ. Отметьте участие для списка гостей.',
      programTitle: 'Программа вечера',
      price: 490,
      program: [
        { time: '18:00', text: 'Welcome-фуршет' },
        { time: '19:00', text: 'Итоги года и награждение' },
        { time: '20:30', text: 'Ужин и DJ-сет' }
      ]
    },
    family: {
      label: 'Крестины',
      kicker: 'Семейный праздник',
      title: 'Знакомство с Софией',
      subtitle: 'Приглашаем разделить самый нежный день нашей семьи',
      dress: 'Светлые, мягкие оттенки',
      note: 'Будем рады видеть вас на тёплой семейной встрече и чаепитии. Подтвердите, пожалуйста, сколько вас будет.',
      programTitle: 'Программа дня',
      price: 490,
      program: [
        { time: '13:00', text: 'Торжественная встреча' },
        { time: '14:30', text: 'Семейный обед и торт' }
      ]
    },
    anniversary: {
      label: 'Годовщина',
      kicker: 'Годовщина семьи',
      title: 'Ольга и Сергей · 10 лет',
      subtitle: 'Десять лет вместе — отличный повод собраться снова',
      dress: 'Тёплые природные тона',
      note: 'Хотим отметить этот вечер за одним столом с теми, кто был рядом все эти годы. Ответьте в Telegram до пятницы.',
      programTitle: 'Программа дня',
      price: 490,
      program: [
        { time: '17:30', text: 'Сбор гостей' },
        { time: '18:00', text: 'Праздничный ужин' }
      ]
    },
    housewarming: {
      label: 'Новоселье',
      kicker: 'Званый ужин',
      title: 'Новоселье на Садовой',
      subtitle: 'Наконец-то переехали и зовём в гости!',
      dress: 'Без официоза — приходите как удобно',
      note: 'Готовим вкусный ужин и настолки. Предупредите, если есть аллергии или особые пожелания по напиткам.',
      programTitle: 'План встречи',
      price: 199,
      program: [
        { time: '18:00', text: 'Экскурсия по квартире и ужин' },
        { time: '20:00', text: 'Настольные игры и чай' }
      ]
    }
  };

  const THEMES = [
    { id: 'minimal', label: 'Айвори и бронза', swatch: 'linear-gradient(135deg, #fcf8f2 48%, #9a7448 52%)', premium: false },
    { id: 'sage', label: 'Шалфей и лён', swatch: 'linear-gradient(135deg, #eef2ec 48%, #4f6f58 52%)', premium: false },
    { id: 'graphite', label: 'Графит и шампань', swatch: 'linear-gradient(135deg, #16171a 48%, #d7b472 52%)', premium: false },
    { id: 'bordeaux', label: 'Бордо и крем', swatch: 'linear-gradient(135deg, #2a1116 48%, #d6b180 52%)', premium: true },
    { id: 'rose', label: 'Пыльная роза', swatch: 'linear-gradient(135deg, #f9f0ee 48%, #b06c74 52%)', premium: true },
    { id: 'lavender', label: 'Лавандовый туман', swatch: 'linear-gradient(135deg, #f3f1f8 48%, #75629c 52%)', premium: true },
    { id: 'navy', label: 'Глубокий синий', swatch: 'linear-gradient(135deg, #101b2d 48%, #c9a86a 52%)', premium: true }
  ];

  const FREE_THEME_IDS = THEMES.filter((t) => !t.premium).map((t) => t.id);
  const VALID_THEME_IDS = THEMES.map((t) => t.id);
  const FREE_LAYOUTS = ['editorial', 'poster'];
  const VALID_LAYOUTS = ['editorial', 'arch', 'poster', 'framed'];
  const VALID_FONTS = ['classic', 'modern', 'italic'];
  const VALID_ORNAMENTS = ['monogram', 'botanical', 'diamond', 'none'];
  const VALID_RSVP_CHANNELS = ['max', 'vk', 'tg'];
  const RSVP_META = {
    max: {
      name: 'MAX',
      label: 'Ссылка на ваш профиль или чат в MAX',
      placeholder: 'https://max.ru/u/...',
      hint: 'Работает в РФ без VPN. Если оставить пустым — гости скопируют текст ответа в один клик.',
      yesLabel: 'Приду — ответить в MAX',
      noLabel: 'К сожалению, не смогу'
    },
    vk: {
      name: 'ВКонтакте',
      label: 'Ссылка на личку или сообщество ВКонтакте',
      placeholder: 'https://vk.com/... или https://vk.me/...',
      hint: 'Работает в РФ без VPN. Если оставить пустым — гости скопируют текст ответа в один клик.',
      yesLabel: 'Приду — ответить в ВК',
      noLabel: 'К сожалению, не смогу'
    },
    tg: {
      name: 'Telegram',
      label: 'Ваш ник в Telegram (@username)',
      placeholder: '@username (от 5 символов)',
      hint: 'Используйте, если ваши гости открывают Telegram. Ответ предзаполнится автоматически.',
      yesLabel: 'Приду — ответить в Telegram',
      noLabel: 'К сожалению, не смогу'
    }
  };
  const MAX_HASH_LEN = 10240;
  const DRAFT_KEY = 'povod_draft_v1';
  // Впишите номер счётчика Яндекс Метрики после создания (например, 12345678).
  // Значения в location.hash (#invite=...) намеренно не передаются в аналитику.
  const METRIKA_ID = 116731032;
  const WATERMARK_URL = './?utm_source=guest_watermark&utm_medium=invite_card&utm_campaign=viral';
  const PREMIUM_CONTACTS = {
    sbpPay: 'https://www.sberbank.ru/ru/choise_bank?requisiteNumber=79235367075&bankCode=100000000111',
    email: 'Stimul-0911@yandex.ru',
    vk: 'https://vk.com/id708895869',
    max: 'https://max.ru/u/f9LHodD0cOL-MdEigos0UPUjv89OoLxH_lYWLOTJKKaNnlVQ20DO6NxDIW8',
    tg: 'https://t.me/GergertVadim'
  };

  function trackGoal(goalName) {
    if (!METRIKA_ID || typeof window.ym !== 'function') return;
    try {
      window.ym(METRIKA_ID, 'reachGoal', goalName, {
        url: location.origin + location.pathname
      });
    } catch {
      // Analytics failure must never break UX
    }
  }
  const ALLOWED_MAP_HOSTS = [
    'yandex.ru',
    'yandex.com',
    'ya.ru',
    '2gis.ru',
    'go.2gis.com',
    'maps.google.com',
    'google.com',
    'google.ru',
    'goo.gl',
    'maps.app.goo.gl'
  ];

  let localPhotoUrl = '';
  let previewCopyTimer = null;
  let state = {
    occasion: 'wedding',
    theme: 'minimal',
    layout: 'editorial',
    font: 'classic',
    ornament: 'monogram',
    title: OCCASIONS.wedding.title,
    subtitle: OCCASIONS.wedding.subtitle,
    date: '',
    time: '16:00',
    place: 'Усадьба «Парк», ул. Лесная, 12',
    mapUrl: '',
    dress: OCCASIONS.wedding.dress,
    rsvpChannel: 'max',
    rsvpLink: '',
    tg: '',
    note: OCCASIONS.wedding.note,
    programTitle: OCCASIONS.wedding.programTitle,
    program: OCCASIONS.wedding.program.map((p) => ({ ...p }))
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHttpUrl(url) {
    const raw = String(url || '').trim();
    if (!raw) return '';
    let parsed;
    try {
      parsed = new URL(raw);
    } catch {
      return '';
    }
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    const isAllowed = ALLOWED_MAP_HOSTS.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
    return isAllowed ? parsed.toString() : '';
  }

  function clampStr(val, maxLen) {
    return String(val ?? '').slice(0, maxLen);
  }

  function sanitizeProgram(rawProgram, maxItems = 12) {
    if (!Array.isArray(rawProgram)) return [];
    return rawProgram
      .filter((p) => p && typeof p === 'object' && !Array.isArray(p))
      .slice(0, maxItems)
      .map((p) => ({
        time: clampStr(p.time, 10),
        text: clampStr(p.text, 80)
      }));
  }

  function isValidIsoDate(iso) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!match) return false;
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  function parseValidTime(rawTime) {
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(rawTime || '').trim());
    if (!match) return { h: 16, m: 0 };
    return { h: Number(match[1]), m: Number(match[2]) };
  }

  function formatLocalIsoDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatIcsLocal(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    const hh = String(dateObj.getHours()).padStart(2, '0');
    const mm = String(dateObj.getMinutes()).padStart(2, '0');
    return `${y}${m}${d}T${hh}${mm}00`;
  }

  function formatIcsUtcStamp(dateObj) {
    const y = dateObj.getUTCFullYear();
    const m = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getUTCDate()).padStart(2, '0');
    const hh = String(dateObj.getUTCHours()).padStart(2, '0');
    const mm = String(dateObj.getUTCMinutes()).padStart(2, '0');
    const ss = String(dateObj.getUTCSeconds()).padStart(2, '0');
    return `${y}${m}${d}T${hh}${mm}${ss}Z`;
  }

  function escapeIcsText(val) {
    return String(val ?? '')
      .replace(/\\/g, '\\\\')
      .replace(/\r\n|\r|\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  function encodeState(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeState(raw) {
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '==='.slice((b64.length + 3) % 4);
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function formatDateRu(iso) {
    if (!iso) return 'Дата уточняется';
    const d = new Date(iso + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function getCountdownText(iso) {
    if (!iso) return 'Скоро';
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(iso + 'T00:00:00');
    if (Number.isNaN(target.getTime())) return 'Скоро';
    const diff = Math.round((target - now) / 86400000);
    if (diff > 1) return `Осталось ${diff} дн.`;
    if (diff === 1) return 'Уже завтра';
    if (diff === 0) return 'Сегодня!';
    return 'Событие прошло';
  }

  function getMonogram(title) {
    const words = String(title || '').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
      const first = words[0][0].toUpperCase();
      const second = words.find((w, i) => i > 0 && w.toLowerCase() !== 'и')?.[0]?.toUpperCase() || words[1][0].toUpperCase();
      return `${first}·${second}`;
    }
    return (words[0] || 'П').slice(0, 2).toUpperCase();
  }

  function renderOrnament(data) {
    if (data.ornament === 'none') return '';
    if (data.ornament === 'monogram') {
      return `<div class="inv-ornament"><span class="inv-monogram">${escapeHtml(getMonogram(data.title))}</span></div>`;
    }
    if (data.ornament === 'diamond') {
      return `<div class="inv-ornament"><span class="inv-line-accent" aria-hidden="true"></span></div>`;
    }
    // botanical SVG
    return `
      <div class="inv-ornament" aria-hidden="true">
        <svg width="88" height="22" viewBox="0 0 88 22" fill="none" stroke="currentColor" stroke-width="1.2">
          <path d="M4 11H84" stroke-opacity="0.45"/>
          <path d="M36 11C39 4 44 4 44 11C44 4 49 4 52 11"/>
          <path d="M36 11C39 18 44 18 44 11C44 18 49 18 52 11"/>
        </svg>
      </div>
    `;
  }

  function normalizeRsvpChannel(data) {
    if (VALID_RSVP_CHANNELS.includes(data.rsvpChannel)) return data.rsvpChannel;
    if (String(data.tg || '').trim()) return 'tg';
    return 'max';
  }

  function safeExternalRsvpUrl(raw, allowedHosts) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    let parsed;
    try {
      parsed = new URL(candidate);
    } catch {
      return '';
    }
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    const ok = allowedHosts.some((h) => host === h || host.endsWith(`.${h}`));
    return ok ? parsed.toString() : '';
  }

  function buildTgLink(data, answerText) {
    const rawHandle = String(data.rsvpChannel === 'tg' ? (data.rsvpLink || data.tg) : (data.tg || '')).trim();
    const handle = rawHandle
      .replace(/^@/, '')
      .replace(/^(?:https?:\/\/)?(?:www\.)?t\.me\//i, '')
      .split(/[/?#]/)[0];
    const text = encodeURIComponent(`${answerText} — «${data.title || 'Событие'}»`);
    if (!handle || !/^[a-zA-Z0-9_]{5,32}$/.test(handle)) {
      return `https://t.me/share/url?url=${encodeURIComponent(location.href)}&text=${text}`;
    }
    return `https://t.me/${handle}?text=${text}`;
  }

  function buildRsvpTarget(data, answerText) {
    const channel = normalizeRsvpChannel(data);
    if (channel === 'max') {
      const url = safeExternalRsvpUrl(data.rsvpLink, ['max.ru']);
      return { channel, url, meta: RSVP_META.max };
    }
    if (channel === 'vk') {
      const url = safeExternalRsvpUrl(data.rsvpLink, ['vk.com', 'vk.me']);
      return { channel, url, meta: RSVP_META.vk };
    }
    return { channel: 'tg', url: buildTgLink(data, answerText), meta: RSVP_META.tg };
  }

  function buildMapLink(data) {
    const custom = safeHttpUrl(data.mapUrl);
    if (custom) return custom;
    const query = encodeURIComponent(data.place || '');
    return query ? `https://yandex.ru/maps/?text=${query}` : '';
  }

  function downloadIcs(data, statusEl) {
    if (!isValidIsoDate(data.date)) {
      if (statusEl) {
        statusEl.textContent = 'Укажите дату события, чтобы добавить его в календарь.';
      }
      return;
    }
    const [y, m, d] = data.date.split('-').map(Number);
    const { h, m: min } = parseValidTime(data.time);
    const startDt = new Date(y, m - 1, d, h, min, 0);
    const endDt = new Date(startDt.getTime() + 3 * 3600000);
    const nowDt = new Date();
    const uid = `${formatIcsLocal(startDt)}-${Math.random().toString(36).slice(2, 10)}@povodonline.ru`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Povod//Invite//RU',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${formatIcsUtcStamp(nowDt)}`,
      `DTSTART:${formatIcsLocal(startDt)}`,
      `DTEND:${formatIcsLocal(endDt)}`,
      `SUMMARY:${escapeIcsText(data.title || 'Событие')}`,
      `LOCATION:${escapeIcsText(data.place || '')}`,
      `DESCRIPTION:${escapeIcsText(data.note || '')}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'invite.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (statusEl) {
      statusEl.textContent = 'Файл для календаря скачан (.ics).';
    }
  }

  function renderInvite(container, data, isGuestMode) {
    const meta = OCCASIONS[data.occasion] || OCCASIONS.wedding;
    const yesText = `Здравствуйте! По приглашению «${clampStr(data.title || 'Событие', 60)}»: с удовольствием приду!`;
    const noText = `Здравствуйте! По приглашению «${clampStr(data.title || 'Событие', 60)}»: к сожалению, не смогу прийти.`;
    const yesTarget = buildRsvpTarget(data, 'Здравствуйте! С удовольствием приду');
    const noTarget = buildRsvpTarget(data, 'Здравствуйте! К сожалению, не смогу прийти');
    const mapLink = buildMapLink(data);
    const programItems = Array.isArray(data.program)
      ? data.program.filter((p) => (p.time || '').trim() || (p.text || '').trim())
      : [];

    container.className = `invite-card layout-${data.layout || 'editorial'} font-${data.font || 'classic'}${isGuestMode ? ' invite-card-full' : ''}`;

    const photoHtml = !isGuestMode && localPhotoUrl
      ? `<div class="inv-photo-wrap"><img src="${escapeHtml(localPhotoUrl)}" alt="Фото события"></div>
         <p class="inv-photo-note">Фото видно только в вашем превью</p>`
      : '';

    const programHtml = programItems.length
      ? `
        <div class="inv-program">
          <span class="inv-program-title">${escapeHtml((data.programTitle || '').trim() || 'Программа события')}</span>
          ${programItems.map((p) => `
            <div class="inv-program-item">
              <b>${escapeHtml(p.time || '—')}</b>
              <span>${escapeHtml(p.text || '')}</span>
            </div>
          `).join('')}
        </div>
      `
      : '';

    container.innerHTML = `
      ${photoHtml}
      ${renderOrnament(data)}
      <span class="inv-kicker">${escapeHtml(meta.kicker)}</span>
      <h2 class="inv-title">${escapeHtml(data.title || meta.title)}</h2>
      <p class="inv-subtitle">${escapeHtml(data.subtitle || '')}</p>
      <div class="inv-countdown">${escapeHtml(getCountdownText(data.date))}</div>

      <div class="inv-details">
        <div class="inv-detail-row">
          <span>Когда</span>
          <strong>${escapeHtml(formatDateRu(data.date))}${data.time ? ` · ${escapeHtml(data.time)}` : ''}</strong>
        </div>
        <div class="inv-detail-row">
          <span>Где</span>
          <strong>${escapeHtml(data.place || 'Уточняется')}</strong>
        </div>
        ${data.dress ? `
          <div class="inv-detail-row">
            <span>Дресс-код</span>
            <strong>${escapeHtml(data.dress)}</strong>
          </div>
        ` : ''}
      </div>

      ${programHtml}
      ${data.note ? `<p class="inv-note">${escapeHtml(data.note)}</p>` : ''}

      <div class="inv-util-row">
        ${mapLink ? `<a class="inv-util-btn" href="${escapeHtml(mapLink)}" target="_blank" rel="noopener noreferrer">Открыть карту</a>` : `<span></span>`}
        <button type="button" class="inv-util-btn" data-ics-btn="1">В календарь</button>
      </div>
      <p class="inv-util-status" data-ics-status="1" aria-live="polite"></p>

      <div class="inv-rsvp-group">
        ${yesTarget.url
          ? `<a class="inv-btn" href="${escapeHtml(yesTarget.url)}" target="_blank" rel="noopener noreferrer" data-rsvp-yes="1">${escapeHtml(yesTarget.meta.yesLabel)}</a>
             <a class="inv-btn inv-btn-outline" href="${escapeHtml(noTarget.url)}" target="_blank" rel="noopener noreferrer" data-rsvp-no="1">${escapeHtml(yesTarget.meta.noLabel)}</a>`
          : `<button type="button" class="inv-btn" data-copy-reply="yes">${escapeHtml(yesTarget.meta.yesLabel)}</button>
             <button type="button" class="inv-btn inv-btn-outline" data-copy-reply="no">${escapeHtml(yesTarget.meta.noLabel)}</button>`}
        <button type="button" class="inv-util-btn inv-copy-rsvp" data-copy-rsvp="1">
          Скопировать ответ для любого чата
        </button>
      </div>
      <p class="inv-util-status" data-rsvp-status="1" aria-live="polite"></p>

      <div class="inv-watermark">
        Создано в <a href="${isGuestMode ? WATERMARK_URL : '#builder-view'}">Повод</a> — сделайте своё за 3 минуты
      </div>
    `;

    const icsBtn = container.querySelector('[data-ics-btn]');
    const icsStatus = container.querySelector('[data-ics-status]');
    if (icsBtn) {
      icsBtn.addEventListener('click', () => {
        trackGoal('download_ics');
        downloadIcs(data, icsStatus);
      });
    }
    const rsvpYesLink = container.querySelector('[data-rsvp-yes]');
    const rsvpNoLink = container.querySelector('[data-rsvp-no]');
    if (rsvpYesLink) rsvpYesLink.addEventListener('click', () => trackGoal('rsvp_yes'));
    if (rsvpNoLink) rsvpNoLink.addEventListener('click', () => trackGoal('rsvp_no'));
    const rsvpStatus = container.querySelector('[data-rsvp-status]');
    const copyReply = async (text, goal, msg) => {
      try {
        await navigator.clipboard.writeText(text);
        trackGoal(goal);
        if (rsvpStatus) rsvpStatus.textContent = msg;
      } catch {
        if (rsvpStatus) rsvpStatus.textContent = text;
      }
    };
    const yesCopyBtn = container.querySelector('[data-copy-reply="yes"]');
    const noCopyBtn = container.querySelector('[data-copy-reply="no"]');
    if (yesCopyBtn) {
      yesCopyBtn.addEventListener('click', () =>
        copyReply(yesText, 'rsvp_yes', `Ответ скопирован — вставьте его организатору в ${yesTarget.meta.name}.`)
      );
    }
    if (noCopyBtn) {
      noCopyBtn.addEventListener('click', () =>
        copyReply(noText, 'rsvp_no', `Ответ скопирован — вставьте его организатору в ${yesTarget.meta.name}.`)
      );
    }
    const copyRsvpBtn = container.querySelector('[data-copy-rsvp]');
    if (copyRsvpBtn) {
      copyRsvpBtn.addEventListener('click', () =>
        copyReply(yesText, 'rsvp_copy', 'Текст ответа скопирован — вставьте в MAX, ВК или SMS.')
      );
    }
  }

  function buildShareUrl() {
    const base = location.href.split('#')[0];
    return `${base}#invite=${encodeState(state)}`;
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {
      // Storage unavailable or quota exceeded
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      return {
        occasion: OCCASIONS[parsed.occasion] ? parsed.occasion : state.occasion,
        theme: FREE_THEME_IDS.includes(parsed.theme) ? parsed.theme : 'minimal',
        layout: FREE_LAYOUTS.includes(parsed.layout) ? parsed.layout : 'editorial',
        font: VALID_FONTS.includes(parsed.font) ? parsed.font : 'classic',
        ornament: VALID_ORNAMENTS.includes(parsed.ornament) ? parsed.ornament : 'monogram',
        title: clampStr(parsed.title, 60),
        subtitle: clampStr(parsed.subtitle, 100),
        date: isValidIsoDate(parsed.date) ? parsed.date : '',
        time: /^([01]\d|2[0-3]):([0-5]\d)$/.test(String(parsed.time || '')) ? String(parsed.time) : '16:00',
        place: clampStr(parsed.place, 110),
        mapUrl: clampStr(parsed.mapUrl, 220),
        dress: clampStr(parsed.dress, 110),
        rsvpChannel: VALID_RSVP_CHANNELS.includes(parsed.rsvpChannel) ? parsed.rsvpChannel : (parsed.tg ? 'tg' : 'max'),
        rsvpLink: clampStr(parsed.rsvpLink || parsed.tg, 220),
        tg: clampStr(parsed.tg, 40),
        note: clampStr(parsed.note, 320),
        programTitle: clampStr(parsed.programTitle || (OCCASIONS[parsed.occasion] && OCCASIONS[parsed.occasion].programTitle) || 'Программа события', 40),
        program: sanitizeProgram(parsed.program, 10)
      };
    } catch {
      return null;
    }
  }

  function getCurrentPrice(occasionKey) {
    const item = OCCASIONS[occasionKey];
    return item && typeof item.price === 'number' ? item.price : 490;
  }

  function updateBuilder() {
    document.body.dataset.theme = state.theme;
    const themeObj = THEMES.find((t) => t.id === state.theme) || THEMES[0];
    const price = getCurrentPrice(state.occasion);
    const headerPriceEl = $('premium-header-price');
    const cardPriceEl = $('premium-card-price');
    if (headerPriceEl) headerPriceEl.textContent = `${price} ₽`;
    if (cardPriceEl) cardPriceEl.textContent = `${price} ₽`;
    $('active-theme-label').textContent = themeObj.label;
    $('mobile-theme-pill').textContent = themeObj.label;
    renderInvite($('preview-invite'), state, false);
    if (!$('preview-modal').hidden) {
      renderInvite($('mobile-invite-card'), state, false);
    }
    $('share-url').value = buildShareUrl();
    saveDraft();
  }

  function syncRsvpControls() {
    const ch = VALID_RSVP_CHANNELS.includes(state.rsvpChannel) ? state.rsvpChannel : 'max';
    const info = RSVP_META[ch];
    document.querySelectorAll('[data-rsvp-channel]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.rsvpChannel === ch);
    });
    const labelEl = $('in-rsvp-label');
    const inputEl = $('in-rsvp-link');
    const hintEl = $('in-rsvp-hint');
    if (labelEl) labelEl.textContent = info.label;
    if (inputEl) inputEl.placeholder = info.placeholder;
    if (hintEl) hintEl.textContent = info.hint;
  }

  function syncInputsFromState() {
    $('in-title').value = state.title;
    $('in-subtitle').value = state.subtitle;
    $('in-date').value = state.date;
    $('in-time').value = state.time;
    $('in-place').value = state.place;
    $('in-map').value = state.mapUrl;
    $('in-dress').value = state.dress;
    $('in-rsvp-link').value = state.rsvpLink || (state.rsvpChannel === 'tg' ? state.tg : '');
    $('in-note').value = state.note;
    $('in-program-title').value = state.programTitle || '';
    syncRsvpControls();
    document.querySelectorAll('[data-layout-choice]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.layoutChoice === state.layout);
    });
    document.querySelectorAll('[data-font-choice]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.fontChoice === state.font);
    });
    document.querySelectorAll('[data-ornament-choice]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.ornamentChoice === state.ornament);
    });
    renderProgramEditor();
  }

  function renderOccasions() {
    const grid = $('occasion-grid');
    grid.innerHTML = Object.entries(OCCASIONS).map(([key, item]) => `
      <button type="button" class="occ-chip${state.occasion === key ? ' is-active' : ''}" data-occasion="${key}">
        ${escapeHtml(item.label)}
      </button>
    `).join('');

    grid.querySelectorAll('[data-occasion]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.occasion;
        const tpl = OCCASIONS[key];
        if (!tpl) return;
        state.occasion = key;
        state.title = tpl.title;
        state.subtitle = tpl.subtitle;
        state.dress = tpl.dress;
        state.note = tpl.note;
        state.programTitle = tpl.programTitle || 'Программа события';
        state.program = tpl.program.map((p) => ({ ...p }));
        grid.querySelectorAll('.occ-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
        $('occasion-hint').textContent = `Подставлена заготовка для «${tpl.label}» — любой текст можно поправить.`;
        syncInputsFromState();
        updateBuilder();
      });
    });
  }

  function renderThemes() {
    const grid = $('theme-grid');
    grid.innerHTML = THEMES.map((t) => `
      <button type="button" class="theme-chip${state.theme === t.id ? ' is-active' : ''}${t.premium ? ' is-premium-locked' : ''}" data-theme-choice="${t.id}"${t.premium ? ' data-premium-theme="1"' : ''}>
        <span class="swatch" style="background:${t.swatch}"></span> ${escapeHtml(t.label)}${t.premium ? '<span class="prem-dot">Про</span>' : ''}
      </button>
    `).join('');

    grid.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.premiumTheme) {
          showPremiumModal('Палитра доступна в Премиум');
          return;
        }
        state.theme = btn.dataset.themeChoice;
        grid.querySelectorAll('.theme-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
        updateBuilder();
      });
    });
  }

  function renderProgramEditor() {
    const wrap = $('program-editor');
    if (!state.program.length) {
      wrap.innerHTML = '<p class="field-hint">Пока пусто — нажмите «+ Добавить пункт».</p>';
      return;
    }
    wrap.innerHTML = state.program.map((item, idx) => `
      <div class="program-row" data-pidx="${idx}">
        <input type="text" maxlength="10" placeholder="18:00" value="${escapeHtml(item.time)}" data-pfield="time" aria-label="Время пункта ${idx + 1}">
        <input type="text" maxlength="80" placeholder="Что будет" value="${escapeHtml(item.text)}" data-pfield="text" aria-label="Описание пункта ${idx + 1}">
        <button type="button" class="program-del" data-pdel="${idx}" aria-label="Удалить пункт">×</button>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-pfield]').forEach((input) => {
      input.addEventListener('input', () => {
        const idx = Number(input.closest('[data-pidx]').dataset.pidx);
        const field = input.dataset.pfield;
        if (state.program[idx]) {
          state.program[idx][field] = input.value;
          updateBuilder();
        }
      });
    });

    wrap.querySelectorAll('[data-pdel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pdel);
        state.program.splice(idx, 1);
        renderProgramEditor();
        updateBuilder();
      });
    });
  }

  // Step tabs navigation
  function setStep(stepNum) {
    document.querySelectorAll('.step-tab').forEach((btn) => {
      const active = btn.dataset.step === String(stepNum);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.step-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `step-${stepNum}`);
    });
  }

  document.querySelectorAll('.step-tab').forEach((btn) => {
    btn.addEventListener('click', () => setStep(btn.dataset.step));
  });
  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStep(btn.dataset.goto);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Modals
  const modal = $('modal');
  function openModal(title, html) {
    $('modal-title').textContent = title;
    $('modal-body').innerHTML = html;
    modal.hidden = false;
  }
  function closeModal() {
    modal.hidden = true;
  }
  $('modal-close').addEventListener('click', closeModal);
  $('modal-ok').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function showPremiumModal(contextHeading) {
    trackGoal('click_premium');
    const price = getCurrentPrice(state.occasion);
    const occasionMeta = OCCASIONS[state.occasion] || OCCASIONS.wedding;
    const lead = contextHeading ? `<p><strong>${escapeHtml(contextHeading)}.</strong></p>` : '';
    const orderText = `Здравствуйте! Хочу оформить Премиум (${price} ₽, «${occasionMeta.label}») на povodonline.ru для приглашения «${clampStr(state.title || 'Событие', 60)}».`;
    const mailHref = `mailto:${PREMIUM_CONTACTS.email}?subject=${encodeURIComponent(`Премиум-приглашение на Повод (${price} ₽)`)}&body=${encodeURIComponent(orderText)}`;
    const tgHref = `${PREMIUM_CONTACTS.tg}?text=${encodeURIComponent(orderText)}`;

    openModal(`Премиум-приглашение · ${price} ₽`, `
      ${lead}
      <p><strong>Бесплатно:</strong> 3 базовые палитры, 2 макета, все 9 поводов, программа события, карта, календарь и ответы гостей в MAX, ВКонтакте или Telegram (с подписью «Создано в Повод»).</p>
      <p><strong>Премиум · ${price} ₽ разово для повода «${escapeHtml(occasionMeta.label)}»</strong> (199 ₽ — камерные, 490 ₽ — крупные, без подписок, чек НПД):</p>
      <p>• Без подписи сервиса внизу карточки.<br>
         • Все 7 палитр и 4 макета карточки.<br>
         • Сохранение фото-обложки по ссылке для всех гостей.</p>
      <div class="consent-box">
        <label class="consent-label" for="prem-consent">
          <input type="checkbox" id="prem-consent">
          <span>Соглашаюсь с <button type="button" class="link-btn" data-open-legal="offer">Публичной офертой</button> и <button type="button" class="link-btn" data-open-legal="privacy">Политикой конфиденциальности</button></span>
        </label>
        <div class="prem-steps is-locked" id="prem-channels" aria-disabled="true">
          <p class="prem-step-title">Шаг 1. Оплатите ${price} ₽ по СБП (Сбербанк)</p>
          <a class="btn btn-bronze btn-block" href="${escapeHtml(PREMIUM_CONTACTS.sbpPay)}" target="_blank" rel="noopener noreferrer" data-prem-channel="sbp_pay">Оплатить ${price} ₽ по СБП</a>
          <p class="prem-step-title">Шаг 2. Пришлите скрин оплаты — удобнее в MAX:</p>
          <a class="btn btn-primary btn-block" href="${escapeHtml(PREMIUM_CONTACTS.max)}" target="_blank" rel="noopener noreferrer" data-prem-channel="max">Написать в MAX (быстрый ответ)</a>
          <div class="prem-alt-channels">
            <a class="btn btn-outline btn-sm" href="${escapeHtml(mailHref)}" data-prem-channel="email">Почта</a>
            <a class="btn btn-outline btn-sm" href="${escapeHtml(PREMIUM_CONTACTS.vk)}" target="_blank" rel="noopener noreferrer" data-prem-channel="vk">ВКонтакте</a>
            <a class="btn btn-outline btn-sm" href="${escapeHtml(tgHref)}" target="_blank" rel="noopener noreferrer" data-prem-channel="tg">Telegram</a>
          </div>
          <button type="button" class="btn btn-ghost btn-sm btn-block modal-copy-req" id="prem-copy-req">Скопировать текст заявки</button>
        </div>
        <p class="modal-pay-note" id="prem-pay-note">Поставьте галочку выше, чтобы открыть оплату по СБП. После оплаты вышлем чек «Мой налог» и готовую премиум-ссылку.</p>
      </div>
    `);

    const consentEl = $('prem-consent');
    const channelsEl = $('prem-channels');
    const payNote = $('prem-pay-note');
    const copyReqBtn = $('prem-copy-req');

    if (consentEl && channelsEl) {
      consentEl.addEventListener('change', () => {
        const unlocked = consentEl.checked;
        channelsEl.classList.toggle('is-locked', !unlocked);
        channelsEl.setAttribute('aria-disabled', String(!unlocked));
      });
      channelsEl.querySelectorAll('[data-prem-channel]').forEach((link) => {
        link.addEventListener('click', (e) => {
          if (!consentEl.checked) {
            e.preventDefault();
            payNote.textContent = 'Сначала отметьте согласие с офертой и политикой конфиденциальности.';
            return;
          }
          trackGoal(`click_premium_${link.dataset.premChannel}`);
        });
      });
    }
    if (copyReqBtn) {
      copyReqBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(orderText);
          copyReqBtn.textContent = 'Текст скопирован — вставьте в чат!';
          setTimeout(() => { copyReqBtn.textContent = 'Скопировать текст заявки'; }, 2000);
        } catch {
          payNote.textContent = orderText;
        }
      });
    }
    $('modal-body').querySelectorAll('[data-open-legal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = legalTexts[btn.dataset.openLegal];
        if (item) openModal(item.title, item.html);
      });
    });
  }

  $('btn-premium-top').addEventListener('click', () => showPremiumModal());
  $('btn-premium-card').addEventListener('click', () => showPremiumModal());
  $('btn-photo-premium').addEventListener('click', () => showPremiumModal('Сохранение фото по ссылке доступно в Премиум'));

  const legalTexts = {
    offer: {
      title: 'Публичная оферта',
      html: `
        <p>Настоящая оферта определяет условия использования сервиса <strong>«Повод»</strong> (<a href="https://povodonline.ru/" target="_blank" rel="noopener noreferrer">povodonline.ru</a>).</p>
        <p><strong>Исполнитель:</strong> плательщик налога на профессиональный доход (самозанятый) Гергерт Вадим Андреевич, ИНН 420551632828, email: <a href="mailto:Stimul-0911@yandex.ru">Stimul-0911@yandex.ru</a>.</p>
        <p><strong>Предмет оферты:</strong></p>
        <p>• <strong>Бесплатный тариф:</strong> создание онлайн-приглашения (9 поводов, 3 базовые палитры, 2 макета, программа события, карта, календарь .ics и ответы гостей в MAX, ВКонтакте или Telegram) с подписью «Создано в Повод» и локальным превью фото.<br>
           • <strong>Премиум (разовая оплата за одно событие):</strong> <strong>199 ₽</strong> для камерных событий (день рождения, девичник, крестины, новоселье) и <strong>490 ₽</strong> для крупных событий (свадьба, юбилей, выпускной, корпоратив, годовщина). Включает отключение подписи сервиса, доступ ко всем 7 палитрам и 4 макетам и сохранение фото-обложки по ссылке. Без подписок и автосписаний. После оплаты формируется чек НПД в «Мой налог».</p>
        <p><strong>Возврат и поддержка:</strong> по вопросам работы сервиса и возврата до оказания услуги пишите на <a href="mailto:Stimul-0911@yandex.ru">Stimul-0911@yandex.ru</a>.</p>
      `
    },
    privacy: {
      title: 'Политика конфиденциальности',
      html: `
        <p>Оператор персональных данных сервиса <strong>«Повод»</strong>: Гергерт Вадим Андреевич, ИНН 420551632828, email: <a href="mailto:Stimul-0911@yandex.ru">Stimul-0911@yandex.ru</a>.</p>
        <p>В бесплатной версии данные приглашения кодируются прямо в ссылку (<code>#invite=...</code>) и черновик хранится локально в браузере (<code>localStorage</code>) — <strong>они не отправляются и не хранятся на сервере сервиса</strong>. Загруженное для превью фото обрабатывается локально в браузере.</p>
        <p>Ответы гостей передаются напрямую организатору события в выбранный мессенджер (MAX, ВКонтакте или Telegram). Шрифты загружаются локально с сервера сайта без передачи IP-адресов зарубежным сервисам.</p>
        <p>По вопросам обработки и удаления данных (152-ФЗ) обращайтесь на <a href="mailto:Stimul-0911@yandex.ru">Stimul-0911@yandex.ru</a>.</p>
      `
    }
  };

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = legalTexts[btn.dataset.legal];
      if (item) openModal(item.title, item.html);
    });
  });

  function showGuestError() {
    $('builder-header').hidden = true;
    $('builder-view').hidden = true;
    $('builder-footer').hidden = true;
    $('mobile-preview-bar').hidden = true;
    $('guest-view').hidden = false;
    $('guest-invite').hidden = true;
    $('guest-back').hidden = true;
    $('guest-error').hidden = false;
  }

  // Guest mode
  const hash = location.hash || '';
  if (hash.startsWith('#invite=')) {
    const rawPayload = hash.slice('#invite='.length);
    let rendered = false;
    if (rawPayload && rawPayload.length <= MAX_HASH_LEN) {
      try {
        const parsed = decodeState(rawPayload);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const guestData = {
            occasion: OCCASIONS[parsed.occasion] ? parsed.occasion : 'wedding',
            theme: VALID_THEME_IDS.includes(parsed.theme) ? parsed.theme : 'minimal',
            layout: VALID_LAYOUTS.includes(parsed.layout) ? parsed.layout : 'editorial',
            font: VALID_FONTS.includes(parsed.font) ? parsed.font : 'classic',
            ornament: VALID_ORNAMENTS.includes(parsed.ornament) ? parsed.ornament : 'monogram',
            title: clampStr(parsed.title, 60),
            subtitle: clampStr(parsed.subtitle, 100),
            date: isValidIsoDate(parsed.date) ? parsed.date : '',
            time: /^([01]\d|2[0-3]):([0-5]\d)$/.test(String(parsed.time || '')) ? String(parsed.time) : '',
            place: clampStr(parsed.place, 110),
            mapUrl: clampStr(parsed.mapUrl, 220),
            dress: clampStr(parsed.dress, 110),
            rsvpChannel: VALID_RSVP_CHANNELS.includes(parsed.rsvpChannel) ? parsed.rsvpChannel : (parsed.tg ? 'tg' : 'max'),
            rsvpLink: clampStr(parsed.rsvpLink || parsed.tg, 220),
            tg: clampStr(parsed.tg, 40),
            note: clampStr(parsed.note, 320),
            programTitle: clampStr(parsed.programTitle || (OCCASIONS[parsed.occasion] && OCCASIONS[parsed.occasion].programTitle) || 'Программа события', 40),
            program: sanitizeProgram(parsed.program, 12)
          };
          document.body.dataset.theme = guestData.theme;
          $('builder-header').hidden = true;
          $('builder-view').hidden = true;
          $('builder-footer').hidden = true;
          $('mobile-preview-bar').hidden = true;
          $('guest-view').hidden = false;
          $('guest-error').hidden = true;
          $('guest-invite').hidden = false;
          $('guest-back').hidden = false;
          renderInvite($('guest-invite'), guestData, true);
          rendered = true;
        }
      } catch {
        rendered = false;
      }
    }
    if (!rendered) {
      showGuestError();
    }
    return;
  }

  // Init default date (+30 days, local date) or restore saved draft
  const defaultDate = formatLocalIsoDate(new Date(Date.now() + 30 * 86400000));
  const savedDraft = loadDraft();
  if (savedDraft) {
    state = savedDraft;
    if (!state.date) state.date = defaultDate;
  } else {
    state.date = defaultDate;
  }

  // Allow SEO landing pages to pre-select an occasion via ?occasion=<key>
  const urlOccasion = new URLSearchParams(location.search).get('occasion');
  if (urlOccasion && OCCASIONS[urlOccasion]) {
    const tpl = OCCASIONS[urlOccasion];
    state.occasion = urlOccasion;
    state.title = tpl.title;
    state.subtitle = tpl.subtitle;
    state.dress = tpl.dress;
    state.note = tpl.note;
    state.programTitle = tpl.programTitle || 'Программа события';
    state.program = tpl.program.map((p) => ({ ...p }));
    $('occasion-hint').textContent = `Подставлена заготовка для «${tpl.label}» — любой текст можно поправить.`;
  }
  syncInputsFromState();

  renderOccasions();
  renderThemes();

  // Layouts, fonts, ornaments
  document.querySelectorAll('[data-layout-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.premiumLayout) {
        showPremiumModal('Этот макет доступен в Премиум');
        return;
      }
      state.layout = btn.dataset.layoutChoice;
      document.querySelectorAll('[data-layout-choice]').forEach((b) => b.classList.toggle('is-active', b === btn));
      updateBuilder();
    });
  });

  document.querySelectorAll('[data-font-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.font = btn.dataset.fontChoice;
      document.querySelectorAll('[data-font-choice]').forEach((b) => b.classList.toggle('is-active', b === btn));
      updateBuilder();
    });
  });

  document.querySelectorAll('[data-ornament-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.ornament = btn.dataset.ornamentChoice;
      document.querySelectorAll('[data-ornament-choice]').forEach((b) => b.classList.toggle('is-active', b === btn));
      updateBuilder();
    });
  });

  // Photo local preview
  $('in-photo').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (localPhotoUrl) URL.revokeObjectURL(localPhotoUrl);
    localPhotoUrl = URL.createObjectURL(file);
    $('btn-remove-photo').hidden = false;
    updateBuilder();
    trackGoal('upload_photo');
    showPremiumModal('Фото добавлено в превью');
  });

  $('btn-remove-photo').addEventListener('click', () => {
    if (localPhotoUrl) {
      URL.revokeObjectURL(localPhotoUrl);
      localPhotoUrl = '';
    }
    $('in-photo').value = '';
    $('btn-remove-photo').hidden = true;
    updateBuilder();
  });

  // Add program row
  $('btn-add-program').addEventListener('click', () => {
    if (state.program.length >= 10) return;
    state.program.push({ time: '', text: '' });
    renderProgramEditor();
    updateBuilder();
  });

  document.querySelectorAll('[data-rsvp-channel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rsvpChannel = btn.dataset.rsvpChannel;
      syncRsvpControls();
      updateBuilder();
    });
  });

  // Inputs
  [
    ['in-title', 'title'],
    ['in-subtitle', 'subtitle'],
    ['in-date', 'date'],
    ['in-time', 'time'],
    ['in-place', 'place'],
    ['in-map', 'mapUrl'],
    ['in-dress', 'dress'],
    ['in-rsvp-link', 'rsvpLink'],
    ['in-program-title', 'programTitle'],
    ['in-note', 'note']
  ].forEach(([id, key]) => {
    $(id).addEventListener('input', () => {
      state[key] = $(id).value;
      if (key === 'rsvpLink' && state.rsvpChannel === 'tg') {
        state.tg = $(id).value;
      }
      updateBuilder();
    });
  });

  function setCopyFeedback(text, isError = false) {
    [$('copy-status'), $('copy-status-step3')].forEach((el) => {
      if (!el) return;
      el.textContent = text;
      el.classList.toggle('copy-status-error', isError);
    });
  }

  async function copyShareUrl() {
    const url = $('share-url').value;
    try {
      await navigator.clipboard.writeText(url);
      trackGoal('copy_link');
      setCopyFeedback('Ссылка скопирована — можно отправлять гостям! Нужна версия без подписи и с фото? Откройте Премиум.');
    } catch {
      $('share-url').select();
      setCopyFeedback('Выделите и скопируйте ссылку вручную.', true);
    }
  }

  $('btn-copy').addEventListener('click', copyShareUrl);
  $('btn-finish-copy').addEventListener('click', copyShareUrl);
  $('btn-open-guest').addEventListener('click', () => {
    trackGoal('open_guest_preview');
    window.open($('share-url').value, '_blank', 'noopener,noreferrer');
  });

  // Mobile preview sheet
  const previewModal = $('preview-modal');
  function openPreviewSheet() {
    renderInvite($('mobile-invite-card'), state, false);
    previewModal.hidden = false;
  }
  function closePreviewSheet() {
    previewModal.hidden = true;
  }
  $('btn-mobile-preview').addEventListener('click', openPreviewSheet);
  $('preview-modal-close').addEventListener('click', closePreviewSheet);
  $('preview-modal-done').addEventListener('click', closePreviewSheet);
  $('preview-modal-copy').addEventListener('click', async () => {
    await copyShareUrl();
    $('preview-modal-copy').textContent = 'Скопировано!';
    if (previewCopyTimer) clearTimeout(previewCopyTimer);
    previewCopyTimer = setTimeout(() => {
      $('preview-modal-copy').textContent = 'Копировать ссылку';
      previewCopyTimer = null;
    }, 1600);
  });
  previewModal.addEventListener('click', (e) => {
    if (e.target === previewModal) closePreviewSheet();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!modal.hidden) closeModal();
    if (!previewModal.hidden) closePreviewSheet();
  });

  updateBuilder();
})();
