import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { Languages } from 'lucide-react'

export type Lang = 'en' | 'uz' | 'ru'

export const LANGUAGES: { id: Lang; short: string; label: string }[] = [
  { id: 'en', short: 'EN', label: 'English' },
  { id: 'uz', short: 'UZ', label: 'Oʻzbekcha' },
  { id: 'ru', short: 'RU', label: 'Русский' },
]

const LANG_KEY = 'tohir-resume-lang'

type Dictionary = Record<string, string>

const uz: Dictionary = {
  Work: 'Ishlar',
  Research: 'Tadqiqotlar',
  Available: 'Mavjud',
  "Let's talk": 'Gaplashamiz',
  'Back to top': 'Yuqoriga qaytish',
  'Download CV': 'CV yuklab olish',
  'Find me on': 'Meni toping',
  'Scroll to explore': 'Pastga oʻrganish',
  'in digital education': 'raqamli taʼlim sohasida',
  'accessible by design': 'hamma uchun qulay',
  'At a glance': 'Bir qarashda',
  Current: 'Hozirgi',
  'View all {n} roles': 'Barcha {n} lavozimlarni koʻrish',
  'Show fewer roles': 'Kamroq koʻrsatish',
  'View project': 'Loyihani koʻrish',
  Email: 'Elektron pochta',
  Phone: 'Telefon',
  Location: 'Joylashuv',
  'Copy email': 'Emailni nusxalash',
  Copied: 'Nusxalandi',
  'Instructional design': 'Oʻqitish dizayni',
  Accessibility: 'Mavjudlik',
  'Learning experience': 'Taʼlim tajribasi',
  'Blended learning': 'Aralash taʼlim',
  'Where I\'ve worked': 'Qayerda ishlaganman',
  'A career built around learning.': 'Taʼlim atrofida qurilgan faoliyat.',
  'From national programmes to enterprise platforms — always close to the learner.':
    'Milliy dasturlardan korporativ platformalargar — har doim oʻquvchi yaqinida.',
  'Ideas made tangible.': 'Gʻoyalar amalga oshdi.',
  'A few projects that capture the range of what I do — platforms, programmes and research.':
    'Platformalar, dasturlar va tadqiqotlar — qilgan ishlarimning bir qismi.',
  Toolkit: 'Asboblar',
  'The craft behind the work.': 'Ish ortidasagi mahorat.',
  'A blend of technical fluency, pedagogical judgement and genuine collaboration.':
    'Texnik malaka, pedagogik sezgi va samimiy hamkorlik uygʻunligi.',
  Foundation: 'Poydevor',
  'Education & training.': 'Taʼlim va malaka oshirish.',
  'Continuous learning': 'Uzluksiz oʻrganish',
  'Certificates & professional development.': 'Sertifikatlar va professionallik.',
  'Published & presented.': 'Nashr etilgan va taqdim etilgan.',
  Communication: 'Muloqot',
  'Languages I work in.': 'Ishlaydigan tillarim.',
  'Kind words, on request': 'Soʻrov boʻyicha tavsiyalar',
  'References.': 'Tavsiyanomalar.',
  'Content could not be loaded': 'Kontent yuklanmadi',
  'Try again': 'Qayta urinish',
  'Switch to dark mode': 'Tungi rejimga oʻtish',
  'Switch to light mode': 'Kunduzgi rejimga oʻtish',
  'Change language': 'Tilni oʻzgartirish',
  // Admin
  Overview: 'Umumiy koʻrinish',
  'Site settings': 'Sayt sozlamalari',
  About: 'Haqimda',
  Experience: 'Tajriba',
  'Selected work': 'Tanlangan ishlar',
  Skills: 'Koʻnikmalar',
  Education: 'Taʼlim',
  Certifications: 'Sertifikatlar',
  Certificates: 'Sertifikatlar',
  Publications: 'Nashrlar',
  Languages: 'Tillar',
  References: 'Tavsiyanomalar',
  Contact: 'Aloqa',
  Sections: 'Boʻlimlar',
  Appearance: 'Koʻrinish',
  Publish: 'Nashr qilish',
  'Resume Studio': 'Resume Studio',
  'Private workspace': 'Shaxsiy ish maydoni',
  'Sign in to edit': 'Tahrirlash uchun kiring',
  Password: 'Parol',
  'Your admin password': 'Admin parolingiz',
  'Repository settings': 'Repozitoriya sozlamalari',
  Owner: 'Egasi',
  Repository: 'Repozitoriya',
  Branch: 'Tarmoq',
  'Enter studio': 'Studiyaga kirish',
  'Signing in…': 'Kirilmoqda…',
  'Back to the site': 'Saytga qaytish',
  'View live site': 'Saytni koʻrish',
  'Sign out': 'Chiqish',
  Preview: 'Koʻrib chiqish',
  Export: 'Eksport',
  'Draft saved locally': 'Qoralama mahalliy saqlandi',
  'Content /': 'Kontent /',
  'Welcome back': 'Xush kelibsiz',
  'Your site is looking sharp.': 'Saytingiz juda yaxshi koʻrinadi.',
  'Publish changes': 'Oʻzgarishlarni nashr qilish',
  Roles: 'Lavozimlar',
  Projects: 'Loyihalar',
  'Section visibility': 'Boʻlimlar koʻrinishi',
  'Before you publish': 'Nashr qilishdan oldin',
  'Quick actions': 'Tezkor harakatlar',
  'Add a professional portrait': 'Professional portret qoʻshish',
  'Add a downloadable CV link': 'Yuklab olinadigan CV havolasini qoʻshish',
  'Connect a GitHub token': 'GitHub tokenini ulash',
  'Set repository owner & name': 'Repozitoriya egasi va nomini kiriting',
  'Import content.json': 'content.json import qilish',
  'Export content.json': 'content.json eksport qilish',
  'Pull from GitHub': 'GitHub dan olish',
  'Discard local draft': 'Mahalliy qoralamani oʻchirish',
  'Publish to GitHub': 'GitHub ga nashr qilish',
  'Changes are committed to': 'Oʻzgarishlar',
  'in your repository. Netlify or Vercel will redeploy automatically.':
    'fayliga yoziladi. Netlify yoki Vercel avtomatik qayta joylashtiradi.',
  'Repo settings': 'Repo sozlamalari',
  'Content file path': 'Kontent fayli yoʻli',
  'GitHub token active': 'GitHub tokeni faol',
  'Preview-only mode': 'Faqat koʻrib chiqish rejimi',
  'Sign out and back in to add or replace your GitHub token.':
    'GitHub tokenini qoʻshish yoki almashtirish uchun chiqib, qayta kiring.',
  'Publish changes to GitHub': 'Oʻzgarishlarni GitHub ga nashr qilish',
  'Publishing…': 'Nashr qilinmoqda…',
  'One-time setup': 'Bir marta sozlash',
  'Add image': 'Rasm qoʻshish',
  'Add item': 'Element qoʻshish',
  'Add role': 'Lavozim qoʻshish',
  'Add project': 'Loyiha qoʻshish',
  'Add skill group': 'Koʻnikmalar guruhini qoʻshish',
  'Add skill': 'Koʻnikma qoʻshish',
  'Add education': 'Taʼlim qoʻshish',
  'Add certificate': 'Sertifikat qoʻshish',
  'Add publication': 'Nashr qoʻshish',
  'Add language': 'Til qoʻshish',
  'Add reference': 'Tavsiyanoma qoʻshish',
  'Add statistic': 'Statistika qoʻshish',
  'Add link': 'Havola qoʻshish',
  'Add fact': 'Fakt qoʻshish',
  'Full name': 'Toʻliq ism',
  Monogram: 'Monogramma',
  'Professional title': 'Kasbiy unvon',
  'CV file (PDF)': 'CV fayli (PDF)',
  'Footer note': 'Pastki yozuv',
  'Availability badge': 'Mavjudlik yorligʻi',
  Kicker: 'Kichik sarlavha',
  'Headline — first part': 'Sarlavha — birinchi qism',
  'Headline — accent phrase': 'Sarlavha — ajratilgan ibora',
  'Headline — ending': 'Sarlavha — oxiri',
  Description: 'Tavsif',
  'Primary button label': 'Asosiy tugma matni',
  'Primary button link': 'Asosiy tugma havolasi',
  'Secondary button label': 'Qoʻshimcha tugma matni',
  'Secondary button link': 'Qoʻshimcha tugma havolasi',
  Portrait: 'Portret',
  'Hero statistics': 'Hero statistikasi',
  'Social links': 'Ijtimoiy havolalar',
  'Body paragraphs': 'Asosiy paragraflar',
  'Pull quote': 'Iqtibos',
  'At-a-glance facts': 'Qisqa faktlar',
  Highlights: 'Asosiy jihatlar',
  Tags: 'Teglar',
  'Mark as current': 'Hozirgi deb belgilash',
  'Short summary': 'Qisqa xulosa',
  'Cover image / upload': 'Muqova rasmi / yuklash',
  'Skill groups': 'Koʻnikmalar guruhlari',
  'Group title': 'Guruh nomi',
  'Short note': 'Qisqa izoh',
  'Skill groups help': 'Daraja 100 = ekspert.',
  'Institution': 'Muassasa',
  Detail: 'Tafsilot',
  Issuer: 'Beruvchi',
  'Venue / conference': 'Joy / konferensiya',
  Language: 'Til',
  Level: 'Daraja',
  Note: 'Izoh',
  Role: 'Lavozim',
  'Role / organisation': 'Lavozim / tashkilot',
  'Heading — first part': 'Sarlavha — birinchi qism',
  'Heading — accent phrase': 'Sarlavha — ajratilgan ibora',
  'Section visibility & order': 'Boʻlimlar koʻrinishi va tartibi',
  'Choose which blocks appear on the public page and in what order.':
    'Saytda qaysi boʻlimlar va qanday tartibda koʻrinishini tanlang.',
  'Accent palette': 'Asosiy rang',
  'Paper grain texture': 'Qogʻoz teksturasi',
  'Adds a subtle printed-paper feel to the page.': 'Sahifaga qogʻoz effekti beradi.',
  'Local image': 'Mahalliy rasm',
  'Local file': 'Mahalliy fayl',
  GitHub: 'GitHub',
  'Embedded file': 'Ichiga joylashtirilgan fayl',
  'Upload a local PDF to embed it in content.json, paste a URL, or upload to GitHub when a token is connected.':
    'PDF ni mahalliy yuklab content.json ichiga joylashtiring, havola yozing yoki token ulanganda GitHub ga yuklang.',
  'Upload a local image to embed it, or upload to GitHub. A 4:5 crop works best.':
    'Mahalliy rasmni joylashtiring yoki GitHub ga yuklang. 4:5 nisbat yaxshi.',
  // Contact form
  'Your name': 'Ismingiz va familiyangiz',
  'Phone number': 'Telefon raqamingiz',
  'Your message': 'Xabaringiz',
  'Send message': 'Xabarni yuborish',
  Sending: 'Yuborilmoqda…',
  'Message sent': 'Xabar yuborildi',
  'Send another message': 'Yana xabar yuborish',
  'Could not send message': 'Xabar yuborilmadi',
  'Please try again in a moment.': 'Iltimos, biroz keyin qayta urining.',
  'Your message will go straight to Telegram.': 'Xabaringiz toʻgʻridan-toʻgʻri Telegramga yuboriladi.',
  'Telegram delivery is not configured yet.': 'Telegram yetkazib berish hali sozlanmagan.',
  'Telegram setup': 'Telegram sozlamalari',
  'Telegram delivery setup': 'Telegram yetkazib berish sozlamalari',
  'Where to put your Telegram ID': 'Telegram ID raqamingizni qayerga yozish kerak',
  'Bot token': 'Bot token',
  'Chat ID': 'Chat ID',
  'Already saved. Leave blank to keep the current value.': 'Saqlangan. Joriy qiymatni saqlab qolish uchun bo‘sh qoldiring.',
  'Encrypt & save': 'Shifrlab saqlash',
  'Saving…': 'Saqlanmoqda…',
  'Encrypted and saved to draft. Publish to apply.': 'Shifrlanib qoralama saqlandi. Qo‘llash uchun nashr qiling.',
  'Enter both values first.': 'Avval ikkala qiymatni kiriting.',
  'Could not encrypt these values in this browser.': 'Bu brauzerda qiymatlarni shifrlab bo‘lmadi.',
  'Saved credentials removed from draft.': 'Saqlangan ma’lumotlar qoralamadan o‘chirildi.',
  'Clear saved credentials': 'Saqlangan ma’lumotlarni o‘chirish',
  'Set TELEGRAM_CONFIG_PRIVATE_KEY in your hosting environment variables, then redeploy.':
    'Hosting muhit o‘zgaruvchilariga TELEGRAM_CONFIG_PRIVATE_KEY qo‘shing, so‘ng qayta joylashtiring.',
  'Only encrypted values are stored in content.json.': 'content.json ga faqat shifrlangan qiymatlar saqlanadi.',
  'TELEGRAM_BOT_TOKEN — bot token from @BotFather. TELEGRAM_CHAT_ID — your personal or group chat ID.':
    'TELEGRAM_BOT_TOKEN — @BotFather dan olingan bot token. TELEGRAM_CHAT_ID — shaxsiy yoki guruh chat ID raqami.',
  'Never put the bot token in content.json or client-side code.':
    'Bot tokenni ochiq holda content.json yoki mijoz kodiga yozmang.',
  // Admin shell extras
  Workspace: 'Ish maydoni',
  Content: 'Kontent',
  Site: 'Sayt',
  Hero: 'Hero',
  'Contact section': `Aloqa bo'limi`,
  'The closing invitation on your page.': `Sahifangizdagi yakuniy taklif.`,
  Eyebrow: `Kichik sarlavha`,
  'Button label': `Tugma matni`,
  Label: 'Nom',
  URL: 'URL',
  'Back to editor': `Tahrirchiga qaytish`,
  'Previewing unsaved draft': `Saqlanmagan qoralama ko'rilmoqda`,
  'Publish this version': `Bu versiyani nashr qilish`,
  'Local preview mode': `Mahalliy ko'rib chiqish rejimi`,
  'Toggle navigation': `Menyu ochish/yopish`,
  Dismiss: `Yopish`,
}

const ru: Dictionary = {
  About: 'Обо мне',
  Experience: 'Опыт',
  Work: 'Работы',
  Skills: 'Навыки',
  Education: 'Образование',
  Certificates: 'Сертификаты',
  Research: 'Исследования',
  Languages: 'Языки',
  References: 'Рекомендации',
  Contact: 'Контакты',
  Available: 'Доступен',
  "Let's talk": 'Давайте поговорим',
  'Back to top': 'Наверх',
  'Download CV': 'Скачать CV',
  'Find me on': 'Мои профили',
  'Scroll to explore': 'Листайте ниже',
  'in digital education': 'в цифровом образовании',
  'accessible by design': 'доступно для всех',
  'At a glance': 'Кратко',
  Current: 'Сейчас',
  'View all {n} roles': 'Показать все {n} должностей',
  'Show fewer roles': 'Свернуть',
  'View project': 'Смотреть проект',
  Email: 'Email',
  Phone: 'Телефон',
  Location: 'Местоположение',
  'Copy email': 'Скопировать email',
  Copied: 'Скопировано',
  'Instructional design': 'Инструкционный дизайн',
  Accessibility: 'Доступность',
  'Learning experience': 'Опыт обучения',
  'Blended learning': 'Смешанное обучение',
  'Where I\'ve worked': 'Где я работал',
  'A career built around learning.': 'Карьера, построенная вокруг образования.',
  'From national programmes to enterprise platforms — always close to the learner.':
    'От национальных программ до корпоративных платформ — всегда рядом с обучающимся.',
  'Selected work': 'Избранные работы',
  'Ideas made tangible.': 'Идеи, воплощённые в жизнь.',
  'A few projects that capture the range of what I do — platforms, programmes and research.':
    'Платформы, программы и исследования — часть того, что я делаю.',
  Toolkit: 'Инструменты',
  'The craft behind the work.': 'Мастерство за работой.',
  'A blend of technical fluency, pedagogical judgement and genuine collaboration.':
    'Сочетание технической грамотности, педагогического чутья и настоящего сотрудничества.',
  Foundation: 'Основа',
  'Education & training.': 'Образование и повышение квалификации.',
  'Continuous learning': 'Непрерывное обучение',
  'Certificates & professional development.': 'Сертификаты и профессиональное развитие.',
  'Published & presented.': 'Опубликовано и представлено.',
  Communication: 'Коммуникация',
  'Languages I work in.': 'Языки, на которых я работаю.',
  'Kind words, on request': 'Рекомендации по запросу',
  'References.': 'Рекомендации.',
  'Content could not be loaded': 'Не удалось загрузить контент',
  'Try again': 'Попробовать снова',
  'Switch to dark mode': 'Включить тёмную тему',
  'Switch to light mode': 'Включить светлую тему',
  'Change language': 'Сменить язык',
  Overview: 'Обзор',
  'Site settings': 'Настройки сайта',
  Sections: 'Разделы',
  Appearance: 'Оформление',
  Publish: 'Опубликовать',
  'Private workspace': 'Личный кабинет',
  'Sign in to edit': 'Войдите для редактирования',
  Password: 'Пароль',
  'Your admin password': 'Ваш пароль администратора',
  'Repository settings': 'Настройки репозитория',
  Owner: 'Владелец',
  Repository: 'Репозиторий',
  Branch: 'Ветка',
  'Enter studio': 'Войти в студию',
  'Signing in…': 'Вход…',
  'Back to the site': 'Вернуться на сайт',
  'View live site': 'Открыть сайт',
  'Sign out': 'Выйти',
  Preview: 'Предпросмотр',
  Export: 'Экспорт',
  'Draft saved locally': 'Черновик сохранён локально',
  'Content /': 'Контент /',
  'Welcome back': 'С возвращением',
  'Your site is looking sharp.': 'Ваш сайт выглядит отлично.',
  'Publish changes': 'Опубликовать изменения',
  Roles: 'Должности',
  Projects: 'Проекты',
  'Section visibility': 'Видимость разделов',
  'Before you publish': 'Перед публикацией',
  'Quick actions': 'Быстрые действия',
  'Add a professional portrait': 'Добавить профессиональное фото',
  'Add a downloadable CV link': 'Добавить ссылку на CV',
  'Connect a GitHub token': 'Подключить GitHub токен',
  'Set repository owner & name': 'Укажите владельца и название репозитория',
  'Import content.json': 'Импорт content.json',
  'Export content.json': 'Экспорт content.json',
  'Pull from GitHub': 'Загрузить из GitHub',
  'Discard local draft': 'Отменить локальный черновик',
  'Publish to GitHub': 'Публикация в GitHub',
  'Changes are committed to': 'Изменения сохраняются в',
  'in your repository. Netlify or Vercel will redeploy automatically.':
    'в вашем репозитории. Netlify или Vercel автоматически пересоберут сайт.',
  'Repo settings': 'Настройки репо',
  'Content file path': 'Путь к файлу контента',
  'GitHub token active': 'GitHub токен активен',
  'Preview-only mode': 'Режим предпросмотра',
  'Sign out and back in to add or replace your GitHub token.':
    'Выйдите и войдите снова, чтобы добавить или заменить GitHub токен.',
  'Publish changes to GitHub': 'Опубликовать изменения в GitHub',
  'Publishing…': 'Публикация…',
  'One-time setup': 'Первоначальная настройка',
  'Add image': 'Добавить изображение',
  'Add item': 'Добавить элемент',
  'Add role': 'Добавить должность',
  'Add project': 'Добавить проект',
  'Add skill group': 'Добавить группу навыков',
  'Add skill': 'Добавить навык',
  'Add education': 'Добавить образование',
  'Add certificate': 'Добавить сертификат',
  'Add publication': 'Добавить публикацию',
  'Add language': 'Добавить язык',
  'Add reference': 'Добавить рекомендацию',
  'Add statistic': 'Добавить статистику',
  'Add link': 'Добавить ссылку',
  'Add fact': 'Добавить факт',
  'Full name': 'Полное имя',
  Monogram: 'Монограмма',
  'Professional title': 'Профессиональный титул',
  'CV file (PDF)': 'Файл CV (PDF)',
  'Footer note': 'Текст в футере',
  'Availability badge': 'Плашка доступности',
  Kicker: 'Подзаголовок',
  'Headline — first part': 'Заголовок — первая часть',
  'Headline — accent phrase': 'Заголовок — акцент',
  'Headline — ending': 'Заголовок — окончание',
  Description: 'Описание',
  'Primary button label': 'Текст основной кнопки',
  'Primary button link': 'Ссылка основной кнопки',
  'Secondary button label': 'Текст дополнительной кнопки',
  'Secondary button link': 'Ссылка дополнительной кнопки',
  Portrait: 'Портрет',
  'Hero statistics': 'Статистика hero',
  'Social links': 'Социальные ссылки',
  'Body paragraphs': 'Основные абзацы',
  'Pull quote': 'Цитата',
  'At-a-glance facts': 'Краткие факты',
  Highlights: 'Основное',
  Tags: 'Теги',
  'Mark as current': 'Отметить как текущее',
  'Short summary': 'Краткое резюме',
  'Cover image / upload': 'Обложка / загрузка',
  'Skill groups': 'Группы навыков',
  'Group title': 'Название группы',
  'Short note': 'Краткая заметка',
  'Institution': 'Учреждение',
  Detail: 'Детали',
  Issuer: 'Кто выдал',
  'Venue / conference': 'Место / конференция',
  Language: 'Язык',
  Level: 'Уровень',
  Note: 'Заметка',
  Role: 'Должность',
  'Role / organisation': 'Должность / организация',
  'Heading — first part': 'Заголовок — первая часть',
  'Heading — accent phrase': 'Заголовок — акцент',
  'Section visibility & order': 'Видимость и порядок разделов',
  'Choose which blocks appear on the public page and in what order.':
    'Выберите, какие блоки и в каком порядке отображать на сайте.',
  'Accent palette': 'Акцентный цвет',
  'Paper grain texture': 'Текстура бумаги',
  'Adds a subtle printed-paper feel to the page.': 'Добавляет лёгкий эффект бумаги.',
  'Local image': 'Локальное изображение',
  'Local file': 'Локальный файл',
  GitHub: 'GitHub',
  'Embedded file': 'Встроенный файл',
  'Upload a local PDF to embed it in content.json, paste a URL, or upload to GitHub when a token is connected.':
    'Загрузите PDF локально, чтобы встроить его в content.json, вставьте ссылку или загрузите в GitHub с токеном.',
  'Upload a local image to embed it, or upload to GitHub. A 4:5 crop works best.':
    'Загрузите изображение локально или в GitHub. Лучше всего подходит формат 4:5.',
  // Contact form
  'Your name': 'Ваше имя',
  'Phone number': 'Номер телефона',
  'Your message': 'Ваше сообщение',
  'Send message': 'Отправить сообщение',
  Sending: 'Отправка…',
  'Message sent': 'Сообщение отправлено',
  'Send another message': 'Отправить ещё одно',
  'Could not send message': 'Не удалось отправить сообщение',
  'Please try again in a moment.': 'Пожалуйста, попробуйте позже.',
  'Your message will go straight to Telegram.': 'Ваше сообщение отправится прямо в Telegram.',
  'Telegram delivery is not configured yet.': 'Доставка в Telegram ещё не настроена.',
  'Telegram setup': 'Настройка Telegram',
  'Telegram delivery setup': 'Настройка доставки в Telegram',
  'Where to put your Telegram ID': 'Куда указать ваш Telegram ID',
  'Bot token': 'Токен бота',
  'Chat ID': 'Chat ID',
  'Already saved. Leave blank to keep the current value.': 'Уже сохранено. Оставьте пустым, чтобы сохранить текущее значение.',
  'Encrypt & save': 'Зашифровать и сохранить',
  'Saving…': 'Сохранение…',
  'Encrypted and saved to draft. Publish to apply.': 'Зашифровано и сохранено в черновик. Опубликуйте, чтобы применить.',
  'Enter both values first.': 'Сначала введите оба значения.',
  'Could not encrypt these values in this browser.': 'Не удалось зашифровать значения в этом браузере.',
  'Saved credentials removed from draft.': 'Сохранённые данные удалены из черновика.',
  'Clear saved credentials': 'Очистить сохранённые данные',
  'Set TELEGRAM_CONFIG_PRIVATE_KEY in your hosting environment variables, then redeploy.':
    'Добавьте TELEGRAM_CONFIG_PRIVATE_KEY в переменные окружения хостинга, затем пересоберите сайт.',
  'Only encrypted values are stored in content.json.': 'В content.json сохраняются только зашифрованные значения.',
  'TELEGRAM_BOT_TOKEN — bot token from @BotFather. TELEGRAM_CHAT_ID — your personal or group chat ID.':
    'TELEGRAM_BOT_TOKEN — токен бота от @BotFather. TELEGRAM_CHAT_ID — ID вашего личного чата или группы.',
  'Never put the bot token in content.json or client-side code.':
    'Никогда не указывайте токен бота в открытом виде в content.json или клиентском коде.',
  // Admin shell extras
  Workspace: 'Рабочее пространство',
  Content: 'Контент',
  Site: 'Сайт',
  Hero: 'Главная',
  'Contact section': 'Раздел «Контакты»',
  'The closing invitation on your page.': 'Финальное приглашение на вашей странице.',
  Eyebrow: 'Подзаголовок',
  'Button label': 'Текст кнопки',
  Label: 'Название',
  URL: 'URL',
  'Back to editor': 'Вернуться в редактор',
  'Previewing unsaved draft': 'Просмотр несохранённого черновика',
  'Publish this version': 'Опубликовать эту версию',
  'Local preview mode': 'Локальный режим просмотра',
  'Toggle navigation': 'Открыть/закрыть меню',
  Dismiss: 'Закрыть',
}

const dictionaries: Record<Lang, Dictionary> = { en: {}, uz, ru }

interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: string, values?: Record<string, string | number>) => string
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = localStorage.getItem(LANG_KEY)
    return stored === 'uz' || stored === 'ru' || stored === 'en' ? stored : 'en'
  })

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang: setLangState,
      t: (key, values) => {
        let result = dictionaries[lang][key] ?? key
        if (values) {
          for (const [name, replacement] of Object.entries(values)) {
            result = result.replaceAll(`{${name}}`, String(replacement))
          }
        }
        return result
      },
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used inside I18nProvider')
  return context
}

export function LanguageSwitcher({
  className = '',
  showIcon = true,
}: {
  className?: string
  showIcon?: boolean
}) {
  const { lang, setLang, t } = useI18n()
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t('Change language')}>
      {showIcon && <Languages size={14} className="lang-switch-icon" />}
      {LANGUAGES.map((language) => (
        <button
          key={language.id}
          type="button"
          className={lang === language.id ? 'lang-switch-btn lang-switch-btn--active' : 'lang-switch-btn'}
          onClick={() => setLang(language.id)}
          title={language.label}
          aria-pressed={lang === language.id}
        >
          {language.short}
        </button>
      ))}
    </div>
  )
}
